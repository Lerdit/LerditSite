# Build brief — LERDIT website

A complete, copy-paste prompt for building the full LERDIT site. Hand this to a coding agent (Claude Code, Cursor, v0, Bolt, Lovable) or a developer. It locks the design concept, tokens, signature elements, and a page-by-page spec so the whole site stays cohesive.

---

## 0. How to use this prompt

> **Paste everything below the line into your build tool.** It is written as an instruction set. If you already have the home page reference file (`lerdit.html`/`datum-studio.html`), attach it too and say: "Match this exactly and extend it into the full site per the brief."

Keep **every design token, font, and signature element identical across all pages**. The whole point is that a visitor could land on any page and know it's the same studio. Do not invent new colors, new fonts, or new section patterns that aren't described here.

---

# LERDIT — full website build instructions

## 1. The company

**LERDIT** is a software engineering studio. It designs, builds, and runs:

- **Software engineering** — custom platforms, APIs, backend systems
- **Web development** — web apps, marketing sites, commerce
- **Mobile applications** — iOS, Android, cross-platform
- **IT solutions & infrastructure** — cloud, DevOps, observability, 24/7 support
- **Product & design** — UX, design systems, prototyping
- **Data & AI** — pipelines, dashboards, model integration

**Positioning:** a precision engineering studio — the team behind systems companies stake their operations on. Reliable, exacting, calm under load. Based in **Accra**, working worldwide.

**Default tagline / hero line:** `Engineered to hold.`
Alternates to choose from: `Software you can build a business on.` · `Build it once. Build it right.` · `The studio behind systems that don't go down.`

**Voice in one line:** a senior engineer who is confident, plain-spoken, and allergic to buzzwords.

---

## 2. Design concept & signature

The aesthetic is **precision instrument / engineering studio**: monochrome ink-on-paper, hyper-clean, with a single electric accent used only as a *signal*. It should feel like a well-made measuring tool — calm, exact, expensive through restraint rather than decoration.

**Signature elements** (these are what make it memorable — reuse them site-wide):

1. **The terminal.** A dark terminal window that *types commands live* when scrolled into view. It is the hero's centerpiece on the home page and reappears as an accent elsewhere (e.g. the 404 page, service detail pages). Commands use a `lerdit` CLI.
2. **The measurement ruler.** A thin horizontal strip of tick marks with small monospace numbers, sitting directly under the nav on every page. Reinforces the "precision/measurement" identity.
3. **Mono labels everywhere.** Eyebrows, indices, captions, metadata, and data values are all set in monospace with a small leading square marker. This is authentic to engineering and carries the brand.
4. **The single accent (iris/ultramarine).** Used *only* for signals: the trace/prompt color, link underlines on hover, active states, status dots, small markers. Never as a background fill for large areas, never as body text.
5. **Coordinates motif.** Accra's coordinates (`5.6037° N, 0.1870° W`) appear in the wordmark and footer as a quiet brand detail.

**Restraint rule:** spend boldness in one place (the terminal). Everything around it stays quiet — generous whitespace, hairline dividers, no drop shadows except on the terminal, no gradients except the faint hover wash on list rows.

---

## 3. Design tokens (use these exact values)

### Color
```
--paper:        #EFF1F0   /* page background, cool soft white */
--paper-2:      #E7E9E7   /* subtle panel background */
--card:         #FAFBFA   /* card background on light sections */
--ink:          #15171C   /* primary text + dark sections, blue-black */
--ink-2:        #565B63   /* secondary text */
--line:         rgba(21,23,28,0.12)   /* hairline dividers */
--line-2:       rgba(21,23,28,0.22)   /* stronger hairline / ghost button border */
--accent:       #2B27F0   /* electric iris — signal only */
--accent-soft:  rgba(43,39,240,0.10)

/* terminal (dark) */
--term-bg:      #101216
--term-bar:     #15171C
--term-border:  #2A2D34
--term-text:    #C9CCD2
--term-dim:     #7D828B
--term-green:   #3DDC8A   /* success / ✓ */
--term-lilac:   #9B97FF   /* key results */
--term-cmd:     #EEF0F3   /* typed command text */
```
Dark sections (Work, footer accents) use `#15171C`/`#1C1F26` backgrounds with `#9A9FA8` for secondary text and the iris accent for signals.

### Type
Load from Google Fonts: **Bricolage Grotesque** (display), **Hanken Grotesk** (body), **JetBrains Mono** (mono).

```
Display:  "Bricolage Grotesque", weight 600–800, letter-spacing -0.02 to -0.035em, line-height ~0.98
Body:     "Hanken Grotesk", 400–600, line-height 1.5–1.55
Mono:     "JetBrains Mono", 400–500 — eyebrows, labels, data, terminal
```

Type scale (fluid `clamp()`):
```
H1 / page hero:   clamp(48px, 9.5vw, 128px)
Section title:    clamp(30px, 4.5vw, 52px)
Sub-section h3:   clamp(22px, 2.6vw, 30px)
Body large:       clamp(17px, 1.6vw, 20px)
Body:             17px
Eyebrow / mono:   11px, letter-spacing 0.16em, uppercase
```
Eyebrows: monospace, uppercase, preceded by a 6px solid iris square.

### Layout & spacing
```
Max content width:  1240px
Page gutter:        clamp(20px, 5vw, 64px)
Section padding:    clamp(72px, 11vw, 140px) vertical
Hairline borders, border-radius 0 everywhere EXCEPT the terminal (8px)
```

### Breakpoints
```
≤ 900px : grids collapse to fewer columns; capability rows go 2-col; metrics/steps 2-col
≤ 620px : nav links hide behind a "Menu" button; metrics/steps single column
```

---

## 4. Global components

**Header / nav** (sticky, `backdrop-filter: blur(10px)`, hairline bottom border):
- Left: wordmark `LERDIT` in Bricolage 800, with a tiny mono superscript `5.60°N 0.18°W`.
- Right: text links (Capabilities, Work, Studio, Journal) + one solid CTA button `Start a project →`. Links get an iris underline that grows on hover.
- ≤620px: links collapse into a `Menu` button opening a full-screen overlay menu (mono links, large, left-aligned).

**Measurement ruler:** 22px tall strip under the nav, repeating tick marks via `repeating-linear-gradient`, with 3–4 small mono labels (`000`, midpoints, `REF`). Present on every page.

**Buttons:**
- Primary: ink background, paper text, mono 13px; on hover background → iris, arrow nudges right 4px.
- Ghost: transparent, 1px `--line-2` border; on hover border → ink.

**Eyebrow:** mono 11px uppercase + leading iris square.

**Section header pattern:** left = section title (Bricolage), right = a short mono/body note. Bottom-aligned, wraps on mobile.

**Terminal component** (reusable, dark, 8px radius, soft shadow):
- Title bar: left = iris pip + `lerdit — zsh — 80×24`; right = green dot + `connected`.
- Body: monospace. Prompt is `lerdit ~/studio ›` with the `lerdit` and `›` in iris.
- Types the command character-by-character (randomized 32–74ms per keystroke), then reveals output lines with a quick fade, then settles to a blinking iris block cursor.
- Triggers on scroll-into-view (IntersectionObserver, threshold 0.3). Under `prefers-reduced-motion`, render the final state instantly with no typing.

**Footer** (hairline top border):
- Col 1: `LERDIT` wordmark + one-line mono description ("The reference point for serious software. Built in Accra, deployed worldwide.").
- Col 2: Studio links. Col 3: Connect (email, LinkedIn, GitHub). Col 4: Reference (the coordinates + `GMT +0`, in mono).
- Bottom bar: `© 2026 LERDIT — ALL SYSTEMS NOMINAL` left, `v4.2.0` right, both mono 11px.

**Instrument readout card:** light card, hairline border, mono key/value rows; header has a pulsing iris status dot + `All systems nominal` and a `LIVE` tag.

---

## 5. Motion & interaction

- **Scroll reveals:** elements fade up 16px on enter (IntersectionObserver, ~0.7s ease). Staggered naturally by document order.
- **Terminal typing** as described above.
- **Hover micro-interactions:** nav/link underlines grow from left; list rows shift right ~8px and reveal a `→`; capability rows show a 3px iris marker on the left and a faint left-to-right iris wash; button arrows nudge.
- **Keep it disciplined.** No parallax, no cursor-follow blobs, no confetti of effects — extra motion makes it read as AI-generated. The terminal is the one "loud" moment.
- **Respect `prefers-reduced-motion`:** disable all transitions/animations, render all content visible, freeze the cursor.

---

## 6. Accessibility & quality floor

- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`, real headings in order).
- Visible `:focus-visible` outline (2px iris, 3px offset).
- All interactive elements keyboard-reachable; mobile menu trap + escape to close.
- Color contrast AA for body text (don't put body copy in iris or in `--ink-2` at small sizes on busy backgrounds).
- `alt` text on all images; decorative elements `aria-hidden`.
- Responsive and tested down to 360px width.
- Performance: `preconnect` to Google Fonts, `font-display: swap`, lazy-load below-the-fold images, no layout shift.

---

## 7. Copy voice

- **Confident, specific, plain.** Active voice. Sentence case. Say what something does, not how clever it is.
- **Banned words:** "innovative," "cutting-edge," "transforming," "synergy," "seamless," "next-level," "solutions" used as filler, "we leverage."
- **Good:** "Apps that feel native and ship on a predictable cadence." **Bad:** "We leverage cutting-edge mobile technology to deliver seamless experiences."
- Use real-sounding numbers (uptime, response times, project counts) and named (even if fictional) work.
- Errors and empty states get the same care — written in the interface's voice, never apologetic or vague. The 404 is a terminal `command not found`.

---

## 8. Sitemap

```
/                       Home
/capabilities           Capabilities overview (links to detail pages)
/capabilities/[slug]    Service detail (software, web, mobile, infrastructure, product-design, data-ai)
/work                   Selected work index
/work/[slug]            Case study detail
/studio                 About / studio (story, values, team, location)
/process                How we work
/journal                Journal / insights index
/journal/[slug]         Article
/careers                Careers (open roles + culture)
/contact                Start a project / contact
/privacy  /terms        Legal (footer)
/404                    On-brand "command not found"
```
Global header + ruler + footer on every page. (If a blog is out of scope for v1, drop `/journal` and `/careers` — but keep the routes reserved.)

---

## 9. Page-by-page specs

### Home `/`
1. **Hero** — eyebrow (`SOFTWARE ENGINEERING STUDIO — ACCRA · WORLDWIDE`); H1 `Engineered to hold.` (one word italic, lighter weight, for emphasis); sub-paragraph describing the studio; primary CTA `Start a project →` + ghost `See selected work`; an **instrument readout card** beside the copy; then the **terminal** spanning full width below, running:
   - `lerdit status --all` → ✓ web / mobile / infra service counts + uptime, then `all systems nominal · 82ms median response`
   - `lerdit deploy continental-bank --prod` → `building… done in 4.2s`, `1,284 tests passed`, `✓ shipped to production · 0 downtime`
2. **Capabilities** — indexed list `01–06` (the six services), each row: index, name, one-line description, mono tags; hover reveals iris marker + wash.
3. **Selected work** — dark section, editorial list of 4 projects (name / one-line / year / `→`), hover shifts right.
4. **Metrics** — 4-cell panel on dark cells: `99.98% uptime`, `160+ projects`, `8yr in operation`, `82ms median response` (units in iris superscript).
5. **Process** — 4 numbered steps: Calibrate / Draft / Build / Run.
6. **CTA** — bordered box: `Have something to build? Let's find your fixed point.` + email + `Book an intro call →`.

### Capabilities `/capabilities`
- Hero: eyebrow `CAPABILITIES`, title `Everything you need to ship, under one roof.`, short intro.
- The six services as larger cards or full-width rows, each linking to its detail page. Each shows: index, name, 2-sentence description, mono tag list, `Explore →`.
- A reusable CTA box at the bottom.

### Service detail `/capabilities/[slug]`
Template used by all six (software, web, mobile, infrastructure, product-design, data-ai):
- Hero: eyebrow with the service index (e.g. `01 / SOFTWARE ENGINEERING`), title, lede paragraph.
- **What we do** — 3–4 concrete offerings as a mono-indexed list.
- **A terminal accent** themed to the service (e.g. for infrastructure: `lerdit infra check --region all`).
- **How it fits the process** — short, links to `/process`.
- **Relevant work** — 2 case-study cards filtered to this service.
- **Tech we reach for** — mono tag grid (languages, frameworks, platforms).
- CTA box.

### Work index `/work`
- Hero: eyebrow `SELECTED WORK`, title `Things we built that are still running.`
- Filter row (mono pills): All / Web / Mobile / Infrastructure / Data.
- Grid or editorial list of case studies: client, sector, year, one-line outcome, hover `→`. Use 6–8 entries.

### Case study `/work/[slug]`
Template:
- Hero: client name (display), mono meta row (`Sector · Year · Services`), one-line summary.
- **The brief** — 2–3 short paragraphs.
- **What we built** — bullet/indexed list of deliverables.
- **Results** — a metrics panel (same component as home) with 3–4 real numbers.
- A pull-quote from the client (editorial, large).
- **Next project →** link to another case study.
- CTA box.

### Studio `/studio`
- Hero: eyebrow `STUDIO`, title `A small team that builds like it matters.`, intro.
- **Story** — 2–3 paragraphs, editorial width.
- **Values / principles** — 3–4 numbered principles (mono index + display heading + body), tied to the precision theme.
- **Team** — grid of members: name, role (mono), short line. Keep photos optional/monochrome; if none, use mono initials in a bordered tile.
- **Location** — Accra coordinates, a quiet map-tick or coordinate readout (not a big embedded map — keep it on-brand).
- CTA box.

### Process `/process`
- Expand the home process into full sections: Calibrate / Draft / Build / Run.
- Each: large numbered heading, description, what you (the client) see at that phase, typical duration (mono), and a small artifact mock (e.g. a mono checklist or a terminal line).
- A connective ruler/measurement motif running down the page.

### Journal `/journal` + article `/journal/[slug]`
- Index: eyebrow `JOURNAL`, title, list of articles (title, mono date + read time, one-line excerpt, `→`).
- Article: title (display), mono meta (date · author · category), generous reading column (~68ch), pull quotes, code blocks styled like mini-terminals, hairline section dividers. Footer: author bio + `More from the journal`.

### Careers `/careers`
- Hero: `Build things that stay built.`
- Why work here (short), open roles list (mono: role / team / location / type, `Apply →`), and how hiring works (a short numbered process echoing `/process`).

### Contact `/contact`
- Hero: `Let's find your fixed point.`
- A real form (Name, Company, Email, Project type select, Budget range select, Message) — labels in plain language, mono helper text, ink primary submit button. Validate inline; error/empty states in interface voice.
- Beside it: direct email (`hello@lerdit.com`), coordinates, and an instrument readout card showing response SLA (e.g. `replies within 1 business day`).

### 404 `/404`
- Centered terminal running:
  `lerdit open <that-page>` → `error: command not found` → `try one of these:` → list of links (Home, Work, Capabilities, Contact) rendered as mono terminal output.

---

## 10. Tech stack & build notes

**Recommended:** Astro (great for a marketing site + journal, ships almost no JS) **or** Next.js (App Router) + Tailwind if you want React. Plain multi-page HTML/CSS/vanilla-JS is also fine and matches the reference file exactly.

Regardless of stack:
- Put all tokens in `:root` CSS variables (or Tailwind theme config) — never hardcode hex values in components.
- Build the terminal, ruler, nav, footer, button, eyebrow, section-header, metrics, capability-row, work-row, case-study-card, and CTA-box as **reusable components**, then compose pages from them.
- One global stylesheet/theme; no per-page color or font overrides.
- Keep total custom JS minimal: reveals, terminal typing, mobile menu. No heavy animation libraries.
- Ship with the accessibility floor in section 6 met from the start, not bolted on later.

---

## 11. Do / Don't checklist

**Do**
- Reuse the terminal, ruler, and mono labels across pages for cohesion.
- Keep the iris accent rare — it should feel like a signal, not a theme.
- Write specific, confident copy with real numbers and named work.
- Honour reduced-motion, keyboard focus, and mobile down to 360px.

**Don't**
- Don't add new accent colors, new fonts, gradients, or drop shadows (terminal shadow excepted).
- Don't use stock-photo hero images or generic icon grids.
- Don't write buzzword copy or vague "solutions" filler.
- Don't add parallax, cursor effects, or scattered micro-animations — restraint is the look.
- Don't round corners anywhere except the terminal.

---

*End of brief. Build the home page first, get it pixel-matching the reference, then extend the shared components into every other page.*
