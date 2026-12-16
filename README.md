# Acemer Berroya — Portfolio

A clean, modern developer portfolio built with React 18 and Vite 5. Static site, no backend.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Deploy (Vercel)

Push to GitHub and deploy with Vercel's **Vite** preset (`npm run build`, output directory `dist`). Any static host that serves `dist/` works.

## Edit content

All portfolio text and project data live in **`src/data/profile.js`**.

## Project structure

```
index.html               Metadata, font preload, theme init
public/                  Favicon, profile photo, project covers, playable demo, self-hosted font
src/main.jsx             App entry point
src/App.jsx              Main layout, scroll-spy navigation, theme state
src/sections.js          Navigation sections & slug helper
src/data/profile.js      All portfolio content
src/ui/Header.jsx        Sticky navigation bar, mobile menu & theme toggle
src/content/             Hero, About, Projects, Experience, Skills, Education, Contact
src/styles/global.css    Modern design tokens & responsive layout styles
```
