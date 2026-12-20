import axios from 'axios';
import { getApiKey } from './api-key.js';
import { withSearchCache } from './cache.js';

export async function getImagesByQuery(query, page) {
  return await withSearchCache([query, page, 15], async () => {
    const { data } = await axios.get('https://pixabay.com/api/', {
      timeout: 15000,
      params: {
        key: getApiKey(),
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
        page,
        per_page: 15,
      },
    });
    return data;
  });
}
