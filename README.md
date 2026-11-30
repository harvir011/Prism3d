# PRISM — Interactive Digital Playground

PRISM is a frontend-only 3D playground for exploring colorful procedural forms, experimenting with materials and building small visual compositions in the browser.

> Reality is better in every color.

## Features

- Interactive React Three Fiber scenes with orbit controls, lighting, floating forms and particles.
- Three selectable environments: Chromatic World, Liquid Dimension and Neon Garden.
- Playground with live geometry and color switching.
- Six procedural 3D gallery artworks with a full-screen viewer.
- PRISM Lab with geometry, material, color, scale, speed, lighting and background controls.
- Five creative presets, local save/load and PNG viewport export.
- Responsive layout, keyboard-friendly controls and reduced-motion styling.
- No backend or account required.

## Tech stack

React, TypeScript, Vite, Three.js, React Three Fiber, Drei, Framer Motion, GSAP (available for extending scroll choreography), Zustand and Lucide.

## Getting started

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Project structure

```text
src/
  components/       Navigation, cursor and reusable 3D scene
  sections/         Hero, worlds, playground, gallery, lab and footer
  store/            Zustand editor state
  App.tsx
  main.tsx
  styles.css
```

## Architecture

The page is composed from independent sections. Reusable Three.js objects are rendered through a single scene component, while editor values live in a small Zustand store. The Lab persists compositions in browser `localStorage`. The PNG action exports the WebGL drawing buffer from the live viewport.

## Deployment

This is a standard Vite application and can be deployed to Vercel:

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Set the framework preset to **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.

No deployment has been performed by this starter archive.

## Performance notes

The scenes use procedural geometry and moderate particle counts, avoiding external model downloads. Canvas device pixel ratio is capped for a balance of sharpness and performance. For low-powered devices, consider reducing Sparkles count and disabling environment maps.

## Future improvements

- Add GSAP ScrollTrigger timelines and Lenis scroll orchestration.
- Add custom GLSL holographic shaders and environment-specific lighting rigs.
- Add scene presets for mobile and low-power devices.
- Add downloadable composition metadata alongside PNG exports.
- Add automated browser tests and accessibility audits.

## Links

- GitHub: `https://github.com/your-username/prism`
- Live demo: `https://your-project.vercel.app`

## License

MIT — add a LICENSE file if you intend to publish under this license.
