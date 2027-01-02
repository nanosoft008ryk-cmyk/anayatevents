/**
 * Real work on a location page (/<service>-<area>-lahore), keyed by that page's slug.
 *
 * The SEO audit of 2 Jan 2027 found the location pages read alike: only the area name
 * and distances change. What makes one of them worth ranking is proof that the house
 * actually worked there: an event, its photos and the client's words. This file holds
 * that proof. A page with an entry shows a "Recently in <area>" section; a page without
 * one shows nothing extra. No page is removed or hidden (owner: keep every indexed page).
 *
 * Fill ONLY with facts from the owner: a real event, real photos from it (ids from
 * src/content/images.ts), a review the client actually gave. Never invent any of it.
 *
 * Example entry (do not uncomment without real data):
 *   "wedding-planning-dha-lahore": [{
 *     when: "November 2026",
 *     venue: "A private lawn in DHA Phase 6",
 *     guests: 450,
 *     summary: "Three-day wedding week: mehndi stage, barat marquee and walima dinner for 450.",
 *     photos: ["ae-14", "ae-15"],
 *     review: { author: "Client name", text: "Their words.", url: "https://maps.app.goo.gl/..." },
 *   }],
 */
export interface AreaProof {
  /** Month and year, e.g. "November 2026". */
  when: string;
  /** Venue or kind of place, as the client is happy to have it named. */
  venue: string;
  guests?: number;
  /** What the house built, in one or two plain sentences. */
  summary: string;
  /** Photo ids from src/content/images.ts taken at this event. */
  photos: string[];
  review?: { author: string; text: string; url?: string };
}

export const areaProof: Record<string, AreaProof[]> = {};

export function proofFor(slug: string): AreaProof[] {
  return areaProof[slug] ?? [];
}
