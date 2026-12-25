# Abdul Wahab

This folder contains the interactive portfolio built in React, TypeScript and Vite.
The site runs without API keys, a database or a backend.

## Run locally

Use Node.js 22.12+ and npm. Run the following commands from the repository root.

```sh
cd reel-portfolio
npm ci
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

The build runs TypeScript checks and produces a static site in `dist/`.

## Deployment

[Live portfolio](https://abdul-wahab-reel-portfolio.vercel.app/)

In Vercel, use the `abdul-wahab-reel-portfolio` project with `reel-portfolio` as the Root Directory, the Vite preset, `npm run build` and output directory `dist`. The repository root contains the original portfolio.

## Design

- Tap the spiral notebook to turn a page. Drag the hanging cord or press Enter on it to change the theme. The toolbar can pause motion. The site respects the system reduced-motion preference.
- Hover over a door or focus it with Tab for the service list. Click or tap to enter. Each room has a direct hash link. Use Back to the doors, the browser Back button or Escape to leave a room.
- The story follows dated project milestones. Update the dates in `src/reel/Story.tsx` as new work is added.
- Edit the public project descriptions and URLs in `src/content.ts`. The order, roles, room labels and private workflow descriptions live in `src/reel/rooms.ts`.
- The portrait is a generated adaptation of the existing studio portrait. The travel image is a concept preview. The finance and lead tools show sample data. Client work uses illustrative diagrams.

## Browser checks

Check the landing page at phone, tablet and desktop widths. Try a page flip, a short pull, a long pull and keyboard activation. Check each room, project notes, direct links, mobile menu, browser history and the copy email action. Repeat with reduced motion enabled.
