# Aapalej Timezrit — website

Single-page website for **Aapalej Timezrit** (Association Algérienne de Plein Air, Loisirs
et Échanges de Jeunes) in Timezrit, Bouira: outdoor activities, creative leisure workshops
and inter-wilaya youth exchanges.

The site is a **zero-dependency static website**: semantic HTML, one hand-written CSS file
and one small classic JavaScript file. There is no framework, no npm install and no build
step. Open `index.html` in a browser or use any static server / VS Code Live Server.

## Tech stack

- **HTML5** — `index.html`
- **Plain CSS** — custom properties, Grid, Flexbox and media queries in `css/main.css`
- **Classic JavaScript** — `js/main.js` loaded with `defer` (no modules, no bundler)
- **Google Fonts** — Plus Jakarta Sans, Inter, JetBrains Mono and Material Symbols

## Getting started

No installation or build command is needed.

| Option                     | How                                                                      |
| -------------------------- | ------------------------------------------------------------------------ |
| Double-click               | Open `index.html` directly in your browser                               |
| VS Code Live Server        | Right-click `index.html` → **Open with Live Server**                     |
| Any static server          | From this folder: `python3 -m http.server 8000` → `http://localhost:8000` |

All asset paths are relative (`css/…`, `js/…`, `images/…`, `favicon.png`), so the folder
can be renamed, moved or hosted at a domain root or in a sub-folder without changes.

## Project structure

```
.
├── index.html                  # The page: semantic markup and all content
├── css/
│   └── main.css                # Design tokens, base styles, layout and components
├── js/
│   └── main.js                 # Activity filter + accessible mobile menu
├── images/                     # Photos (JPEG + WebP pairs), logo, social preview
├── favicon.png                 # Browser tab icon (64 × 64)
├── apple-touch-icon.png        # iOS home-screen icon (180 × 180)
├── CREDITS.md                  # Photo licenses and attribution
├── README.md
└── .editorconfig / .gitignore
```

## Editing content

All copy lives in `index.html`. Each band is marked with a comment: header, hero,
activities, exchanges, field gallery, footer.

### Hero photo stack

- The hero picture is a pile of four photos in `<div class="photo-stack" data-photo-stack>`.
  Each photo is a `<span class="photo-stack__card" data-photo-card>` containing a normal
  `<picture>` (WebP + JPEG fallback) and carrying:
  - `data-caption` and `data-place` — update the caption line under the stack;
  - `data-description` — read by screen readers via the live `#hero-photo-status` region.
- Clicking the stack (or pressing Enter/Space on its overlay button `[data-photo-next]`)
  sends the top photo to the back of the pile; the next photo comes forward. It loops
  forever through all cards, and a quick second click during the animation is queued once.
- Card angles, offsets and depth live in `css/main.css` under
  `.photo-stack__card[data-stack-position="0…3"]`. Copy a card block to add another photo
  (then add a matching `data-stack-position="4"` rule) or remove one; the counter, caption
  and status follow the markup automatically.
- The transition is layered: the new top card eases forward (`560ms`), the outgoing card
  flicks out to the right with `.is-leaving`, then is parked at the back with
  `.is-returning` and fades into the pile. The caption and counter get small
  `.is-swapping` / `.is-updating` animations, and the refresh icon turns once per click.
  All of these are disabled under `prefers-reduced-motion: reduce` (the photo swaps
  instantly). `.hero` uses `overflow-x: clip` so the fly-out never adds a horizontal
  scrollbar.

### Activities and filters

- Each card is `<article class="activity-card" data-category="outdoor">`.
- Each filter chip is `<button class="chip-filter" data-filter="outdoor" aria-pressed="false" aria-controls="activity-grid">`.
- Matching is by value: the labels **All activities**, **Outdoor & Plein Air**,
  **Leisure & Culture** and **Youth Exchanges** map to `all`, `outdoor`, `leisure` and
  `exchange`.
- To add a card, copy an `<article>`, change `data-category` to one of the existing values
  and edit its text and image. The counter (“Showing X of Y activities.”) and empty/hidden
  states update automatically.
- To add a new category: add a chip with the new `data-filter` value, give matching cards
  `data-category="<value>"`, and add its tag/hover colors in `css/main.css`.
- Calls to action such as **Reserve spot** / **Apply now** currently link to `#exchanges`.
  Point them to a form, email address or registration page when available.

### Navigation

- Desktop links are in `<nav aria-label="Primary navigation">`.
- Mobile links are in `#mobile-menu` — keep both lists in sync when adding a link.

### Styling

- Design tokens (colors, fonts, radii, spacing, motion) are CSS custom properties at the
  top of `css/main.css` inside `:root`. Change a token there and the whole page follows.
- Repeated UI uses component classes: `.btn`, `.btn-primary`, `.btn-secondary`,
  `.chip-filter`, `.nav-link`, `.footer-link`, `.activity-card`, `.pillar`,
  `.schedule-item`, etc.
- The selected filter chip is styled purely in CSS with
  `.chip-filter[aria-pressed="true"]`; the script only changes `aria-pressed`.
- Responsive breakpoints match the original design: `640px` (`sm`), `768px` (`md`),
  `1024px` (`lg`). Mobile-first base styles; larger screens add overrides in
  `@media (min-width: …)` blocks.
- Icons use the Material Symbols font with `.material-symbols-outlined` plus a size class
  (`.icon-16`, `.icon-18`, `.icon-24`; pillar icons are `.pillar__icon` at 22px).

### JavaScript

`js/main.js` is a single classic script (IIFE) with three small features:

1. **Hero photo stack** — rotates `data-stack-position` on the stack cards (top photo to
   the back), keeps `aria-hidden` in sync, runs the `.is-leaving` / `.is-returning` flight
   and updates the caption, “1 / 4” counter and `#hero-photo-status` live region.
2. **Activity filter** — toggles `aria-pressed` on chips, sets `hidden` on non-matching
   cards and writes a status message into `#filter-status`.
3. **Mobile navigation** — toggles `#mobile-menu` and swaps the menu/close icon. It closes
   when a link is clicked, on Escape (focus returns to the toggle) and when the viewport
   grows to 768px or wider.

No modules or inline scripts are used, so everything also works from a `file://` URL.

## Images

All image files live in `images/` and are referenced as `images/…`.

| Purpose               | Files                                      | Size (px)   | Aspect |
| --------------------- | ------------------------------------------ | ----------- | ------ |
| Hero stack (top)      | `hero-djurdjura.jpg` / `.webp`             | 1600 × 1000 | 16:10  |
| Activity cards        | `activity-trekking.jpg` / `.webp`          | 1200 × 900  | 4:3    |
|                       | `activity-workshop.jpg` / `.webp`          | 1200 × 900  | 4:3    |
|                       | `activity-exchange.jpg` / `.webp`          | 1200 × 900  | 4:3    |
| Gallery (wide)        | `gallery-coast.jpg` / `.webp`              | 1600 × 900  | 16:9   |
| Gallery (narrow)      | `gallery-spring.jpg` / `.webp`             | 1200 × 900  | 4:3    |
| Social preview        | `og-image.jpg`                             | 1200 × 630  | 1.91:1 |
| Header/footer emblem  | `logo-emblem.png`                          | 180 × 180   | 1:1    |
| Full logo (unused)    | `logo.jpg`                                 | 781 × 781   | 1:1    |

- Each photo is referenced through a `<picture>` with a WebP `<source>` and a JPEG
  fallback. To swap a photo, replace both files keeping the same names (or update the
  `<source>`/`<img>` paths together).
- The hero stack also reuses `gallery-spring`, `activity-trekking` and `gallery-coast` for
  its other three cards (same files as the activity cards and gallery).
- Below-the-fold images use `loading="lazy" decoding="async"`. All four hero stack photos
  are eager so every card is ready before the first click; the top one also uses
  `fetchpriority="high"`. Keep `width`/`height` attributes and matching aspect ratios to
  avoid layout shift.
- `favicon.png` (64 px) and `apple-touch-icon.png` (180 px) are in the project root.

**Photo licensing:** current photos are free-licensed Wikimedia Commons placeholders
(CC BY-SA). See [CREDITS.md](CREDITS.md). The same attribution appears on the page under
**Photo credits & licenses** in the footer. When real association photos are available,
replace the files and update or remove that credits block and `CREDITS.md`.

## Deployment

Upload the site files to any static host — GitHub Pages, Netlify, Vercel, Cloudflare Pages,
cPanel or classic web hosting:

```
index.html   css/   js/   images/   favicon.png   apple-touch-icon.png
```

- No build command, publish directory or server-side routing/redirects are required.
- Relative URLs mean the site works from a domain root or a sub-path such as
  `username.github.io/repo-name/` without configuration.
- On GitHub Pages: push the repository, then **Settings → Pages → Deploy from a branch**
  (root folder). Netlify Drop: drag the project folder into the browser.

### Before going live checklist

- [ ] Replace the placeholder stock photos with real association photos and update credits.
- [ ] Set the production URL in `<link rel="canonical">` (commented out in `index.html`).
- [ ] Make `og:image` / `twitter:image` absolute URLs and add `og:url` (Open Graph requires
      absolute URLs; see the TODO comments in `index.html`).
- [ ] Verify dates, spots and registration details in the activity cards and schedule.
- [ ] Point the activity CTAs to your real registration/contact channel.

## Accessibility

- Skip-to-content link as the first focusable element; `main` receives focus on activation.
- Landmarks: `header`, `nav` (primary + mobile), `main`, `footer`, with `aria-label`s.
- Hero photo stack: one overlay button labelled “Show next photo” with
  `aria-describedby` pointing at the `role="status"` photo announcement; non-top photos
  are `aria-hidden`, focus stays on the button while cycling, and the card transitions
  are removed under `prefers-reduced-motion`.
- Activity filters: `aria-pressed`, `aria-controls`, and a visually hidden `role="status"`
  region announcing how many activities are shown.
- Mobile menu: `aria-expanded` / `aria-controls`, closes on link click, Escape (focus
  returns to the toggle) and when resizing to desktop.
- Visible `:focus-visible` outlines on interactive elements, descriptive `alt` text,
  decorative icons hidden from assistive technology, and external links marked for new
  tabs.
- Smooth scrolling is disabled for users who prefer reduced motion.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. The CSS uses modern features such as
`aspect-ratio`, `:focus-visible` and `text-wrap: balance/pretty`; older browsers simply
ignore the unsupported enhancements (for example text wrapping hints).

## Credits

See [CREDITS.md](CREDITS.md) for photo, logo, icon and font credits.
