# MAREVA website

Responsive, bilingual (English and Albanian) static website for MAREVA Digital Studio.

## Project layout

### Pages

- `html/index.html` — homepage sections for services, industries, work concepts, pricing, quote calculator, FAQ and contact.
- `html/service.html` — service-detail page shell; `?service=` selects the service.
- `html/about.html` — expanded bilingual overview of MAREVA's services and process.
- `html/pricing-compare.html` — bilingual comparison of the Launch, Connect and Platform plans.
- `html/work-detail.html` — project-concept detail shell; `?project=` selects the concept.

### Shared code and content

- `js/site-data.js` — bilingual homepage copy and the shared service, project, plan and FAQ data.
- `js/script.js` — homepage interactions, forms, quote calculator and configuration.
- `js/service-detail.js` — service-detail content, rendering and page controls.
- `js/information-pages.js` — shared rendering, language selection and controls for the About, pricing and project pages.
- `css/style.css` — shared responsive layouts, visual styles and motion effects.

### Project support files

- `tests/site-data.test.js` — checks data, page wiring, footer destinations and local HTML file/fragment references.
- `package.json` and `package-lock.json` — development scripts and the locked Prettier dependency.
- `.gitignore` — excludes installed `node_modules/`.
- `README.md` — setup, configuration and publishing notes.
- `PROJECT_REPORT.md` — file-by-file inventory and audit summary.
- `assets/logoM.png` — logo and favicon.
- `assets/homepage photo.png` — homepage hero image.
- `assets/business card.png` — image shown when the homepage About card flips.

The `html/`, `js/`, `css/`, and `assets/` folders contain the site pages, application code, styles, and images. The `tests/` folder is for development checks. `package.json` and `package-lock.json` stay at the repository root so standard `npm` commands work.

There is no build step or runtime dependency. Preview the site by opening `html/index.html` in a browser. For hosting, publish the whole repository and use `/html/index.html` as the entry URL so its sibling `js/`, `css/`, and `assets/` paths remain available; do not publish only the `html/` folder. If the domain root should open the site, configure it to redirect to `/html/`. Optional local project images can be placed in `assets/` and referenced from the project data.

Install the development dependency once with `npm install`. Then run `npm run check` to check JavaScript syntax, CSS formatting, data/page wiring, footer destinations, and local HTML references. Use `npm run format:css` after editing CSS. These commands require Node.js 18 or newer.

## Homepage features

- Responsive navigation, including a mobile menu.
- English/Albanian language selector; the selected language is remembered in the browser.
- Service and industry information, project concept cards with detail dialogs and concept pages, pricing packages and comparison, FAQ and contact sections.
- Package selection carried into quote enquiries.
- Quote calculator that uses project choices to show a qualitative scope hint; it does not display or send a numeric total.
- Project-finder quiz, contact form, appointment request form, and email/WhatsApp enquiry options.
- About card that flips to reveal the business-card image.
- Promotional popup with a countdown to the next December 25. It appears once per browser tab session.
- Floating contact shortcuts.

The work section presents illustrative concepts, not client case studies. Replace or supplement these with real projects only when you have permission to publish them.

## Images

The homepage image paths are set in `html/index.html`. The current hero image is `assets/homepage photo.png`; the About card uses `assets/business card.png`. Update the image `src` values there if you move or rename either file.

Portfolio concepts are defined in the `PROJ` array in `js/site-data.js`. Set a project's `image` to a page-relative local path such as `../assets/my-project.jpg` to show a project image. Keep image files in the `assets/` folder.

The business-card mockup contains sample contact details. Replace them with confirmed details before using it as a final business card.

## Configuration before launch

Edit the `CONFIG` object near the top of `js/script.js`:

- `email` — enquiry destination. It currently uses `hello@mareva.al`, which is a placeholder.
- `whatsapp` — WhatsApp number in international format, digits only. Leave empty to hide WhatsApp options.
- `formEndpoint` — optional server endpoint for enquiries. When empty, the site opens the visitor's email application with a prefilled message; it does not save enquiries to a database.
- `translationEndpoint` — optional server endpoint for batch English-to-Albanian translation. Built-in translations are used when it is empty.
- `currency`, `slots` and `bookingDays` — quote display currency and appointment availability.

The form endpoint receives a JSON `POST` containing the `subject`, `message` and submitted contact fields. The translation endpoint receives:

```json
{ "source": "en", "target": "sq", "texts": ["Text one", "Text two"] }
```

and should return:

```json
{ "translations": ["Teksti një", "Teksti dy"] }
```

Keep database permissions, API keys and provider credentials on the server. Do not put secrets in `js/script.js` or other public files.

## Before publishing

- Replace the placeholder email and confirm the WhatsApp number.
- Review package prices, currency, contact details and booking times.
- Test the contact and booking flow. Connect a backend endpoint if enquiries need to be stored instead of relying on the visitor's email application.
- Replace sample business-card contact details and add approved real portfolio work as it becomes available.
