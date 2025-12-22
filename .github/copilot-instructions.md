# Christmas Card - Copilot Instructions

## Project Overview

A 3D interactive Christmas card built with React Router 7 (SSR), React Three Fiber, and TailwindCSS v4. The app renders a 3D scene featuring a GLTF model with post-processing effects.

## Architecture

**Framework Stack:**

- React Router 7 with SSR enabled (see [react-router.config.ts](react-router.config.ts))
- React 19 with React Three Fiber for WebGL rendering
- Vite bundler with Tailwind CSS v4 plugin
- TypeScript with strict mode

**Key Structure:**

- [app/root.tsx](app/root.tsx): Root layout with global error boundary, custom font loading (Inter), and dark mode support
- [app/routes.ts](app/routes.ts): Centralized route configuration (React Router v7 pattern, not file-based)
- [app/routes/home.tsx](app/routes/home.tsx): Index route rendering the Welcome component
- [app/welcome/welcome.tsx](app/welcome/welcome.tsx): Main 3D scene with R3F Canvas, controls, and post-processing

## Development Workflows

**Commands:**

- `npm run dev` - Vite dev server with HMR at http://localhost:5173
- `npm run build` - Production build (outputs to `build/client` and `build/server`)
- `npm run start` - Run production build locally
- `npm run typecheck` - Generate React Router types + run tsc

**Docker (multi-stage):**

- Development deps → Production deps → Build → Runtime
- Note: Dockerfile references `npm` but project uses `pnpm` (lockfile exists) - consider updating

## Project-Specific Conventions

**React Router v7 Patterns:**

- Routes defined in [routes.ts](app/routes.ts) using `@react-router/dev/routes` helpers, NOT file-based routing
- Type-safe route imports: `import type { Route } from "./+types/home"` for meta/loader/action types
- Route exports: `meta`, `loader`, `action` functions are typed via `Route.MetaArgs`, etc.

**3D Scene Architecture ([welcome.tsx](app/welcome/welcome.tsx)):**

- Canvas setup: `<Canvas shadows="soft">` with PerspectiveCamera at `[0, 0.445, 1]`
- `<Stage>` from drei wraps scene objects, handles lighting preset (`"soft"`) and environment (`"dawn"`)
- GLTF models loaded via `useGLTF` from `/public` directory (e.g., `cicle_infancia_de_crist.glb`)
- Post-processing via `EffectComposer` with Bloom effect (threshold: 0.85)
- Suspense boundary with custom loader showing progress via `useProgress` hook

**Styling:**

- Tailwind v4 with `@theme` directive in [app.css](app/app.css)
- Dark mode using `@apply` and `@media (prefers-color-scheme: dark)` with `color-scheme: dark`
- Global styles set `html,body` background via CSS, not inline

**TypeScript Configuration:**

- Path alias `~/*` maps to `./app/*` (see [tsconfig.json](tsconfig.json))
- Auto-generated types from `.react-router/types` included in rootDirs
- `verbatimModuleSyntax: true` requires explicit `type` imports

## Critical Patterns

**Adding New Routes:**

1. Create route file in `app/routes/`
2. Add to [routes.ts](app/routes.ts) configuration array (e.g., `route("about", "routes/about.tsx")`)
3. Use type-safe imports: `import type { Route } from "./+types/about"`

**Working with 3D:**

- Public assets in `/public` directory are served at root (e.g., `/cicle_infancia_de_crist.glb`)
- drei helpers: `<Stage>`, `<OrbitControls>`, `<GizmoHelper>` for scene setup
- Always wrap GLTF primitives in Suspense with loader for loading states
- Clone scenes from GLTF: `scene.clone()` when rendering multiple instances

**Error Handling:**

- Global error boundary in [root.tsx](app/root.tsx) handles both route errors and dev errors
- Use `isRouteErrorResponse(error)` to distinguish 404s from other errors
- Stack traces only shown in dev mode via `import.meta.env.DEV`

## Dependencies to Note

- `@react-three/fiber`: React renderer for Three.js
- `@react-three/drei`: Helper components for R3F (Stage, OrbitControls, useGLTF, etc.)
- `@react-three/postprocessing`: Effects like Bloom and SSAO
- `three`: Core 3D library (v0.182.0)
- `isbot`: Bot detection for SSR optimization
