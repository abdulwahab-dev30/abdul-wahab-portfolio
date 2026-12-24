# Abdul Wahab

[Personal portfolio](https://abdul-wahab-portfolio-lovat.vercel.app/) built with React, TypeScript, Vite, GSAP, Lenis and Three.js.

## Run locally

Use Node.js 22.12+ and npm. Install the locked dependencies, then start Vite.

```sh
npm ci
npm run dev
```

## Check and build

```sh
npm run build
npm run preview
```

The build runs the TypeScript checks and emits a static site in `dist/`. It needs no API keys, server, database or authentication. Vercel can use the Vite preset and the repository root.

## Maintenance

- Update the introduction, journey, technologies and public project descriptions in `src/components/Home.tsx` and `src/content.ts`.
- Keep the contact details and production domain in sync with `index.html`, `public/robots.txt` and `public/sitemap.xml`.
- The project artwork is illustrative. The travel preview uses a homepage concept. The finance and research screens use sample data. Keep these labels until the previews are replaced with approved screenshots.
- `src/art` defines the parametric knot, lighting shader and renderer. The two knot WebPs are still renders of the same mesh. They provide a first frame and an alternative for reduced motion and browsers without WebGL 2.
- Desktop uses scroll-linked project transitions. Touch devices, short screens and reduced motion use the stacked layout. The first-screen motion control switches between the two experiences.

## Browser checks

Follow the navigation in both directions and change the viewport while the hero is in view. Test the skills with Enter or Space. Use the project controls, open each dialog and press Escape to verify focus returns. Check the email action and the layout with motion paused.
