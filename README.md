# Aapalej Timezrit — website

Static website for **Aapalej Timezrit** (Association Algérienne de Plein Air, Loisirs
et Échanges de Jeunes) in Timezrit, Boumerdès: nature outings, tree planting, community
festivals, camps and youth exchanges. It has a landing page (`index.html`), a dedicated
activities page (`activities.html`), a photo gallery page (`gallery.html`) and a Join us
page with a personal information form (`join.html`).

The site is a **zero-dependency static website**: plain HTML, one hand-written CSS file
and two small classic JavaScript files. There is no framework, no npm install and no build
step. Open `index.html` in a browser to inspect the page, or use Vercel / a static server
with clean-URL routing so the `/activities`, `/gallery` and `/join` links resolve.

## Tech stack

- **HTML5** — `index.html`, `activities.html`, `gallery.html` and `join.html`
- **Plain CSS** — custom properties, Grid, Flexbox and media queries in `css/main.css`
- **Classic JavaScript** — `js/i18n.js` and `js/main.js` loaded with `defer` (no modules, no bundler)
- **Google Fonts** — Plus Jakarta Sans, Inter, JetBrains Mono, Cairo (Arabic) and Material Symbols
- **Bilingual UI** — English and Arabic copy with an in-page language switch (`js/i18n.js`)

## Getting started

No installation or build command is needed.

| Option                     | How                                                                      |
| -------------------------- | ------------------------------------------------------------------------ |
| Double-click               | Open `index.html` directly (page links use clean root URLs and need clean-URL routing) |
| VS Code Live Server        | Right-click `index.html` → **Open with Live Server** (clean links need host rewrites) |
| Any static server          | From this folder: `python3 -m http.server 8000` → `http://localhost:8000` |

Asset paths are relative (`css/…`, `js/…`, `images/…`, `favicon.png`). Page links use
clean root URLs (`/`, `/activities`, `/gallery`, `/join`) served by `vercel.json`; on a
sub-folder deployment or another host, keep the files at the domain root or add equivalent
clean-URL routing.

## Project structure

```
.
├── index.html                  # Landing page: hero, exchanges, footer
├── activities.html             # Standalone activities page with category filters
├── gallery.html                # Standalone field gallery with album filters
├── join.html                   # Join us page with personal information form
├── css/
│   └── main.css                # Design tokens, base styles, layout and components
├── js/
│   ├── i18n.js                 # English/Arabic dictionaries, language switch, RTL handling
│   └── main.js                 # Activity & gallery filters, mobile menu, hero stack, join form
├── images/                     # Optimized web photos (JPEG + WebP pairs), logo, social preview
│   ├── hero/                   # 6 hero stack photos (hero-01…06)
│   ├── activities/             # 6 activity card photos (one per trip album)
│   └── gallery/<album>/        # 85 event/gallery photos grouped by album
├── Pictures/                   # Source archive: association photos (not loaded by the page)
├── favicon.png                 # Browser tab icon (64 × 64)
├── apple-touch-icon.png        # iOS home-screen icon (180 × 180)
├── robots.txt                  # Crawler rules and sitemap URL
├── sitemap.xml                 # Clean URLs for all four pages
├── vercel.json                 # Clean URLs, trailing slash policy and cache headers
├── head-snippets.html          # SEO head-tag reference
├── README-SEO.md               # SEO setup and Search Console checklist
├── CREDITS.md                  # Photo sources, permissions and font/icon credits
├── README.md
└── .editorconfig / .gitignore
```

## Editing content

Landing-page copy lives in `index.html`, activities copy lives in `activities.html`, gallery
copy lives in `gallery.html` and Join us copy lives in `join.html`. Each band is marked with
a comment: header, hero and exchanges on the landing page, the activities explorer on its own
page, the field gallery on its own page, and the membership form on the Join us page. The
shared header and footer are duplicated across all four HTML files — keep their navigation,
links and credits in sync when editing them.

### Hero photo stack

- The hero picture is a pile of six photos in `<div class="photo-stack" data-photo-stack>`.
  Each photo is a `<span class="photo-stack__card" data-photo-card>` containing a normal
  `<picture>` (WebP + JPEG fallback) and carrying:
  - `data-caption-key` and `data-place-key` — i18n keys for the caption line under the stack;
  - `data-description-key` — i18n key for the screen-reader text in `#hero-photo-status`.
- Clicking the stack (or pressing Enter/Space on its overlay button `[data-photo-next]`)
  sends the top photo to the back of the pile; the next photo comes forward. It loops
  forever through all six cards, and a quick second click during the animation is queued once.
- Card angles, offsets and depth live in `css/main.css` under
  `.photo-stack__card[data-stack-position="0…3"]`; any deeper card is hidden behind the pile
  by the base `.photo-stack__card` rule until it rotates into the top four. Copy a card block
  to add another photo (then add matching `hero.photoN.*` keys in `js/i18n.js`) or remove one;
  the counter, caption, status and “Photo X of Y” numbering follow the markup automatically.
- The transition is layered: the new top card eases forward (`560ms`), the outgoing card
  flicks out to the right with `.is-leaving`, then is parked at the back with
  `.is-returning` and fades into the pile. The caption and counter get small
  `.is-swapping` / `.is-updating` animations, and the refresh icon turns once per click.
  All of these are disabled under `prefers-reduced-motion: reduce` (the photo swaps
  instantly). `.hero` uses `overflow-x: clip` so the fly-out never adds a horizontal
  scrollbar.
- On phones (`max-width: 767px`) the same six cards become a full-bleed background behind
  the hero copy: cards fill the section, switch with a plain crossfade instead of the tilted
  pile, and sit under a dark gradient overlay. Copy, buttons and glass metric cards use
  light text, the caption is hidden visually (the live region remains), and the “1 / 6”
  counter pill sits in the corner. Tapping the background or counter advances to the next
  photo through the same `[data-photo-next]` trigger. Desktop and tablet keep the stacked
  photo pile unchanged.

### Activities and filters (`activities.html`)

- The activities explorer is a standalone page in `activities.html`, linked from the header,
  mobile menu and footer on all pages. Its heading is the page `<h1>` (`#activities-title`).
- Each card is `<article class="activity-card" data-category="outdoor">`.
- Each filter chip is `<button class="chip-filter" data-filter="outdoor" aria-pressed="false" aria-controls="activity-grid">`.
- Matching is by value: the labels **All activities**, **Outdoor & Plein Air**,
  **Leisure & Culture** and **Youth Exchanges** map to `all`, `outdoor`, `leisure` and
  `exchange`.
- The six cards mirror the real trip albums from `Pictures/`: Timezrit Festival 2026 and
  the Regional Soroban Championship (`leisure`), African Youth Camp (`exchange`), and Lake
  Tonga, Tree Planting and the Spring Holiday Outing (`outdoor`).
- Each **View album** link is an album deep link such as `/gallery#festival`
  (`festival`, `camp`, `tonga`, `planting`, `spring`, `championship`); the gallery page
  applies the matching album filter on load and on `hashchange`.
- To add a card, copy an `<article>`, change `data-category` to one of the existing values
  and edit its text and image. The counter (“Showing X of Y activities.”) and empty/hidden
  states update automatically.
- To add a new category: add a chip with the new `data-filter` value, give matching cards
  `data-category="<value>"`, and add its tag/hover colors in `css/main.css`.

### Gallery albums (`gallery.html`)

- The gallery is a standalone page in `gallery.html`, linked from the header, mobile menu and
  footer on all pages. Its section heading is the page `<h1>` (`#gallery-title`).
- The field gallery grid is `#photo-gallery.gallery-grid--photos` with 85 `<figure>` items.
  Each item has `data-gallery="<album>"` and an image with `data-gallery-photo` and
  `data-album-key="gallery.filter.<album>"`.
- Filter chips use `data-gallery-filter="all|festival|camp|tonga|planting|spring|championship|moments"`
  with `aria-pressed` and `aria-controls="photo-gallery"`. The active album is preserved when
  switching language; filter labels live under `gallery.filter.*` in `js/i18n.js`.
- `js/main.js` updates `alt` text for every photo from the album name and photo number
  (`gallery.alt`), writes the live count into `[data-gallery-status]`, and hides non-matching
  figures with the `hidden` attribute. Album hashes such as `/gallery#festival` apply
  the matching filter on load and on `hashchange`; unknown hashes are ignored.
- To add an album, add a filter button, a `gallery.filter.<album>` translation pair and
  matching `<figure>` items; no script changes are needed. To add photos to an existing album,
  append figures with the same `data-gallery` value and matching `data-album-key`.
- The gallery uses CSS multi-column masonry (2 columns on phones, 3 from 768px, 4 from
  1200px) and lazy-loads below-the-fold images. On phones the album filter chips scroll
  horizontally in one row, above the photo grid.

### Join us form (`join.html`)

- `join.html` is linked from the header, mobile menu and footer on all four pages. It has a
  short “Why join us?” sidebar and a personal information form.
- Form fields: full name, date of birth, phone, email, wilaya/commune, gender,
  areas of interest (outdoor, environment, exchange, creative), optional message and a
  contact-consent checkbox. Labels, placeholders, hints, errors and the success panel live
  under `join.*` in `js/i18n.js`.
- `js/main.js` (`initJoinForm`) validates the form in the browser with localized inline
  errors, blocks future dates of birth, requires at least one interest and consent, focuses
  the first invalid field, and shows a confirmation panel with buttons to browse the gallery
  or submit another request. Visible error messages and the confirmation panel refresh when
  the language changes. The form uses `novalidate` because messages are rendered by the
  script rather than the browser.
- The form is **client-side only**: submissions are validated and confirmed in the browser
  but are not sent or stored anywhere yet. Connect `[data-join-form]` to a backend or form
  service endpoint before collecting real registrations.

### Languages and translations

- English is the default copy in all four HTML pages; Arabic lives in the `translations`
  object in `js/i18n.js`, keyed by the `data-i18n` attributes in the HTML.
- Text elements use `data-i18n="key"`. Attributes (image `alt`, `aria-label`, meta `content`)
  use `data-i18n-attr="attribute:key"`, with multiple pairs separated by `;`.
- When adding new visible copy, add a key to both the `en` and `ar` entries in `js/i18n.js`,
  then reference it from the HTML. Dynamic strings use `window.AapalejI18n.t(key, vars)`.
- The header switch toggles English/Arabic without reloading on either page, updates
  `<html lang dir>`, metadata, the switch label, and remembers the choice in `localStorage`
  under `aapalej-language` so it carries across page navigation (falling back to the browser
  language). Arabic enables `dir="rtl"` and switches the typography tokens to Cairo. The
  gallery page uses its own `meta.galleryTitle`, `meta.galleryDescription` and
  `meta.gallerySocialDescription` keys.
- Hero photo cards keep their translation keys in `data-caption-key`, `data-place-key` and
  `data-description-key`, so captions and screen-reader text follow the active language.
- Gallery photo `alt` text is built from the active album label plus photo number and
  refreshes on language switch; gallery status and activity filter status are localized too.

### Navigation

- The desktop primary navigation (`<nav aria-label="Primary navigation">`) and mobile
  `#mobile-menu` contain **Home** (`/`), **Activities** (`/activities`), **Gallery**
  (`/gallery`) and **Join us** (`/join`). Each page marks its own link with
  `aria-current="page"`.
- The shared footer repeats Home, Activities, Gallery and Join us links, alongside the
  external Facebook page link.
- Keep the desktop/mobile lists and the header/footer markup in sync across all four HTML
  files when editing navigation.
- The language switch and mobile menu toggle sit in `.header-actions` at every breakpoint.
  The brand wordmark hides on very narrow phones (< 360px) so the header row still fits;
  from 768px the primary links replace the menu button.

### Styling

- Design tokens (colors, fonts, radii, spacing, motion) are CSS custom properties at the
  top of `css/main.css` inside `:root`. Change a token there and the whole page follows.
- Repeated UI uses component classes: `.btn`, `.btn-primary`, `.btn-secondary`,
  `.chip-filter`, `.nav-link`, `.footer-link`, `.activity-card`, `.pillar`,
  `.schedule-item`, etc.
- The selected filter chip is styled purely in CSS with
  `.chip-filter[aria-pressed="true"]`; the script only changes `aria-pressed`.
- Core breakpoints are `640px`, `768px`, `1024px` and `1200px`. The phone layout
  lives in a dedicated `@media (max-width: 767px)` block at the end of `css/main.css`
  (64px header, full-bleed photo-background hero with full-width buttons and glass stat
  cards, compact cards/schedule, single-row swipeable gallery filters and two-column photo
  masonry), with a small `320–359px` tweak so filter chips stay paired.
- Icons use the Material Symbols font with `.material-symbols-outlined` plus a size class
  (`.icon-16`, `.icon-18`, `.icon-24`; pillar icons are `.pillar__icon` at 22px).

### JavaScript

`js/i18n.js` and `js/main.js` are classic scripts (IIFEs), loaded in that order with `defer`:

1. **Language switch** (`js/i18n.js`) — applies translations, updates `lang`/`dir`, metadata,
   attributes and the switch button, stores the preference and dispatches `languagechange`.
2. **Hero photos** (`index.html`) — rotates `data-stack-position` on the six cards (top
   photo to the back), keeps `aria-hidden` in sync, runs the `.is-leaving` / `.is-returning`
   animation, and updates the caption, “1 / 6” counter and `#hero-photo-status` live region.
   On phones the same rotation produces a full-background crossfade.
3. **Activity filter** (`activities.html`) — toggles `aria-pressed` on chips, sets `hidden`
   on non-matching cards and writes a status message into `#filter-status`.
4. **Gallery filter** (`gallery.html`) — toggles `aria-pressed` on album chips, hides
   non-matching photo figures, updates `[data-gallery-status]`, refreshes every photo's
   localized `alt` text and applies album deep links from the URL hash.
5. **Join us form** (`join.html`) — validates personal information fields with localized
   inline errors, shows the confirmation panel on success and handles reset/“Submit another
   request”.
6. **Mobile navigation** (all pages) — toggles `#mobile-menu` and swaps the menu/close icon.
   It closes when a link is clicked, on Escape (focus returns to the toggle) and when the
   viewport grows to 768px or wider.

All pages load the same scripts; each initializer returns quietly when its markup is absent,
so `js/main.js` handles landing-page, gallery and join-form features together. Dynamic labels and
announcements in `main.js` read from `window.AapalejI18n` and refresh on `languagechange`
without resetting the active activity/gallery filter, open menu or current hero photo. No
modules or inline scripts are used, so everything also works from a `file://` URL.

## Images

Source photographs live in `Pictures/` (organized by event, plus `landing page hero/` and
`Randoms/`). The pages only load optimized JPEG + WebP derivatives from `images/`:

| Purpose               | Files                                                            | Size (px)             | Aspect              |
| --------------------- | ---------------------------------------------------------------- | --------------------- | ------------------- |
| Hero stack (6 photos) | `images/hero/hero-01…06.jpg` / `.webp`                           | max 1200 long edge    | mixed orientations  |
| Activity cards (6)    | `images/activities/{festival,camp,tonga,planting,spring,championship}.jpg` / `.webp` | 1200 × 900 | 4:3 |
| Gallery (85 photos)   | `images/gallery/<album>/<album>-NN.jpg` / `.webp`                | max 800 long edge     | original            |
| Social preview        | `images/og-image.jpg`                                            | 1200 × 630            | 1.91:1              |
| Header/footer emblem  | `images/logo-emblem.png`                                         | 180 × 180             | 1:1                 |
| Full logo (unused)    | `images/logo.jpg`                                                | 781 × 781             | 1:1                 |

Gallery albums: `festival` (12), `camp` (7), `tonga` (5), `planting` (19), `spring` (10),
`championship` (4) and `moments` (28) from `Randoms/`.

- Each photo is referenced through a `<picture>` with a WebP `<source>` and JPEG fallback.
  To swap a photo, replace both files keeping the same names (or update the `<source>`/`<img>`
  paths together) and keep `width`/`height` in sync with the new dimensions.
- Hero picks in `images/hero/` are ordered by stack position (`hero-01` is the initial top
  photo); activity card crops are 4:3 crops from the matching event folders, and
  `og-image.jpg` is derived from a festival photo.
- Below-the-fold images (all gallery photos and activity cards) use
  `loading="lazy" decoding="async"`. Hero card 1 is eager with `fetchpriority="high"`; the
  remaining hero cards use `loading="lazy"`. Keep `width`/`height` attributes to avoid
  layout shift.
- `favicon.png` (64 px) and `apple-touch-icon.png` (180 px) are in the project root.

**Photo credits:** all photographs are association archive photos optimized for the web.
See [CREDITS.md](CREDITS.md) and the footer photo credits disclosure.

## Deployment

Upload the site files to any static host — GitHub Pages, Netlify, Vercel, Cloudflare Pages,
cPanel or classic web hosting:

```
index.html   activities.html   gallery.html   join.html   css/   js/   images/   favicon.png   apple-touch-icon.png
```

`Pictures/` holds the full-resolution source archive and is not loaded by the site, so it
does not need to be uploaded. All other paths are relative, so the site works from a domain
root or a sub-path.

- No build command or server-side code is required. `vercel.json` provides clean URLs
(`/gallery`, `/join`, …) and cache headers; on GitHub Pages or `file://` use the `.html`
files directly (the page links target clean root URLs, so Vercel is the intended host).
Relative asset URLs keep CSS, JS and images working when the site is served from a domain
root.

- On Vercel: push the repository and import it (no build command, output directory `.`).
- On GitHub Pages: push the repository, then **Settings → Pages → Deploy from a branch**
  (root folder), and change the clean root links if hosting under a sub-path.
- Netlify Drop: drag the project folder into the browser (add clean-URL rewrites if you
  want extensionless links).

### Before going live checklist

- [x] Replace the placeholder stock photos with real association photos and update credits.
- [ ] Confirm photo permissions/attributions for the association archive in `CREDITS.md`.
- [x] Set the production URL in `<link rel="canonical">` and `og:url` on all four pages
      (`https://aapalej-timezrit.vercel.app/…`).
- [x] Make `og:image` / `twitter:image` absolute URLs, add image metadata and add
      Organization JSON-LD to `index.html` (see `README-SEO.md` and `head-snippets.html`).
- [ ] Replace `aapalej-timezrit.vercel.app` with the custom domain everywhere when available
      (see `README-SEO.md` section 5).
- [ ] Confirm the activity names, descriptions and photo counts in the cards and trips
      summary with the association.
- [ ] Connect the Join us form (`join.html`) to a backend or form service endpoint so submitted
      personal information reaches the association (it currently validates and confirms in the
      browser only).
- [ ] Confirm the personal information fields and consent wording on the Join us page with the
      association.

## Accessibility

- Skip-to-content link as the first focusable element; `main` receives focus on activation.
- Landmarks: `header`, `nav` (primary + mobile), `main`, `footer`, with `aria-label`s on
  all pages; the current page link uses `aria-current="page"`.
- Hero photo stack: one overlay button labelled “Show next photo” with
  `aria-describedby` pointing at the `role="status"` photo announcement; non-top photos
  are `aria-hidden`, focus stays on the button while cycling, and the card transitions
  are removed under `prefers-reduced-motion`.
- Activity filters: `aria-pressed`, `aria-controls`, and a visually hidden `role="status"`
  region announcing how many activities are shown.
- Gallery filters (`gallery.html`): `aria-pressed`, `aria-controls`, a visible `role="status"`
  photo count, hidden non-matching figures, and localized descriptive `alt` text on every photo.
- Join us form (`join.html`): labelled fields, visible required markers and helper hints,
  inline `aria-describedby` errors with `aria-invalid` on invalid controls, focus moved to the
  first invalid field on submit, and a focusable `role="status"` confirmation panel.
- Mobile menu: `aria-expanded` / `aria-controls`, closes on link click, Escape (focus
  returns to the toggle) and when resizing to desktop.
- Visible `:focus-visible` outlines on interactive elements, descriptive `alt` text,
  decorative icons hidden from assistive technology, and external links marked for new
  tabs.
- Language switch: localized `aria-label`, labels tagged with their own `lang`/`dir`, 40px
  touch target, and dynamic labels/alt text/status messages that switch live.
- Phone controls: filter chips and hero buttons are at least 40px tall, footer links have
  larger tap areas, the gallery filter row scrolls horizontally with snap points, and the
  active chip/link state is programmatically exposed with `aria-pressed` / `aria-current`.
- Smooth scrolling is disabled for users who prefer reduced motion.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. The CSS uses modern features such as
`aspect-ratio`, `:focus-visible` and `text-wrap: balance/pretty`; older browsers simply
ignore the unsupported enhancements (for example text wrapping hints).

## Credits

See [CREDITS.md](CREDITS.md) for photo, logo, icon and font credits.
