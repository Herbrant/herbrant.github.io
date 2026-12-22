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
| Projects | `src/data/projects.ts` |
| Hobbies | `src/data/hobbies.ts` |
| Home page text | `src/pages/index.astro` |
| Privacy policy | `src/content/privacy.md` |
| CV and slides (PDF) | `public/resume/`, `public/teaching/` |
| Colours and shared styles | `src/styles/global.css` |

## Credits

The visual style is adapted from [nightshift-astro-template](https://github.com/Wiktorkulas51/nightshift-astro-template) (MIT, see `licenses/`).
