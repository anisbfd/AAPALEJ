# Aapalej Timezrit — website

Single-page website for **Aapalej Timezrit** (Association Algérienne de Plein Air, Loisirs
et Échanges de Jeunes) in Timezrit, Bouira: outdoor activities, creative leisure workshops
and inter-wilaya youth exchanges.

The site was reorganised from a single AI-generated `index.html` into a standard, buildable
front-end project. The visual design and content are unchanged.

## Tech stack

- [Vite 8](https://vite.dev/) — dev server and production build
- [Tailwind CSS 4](https://tailwindcss.com/) via `@tailwindcss/vite` — no PostCSS config needed
- Vanilla JavaScript ES modules — no framework
- Google Fonts (Plus Jakarta Sans, Inter, JetBrains Mono, Material Symbols)

## Requirements

- Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8)
- npm

## Getting started

```bash
npm install
npm run dev      # start the dev server with live reload
npm run build    # production build → dist/
npm run preview  # serve the production build locally
```

| Script            | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Vite dev server with HMR at `http://localhost:5173` |
| `npm run build`   | Optimised static site in `dist/`                    |
| `npm run preview` | Serves `dist/` locally for a final check            |

## Project structure

```
.
├── index.html                     # The page: semantic markup and content
├── src/
│   ├── css/
│   │   └── main.css               # Tailwind import, design tokens, base styles, components
│   └── js/
│       ├── main.js                # Entry point (imports CSS, starts modules)
│       └── modules/
│           ├── activity-filter.js # Filter chips ↔ activity cards
│           └── mobile-nav.js      # Accessible mobile menu disclosure
├── public/                        # Copied verbatim to dist/ (referenced as /…)
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   └── images/                    # Photos (JPEG + WebP pairs), logo, social preview
├── dist/                          # Build output (generated, git-ignored)
├── CREDITS.md                     # Photo licenses and attribution
├── vite.config.js
├── package.json
└── .editorconfig / .gitignore
```

## Editing content

All copy lives in `index.html`. Each band is marked with a comment:
header, hero, activities, exchanges, gallery, footer.

### Activities and filters

- Each card has `class="activity-card"` and `data-category="outdoor|leisure|exchange"`.
- Each filter chip has `data-filter="all|outdoor|leisure|exchange"` and `aria-pressed`.
- Categories are matched by value, so adding a card or a chip only requires using the same
  `data-category` / `data-filter` value. The live status message (“Showing X of Y
  activities.”) updates automatically.
- Calls to action such as **Reserve spot** / **Apply now** currently link to `#exchanges`
  like the original page. Point them to a form, email or registration page when available.

### Navigation

- Desktop navigation lives in `<nav aria-label="Primary navigation">`.
- Mobile navigation is a separate panel (`#mobile-menu`) — keep both link lists in sync.

### Styling

- Design tokens are defined once in `src/css/main.css` inside `@theme` (colors, type
  scale, spacing, radii, easing). Change a token there and every utility follows.
- Repeated UI is extracted into component classes in `@layer components`: `.btn`,
  `.btn-primary`, `.btn-secondary`, `.chip-filter`, `.nav-link`, `.footer-link`.
- The selected filter chip is styled purely with CSS via
  `.chip-filter[aria-pressed="true"]`; the JS only toggles `aria-pressed`.
- Custom motion utilities `duration-state-change` / `duration-surface-enter` mirror the
  original 120 ms / 220 ms tokens.

## Images

Files in `public/images/` are served from `/images/…` and optimised by hand for the web.

| Purpose             | Files                                    | Size (px)  | Aspect |
| ------------------- | ---------------------------------------- | ---------- | ------ |
| Hero                | `hero-djurdjura.jpg` / `.webp`           | 1600 × 1000 | 16:10  |
| Activity cards      | `activity-trekking.*`                    | 1200 × 900  | 4:3    |
|                     | `activity-workshop.*`                    | 1200 × 900  | 4:3    |
|                     | `activity-exchange.*`                    | 1200 × 900  | 4:3    |
| Gallery (wide)      | `gallery-coast.*`                        | 1600 × 900  | 16:9   |
| Gallery (narrow)    | `gallery-spring.*`                       | 1200 × 900  | 4:3    |
| Social preview      | `og-image.jpg`                           | 1200 × 630  | 1.91:1 |
| Brand mark          | `logo-emblem.png` (header/footer mark)   | 180 × 180   | 1:1    |
| Full logo           | `logo.jpg`                               | 781 × 781   | 1:1    |

- Each photo is referenced through a `<picture>` element with a WebP `<source>` and a JPEG
  fallback. Replace both files, keeping the same names, to swap a photo.
- Below-the-fold images use `loading="lazy" decoding="async"`; the hero image is eager and
  uses `fetchpriority="high"`. All images declare `width`/`height` to avoid layout shift.
- `public/favicon.png` (64 px) and `public/apple-touch-icon.png` (180 px) are generated
  from the logo emblem.

**Photo licensing:** current photos are free-licensed Wikimedia Commons placeholders
(CC BY-SA). See [CREDITS.md](CREDITS.md). The attribution is also shown on the page under
**Photo credits & licenses** in the footer. When real association photos are available,
replace the files and update/remove that credits block and `CREDITS.md`.

## Deployment

`npm run build` produces a fully static site in `dist/` that can be hosted anywhere
(Netlify, Vercel, GitHub Pages, Cloudflare Pages, classic hosting).

- `vite.config.js` sets `base: './'`, so the build uses relative asset URLs and works from
  a domain root or a sub-path (e.g. `username.github.io/repo-name/`) without changes.
- Build command: `npm run build` · Publish directory: `dist`
- No server-side routing or redirects are needed.

### Before going live checklist

- [ ] Replace the placeholder stock photos with real association photos and update credits.
- [ ] Set the production URL in `<link rel="canonical">` (commented out in `index.html`).
- [ ] Make `og:image` / `twitter:image` absolute URLs and add `og:url` (Open Graph requires
      absolute URLs; see the TODO comments in `index.html`).
- [ ] Verify dates, spots and registration details in the activity cards and schedule.
- [ ] Point the activity CTAs to your real registration/contact channel.

## Accessibility

- Skip-to-content link as the first focusable element.
- Landmarks: `header`, `nav` (primary + mobile), `main`, `footer`, with `aria-label`s.
- Activity filters: `aria-pressed`, `aria-controls`, and a visually hidden `role="status"`
  region announcing how many activities are shown.
- Mobile menu: `aria-expanded` / `aria-controls`, closes on link click, Escape (focus
  returns to the toggle) and when resizing to desktop.
- Visible `:focus-visible` outlines on all interactive elements, descriptive `alt` text,
  decorative icons hidden from assistive tech, and external links marked for new tabs.
- Smooth scrolling is disabled for users who prefer reduced motion.

## Credits

See [CREDITS.md](CREDITS.md) for photo, logo and font credits.
