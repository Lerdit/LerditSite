# BUILD-NOTES — LERDIT

Running log of stack decisions, component names, and choices made so later stages stay consistent.

---

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | React 18 + Vite 6 | Fast HMR, clean component model for reusable pieces (Terminal, Ruler, etc.) |
| Routing | React Router DOM v6 (`createBrowserRouter`) | Standard SPA routing; all pages share one `Layout` wrapper |
| Styling | Plain CSS custom properties — single `global.css` | One token source, zero preprocessor overhead, matches reference HTML directly |
| SSG | Not yet — will add `vite-plugin-ssg` before production deploy | Needed for SEO on a marketing site |

**No Tailwind.** Token-first plain CSS keeps class names identical to the reference HTML and avoids a utility-class layer on top of an already-precise design.

---

## Design token source of truth

**`src/styles/global.css` — the `:root` block.**
Never redefine colors, fonts, or type scale outside this file.

### Dark theme token palette (Stage A, v2)

| Token | Value | Role |
|---|---|---|
| `--paper` | `#0B0D11` | Page background, deepest layer |
| `--paper-2` | `#121519` | Alt section / raised panel |
| `--card` | `#14171C` | Card surface |
| `--surface-2` | `#1A1E24` | Hover / higher elevation |
| `--ink` | `#E9EBEE` | Primary text (soft white) |
| `--ink-2` | `#9197A0` | Secondary text |
| `--line` | `rgba(255,255,255,0.10)` | Hairline dividers |
| `--line-2` | `rgba(255,255,255,0.18)` | Stronger borders |
| `--accent` | `#5D5AFF` | Electric iris — brightened for dark |
| `--accent-soft` | `rgba(93,90,255,0.14)` | Iris wash |

Old `--dark-surface` / `--dark-ink-2` tokens **removed** — superseded by the page being dark.
Terminal tokens unchanged (`--term-*`).

Fonts loaded via `<link>` in `index.html` (not `@import` in CSS) to avoid render-blocking.

---

## Component registry

| Component | File | Stage added | Notes |
|---|---|---|---|
| `Layout` | `src/components/Layout.jsx` | 1 | Wraps Nav → Ruler → `<main><Outlet /></main>` → Footer |
| `Nav` | `src/components/Nav.jsx` | 1 | Sticky header; mobile menu overlay via React state + Escape key handler; body scroll lock when open |
| `Ruler` | `src/components/Ruler.jsx` | 1 | 22px tick strip, `aria-hidden="true"` |
| `Footer` | `src/components/Footer.jsx` | 1 | 4-col grid + hairline bottom bar |
| `Terminal` | `src/components/Terminal.jsx` | 2 | Reusable dark terminal; receives `program` + `cliName` props; IntersectionObserver triggers typing at threshold 0.3; `cancelledRef` guards async loop on unmount; static render under `prefers-reduced-motion` |
| `CtaBox`          | `src/components/CtaBox.jsx`       | 5 | Reusable CTA section; accepts `eyebrow`, `heading`, `email`, `ctaLabel`, `ctaTo` props; defaults to the standard LERDIT CTA copy |
| `CapabilityDetail`| `src/pages/CapabilityDetail.jsx`  | 6 | Template for all 6 service slugs; reads `useParams().slug`, looks up `SERVICE_DETAILS`, redirects to `/capabilities` on unknown slug |
| `Work`            | `src/pages/Work.jsx`              | 7 | Work index with `useState` filter pills (All / Web / Mobile / Infrastructure / Data & AI); filters `WORK` array by `services[]` membership; `.work-list--light` variant |
| `CaseStudy`       | `src/pages/CaseStudy.jsx`         | 7 | Case study template; reads `useParams().slug`, looks up `WORK`, redirects to `/work` on unknown slug; sections: brief, what-we-built, results metrics, pull-quote, next-project nav |

## Hooks

| Hook | File | Stage added | Notes |
|---|---|---|---|
| `useScrollReveal` | `src/hooks/useScrollReveal.js` | 2 | `useLayoutEffect` adds `reveal-ready` to body before paint; `useEffect` sets up IntersectionObserver on all `.rv` elements; cleanup removes class + disconnects observer on unmount |

---

## Routing table

| Route | Page component | Stage |
|---|---|---|
| `/` | `src/pages/Home.jsx` | 1 (placeholder) → 2-4 (built out) |
| `/capabilities` | `src/pages/Capabilities.jsx` | 5 |
| `/capabilities/:slug` | `src/pages/CapabilityDetail.jsx` | 6 |
| `/work` | `src/pages/Work.jsx` | 7 |
| `/work/:slug` | `src/pages/CaseStudy.jsx` | 7 |
| `/studio` | `src/pages/Studio.jsx` | 8 |
| `/process` | `src/pages/Process.jsx` | 8 |
| `/journal` | `src/pages/Journal.jsx` | 10 |
| `/journal/:slug` | `src/pages/Article.jsx` | 10 |
| `/contact` | `src/pages/Contact.jsx` | 9 |
| `/careers` | `src/pages/Careers.jsx` | 10 |
| `*` | `src/pages/NotFound.jsx` | 9 |

---

## Naming conventions

- **Pages:** `src/pages/PageName.jsx`
- **Shared components:** `src/components/ComponentName.jsx`
- **CSS classes:** kebab-case, matching the reference HTML exactly (`.eyebrow`, `.btn-primary`, `.sec-head`, etc.)
- **CSS variables:** match the brief exactly (`--paper`, `--accent`, `--term-green`, etc.)

---

## Key decisions

- **Fonts in `index.html`** as `<link>` tags (not CSS `@import`) — avoids render blocking.
- **Mobile menu** is a React state overlay (not a checkbox hack) for proper accessibility: Escape key, `aria-modal`, `role="dialog"`, body scroll lock.
- **`.nav-cta::after { display: none }`** suppresses the underline pseudo-element from `.nav-links a::after` on the CTA button.
- **CSS class names match reference HTML** so visual diffs against the reference stay minimal.
- **No SSR in Stage 1** — plain Vite SPA. Will add `vite-plugin-ssg` before production for SEO.

---

## Stage log

| Stage | Status | What was built |
|---|---|---|
| 1 | ✓ done | Scaffold, tokens, Layout, Nav, Ruler, Footer, placeholder Home |
| 2 | ✓ done | Hero — eyebrow, H1 "Engineered to hold.", sub-copy, CTAs, readout card, animated Terminal |
| 3 | ✓ done | Capabilities indexed list (01–06, hover marker + iris wash) + Selected Work dark section (4 projects, hover shift) |
| 4 | ✓ done | Metrics panel (dark cells, iris unit superscripts) + Process 4-step grid + CTA box — home page complete |
| 5  | ✓ done  | `/capabilities` page + `CtaBox` component + `src/data/capabilities.js` shared data + `page-hero` / `cap-explore` CSS patterns |
| 6  | ✓ done  | `/capabilities/:slug` detail template — 6 services, each with terminal accent, what-we-do list, process note, work cards, tech tags |
| 7  | ✓ done  | `/work` index (filter pills, light work-list) + `/work/:slug` case study template (brief, what-we-built, results, pull-quote, next-project nav) + `src/data/work.js` (6 projects) + Home WORK sourced from data file |
| 8  | ✓ done  | `/studio` (story, values, team grid, location readout) + `/process` (4 expanded phases with mini terminal artifacts + client checklist) |
| 9  | ✓ done  | `/contact` (controlled form + inline validation + SLA readout card + success terminal state) + `/404` (animated terminal "command not found" with step-reveal and clickable link list) |
| 10 | ✓ done  | `/journal` index + `/journal/:slug` article template (block renderer: p/h2/quote/code) + `/careers` + `usePageTitle` on all pages + `ScrollToTop` on route change + Ruler uncommented + coord superscript restored in Nav + Footer Journal/Careers links |
| Stage A (dark theme) | ✓ done | Premium dark token system; noise texture; iris hero glow; terminal glow shadow; unified `--ink`/`--card`/`--accent` tokens replacing all hardcoded values |
| Stage B (imagery) | ✓ done | 6 SVG placeholder covers in `public/work/`; `.project-cover` + `.cs-cover` CSS with grayscale+iris overlay duotone; Work.jsx card grid; CaseStudy.jsx cover; prefers-reduced-motion guards |
| Stage C (service icons) | ✓ done | 6 original inline SVG icons in `src/data/serviceIcons.jsx`; `ServiceIcon` component; `.svc-icon` / `.svc-icon--lg` tile CSS; applied to Capabilities, CapabilityDetail, and Home cap lists |
| Round 2 Stage A (radius) | ✓ done | `--radius-sm/md/lg` tokens in `:root`; applied to all buttons, tags, pills, inputs, cards, grids, image frames, terminals, CTA box via `global.css` only — no inline styles |
| Round 2 Stage B (stock photos) | ✓ done | Real Unsplash photos replacing SVG placeholders; `cover` + `coverAlt` fields added to `work.js`; Work.jsx + CaseStudy.jsx updated |

---

## Radius token scale

| Token | Value | Applied to |
|---|---|---|
| `--radius-sm` | `8px` | `.btn-primary`, `.btn-ghost`, `.nav-cta`, `.tag`, `.filter-pill`, `.form-control` |
| `--radius-md` | `14px` | `.readout`, `.metrics`, `.steps`, `.work-grid`, `.project-cover`, `.cs-cover`, `.svc-icon` |
| `--radius-lg` | `20px` | `.terminal`, `.pp-artifact`, `.ab-code`, `.contact-success`, `.notfound-terminal`, `.cta-box` |

Grid wrappers (`.metrics`, `.steps`, `.work-grid`) get `overflow: hidden` so corner cells are clipped by the container radius. `.wg-card .project-cover` overrides to `border-radius: 0` — the work grid handles corner rounding.

---

## Stock photo URLs (Unsplash, stable CDN IDs)

All images free under the Unsplash License. Update `cover` in `src/data/work.js` with real client screenshots when available.

| Project | Photo description | CDN ID |
|---|---|---|
| Kessler Logistics | Shipping containers at international freight port | `photo-1773126378915-793b5c48fb38` |
| Halo Health | Clinician at laptop with stethoscope | `photo-1576091160550-2173dba999ef` |
| Continental Bank | Glass office tower, low-angle architecture | `photo-1565286303808-110e5d041968` |
| Mara Retail | Retail boutique interior with clothing displays | `photo-1777136977034-71cbc026c9b1` |
| Ama Foods | Red chili peppers in glass bowl — pantry spices | `photo-1625921133217-8d978f7872b8` |
| Veridian Capital | Monitor showing financial charts and market data | `photo-1560221328-12fe60f83ab8` |
