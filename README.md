# My Portfolio — Pawan Chand Jhuriya

A personal freelancer portfolio built with **Angular 17** (standalone components) and **Bootstrap 5**.
Dark theme, 3D tilt cards, animated particle background, scroll reveals, and a working contact form.

## Tech stack
- Angular 17 (standalone components, no NgModules)
- Bootstrap 5.3 (loaded globally via `angular.json`)
- Plain CSS theme in `src/styles.css`
- No backend — the contact form opens the visitor's email client (mailto)

## Prerequisites
- **Node.js 18.19+ or 20.9+** (required by Angular 17)
- npm (comes with Node)

Check your versions:
```bash
node -v
npm -v
```

## Run it locally
From inside this `my-portfolio` folder:

```bash
# 1. install dependencies (creates node_modules)
npm install

# 2. start the dev server
npm start
```

Then open **http://localhost:4200** in your browser. The page reloads automatically as you edit files.

## Build for production
```bash
npm run build
```
The optimized site is generated in `dist/my-portfolio/`. Upload the contents of that folder to any static host (Netlify, Vercel, GitHub Pages, Firebase Hosting, etc.).

## Project structure
```
my-portfolio/
├── angular.json            # build config (Bootstrap CSS/JS wired in here)
├── package.json            # dependencies & scripts
├── tsconfig*.json          # TypeScript config
└── src/
    ├── index.html          # page shell + Google Fonts
    ├── main.ts             # app bootstrap
    ├── styles.css          # full global theme + responsive rules
    ├── favicon.ico
    ├── assets/
    │   ├── hero.jpg        # hero photo
    │   └── face.jpg        # about photo
    └── app/
        ├── app.component.ts        # assembles all sections
        ├── portfolio.data.ts       # ALL your content lives here (edit this!)
        ├── reveal.directive.ts     # scroll-reveal animation
        ├── tilt.directive.ts       # 3D card tilt on hover
        └── components/
            ├── background.component.ts    # particle network + cursor
            ├── navbar.component.ts
            ├── hero.component.ts
            ├── value.component.ts
            ├── about.component.ts
            ├── services.component.ts
            ├── tech.component.ts
            ├── work.component.ts
            ├── projects.component.ts
            ├── process.component.ts
            ├── testimonials.component.ts
            └── contact.component.ts
```

## How to edit your content
Most text (services, tech stack, projects, process steps, testimonials, your
email/phone/links) lives in **`src/app/portfolio.data.ts`** — change it there and
everything updates. Section-specific copy (about paragraphs, work history) lives
in the matching component under `src/app/components/`.

To swap photos, replace `src/assets/hero.jpg` and `src/assets/face.jpg` with your own
(keep the same filenames, or update the `src` paths in `hero.component.ts` and `about.component.ts`).

## Note on testimonials
The testimonials in `portfolio.data.ts` are representative, written from your real
project history. Before publishing, replace them with genuine quotes from those
contacts, or reword them as "project highlights."
