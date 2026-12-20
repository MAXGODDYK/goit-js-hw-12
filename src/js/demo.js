import coffee from '../img/coffee.svg?url';
import nature from '../img/nature.svg?url';
import city from '../img/city.svg?url';

const illustrations = new Map([
  ['coffee', coffee],
  ['nature', nature],
  ['city', city],
]);

export const demoControl = document.querySelector('#demo-mode');

export function getDemoImages(query, page = 1, perPage = 20) {
  const term = query.toLowerCase();
  const image = illustrations.get(term);
  const totalHits = image ? 18 : 0;
  const start = (page - 1) * perPage;
  const hits = Array.from(
    { length: Math.max(0, Math.min(perPage, totalHits - start)) },
    (_, index) => {
      const number = start + index + 1;
      return {
        webformatURL: image,
        largeImageURL: image,
        tags: 'Demo ' + term + ' illustration ' + number,
        likes: number * 2,
        views: number * 30,
        comments: number % 4,
        downloads: number * 3,
      };
    }
  );
  return new Promise(resolve =>
    setTimeout(() => resolve({ hits, totalHits }), 250)
  );
}
