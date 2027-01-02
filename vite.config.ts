// Plain Vite config for TanStack Start on Vercel (no Lovable wrapper).
// Nitro picks the "vercel" preset automatically when VERCEL=1 is set during
// the Vercel build; local builds produce a Node server in .output/.
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import path from "node:path";

// Static media had Vercel's default "max-age=0, must-revalidate", so every
// visit re-fetched every photograph. Rendition paths carry a unique asset id,
// so they never change in place; hero crops, brand marks and fonts may, so
// they get a month.
const YEAR = "public, max-age=31536000, immutable";
const MONTH = "public, max-age=2592000, stale-while-revalidate=86400";

export default defineConfig(({ command }) => {
  return {
    css: { transformer: "lightningcss" },
    resolve: {
      alias: { "@": path.resolve(process.cwd(), "src") },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    server: { host: "::", port: 8080 },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
        // TanStack Start's server entry is src/server.ts (SSR error wrapper,
        // cache and security headers).
        server: { entry: "server" },
      }),
      ...(command === "build"
        ? [
            nitro({
              // Visitors are in Pakistan; the function ran in iad1 (US East), so every CDN miss
              // crossed the world twice (field TTFB ~1 s, LCP 2.9 s, Jan 2027). bom1 = Mumbai.
              vercel: { functions: { regions: ["bom1"] } },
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
            } as never),
          ]
        : []),
      viteReact(),
    ],
  };
});
