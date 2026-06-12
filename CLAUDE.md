# Portfolio Homepage — Claude Code Prompt
## For: Naphat Phoruang (Guide) — ICT Student, Mahidol University

---

## Context & Goal

Build a **single-page portfolio website** for Naphat Phoruang, a 2nd-year ICT student at Mahidol University (GPA 3.91) who is a Full Stack Developer + UX/UI Designer looking for an internship in June–August 2026. The site should feel like it was crafted by a human designer who cares deeply about detail — not generated. It should be warm, approachable, modern, and full of thoughtful micro-interactions. Think Josh W. Comeau meets a Southeast Asian creative studio.

**Tech stack:** React (Vite), Tailwind CSS v4, Framer Motion, Google Fonts

---

## Design System

### Typography
- **Display / Heading:** `Fraunces` (Google Fonts, variable, weights 300–900) — an optical-size serif with personality; use for hero name and section titles
- **Body / UI:** `Plus Jakarta Sans` (Google Fonts, weights 300–700) — warm, rounded, excellent readability
- Both loaded via `@import` in CSS or `<link>` in index.html

### Color Palette
```
--bg:          #F7F4EF   /* warm off-white, not pure white */
--bg-card:     #FFFFFF
--ink:         #1A1714   /* warm near-black, not pure black */
--ink-muted:   #6B6560   /* warm gray for secondary text */
--ink-faint:   #C4BFB8   /* for dividers, labels */
--accent:      #D4622A   /* terracotta / burnt orange — main CTA accent */
--accent-soft: #F0DDD4   /* soft tint for hover states and chips */
--surface:     #EDEAE4   /* slightly darker warm surface for cards */
```

### Spacing & Shape
- Border radius: `--radius-sm: 10px`, `--radius-md: 18px`, `--radius-lg: 28px`, `--radius-pill: 9999px`
- No sharp corners anywhere. Everything rounded.
- Cards: `background: white`, subtle `box-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.04)`, border-radius lg
- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px

---

## Interactions & Animation Philosophy

**Rule:** Every animation must have a purpose. No spinning loaders, no parallax that causes scroll jank, no full-screen takeovers. Motion should feel like the natural behavior of physical objects — ease-out for entrances, ease-in-out for transforms.

**Respect `prefers-reduced-motion`:** Wrap all Framer Motion animations with:
```js
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
// pass to variants as: transition: prefersReduced ? { duration: 0 } : { ... }
```

### Custom Cursor (Desktop Only)
- Hide the default cursor on desktop (`cursor: none` on `body` for `pointer` devices only, use `@media (pointer: fine)`)
- Two-layer cursor: a 7px filled dot that follows instantly, and a 36px hollow ring that follows with ~10% lerp lag (`requestAnimationFrame` loop)
- **Cursor morphs on hover:**
  - Default: dot + ring (warm near-black)
  - Hover on **project card** → ring expands to 72px, color fills to `--accent`, inner dot disappears, text "Open →" appears in center at 11px
  - Hover on **email/link** → ring shrinks to 20px, fills solid, like a click indicator
  - Hover on **nav items** → ring squishes horizontally (scaleX 1.6, scaleY 0.6)
  - All transitions: 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) (spring-like overshoot)
- On mobile/touch: show normal cursor, hide the custom layers entirely

### Magnetic Buttons
- The main CTA button and nav "contact" link should have a **magnetic pull effect**
- On `mousemove` within a 80px radius: translate the element toward the cursor by `(distance / 80) * 12px` on both axes
- On `mouseleave`: spring back with Framer Motion `animate({ x: 0, y: 0 })`

### Scroll-Driven Text Reveal (Hero Paragraph)
- Inspired by the attached doc: each character in the about paragraph renders as its own `<span>`
- Use Framer Motion `useScroll` + `useTransform` to map scroll progress → character opacity
- Characters go from `0.15` opacity (dim) → `1.0` (full) as the section scrolls into view
- Start reveal slightly before each character's position in the string

### Card Hover — 3D Tilt
- Project cards: on `mousemove`, apply `rotateX` and `rotateY` (max ±8deg) based on cursor position within card
- Use `perspective: 1000px` on the card container
- Smooth reset on `mouseleave`
- A subtle `radial-gradient` "glare" follows the cursor inside the card (white, 20% opacity max)

### Staggered Entrance (Intersection Observer)
- Sections and their children animate in when they enter the viewport
- Use Framer Motion `staggerChildren: 0.08` on container variants
- Items: `y: 24 → 0`, `opacity: 0 → 1`, `duration: 0.55`, `ease: [0.25, 0.46, 0.45, 0.94]`
- Trigger once only (`viewport: { once: true, margin: "-80px" }`)

### Scroll Progress Bar
- Thin 2px bar at the very top of the viewport, fixed, `background: --accent`
- Driven by `useScroll` from Framer Motion `scaleX` on a full-width div with `transform-origin: left`

### Section Transition — Clip Path Reveal
- When each major section enters the viewport, its content reveals with `clipPath: 'inset(0 0 100% 0)' → 'inset(0 0 0% 0)'`
- Duration: 0.7s, ease: `[0.76, 0, 0.24, 1]`

---

## Page Structure

### 1. `<Navbar />`

**Desktop:**
- Floating pill, centered, fixed at top (`top: 24px`)
- `background: rgba(247, 244, 239, 0.85)`, `backdrop-filter: blur(12px)`, border: `1px solid rgba(0,0,0,0.08)`
- Border-radius: pill
- Contents: Logo text left (`"GUIDE"` in Fraunces italic, 16px) · nav links center (Plus Jakarta Sans, 13px, uppercase, tracking-wide) · "Available" badge right (green dot + text, pill shape, `background: #E6F4EC`, `color: #1A7A3C`, 12px)
- Active nav item: sliding background pill (`background: --accent-soft`, border-radius pill), animated with `layoutId="nav-pill"` in Framer Motion
- On scroll past 80px: add `box-shadow: 0 4px 24px rgba(0,0,0,0.08)`

**Mobile:** hamburger → full-screen overlay morph (see Menu below)

### 2. `<Hero />`

Layout: full viewport height, flex, centered vertically, `padding: 0 5%`

Left column (60%):
- Eyebrow: small pill chip — `"ICT · Mahidol University · 2026 Internship"` — `background: --accent-soft`, `color: --accent`, `font-size: 12px`, pill shape, entrance animation delay 0
- Name in two lines, Fraunces, `font-size: clamp(56px, 8vw, 112px)`, `font-weight: 800`, `line-height: 0.92`, `letter-spacing: -0.03em`, `color: --ink`
  - Line 1: `"Naphat"`
  - Line 2: `"Phoruang"` — with a thin hand-drawn underline SVG beneath (draw it in code as an SVG `<path>` with a stroke-dasharray animation that draws in on load, 0.8s delay, color `--accent`, stroke-width 3, slightly wavy)
- Role tagline: `"Full Stack Developer & UX/UI Designer"` — Plus Jakarta Sans, 18px, `color: --ink-muted`, margin-top 20px, entrance delay 0.2s
- Short hook line: `"I build things that feel alive — from the database to the pixel."` — 15px, `color: --ink-muted`, max-width 400px, margin-top 12px, entrance delay 0.3s
- CTA row (margin-top 40px, flex gap-3):
  - Primary button: `"View my work"` — pill, `background: --ink`, `color: white`, padding 14px 28px, 14px font, magnetic effect, hover: `background: --accent`, transition 0.2s
  - Secondary button: `"Get in touch"` — pill, `border: 1.5px solid --ink-faint`, `color: --ink`, padding 14px 28px, hover: border-color `--ink`, transition 0.2s
- Social row (margin-top 24px, flex gap-4): GitHub and LinkedIn as icon + text links, 13px, `color: --ink-muted`, hover: `color: --accent`

Right column (40%):
- A large rounded rectangle (`border-radius: 28px`), `background: --surface`, aspect-ratio 4/5, overflow hidden
- Inside: abstract decorative composition made **entirely in CSS/SVG** (no external images needed):
  - A large circle, `background: --accent-soft`, positioned bottom-right, partially clipped
  - A smaller filled circle, `background: --accent`, top-left area, 60px diameter
  - The text `"GPA 3.91"` in Fraunces 800, 48px, `color: --ink`, centered
  - Below it: `"Top of class"` in Plus Jakarta Sans, 13px, `color: --ink-muted`
  - A subtle grid of tiny dots (SVG pattern) over the whole card
  - On hover: the accent circle slowly expands (scale 1 → 1.1, duration 0.6s)
- Float the card slightly (subtle CSS `animation: float 6s ease-in-out infinite`, `translateY -8px → 8px`)

### 3. `<About />` — (based on the attached reference doc, adapted)

- Same scroll-driven character-by-character text reveal as described in the reference doc
- Text: `"Hi — I'm Guide. A second-year student at Mahidol University who builds full-stack products and designs experiences people actually enjoy using. I've shipped real apps, led teams with Agile, and I'm obsessed with the gap between 'it works' and 'it feels great'."` 
- Display text: `"About"` — Fraunces, `clamp(64px, 10vw, 140px)`, gradient fill: `linear-gradient(180deg, #8A8480 0%, #2C2A27 100%)`, `-webkit-background-clip: text`, `-webkit-text-fill-color: transparent`
- 4 floating decorative elements in the corners (reference the attached doc pattern, but use abstract CSS shapes instead of images):
  - Top-left: a rotated square outline, `border: 2px solid --accent-soft`, 80px, `transform: rotate(15deg)`
  - Bottom-left: a filled circle `background: --accent-soft`, 100px
  - Top-right: a small pill `background: --surface`, 120px wide × 40px tall
  - Bottom-right: a cluster of 3 small dots in a triangle

### 4. `<Work />` — Project Cards

Section heading: `"Selected Work"` — Fraunces, 52px, `font-weight: 700`

Cards in a grid: 2 columns on desktop, 1 on mobile, `gap: 20px`

**Card structure** (each has 3D tilt + glare):
```
┌─────────────────────────────────────┐
│  [Tag chips row]          [Year]    │
│                                     │
│  Project Name (Fraunces 28px)       │
│  One-line description (14px muted)  │
│                                     │
│  [Tech chips]                       │
│                          [ → ]      │
└─────────────────────────────────────┘
```
- Card background: `--bg-card`, border-radius lg, padding 28px, border `1px solid rgba(0,0,0,0.06)`
- On hover: card lifts (`translateY: -4px`), shadow deepens, tilt activates, glare appears
- Arrow button bottom-right: circle, 36px, `background: --surface`, hover: `background: --accent`, `color: white`, transition 0.2s

**4 projects to include:**

1. **BIOISM** — Exam Registration Web App · `"Ongoing"` tag (green) · 2025 · Tags: Node.js, Express, MySQL, JWT, Render · `"Full-stack exam management system for Mahidol's Biology Dept — live in production."` · Link: https://bioismscmu.com/
2. **The Harmony by MU** — E-Commerce Platform · 2024 · Tags: HTML/CSS/JS, Node.js, MySQL, Figma · `"University souvenir shop — role-based auth, admin dashboard, Google Maps integration."`
3. **MUGO** — Shuttle Bus Reservation · 2024 · Tags: Figma, Agile/Scrum, DFD · `"Campus shuttle prototype — led the team, designed system architecture, delivered on schedule."`
4. **Naiin DB** — Database Design · 2024 · Tags: MySQL, ERD, Normalization · `"Retail bookstore database — translated business rules into normalized relational schema."`

### 5. `<Skills />` — Stack Section

Heading: `"What I work with"` — Plus Jakarta Sans, 32px, 600

Layout: flowing wrap of pill chips, grouped by category

Categories:
- **Code:** JavaScript (ES6+), Node.js, Express.js, Python, Java, SQL, Go, HTML5, CSS3
- **Databases:** MySQL, database normalization, ER diagrams
- **Design:** Figma, Adobe Photoshop, wireframing, prototyping
- **Tools:** Git, VSCode, JWT, Bcrypt, PDFKit, ExcelJS, Render, AWS (planned)
- **Methods:** Agile/Scrum, RESTful API design, SDLC, DFD

Each chip: `background: --surface`, `border-radius: pill`, `padding: 6px 14px`, `font-size: 13px`, `color: --ink-muted`
On hover: `background: --accent-soft`, `color: --accent`, transition 0.15s

### 6. `<Contact />`

Large editorial layout:

Heading (Fraunces, `clamp(48px, 7vw, 96px)`, `font-weight: 700`, `line-height: 1.05`, `letter-spacing: -0.02em`):
```
Let's build
something great
together.
```
(Word `"great"` in italic Fraunces with `color: --accent`)

Below heading:
- Short line: `"Open to internship roles · June – August 2026 · Bangkok & Remote"` — 14px, `color: --ink-muted`
- Email link: `naphat.phu@student.mahidol.ac.th` — Fraunces, 22px, underline on hover, copy-to-clipboard on click (show a small toast notification: `"Copied ✓"` that slides up and fades)
- Row of links: GitHub, LinkedIn, phone (icon + text, 13px)

**Toast notification:** small pill, `background: --ink`, `color: white`, `padding: 8px 16px`, fixed bottom-center, slides up from bottom (`y: 20 → 0`), stays 2s, then fades out

---

## Mobile Hamburger Menu

- Hamburger button: 3 lines (top-right, fixed), 40×40px, no border, transparent bg
- On open: the 3 lines morph via CSS into an × (animate with Framer Motion `rotate` on each line)
- A full-screen overlay expands from the button's position (`clip-path` circle expand, 0.5s)
  - `background: --ink`
  - Nav links appear staggered, Fraunces, 48px, `color: white`, `font-weight: 600`
  - Underline slides in from left on each link hover
  - Social links at bottom, small, muted white
- Close: click ×, or press Escape, circle collapses back

---

## File Structure (suggested)

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Work.jsx
    Skills.jsx
    Contact.jsx
    CustomCursor.jsx
    ScrollProgress.jsx
    MagneticButton.jsx
    ProjectCard.jsx
    Toast.jsx
  hooks/
    useCursor.js
    useMagnet.js
    useScrollProgress.js
  App.jsx
  index.css   ← CSS variables, base reset, font imports
  main.jsx
```

---

## Important Implementation Notes

1. **No AI smell:** avoid lorem ipsum, avoid generic "I am a passionate developer" copy — use the real content above word-for-word
2. **Framer Motion `layoutId`** for the nav pill indicator — this is what makes it feel like a real product
3. **Cursor:** only activate on `(pointer: fine)` media query — never break touch/mobile users
4. **Tilt cards:** use `onMouseMove` on the card, calculate `rect`, derive `rotateX/Y` from cursor offset, apply via `useSpring` in Framer Motion for natural feel
5. **Scroll-driven text:** each character = one `<span>`, use `useScroll` with `target` ref pointing at the About section wrapper, `offset: ['start 0.75', 'end 0.3']`
6. **`prefers-reduced-motion`:** check once on mount with `window.matchMedia`, store in a context or pass as prop to all animated components — if true, disable scroll-driven, tilt, float, and custom cursor
7. **Performance:** the floating animation in Hero should use `will-change: transform` only on that element
8. **Underline SVG in hero:** draw as an inline SVG `<path>`, use `stroke-dasharray` + `stroke-dashoffset` animated from full offset to 0 on mount, delay 0.9s, so it "draws" after the name appears
9. **Font loading:** use `font-display: swap` and preconnect links to avoid FOUT

---

## Do NOT include
- Any dark background (the palette is warm off-white throughout)
- Particle effects, constellation animations, matrix rain
- Auto-playing video or audio
- Loading screens / splash screens
- Anything that obscures content for more than 0.4s
- Generic stock photography or placeholder images (use CSS shapes only)
- The word "passionate" anywhere in the copy