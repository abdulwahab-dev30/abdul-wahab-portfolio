# Abdul Wahab

[Personal portfolio](https://abdul-wahab-portfolio-lovat.vercel.app/) built with React, TypeScript and Vite.

## Run locally

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

## Build and verify

```sh
npm run build
npm run preview
```

The build runs TypeScript checks and produces a static site in `dist/`. No API keys, backend, database or authentication are required. Vercel uses the Vite preset and repository root.

## Current experience

The viewport is fixed while the native, invisible scroll-snap track controls eleven cinematic chapters. Mouse wheel, touch, keyboard, chapter navigation and previous/next controls change the content instead of visibly scrolling the page. The active chapter and its outgoing transition are the only rendered scenes. The live site uses CSS transform and opacity animation instead of continuous WebGL rendering or custom smooth-scroll loops.

- `src/components/FixedExperience.tsx` implements scene navigation and content.
- `src/styles/fixed.css` contains the scene layouts and transitions.
- `src/content.ts` contains the journey, skills, public project descriptions and links.
- Motion can be paused; the user's reduced-motion setting is respected.
- Project artwork is illustrative. The travel preview is a concept, while finance and lead research use sample data.

## Browser checks

Navigate forward and backward with wheel or swipe, click the chapter navigation and open/close project details. Test mobile viewport layouts, keyboard navigation, toolkit selections and reduced-motion mode. The viewport chrome should remain fixed and no ordinary page scrolling should be visible.
