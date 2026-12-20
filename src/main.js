import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import './css/styles.css';
import { getApiKey } from './js/api-key.js';
import { demoControl, getDemoImages } from './js/demo.js';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const searchField = form.elements.namedItem('search-text');
const gallery = document.querySelector('.gallery');
const loadMore = document.querySelector('.load-more');
const apiSettings = document.querySelector('.api-settings');
let query = '';
let page = 1;
let rendered = 0;
let requestId = 0;
const errorMessage = 'Search failed. Check your API key or try again.';
const emptyMessage =
  'Sorry, there are no images matching your search query. Please try again!';
const endMessage = "We're sorry, but you've reached the end of search results.";

function notify(type, message) {
  iziToast[type]({ message, position: 'bottomRight', timeout: 3500 });
}

function updatePagination(totalHits) {
  if (rendered >= totalHits) {
    hideLoadMoreButton();
    notify('info', endMessage);
  } else {
    showLoadMoreButton();
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const search = searchField.value.trim();
  if (!search) {
    notify('warning', 'Please enter a search term.');
    return;
  }
  if (!demoControl.checked && !getApiKey()) {
    apiSettings.open = true;
    apiSettings.querySelector('input').focus();
    notify('warning', 'Enter your Pixabay API key to search.');
    return;
  }

  const current = ++requestId;
  query = search;
  page = 1;
  rendered = 0;
  clearGallery();
  hideLoadMoreButton();
  showLoader();

  try {
    const { hits, totalHits } = await requestPage(query, page);
    if (current !== requestId) return;
    if (!hits.length) {
      notify('error', emptyMessage);
      return;
    }
    createGallery(hits);
    rendered = hits.length;
    updatePagination(totalHits);
  } catch {
    if (current === requestId) notify('error', errorMessage);
  } finally {
    if (current === requestId) {
      hideLoader();
      loadMore.disabled = false;
    }
  }
});

loadMore.addEventListener('click', async () => {
  if (!query || loadMore.disabled || !loadMore.classList.contains('is-visible'))
    return;
  const current = requestId;
  const nextPage = page + 1;
  loadMore.disabled = true;
  hideLoadMoreButton();
  showLoader();

  try {
    const { hits, totalHits } = await requestPage(query, nextPage);
    if (current !== requestId) return;
    if (!hits.length) {
      hideLoadMoreButton();
      notify('info', endMessage);
      return;
    }
    createGallery(hits);
    page = nextPage;
    rendered += hits.length;
    updatePagination(totalHits);
    const { height: cardHeight } =
      gallery.firstElementChild.getBoundingClientRect();
    window.scrollBy({
      top: cardHeight * 2,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  } catch {
    if (current === requestId) {
      notify('error', errorMessage);
      // The previously visible button means this query still has a next page.
      showLoadMoreButton();
    }
  } finally {
    if (current === requestId) {
      loadMore.disabled = false;
      hideLoader();
    }
  }
});

function requestPage(search, pageNumber) {
  return demoControl.checked
    ? getDemoImages(search, pageNumber, 15)
    : getImagesByQuery(search, pageNumber);
}

demoControl.addEventListener('change', () => {
  requestId++;
  query = '';
  page = 1;
  rendered = 0;
  loadMore.disabled = false;
  hideLoadMoreButton();
  clearGallery();
  hideLoader();
});

// Keep native form navigation disabled until the submit handler is ready.
form.querySelector('button[type="submit"]').disabled = false;
