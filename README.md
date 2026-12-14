# MAREVA website update

## Files
- `index.html` — page structure
- `style.css` — styling
- `script.js` — site content and interactions
- `assets/` — add homepage and portfolio images here

## Change the homepage image
Put your image at `assets/hero-image.jpg`. The existing illustration remains as a fallback if the image file is not present. You can also change the image path in `.hero-image` in `index.html`.

## Add real work cards
Open `script.js` and find `const PROJ = [...]`. For each real project, add:
```js
image: 'assets/my-project.jpg',
url: 'https://your-live-project.com',
```
Put the photo in the `assets` folder. The detail window will show the photo, the existing Discuss button, and a Visit page link when a URL is provided. Existing concept entries remain without image/URL values until you add real project details.

## Calculator
The calculator now shows a qualitative project-scope hint instead of a numeric price. It still uses the selected services, pages, languages and features internally to choose a broad complexity category. It does not display or email a total.

## First-visit popup
The offer popup is stored in `localStorage` after it appears, so it will not return on page reload. To preview it again, clear the `mareva-promo-seen` key in your browser's local storage.

## Automatic language translation
The English and Albanian versions remain available as a fallback. An optional automatic batch-translation adapter is included in `script.js`. To activate it, set `CONFIG.translationEndpoint` to your own server endpoint.

The endpoint must accept:
```json
{ "source": "en", "target": "sq", "texts": ["Text one", "Text two"] }
```
and return:
```json
{ "translations": ["Teksti një", "Teksti dy"] }
```
Keep translation-provider API keys on the server, never in frontend JavaScript. Without a configured endpoint, the existing built-in translations are used. No translation provider or API key has been configured.

## WhatsApp
The WhatsApp button has been removed from the homepage hero. Existing contact and floating WhatsApp options elsewhere remain available.
