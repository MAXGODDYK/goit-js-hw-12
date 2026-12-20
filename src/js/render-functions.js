import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader-area');
const lightbox = GLightbox({ selector: '.gallery-link', loop: true });

// GLightbox renders descriptions as HTML. Pass escaped text, not API markup.
function escapeCaption(text) {
  const node = document.createElement('span');
  node.textContent = text;
  return node.innerHTML;
}

function makeCard(image) {
  const li = document.createElement('li');
  li.className = 'gallery-item';
  const link = document.createElement('a');
  link.className = 'gallery-link';
  link.href = image.largeImageURL;
  link.dataset.gallery = 'pixabay-results';
  link.dataset.type = 'image';
  const caption = String(image.tags ?? '');
  link.dataset.description = escapeCaption(caption);
  const photo = document.createElement('img');
  photo.src = image.webformatURL;
  photo.alt = caption;
  photo.loading = 'lazy';
  photo.width = 360;
  photo.height = 152;
  link.append(photo);

  const stats = document.createElement('dl');
  stats.className = 'photo-stats';
  for (const label of ['Likes', 'Views', 'Comments', 'Downloads']) {
    const cell = document.createElement('div');
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = label;
    value.textContent = image[label.toLowerCase()] ?? 0;
    cell.append(term, value);
    stats.append(cell);
  }
  li.append(link, stats);
  return li;
}

export function createGallery(images) {
  const cards = document.createDocumentFragment();
  for (const image of images) cards.append(makeCard(image));
  gallery.append(cards);
  lightbox.reload();
}

export function clearGallery() {
  gallery.replaceChildren();
  lightbox.reload();
}

export function showLoader() {
  loader.classList.add('is-visible');
}

export function hideLoader() {
  loader.classList.remove('is-visible');
}

const loadMore = document.querySelector('.load-more');

export function showLoadMoreButton() {
  loadMore.classList.add('is-visible');
}

export function hideLoadMoreButton() {
  loadMore.classList.remove('is-visible');
}
