# herbrant.github.io

Personal portfolio of Davide Carnemolla, built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run check    # type check
```

Pushing to `main` builds the site and publishes it to the `gh-pages` branch.

## Where to edit

| What | Where |
| --- | --- |
| Name, menu, contacts | `src/data/site.ts` |
| Publications | `src/data/research.ts` |
| Teaching | `src/data/teaching.ts` |
| Experience and education | `src/data/resume.ts` |
| Blog posts | `src/content/blog/` (see below) |
| Projects | `src/data/projects.ts` |
| Hobbies | `src/data/hobbies.ts` |
| Home page text | `src/pages/index.astro` |
| Privacy policy | `src/content/privacy.md` |
| CV and slides (PDF) | `public/resume/`, `public/teaching/` |
| Colours (light and dark) and shared styles | `src/styles/global.css` |

## Writing a blog post

Create a folder in `src/content/blog/`; its name becomes the address (`/blog/<folder>/`). Inside, write `en.md`, `it.md` or both. When both exist, readers get the one matching their browser language (English if neither matches) and a link to the other.

```yaml
---
title: "Title"
description: "One sentence for the list, the RSS feed and search engines"
date: 2026-12-23
draft: true # optional: visible with npm run dev, never published
---
```

The Blog links (menu, home page, sitemap and RSS discovery) appear only once there is at least one published post.

Start by copying `src/content/blog/example/`. Images go in the same folder: `![Description](./image.png)`. Formulas are LaTeX, `$...$` inline and `$$...$$` on their own lines; write `\$` for a literal dollar.

## Credits

The visual style is adapted from [nightshift-astro-template](https://github.com/Wiktorkulas51/nightshift-astro-template) (MIT, see `licenses/`).
