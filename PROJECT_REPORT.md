# MAREVA project file report

## Audit and layout

MAREVA is a static, bilingual website. Runtime page files are grouped by type: HTML in `html/`, JavaScript in `js/`, styles in `css/`, and images in `assets/`. Tests remain under `tests/`. `package.json` and `package-lock.json` stay at the repository root because npm expects the package manifest there; no standalone application JSON data files currently need a `json/` folder.

The site has no build step or runtime package dependency. The hosting root must serve `html/index.html` (or serve the site beneath `/html/`) while keeping the sibling `js/`, `css/`, and `assets/` directories publicly accessible.

## File-by-file inventory

| File | How it works and what it contains |
| --- | --- |
| `.gitignore` | Excludes the installed `node_modules/` dependency directory from version control. |
| `README.md` | Folder map, preview and hosting notes, setup and test instructions, image guidance, configuration, and publishing checklist. |
| `PROJECT_REPORT.md` | This audit report and file inventory. |
| `html/index.html` | Homepage sections for services, industries, concepts, pricing, quote calculator, FAQ, and contact. Loads shared data before homepage interactions. |
| `html/service.html` | Service-detail shell; `?service=` selects a service rendered by `js/service-detail.js`. |
| `html/about.html` | Shell for the detailed About page, rendered by `js/information-pages.js`. |
| `html/pricing-compare.html` | Shell for plan comparison, rendered by `js/information-pages.js`. |
| `html/work-detail.html` | Project-detail shell; `?project=` selects a concept rendered by `js/information-pages.js`. |
| `js/site-data.js` | English and Albanian text plus shared service, industry, project, plan, process, and FAQ data. Exposes `window.MAREVA_DATA`. |
| `js/script.js` | Homepage navigation, dialogs, plans, quote calculator, forms, booking, quiz, language switching, and contact shortcuts; also contains site configuration. |
| `js/service-detail.js` | Bilingual service descriptions and rendering for six service variants; handles navigation, language, WhatsApp, and back-to-top behavior. |
| `js/information-pages.js` | Shared rendering, language selection, navigation, and scrolling for About, plan-comparison, and project-detail pages. |
| `css/style.css` | Shared visual system, responsive layouts, page-specific styles, animations, and reduced-motion behavior. |
| `assets/logoM.png` | Brand image used for the site logo and favicon. |
| `assets/homepage photo.png` | Homepage hero illustration. |
| `assets/business card.png` | Illustration revealed by the homepage About card. |
| `tests/site-data.test.js` | Node.js tests for bilingual data, script ordering, project detail content, page wiring, footer destinations, and local HTML file/fragment references. |
| `package.json` | Root npm manifest with syntax, test, and CSS validation commands and the Node.js version requirement. |
| `package-lock.json` | Locks the development dependency tree, currently Prettier. |

Installed `node_modules/` and `.git/` metadata are not website source files and are excluded from this inventory.

The worktree already recorded deletions of `assets/README.txt` and `assets/hero-image.jpg` before this folder reorganization. Those deletions were preserved; the active image files were moved into `assets/`.

## Validation

- `npm run check` — passed.
- Node.js tests — 6 passed, 0 failed.
- Browser smoke test — all five pages rendered expected content without JavaScript page errors.
- Local HTML file and fragment checks — passed after the folder moves.
