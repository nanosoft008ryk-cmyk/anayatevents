import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

type HtmlRewriterLike = {
  on(selector: string, handler: { element(el: { remove(): void }): void }): HtmlRewriterLike;
  transform(response: Response): Response;
};

// Hydration chunks are preloaded in <head>, where they share the first round
// trips with the stylesheet, fonts and hero photograph and delay first paint
// on a slow phone. src/client.tsx only imports the app once the server HTML
// has painted, and Vite's preload helper fetches that import's chunks in
// parallel, so the head hints are dropped and the visible page arrives first.
// HTMLRewriter is the Cloudflare Workers streaming rewriter; on any other
// runtime the response passes through untouched.
function dropModulePreloads(response: Response): Response {
  const Rewriter = (globalThis as { HTMLRewriter?: new () => HtmlRewriterLike }).HTMLRewriter;
  if (!Rewriter) return response;
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return response;
  return new Rewriter()
    .on('link[rel="modulepreload"]', {
      element(el) {
        el.remove();
      },
    })
    .transform(response);
}

// Pages are the same for every visitor, so the CDN may keep a rendered page
// for an hour and serve it stale while it re-renders in the background. That
// takes the ~0.9 s server render off almost every visit. Browsers still
// revalidate (max-age=0), and a new deployment purges the CDN cache.
function cacheHtmlAtEdge(request: Request, response: Response): Response {
  if (request.method !== "GET" || response.status !== 200) return response;
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return response;
  if (response.headers.has("vercel-cdn-cache-control")) return response;
  const out = new Response(response.body, response);
  out.headers.set("Vercel-CDN-Cache-Control", "max-age=3600, stale-while-revalidate=86400");
  return out;
}

// Baseline security headers for every rendered page (static files are served
// by the CDN and do not pass through here). No CSP yet: inline JSON-LD and GA
// would need nonces first.
function withSecurityHeaders(response: Response): Response {
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return response;
  const out = new Response(response.body, response);
  out.headers.set("X-Content-Type-Options", "nosniff");
  out.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  out.headers.set("X-Frame-Options", "SAMEORIGIN");
  out.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  return out;
}

// Every page URL is lower case, so /Services/Wedding-Planning would 404.
// Send such typos and old links to the real page in one 301. Files ("." in
// the path) and framework routes ("/_...") keep their case.
function lowerCaseRedirect(request: Request): Response | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") return undefined;
  const url = new URL(request.url);
  const { pathname } = url;
  if (pathname === pathname.toLowerCase() || pathname.startsWith("/_") || pathname.includes("."))
    return undefined;
  url.pathname = pathname.toLowerCase();
  return Response.redirect(url.toString(), 301);
}

// Crawlers lift route templates out of the JS bundle ("/areas/$slug", "/journal/$slug")
// and Search Console lists them as 404s. Send any such URL to its section page.
function templateRedirect(request: Request): Response | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") return undefined;
  const url = new URL(request.url);
  const at = url.pathname.search(/\/(\$|%24)[a-z]/i);
  if (at < 0) return undefined;
  const section = url.pathname.slice(0, at).replace(/\/category$/, "") || "/";
  url.pathname = section;
  url.search = "";
  return Response.redirect(url.toString(), 301);
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const redirect = templateRedirect(request) ?? lowerCaseRedirect(request);
    if (redirect) return redirect;
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return withSecurityHeaders(
        cacheHtmlAtEdge(
          request,
          dropModulePreloads(await normalizeCatastrophicSsrResponse(response)),
        ),
      );
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
