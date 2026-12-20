# GoIT JavaScript 5.0 — ДЗ №12

Застосунок пошуку зображень за запитом. Основа:
[офіційний Vite-шаблон GoIT](https://github.com/goitacademy/goit-js-hw-template).
Використовує Axios, GLightbox, iziToast та спінер
[CSS Loaders](https://github.com/vineethtrv/css-loader) (див.
CSS-LOADERS-LICENSE).

Локальний запуск: `npm ci` → `npm run dev`. Збірка: `npm run build`.

1. Увійдіть у свій акаунт на [Pixabay](https://pixabay.com/api/docs/) та
   отримайте власний ключ API.
2. Відкрийте **Pixabay API setup** на сторінці застосунку та вставте ключ.
3. Введіть запит, наприклад **coffee**. Ключ зберігається лише в сесії браузера
   й надсилається безпосередньо до Pixabay. Не додавайте ключ у Git.

Щоб перевірити інтерфейс без ключа, увімкніть **Demo mode** та введіть запит
**coffee**, **nature** або **city**. Демо показує локальні ілюстрації, а не
результати Pixabay. Реальні запити кешуються до 24 годин у сесії браузера; ключ
не входить до кешу відповідей.

Для GitHub Pages: у Settings → Pages виберіть **GitHub Actions**. Шаблон
автоматично збирає та публікує проєкт після коміту в main.
