// The user supplies their own key; it must not be committed to this static site.
const storageName = 'goit-pixabay-api-key';
const keyInput = document.querySelector('#pixabay-key');

try {
  keyInput.value = sessionStorage.getItem(storageName) ?? '';
} catch {
  // The app can still use the current input if storage is unavailable.
}

keyInput.addEventListener('input', () => {
  try {
    const key = keyInput.value.trim();
    if (key) sessionStorage.setItem(storageName, key);
    else sessionStorage.removeItem(storageName);
  } catch {
    // Keeping the key in the input is enough for this page.
  }
});

export function getApiKey() {
  return keyInput.value.trim();
}
