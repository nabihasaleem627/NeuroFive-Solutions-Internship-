# 🌍 Countries Explorer

A React + Vite single-page app that consumes the public [Rest Countries API](https://restcountries.com) (no API key required) and displays a searchable, filterable list of all countries — with proper **loading**, **error**, and **empty** states.

Built for **Week 1 · Full Stack Web Development — "Consume a Public API"**.

## ✨ Features

- **Fetches live data** from `https://restcountries.com/v3.1/all` and renders country cards (flag, name, capital, population, region)
- **Loading state** — animated spinner while data is being fetched (never a blank screen)
- **Error state** — friendly message with a **Try again** button when the request fails
- **Search input** — filter countries by name, updates instantly
- **Region dropdown** — filter by Africa / Americas / Asia / Europe / Oceania / Antarctic
- **Empty state** — helpful message + "Clear filters" when nothing matches
- **"Simulate API failure" toggle** — forces a failed request so the error state can be demonstrated reliably
- Responsive card grid, accessible (`aria` labels, `role="alert"`, `role="status"`)

## 🚀 Run locally

```bash
npm install
npm run dev
```

Open the printed URL (default http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

## 🛠️ Tech

- [React 18](https://react.dev) + [Vite](https://vitejs.dev)
- `fetch` with `async/await`, `useEffect`, `useState`, `useMemo`, `useCallback`
- Plain CSS (no framework)

---

## 📤 Push to GitHub

```bash
cd countries-explorer
git init
git add .
git commit -m "Week 1: Countries Explorer — consume a public API"
git branch -M main
git remote add origin https://github.com/<your-username>/countries-explorer.git
git push -u origin main
```

## 🌐 Deploy live (free)

**Option A — Vercel (easiest)**
1. Go to [vercel.com](https://vercel.com) → *Sign up with GitHub*.
2. *Add New → Project* → import `countries-explorer`.
3. Framework preset **Vite** is auto-detected → click **Deploy**.
4. You'll get a live URL like `https://countries-explorer.vercel.app`.

**Option B — Netlify**
1. [netlify.com](https://netlify.com) → *Add new site → Import from Git* → pick the repo.
2. Build command: `npm run build` · Publish directory: `dist` → Deploy.

**Option C — GitHub Pages**
```bash
npm install -D gh-pages
```
Add to `vite.config.js`: `base: '/countries-explorer/'`, then:
```bash
npm run build && npx gh-pages -d dist
```

---

## 🎥 LinkedIn demo video script (~60–90s)

Record your screen (OBS, Loom, or QuickTime) and cover each required state:

1. **Intro (10s)** — "Hi! For Week 1 of my Full Stack journey I built a Countries Explorer in React that consumes the free Rest Countries API."
2. **Loading state (10s)** — Refresh the page; show the spinner: *"While data loads, users see a spinner — never a blank screen."*
3. **Successful data (15s)** — Scroll the loaded grid of country cards with flags, capitals and populations.
4. **Search & filter (20s)** — Type `pak` (or any name) in the search box, then pick a region from the dropdown: *"The list filters instantly by name and region."*
5. **Error state (15s)** — Tick **Simulate API failure** → refresh → show the friendly error card and click **Try again**: *"If the API fails, users get a clear message and a retry button."* (Uncheck the toggle afterward.)
6. **Outro (10s)** — Share your live URL and GitHub repo link.

**Suggested LinkedIn caption:**

> 🚀 Week 1 of my Full Stack Web Development journey!
> I built a **Countries Explorer** with React that consumes the public Rest Countries API — with real loading, error & empty states, plus instant search + region filtering.
> 🔗 Live: <your-url>
> 💻 Code: <your-github-repo>
> #WebDevelopment #React #JavaScript #100DaysOfCode #Frontend
