// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Static media had Vercel's default "max-age=0, must-revalidate", so every
// visit re-fetched every photograph. Rendition paths carry a unique asset id,
// so they never change in place; hero crops, brand marks and fonts may, so
// they get a month. (routeRules is passed straight through to nitro().)
const YEAR = "public, max-age=31536000, immutable";
const MONTH = "public, max-age=2592000, stale-while-revalidate=86400";

export default defineConfig({
  nitro: {
    routeRules: {
      "/__l5e/**": { headers: { "cache-control": YEAR } },
      "/media/**": { headers: { "cache-control": YEAR } },
      "/menu-card/**": { headers: { "cache-control": YEAR } },
      // Old menu card (The Palms 7 address) -> edited copy.
      "/__l5e/assets-v1/cc555178-24e0-43b5-9489-a845cc30974c/anayat-events-menu.pdf": {
        redirect: { to: "/menu-card/anayat-events-menu-v2.pdf", status: 301 },
      },
      "/__l5e/assets-v1/290847de-46d3-4108-b53b-c564810ab433/menu-page-1.webp": {
        redirect: { to: "/menu-card/menu-page-1-v2.webp", status: 301 },
      },
      "/__l5e/assets-v1/ea259507-2db4-4741-bb67-519266b4cc00/menu-page-2.webp": {
        redirect: { to: "/menu-card/menu-page-2-v2.webp", status: 301 },
      },
      "/__l5e/assets-v1/a22964bf-974a-4d2d-99c1-57792a617596/menu-page-3.webp": {
        redirect: { to: "/menu-card/menu-page-3-v2.webp", status: 301 },
      },
      "/__l5e/assets-v1/ed9ab6d9-6660-4a16-853e-110b8e3ef586/menu-page-4.webp": {
        redirect: { to: "/menu-card/menu-page-4-v2.webp", status: 301 },
      },
      "/__l5e/assets-v1/1a010817-c1c6-4d29-9c9d-ed2a3c87781a/menu-page-5.webp": {
        redirect: { to: "/menu-card/menu-page-5-v2.webp", status: 301 },
      },
      "/hero/**": { headers: { "cache-control": MONTH } },
      "/brand/**": { headers: { "cache-control": MONTH } },
      "/fonts/**": { headers: { "cache-control": MONTH } },
    },
  } as never,
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
