# portfolio-website

My portfolio site and its design system, **Stage and Slash**: a calm one-hue teal stage, one cut-out subject in front, and one red slash marking what matters.

## Run it

```sh
npm install
npm run dev          # homepage at http://localhost:5173, draft rounds at /drafts/
npm run build:site   # the deployed site -> dist-site/ (homepage, images, résumé; no drafts)
npm run build:drafts # the same plus every draft round
npm run build        # library -> dist/, then the site
```

The homepage is `site/main.tsx` (10D from the draft rounds, with the project screenshots). Content: projects and profile in
`site/content.ts`, case notes, languages, email and résumé path in `site/drafts/data.ts`, screenshots
in `site/public/img/projects/`, the résumé in `site/public/resume/`.

## Deploy (Vercel)

`vercel.json` sets everything: build `npm run build:site`, output `dist-site`.

1. Push `main` to GitHub (`git push`).
2. On vercel.com: **Add New → Project**, import `silentshiro-g1thub/portfolio-website`, keep the
   detected settings, **Deploy**.
3. Every later `git push` to `main` redeploys; other branches get preview links.

Or from this folder without GitHub: `npx vercel` (preview) and `npx vercel --prod`.

## Layout

| Path | What |
|---|---|
| `src/` | The component library: `ThemeRoot`, `Display`, `MicroLabel`, `Slash`, `Tag`, `TagList`, `SpecTable`, `ProjectIndex`, `SnapshotCard`, `GhostWord`, `Halo`, `GridTexture`, `HomeHero`. |
| `src/styles/tokens.css` | All tokens, in two themes: `field` (dark, the default) and `paper` (light, print). |
| `src/styles/components.css` | Component styles. Every value comes from a token. |
| `site/` | The portfolio itself. `site/main.tsx` is the homepage; `site/drafts/` holds the ten design rounds. |

## Using the library

Wrap every page in `ThemeRoot`; without it there's no ground colour or font.

```tsx
import { ThemeRoot, ProjectIndex } from 'portfolio-website';
import 'portfolio-website/styles.css';

<ThemeRoot theme="field">
  <ProjectIndex projects={projects} currentId="checkout" />
</ThemeRoot>
```

**The one rule:** one slash per view. `HomeHero` and `ProjectIndex` each spend it, so a view that shows one of them uses no other `Slash`.
