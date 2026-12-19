# Faraz Ahmad · Portfolio

Personal portfolio of Faraz Ahmad, Senior Software Engineer building LLM applications, ML infrastructure and distributed backend systems.

**Live site:** https://faraz-ahmad18.github.io/

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- [shadcn/ui](https://ui.shadcn.com) components (button, badge, tabs, tooltip, separator)
- [Motion](https://motion.dev) for animation
- Deployed on GitHub Pages by `.github/workflows/deploy.yml` on every push to `master`

## Run it locally

Needs Node 22 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the built site
```

## Editing content

All text, links, stats, jobs, skills, projects and awards live in one file:

**`src/data/portfolio.ts`**

Change it there and every section updates. Common edits:

| To change | Edit |
|---|---|
| Hero roles, status line, resume link | `profile` |
| Hero stats | `stats` |
| Jobs and their bullet points | `experience` |
| Skill tabs | `skillGroups` |
| Projects (and the details popup) | `projects` |
| Awards and certificates | `achievements` |

In text fields, wrap words in `**double asterisks**` to make them bold.

Images go in `public/img/` and are referenced from the site root, for example `/img/webp/codelens.webp`.

## Project layout

```
src/
  data/portfolio.ts   all site content
  sections/           one file per page section (hero, about, experience, ...)
  components/         navbar, theme toggle, section heading
  components/fx/      animation pieces (modal, spotlight card, marquee, ...)
  components/ui/      shadcn/ui components
  index.css           theme colors and fonts
public/               static files served as-is (images, favicon, sitemap)
```

## Theme

Colors are defined as CSS variables in `src/index.css`, with separate values for light and dark mode. The orange accent is `--brand`.
