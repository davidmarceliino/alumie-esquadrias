# BUENO Esquadrias de Alumínio

Landing page for BUENO Esquadrias de Alumínio, a made-to-measure aluminium joinery studio in Campinas, SP. Built with Next.js 16 (App Router), React 19 and Tailwind CSS 4.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
npm run start
```

## Structure

- `src/app/page.tsx` — page composition, editorial sections and contact.
- `src/app/globals.css` — design tokens (`@theme`), typography, layout, motion and responsive rules.
- `src/components/site-header.tsx` — sticky header and full-screen mobile menu.
- `src/components/solutions.tsx` — solutions list with image preview on desktop.
- `src/components/modes.tsx` — "sob medida ou pronta" section: made-to-measure vs standard-size joinery.
- `src/components/projects-gallery.tsx` — pinned horizontal project gallery and project dialog.
- `src/components/reveal.tsx` — IntersectionObserver reveal for text, cards and image blocks.
- `src/components/faq.tsx` — FAQ accordion fed by the same data as the FAQPage schema.
- `src/lib/site.ts` — company facts, contact details, navigation, solutions, projects, process, FAQ and WhatsApp helper.
- `src/app/sitemap.ts` and `src/app/robots.ts` — generated `/sitemap.xml` and `/robots.txt`.
- `scripts/shots.mjs` — local Chrome CDP helper used to capture screenshots at specific widths and sections.

## Screenshots

With the dev server running:

```bash
node scripts/shots.mjs --w=1440 --h=900 --out=shots --at=#top,#projetos
```

Useful flags: `--click=.menu-toggle` (open the mobile menu), `--scroll=1200` (offset inside a section), `--reduce=1` (emulate reduced motion), `--debug=1` (print reveal state). Output is written to `shots/`, which is git-ignored.

## Design notes

- **Direction:** black and orange — 70% `#050505` surfaces, 20% `#FF5A00` for CTAs and highlighted words, 10% `#FFFFFF` for text and fine details. Instrument Serif for display, Manrope for UI and body.
- **Motion:** a single entrance for the hero, scroll-linked image drift where supported, editorial image reveals with staggered text and cards, a pinned horizontal gallery and a native `<dialog>` lightbox. On phones the large media frames settle as they cross the viewport. All motion is decorative and degrades with `prefers-reduced-motion: reduce`.
- **Facts kept:** 350+ obras, Campinas and surroundings, project → fabrication → installation. No invented reviews or customer names.
- **Contact:** all primary CTAs open WhatsApp with a pre-filled message.

## Brand

- The supplied logo files are in `public/images` (black background PNGs, no alpha).
- Use-ready derivatives live in `public/images/brand`: `bueno-logo.png` (header lockup), `bueno-icon.png` (symbol) and `bueno-wordmark.png`.
- The header lockup was rebuilt from the symbol in `06_icone_app.png` plus the "BUENO" wordmark cropped from `01_logo_horizontal_principal.png`. The subtitle was left out because the supplied artwork reads "ESQUADRILHA DE ALUMINIO" (should be "ESQUADRIAS DE ALUMÍNIO").
- Favicon and app icon: `src/app/icon.png` and `src/app/apple-icon.png` (generated from `06_icone_app.png`).

## Photography

The images in `public/images` are **stand-in photographs from [Unsplash](https://unsplash.com)**. They do not depict BUENO projects or clients. Replace them with the studio's own project photography before launch.

Unsplash images are used under the [Unsplash License](https://unsplash.com/license). They are stored locally so the page does not depend on a third-party image host at runtime.

## Content before launch

- WhatsApp, phone and Instagram are set in `src/lib/site.ts`; keep the JSON-LD `telephone` and `sameAs` in `src/app/layout.tsx` in sync.
- Replace the stand-in photography and project titles with real, approved projects.
- Set `NEXT_PUBLIC_SITE_URL` in production so canonical and Open Graph URLs resolve to the live domain.
