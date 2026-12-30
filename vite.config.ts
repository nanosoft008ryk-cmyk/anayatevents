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
