# portfolio-website

My portfolio site and its design system, **Stage and Slash**: a calm one-hue teal stage, one cut-out subject in front, and one red slash marking what matters.

## Run it

```sh
npm install
npm run dev        # site at http://localhost:5173
npm run build      # library -> dist/, site -> dist-site/
```

## Layout

| Path | What |
|---|---|
| `src/` | The component library: `ThemeRoot`, `Display`, `MicroLabel`, `Slash`, `Tag`, `TagList`, `SpecTable`, `ProjectIndex`, `SnapshotCard`, `GhostWord`, `Halo`, `GridTexture`, `HomeHero`. |
| `src/styles/tokens.css` | All tokens, in two themes: `field` (dark, the default) and `paper` (light, print). |
| `src/styles/components.css` | Component styles. Every value comes from a token. |
| `site/` | The portfolio itself, built from the library. Placeholder content is in `site/content.ts`. |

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
