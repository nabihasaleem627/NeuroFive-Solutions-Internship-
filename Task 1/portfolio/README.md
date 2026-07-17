# Nabiha Saleem — Developer Portfolio

A clean, fully **responsive** developer portfolio built with **React + Vite + Tailwind CSS**.
It was created as a frontend-only deliverable to demonstrate a component-based structure,
a consistent design system, and responsive behavior across mobile, tablet, and desktop.

> 📱 Mobile · 📲 Tablet · 💻 Desktop — one codebase, three breakpoints.

---

## 🧰 Framework choice & why

| Choice | Reason |
| --- | --- |
| **React** | Component-based by default; matches the MERN stack this portfolio represents. Easy to reason about and extend. |
| **Vite** | Instant dev server, fast production builds, zero-config React support. Output is plain static files → deploys anywhere. |
| **Tailwind CSS** | Encodes the **design system** (color, spacing, typography, shadows) as reusable tokens in `tailwind.config.js`, so the whole UI stays visually consistent without copy-pasted CSS. |
| **lucide-react** | Consistent, tree-shakeable SVG icons — no hand-rolled icon paths. |
| **No backend** | The task is explicitly a UI proof. The contact form uses `mailto:` so it works with zero server code. |

---

## 🗂️ Project structure

```
portfolio/
├── index.html                 # Entry HTML, fonts, no-flash theme script, meta/SEO tags
├── vite.config.js             # Vite config (base: './' for portable deploys)
├── tailwind.config.js         # 🎨 DESIGN SYSTEM: brand colors, fonts, shadows, animations
├── postcss.config.js
├── .gitignore
├── public/
│   ├── favicon.svg
│   └── Nabiha-Saleem-Resume.pdf   # used by the "Resume" button
└── src/
    ├── main.jsx               # React root
    ├── App.jsx                # Composes all sections
    ├── index.css              # Tailwind layers + design-system component classes
    ├── data/
    │   └── content.js         # ✏️ ALL copy/content lives here — edit to customize
    ├── hooks/
    │   └── useTheme.js        # Dark-mode state (localStorage + <html> class)
    └── components/
        ├── ui/                # Reusable primitives
        │   ├── Container.jsx      # centered max-width wrapper
        │   ├── Button.jsx         # variant/size system (primary/secondary/ghost)
        │   ├── SectionHeading.jsx # eyebrow + title + subtitle
        │   └── Reveal.jsx         # scroll-into-view fade/slide (IntersectionObserver)
        ├── layout/
        │   ├── Navbar.jsx         # sticky, responsive, mobile hamburger, dark toggle
        │   └── Footer.jsx
        └── sections/          # One component per page section
            ├── Hero.jsx
            ├── About.jsx
            ├── Skills.jsx
            ├── Projects.jsx
            ├── Experience.jsx
            └── Contact.jsx
```

**Component-based:** every piece of UI is a small, reusable component. Sections are composed in
`App.jsx`; shared primitives (`Button`, `Container`, `SectionHeading`, `Reveal`) are reused
everywhere so markup stays DRY.

---

## 🎨 Design system

Defined once in `tailwind.config.js` and `src/index.css`:

- **Color** — a single `brand` violet→indigo scale + a `accent` cyan, used sparingly for
  gradients/highlights. Neutral text uses Tailwind's `slate`.
- **Typography** — `Inter` for UI, `JetBrains Mono` for code accents. One clear hierarchy:
  eyebrow → `h2` section titles → body.
- **Spacing** — consistent vertical rhythm via section `py-20 lg:py-28` and a shared
  `Container` horizontal padding (`px-5 sm:px-6 lg:px-8`, max width `1200px`).
- **Depth** — two reusable shadows (`shadow-card`, `shadow-card-hover`) + a `shadow-glow`
  on primary actions.
- **Motion** — subtle `Reveal` on scroll and a `text-gradient` brand treatment.
- **Dark mode** — first-class, toggled from the navbar and persisted in `localStorage`.

---

## 📐 Responsive behavior (breakpoints)

| Breakpoint | Layout |
| --- | --- |
| **Mobile** `< 640px` | Single-column stacks; hamburger menu; code-card visual simplified. |
| **Tablet** `≥ 640px` | 2-column grids appear (skills, contact, projects); nav still in hamburger until `lg`. |
| **Desktop** `≥ 1024px` | Full top nav, 2/3/4-column grids, alternating timeline, side-by-side hero & contact. |

Built mobile-first with Tailwind's `sm:` / `lg:` / `xl:` prefixes, plus `clamp`-style fluid
type and a `max-w-container` that never overflows.

---

## 🚀 Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build      # outputs to /dist
npm run preview    # serves the built files locally
```

---

## ✏️ Customize

Open **`src/data/content.js`** and edit `profile`, `socials`, `stats`, `skills`, `projects`,
and `experience`. No component changes needed. Drop your real resume PDF into `public/` and
update `profile.resumeUrl`.

---

## ☁️ Deploy (pick one)

The build is static, so any static host works. `base: './'` keeps asset paths portable.

### Option A — GitHub Pages

```bash
npm install -g gh-pages
npm run build
npx gh-pages -d dist
# In repo Settings → Pages, set source to the "gh-pages" branch.
```

### Option B — Vercel (zero config)

```bash
npm i -g vercel
vercel           # follow prompts; it auto-detects Vite
```

### Option C — Netlify

```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

---

## 📹 LinkedIn video walkthrough

Record your browser resizing across breakpoints. Suggested script:

> "Here's a responsive developer portfolio I built with React, Vite and Tailwind CSS.
> Notice the sticky navbar collapses to a hamburger on mobile, the hero stacks, and the
> project grid flows from 1 → 2 → 3 columns as the screen grows. The whole UI follows one
> design system — brand colors, typography and spacing — and ships with dark mode.
> It's component-based, mobile-first, and deployed live. Link in comments!"

Tip: use Chrome DevTools device toolbar (or just drag the window) and show **360px → 768px → 1440px**.

---

## 🔧 Tech & tooling

- React 18, Vite 5, Tailwind CSS 3, lucide-react
- Semantic HTML + ARIA labels, keyboard-focusable controls, no-flash dark mode
- No external runtime dependencies beyond React

---

© 2026 Nabiha Saleem.
