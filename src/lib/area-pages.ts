/* ---------------------------------------------------------------------------
 * Service × area pages and generated area pages.
 *
 * URLs are flat and match the way people search:
 *   /mehndi-planning-johar-town-lahore     a service in an area
 *   /areas/dha-phase-5                     an area (generated unless it has
 *                                          an editorial page in locations.ts)
 *
 * The copy is assembled from hand-written variants, chosen by a stable hash
 * of the URL, and filled with facts that genuinely differ per area: the road
 * the kind of neighbourhood and where
 * its events are held, its landmarks and its nearest neighbours. Service
 * substance (lede, inclusions) comes from src/content/services.ts, so nothing
 * here promises more than the service pages do.
 * ------------------------------------------------------------------------- */

import { getLocation } from "@/content/locations";
import {
  KIND_LABEL,
  ZONE_LABEL,
  getLahoreArea,
  isNearbyFirst,
  lahoreAreas,
  nearbyAreas,
  type LahoreArea,
} from "@/content/lahore-areas";
import { services, type Service } from "@/content/services";
import { site } from "@/content/site";
import type { Crumb } from "@/lib/seo";

/* ------------------------------- routing ------------------------------- */

/** A destination wedding is, by definition, not tied to a Lahore neighbourhood. */
export const areaServices: Service[] = services.filter((s) => s.slug !== "destination-weddings");
const serviceOrdinal = new Map(areaServices.map((s, i) => [s.slug, i]));

const cityTail = (a: LahoreArea) => (a.slug.endsWith("lahore") ? a.slug : `${a.slug}-lahore`);
export const comboSlug = (s: Service, a: LahoreArea) => `${s.slug}-${cityTail(a)}`;
export const comboPath = (s: Service, a: LahoreArea) => `/${comboSlug(s, a)}`;
export const areaPagePath = (a: LahoreArea) => `/areas/${a.slug}`;
export const hasEditorialPage = (a: LahoreArea) => Boolean(getLocation(a.slug));
export const areaDisplay = (a: LahoreArea) =>
  a.slug === "dha-lahore" ? "DHA Lahore" : `${a.name}, Lahore`;

export interface Combo {
  service: Service;
  area: LahoreArea;
}
const comboIndex = new Map<string, Combo>();
for (const service of areaServices)
  for (const area of lahoreAreas) comboIndex.set(comboSlug(service, area), { service, area });

export const resolveCombo = (slug: string) => comboIndex.get(slug.toLowerCase());
export const allCombos = () => [...comboIndex.values()];
export const isComboPath = (path: string) =>
  comboIndex.has(path.replace(/^\/+|\/+$/g, "").toLowerCase());

/** Areas whose /areas/<slug> page is generated rather than hand-written. */
export const generatedAreas = () => lahoreAreas.filter((a) => !hasEditorialPage(a));
/** Hero frames rotate by zone, so neighbouring area pages do not open alike. */
const ZONE_HERO: Record<LahoreArea["zone"], string> = {
  raiwind: "ae-25",
  johar: "ae-08",
  multan: "ae-04",
  central: "ae-13",
  ferozepur: "ae-24",
  dha: "ae-10",
  north: "ae-16",
};
export const generatedAreaHero = (a: LahoreArea) => ZONE_HERO[a.zone];

export function generatedAreaTrail(a: LahoreArea): Crumb[] {
  return [
    { name: "Home", path: "/" },
    { name: "Areas", path: "/areas" },
    { name: a.name, path: `/areas/${a.slug}` },
  ];
}

export const getGeneratedArea = (slug: string) => {
  const a = getLahoreArea(slug);
  return a && !hasEditorialPage(a) ? a : undefined;
};

/* ------------------------------- helpers ------------------------------- */

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
const pick = <T>(key: string, list: T[]): T => list[hash(key) % list.length];

/* Neighbouring areas sit next to each other in the directory, so rotating the
 * variant by the area's position guarantees that two adjacent areas never get
 * the same paragraph for the same service. */
const areaOrdinal = new Map(lahoreAreas.map((a, i) => [a.slug, i]));
const rotate = <T>(salt: string, a: LahoreArea, list: T[]): T =>
  list[(hash(salt) + (areaOrdinal.get(a.slug) ?? 0)) % list.length];
/* Service × area pages pick each slot from a hash of the area plus the
 * service's position: the same service differs from area to area, and two
 * services in one area never land on the same variant.
 * (Rotating every slot by the same ordinal made some pairs of areas match in
 * every slot at once, which is what made same-service pages near-duplicates.) */
const slot = <T>(s: Service, a: LahoreArea, salt: string, list: T[]): T =>
  list[(hash(`${a.slug}#${salt}`) + (serviceOrdinal.get(s.slug) ?? 0)) % list.length];

type Group = "wedding" | "celebration" | "catering" | "design" | "venue";
const GROUP: Record<string, Group> = {
  "wedding-planning": "wedding",
  "luxury-weddings": "wedding",
  "mehndi-planning": "wedding",
  "barat-planning": "wedding",
  "walima-planning": "wedding",
  "nikah-planning": "wedding",
  "corporate-events": "celebration",
  "birthday-events": "celebration",
  "private-events": "celebration",
  "luxury-catering": "catering",
  "live-bbq-catering": "catering",
  "outdoor-catering": "catering",
  "indoor-catering": "catering",
  "stage-decoration": "design",
  "floral-design": "design",
  "farmhouse-events": "venue",
  "venue-management": "venue",
};
const groupOf = (s: Service): Group => GROUP[s.slug] ?? "wedding";

/** What the event itself is called, for sentences like "your mehndi in …". */
const EVENT: Record<string, string> = {
  "wedding-planning": "wedding",
  "luxury-weddings": "luxury wedding",
  "mehndi-planning": "mehndi",
  "barat-planning": "barat",
  "walima-planning": "walima",
  "nikah-planning": "nikah",
  "corporate-events": "corporate event",
  "birthday-events": "birthday",
  "private-events": "private event",
  "luxury-catering": "catered dinner",
  "live-bbq-catering": "BBQ evening",
  "outdoor-catering": "outdoor function",
  "indoor-catering": "hall function",
  "stage-decoration": "reception",
  "floral-design": "celebration",
  "farmhouse-events": "farmhouse event",
  "venue-management": "function",
};
const eventOf = (s: Service) => EVENT[s.slug] ?? "event";
/** "a mehndi", "an event", "an outdoor event". */
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const aEvent = (s: Service) => `${/^[aeiou]/.test(eventOf(s)) ? "an" : "a"} ${eventOf(s)}`;

/** A title that fits search results: brand suffix only while it fits. */
/** The first description that fits the 165-character snippet. */
const fitDescription = (options: string[]) =>
  options.find((d) => d.length <= 165) ?? options[options.length - 1];

const fitTitle = (t: string) => (`${t} | ${site.short}`.length <= 65 ? `${t} | ${site.short}` : t);

/** Where the area sits relative to us, and who its neighbours are. */
function km(a: LahoreArea, b: LahoreArea) {
  const dLat = (a.lat - b.lat) * 111;
  const dLng = (a.lng - b.lng) * 111 * Math.cos(((a.lat + b.lat) / 2) * (Math.PI / 180));
  const d = Math.hypot(dLat, dLng);
  return d < 1 ? "under a kilometre" : `about ${Math.round(d)} km`;
}

/** Rough distances to the nearest areas: facts that differ for every area. */
const NEAR_LINES = [
  "From the middle of {area}, {n0} is {d0} away, {n1} {d1} and {n2} {d2}.",
  "{area}'s nearest neighbours are {n0} ({d0}), {n1} ({d1}) and {n2} ({d2}), measured centre to centre.",
  "Roughly speaking, {n0} lies {d0} from {area}, {n1} {d1} and {n2} {d2}.",
];
const GUEST_LINES = [
  "Guests for {anEvent} here often drive in from those areas, so we plan parking and arrival times for them as well.",
  "Families in {area} usually have relatives in those areas too, and the same team can cover the other functions of the week there.",
  "If part of the week is held in one of those areas instead, the same planners and crew move with you.",
  "Our crews work in those areas regularly, so the routes into {area} are familiar before the survey.",
];
function nearLine(a: LahoreArea, s: Service) {
  const near = nearbyAreas(a, 3);
  const t = slot(s, a, "n", NEAR_LINES)
    .replace(/\{n(\d)\}/g, (_, i) => near[+i]?.name ?? "")
    .replace(/\{d(\d)\}/g, (_, i) => (near[+i] ? km(a, near[+i]) : ""));
  return fill(`${t} ${slot(s, a, "g", GUEST_LINES)}`, s, a);
}

function neighbourhoodLine(a: LahoreArea, s?: Service) {
  const near = nearbyAreas(a, 3).map((n) => n.name);
  const where = `${a.name} sits ${zoneIn(a)}`;
  const tail = s
    ? `Guests for ${aEvent(s)} in ${a.name} often come from those areas too, and one team covering all of them keeps the ${eventOf(s)} simple.`
    : `Families here often have relatives across those areas, and one team covering all of them keeps a wedding week simple.`;
  return `${where}, with ${listNames(near)} as its nearest neighbours. ${tail}`;
}
const lower = (s: Service) => s.name.toLowerCase().replace("bbq", "BBQ");

function landmarkPhrase(a: LahoreArea) {
  if (a.landmarks.length >= 2) return `${a.landmarks[0]} and ${a.landmarks[1]}`;
  return a.landmarks[0] ?? ZONE_LABEL[a.zone];
}

/** Where the area sits, phrased so it never repeats the area's own name. */
const ZONE_IN: Record<LahoreArea["zone"], string> = {
  raiwind: "on the Raiwind Road side of the city",
  johar: "along the Canal belt",
  central: "in central Lahore",
  dha: "on the DHA and Cantt side of Lahore",
  ferozepur: "off Ferozepur Road in south Lahore",
  north: "in the old city and north Lahore",
  multan: "off Multan Road in west Lahore",
};
function zoneIn(a: LahoreArea) {
  const z = ZONE_IN[a.zone];
  return z.toLowerCase().includes(a.name.toLowerCase()) ? "in Lahore" : z;
}

function listNames(items: string[]) {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Where events in this kind of neighbourhood usually happen. */
const VENUES: Record<LahoreArea["kind"], string> = {
  society: "family homes with lawns, the society's community halls and parks, and marquees",
  town: "marriage halls, marquees and family homes",
  phase: "house lawns, the phase's marquees and halls, and club venues",
  locality: "family homes and rooftops, nearby marriage halls and community spaces",
  corridor: "farmhouses, marquees and banquet halls along the road",
};

/** The practical thing a crew has to get right in this kind of area. */
const LOGISTICS: Record<LahoreArea["kind"], string[]> = {
  society: [
    "For your {event} in {area}, gate passes and the society's event timings are cleared with security before the first truck arrives.",
    "Ahead of {anEvent} in {area}, we agree vehicle entry, generator placement and the noise cut-off with the society office.",
    "Societies like {area} set their own rules for marquees and late music, so we confirm them in writing before the {event} is booked.",
  ],
  town: [
    "If your {event} in {area} is in a hall, we read the contract first, because decor and outside-catering clauses decide what is possible.",
    "For {anEvent} in {area}, parking, generator capacity and the walk from kitchen to the furthest table are checked on a survey, not taken from a brochure.",
    "Halls in {area} are often booked back to back, so the build for your {event} is timed to the minute the previous function clears.",
  ],
  phase: [
    "For your {event} in {area}, DHA entry and event rules are handled in advance, so vendor vehicles are not held at the gate.",
    "A house-lawn {event} in {area} is planned around the neighbours, entry passes and the phase's sound limits.",
    "Lawns in {area} vary a great deal in size, so the layout for your {event} is drawn from measurements taken on the visit.",
  ],
  locality: [
    "Streets around {area} are narrow, so for your {event} deliveries come in smaller vehicles, in planned windows, with the cooking area agreed before the day.",
    "For {anEvent} in {area} we plan the route for every vehicle and keep the build compact enough for the lane outside.",
    "Older streets in {area} leave little room to park, so guest drop-off for your {event} is planned as carefully as the stage.",
  ],
  corridor: [
    "For {anEvent} along {area}, farmhouse access, approach lighting and generator back-up are planned in, because the road itself gives you none of them.",
    "On {area}, the arrival for your {event} matters most: parking, a lit approach and a clear drop-off at the gate.",
    "Venues along {area} sit some way off the main carriageway, so signage, a marshal at the turn and timed arrivals are part of the {event} plan.",
  ],
};

const TRAVEL = [
  "Our planners and crews come to {area} for the site survey, the build and the {event} itself, so one team runs it from first visit to clear-down.",
  "For {anEvent} in {area} we travel to you: the survey, the menu brief and the event day are all handled at your home or venue.",
  "We work across the whole of Lahore, and {area} is covered by the same planners and kitchen brigade as every other part of the city.",
  "There is no separate {area} team: the planner you meet first is the one who runs your {event} on the day.",
  "A planner comes to {area} for the first meeting, measures the venue, and stays with your {event} until clear-down.",
];

function distanceLine(a: LahoreArea, s: Service) {
  return fill(rotate(s.slug + "t", a, TRAVEL), s, a);
}

/* ---------------------------- service × area ---------------------------- */

const LEDES: Record<Group, string[]> = {
  wedding: [
    "{Service} for families in {area}, planned by one team from the first visit to the last guest leaving.",
    "Your {event} in {area}, designed, catered and run by the same people from start to finish.",
    "{Service} in {area} with decor, catering and the run of the day held by one accountable team.",
    "One planner for your {event} in {area}: decor, food and timings, agreed in writing before the day.",
  ],
  celebration: [
    "{Service} in {area}, planned with the same care we give a wedding for eight hundred.",
    "From the first idea to the last plate, your {event} in {area} handled by one team.",
    "{Service} in {area} with a written plan, a fixed menu and a crew that arrives before you do.",
    "Your {event} in {area}, sized to your guest list and run by one planner from start to finish.",
  ],
  catering: [
    "{Service} in {area}: menus planned with you, cooked by our own kitchen and served on time.",
    "Hot food, on time, at your {event} in {area}. {Service} from our own kitchen.",
    "Our kitchen, our brigade, your {event} in {area}: menus tasted and agreed before the day.",
    "{Service} in {area}, with food cooked by our own team and served when you say.",
  ],
  design: [
    "{Service} in {area}, drawn, built in our workshop and installed on the day.",
    "The part of your {event} in {area} that every photograph is taken in front of.",
    "{Service} in {area}, measured on site and built to the venue rather than to a catalogue.",
    "Stage, flowers and light for your {event} in {area}, designed as one piece.",
  ],
  venue: [
    "{Service} for {area}: the venue chosen, built and run so the family can be guests.",
    "Someone has to stand at the gate from six in the morning. For events in {area}, that is us.",
    "{Service} in {area}, from the first survey to the last chair packed away.",
    "The venue side of your {event} in {area}: access, power, seating and clear-down, handled.",
  ],
};

const AREA_PARAS: string[] = [
  "{area} is a {kind} {zoneIn}. Our crews know the roads around {landmarks}, and we plan your {event} around the area rather than around a template.",
  "We survey every venue in {area} before quoting, so the plan for your {event} fits the real space near {landmarks} and not a picture of it.",
  "Our planners visit {area} before writing a proposal, and the plan for your {event} is drawn for that venue and its approach from {landmarks}.",
  "Every {event} we plan in {area} starts with a walk-through: where guests arrive, where the stage sits and where the kitchen can work. Around {landmarks} we already know the approach roads.",
  "{area}, a {kind} {zoneIn}, has its own rhythm for events, and the timings, access and parking for your {event} are planned around it, starting from the roads near {landmarks}.",
];

const SERVICE_PARAS: Record<Group, string[]> = {
  wedding: [
    "For a {event} in {area}, decor, catering and the running order sit under one plan and one point of contact, so the family is not managing five vendors on the day.",
    "Your {event} in {area} gets one planner who holds the guest flow, the stage, the food and the timings together from the first meeting to the last car leaving.",
    "We bring the whole {event} to {area}: the design, the kitchen, the service staff and the people who keep time, all answering to one planner.",
    "A {event} in {area} is planned as one day, not as a list of vendors: decor, food and timings are briefed together and checked together.",
  ],
  celebration: [
    "For {anEvent} in {area}, we scale the plan to the guest list rather than to a fixed package, and one person is answerable for all of it.",
    "We plan {anEvent} in {area} from the guest list outwards: seating, food, decor and timings, with one person to call.",
    "In {area}, {anEvent} gets the same planning as a wedding: a written run-sheet, an agreed menu and a crew that sets up before guests arrive.",
    "Whether it is forty guests or four hundred, {anEvent} in {area} is costed line by line and run by one planner on the day.",
  ],
  catering: [
    "Food for your {event} in {area} is cooked by our own kitchen team and served by our own brigade, planned around the venue's power and space.",
    "For {anEvent} in {area}, the menu is agreed with you, the kitchen set-up is checked on the survey, and service starts at the time you set.",
    "Our kitchen brigade travels to {area} with its own equipment, so hot food for your {event} does not depend on the venue's kitchen.",
    "We plan catering in {area} around the guest count and the space: where the live counters go, how food reaches the furthest table, and when service starts.",
  ],
  design: [
    "For {anEvent} in {area}, the stage, florals and lighting are drawn as one design, built in our workshop and installed on the day.",
    "The backdrop for your {event} in {area} is sized to the venue measured on the survey, so it photographs well from every side.",
    "In {area} we design the stage around the room or lawn you have: its height, its light after sunset, and where the photographer will stand.",
    "Florals, fabric and light for your {event} in {area} are planned together, so the setting reads as one piece rather than a collection of rentals.",
  ],
  venue: [
    "For {anEvent} in {area}, we handle the venue from the first survey to the clear-down, so the family can be guests.",
    "Someone has to stand at the gate from early morning. For {anEvent} in {area}, that is our team: access, power, seating and clear-down.",
    "We match {anEvent} in {area} to a venue that suits the guest count, then run the set-up, the day and the clear-down.",
    "Before anything is booked for {area}, we check the venue's power, parking and kitchen space, so your {event} does not discover problems on the day.",
  ],
};

function fill(t: string, s: Service, a: LahoreArea) {
  const inc = s.inclusions
    .slice(1, 5)
    .map((i) => i.title.toLowerCase())
    .filter(Boolean);
  return t
    .replace(/\{Service\}/g, s.name)
    .replace(/\{service\}/g, lower(s))
    .replace(/\{anEvent\}/g, aEvent(s))
    .replace(/\{event\}/g, eventOf(s))
    .replace(/\{area\}/g, a.name)
    .replace(
      /\{kind\}/g,
      KIND_LABEL[a.kind].replace(/^(?!DHA)\S+/, (w) => w.toLowerCase()),
    )
    .replace(/\{zoneIn\}/g, zoneIn(a))
    .replace(/\{zone\}/g, ZONE_LABEL[a.zone])
    .replace(/\{venues\}/g, VENUES[a.kind])
    .replace(/\{landmarks\}/g, landmarkPhrase(a))
    .replace(/\{lede\}/g, s.lede)
    .replace(/\{inclusions\}/g, listNames(inc));
}

export interface ComboContent {
  path: string;
  h1: string;
  planHeading: string;
  eventName: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  lede: string;
  paragraphs: string[];
  answers: { q: string; a: string }[];
  ctaTitle: string;
}

/* How people actually search for each service, in English and Roman Urdu.
 * Used in one natural FAQ, the meta description and Service.alternateName,
 * so a page answers every common phrasing of its own query. */
const SEARCH_TERMS: Record<string, string[]> = {
  "wedding-planning": ["wedding planner", "shadi planner", "wedding organizer"],
  "luxury-weddings": ["luxury wedding planner", "high-end wedding decor", "royal wedding setup"],
  "mehndi-planning": ["mehndi decor", "mehndi stage decoration", "mehndi ki decoration"],
  "barat-planning": ["barat decor", "barat stage decoration", "barat ki decoration"],
  "walima-planning": ["walima decor", "walima stage decoration", "walima catering"],
  "nikah-planning": ["nikah decor", "nikah setup at home", "nikkah stage"],
  "corporate-events": [
    "corporate event planner",
    "corporate event management",
    "company dinner organiser",
  ],
  "birthday-events": ["birthday party planner", "birthday decoration", "kids birthday party"],
  "private-events": ["private party planner", "engagement decor", "baby shower decoration"],
  "luxury-catering": ["catering services", "wedding caterers", "shadi catering"],
  "live-bbq-catering": ["BBQ catering", "live bar bq", "BBQ party catering"],
  "outdoor-catering": ["outdoor caterers", "farmhouse catering", "lawn catering"],
  "indoor-catering": ["home catering", "hall catering", "dawat catering"],
  "stage-decoration": ["wedding decorators", "stage decorators", "shadi decoration"],
  "floral-design": ["fresh flower decoration", "floral decorators", "wedding flower decor"],
  "farmhouse-events": ["farmhouse for wedding", "farmhouse for events", "wedding farmhouse"],
  "venue-management": ["event venue", "wedding venue", "marquee for wedding"],
};
export const searchTerms = (s: Service) => SEARCH_TERMS[s.slug] ?? [lower(s)];

/** What drives the price, by kind of service. */
const COST: Record<Group, string> = {
  wedding: "A {event} is priced on the guest count, the menu and the decor brief.",
  celebration: "A {event} is priced on the guest count, the menu and how much is built on site.",
  catering: "Catering is priced per head; our packages are listed on the menu page.",
  design: "A {event} setup is priced on the size of the stage, the florals and the lighting.",
  venue: "A {event} is priced on the venue, the guest count and the build it needs.",
};

export function comboContent({ service: s, area: a }: Combo): ComboContent {
  const path = comboPath(s, a);
  const g = groupOf(s);
  const where = areaDisplay(a);

  const pick = <T>(salt: string, list: T[]) => slot(s, a, salt, list);
  const paragraphs = [
    fill(pick("a", AREA_PARAS), s, a),
    nearLine(a, s),
    fill(pick("s", SERVICE_PARAS[g]), s, a),
    `${fill(pick("t", TRAVEL), s, a)} ${fill(pick("l", LOGISTICS[a.kind]), s, a)}`,
  ];

  const answers: { q: string; a: string }[] = [
    {
      q: `Do you offer ${lower(s)} in ${where}?`,
      a: pick("q1", [
        `Yes. ${site.name} provides ${lower(s)} in ${a.name}. The team travels to ${a.name} for the survey and the event day.`,
        `Yes. ${a.name} is part of our regular coverage: a planner visits for the survey, and the same team runs the ${eventOf(s)} on the day.`,
        `Yes, we plan ${lower(s)} in ${a.name}, with the full list of what is included shown above.`,
      ]),
    },
    {
      q: `${cap(searchTerms(s)[0])} in ${a.name}: is that you?`,
      a: `Yes. Families looking for ${listNames(searchTerms(s).map((t) => `${t} in ${a.name}`))} reach the same team at ${site.name}, one call for the whole ${eventOf(s)}.`,
    },
    {
      q: `Where can ${aEvent(s)} in ${a.name} be held?`,
      a: pick("q3", [
        `${cap(eventOf(s))}s in ${a.name} are usually held at ${VENUES[a.kind]}${
          s.slug === "indoor-catering"
            ? ", and we plan the service around the room you have"
            : ", or at a farmhouse or hall of your choosing"
        }.`,
        `Most families in ${a.name} use ${VENUES[a.kind]}. We also plan ${eventOf(s)}s at farmhouses and halls elsewhere in Lahore.`,
      ]),
    },
    {
      q: `How much does ${lower(s)} in ${a.name} cost?`,
      a: `${COST[g].replace("{event}", eventOf(s))} ${pick("q4", [
        `Every ${eventOf(s)} quote for ${a.name} is written in full before you commit.`,
        `After the visit in ${a.name} you get an itemised quote in writing, before any payment.`,
      ])}`,
    },
    {
      q: `How do we book ${lower(s)} in ${a.name}?`,
      a: pick("q5", [
        `Call or WhatsApp ${site.phoneDisplay} with the date of your ${eventOf(s)}. A planner replies ${site.responseTime.toLowerCase()} and visits the venue in ${a.name}.`,
        `Send the date and a rough guest count on WhatsApp to ${site.phoneDisplay}. We reply ${site.responseTime.toLowerCase()}, then arrange a visit in ${a.name}.`,
      ]),
    },
  ];

  const h1 = `${s.name} in ${where}`;
  return {
    path,
    h1,
    planHeading: `How we plan your ${eventOf(s)} in ${a.name}`,
    eventName: eventOf(s),
    metaTitle: fitTitle(`${s.name} in ${where}`),
    metaDescription: fitDescription([
      `${s.name} in ${a.name}, Lahore: ${listNames(searchTerms(s).slice(0, 2))} by ${site.short}, one team for the whole ${eventOf(s)}. Call ${site.phoneDisplay}.`,
      `${s.name} in ${a.name}, Lahore: ${searchTerms(s)[0]} by ${site.short}. Call ${site.phoneDisplay}.`,
      `${s.name} in ${a.name}, Lahore by ${site.short}. Call ${site.phoneDisplay}.`,
    ]),
    kicker: `${KIND_LABEL[a.kind]} · ${ZONE_LABEL[a.zone]}`,
    lede: fill(pick("h", LEDES[g]), s, a),
    paragraphs,
    answers,
    ctaTitle: `Planning ${aEvent(s)} in ${a.name}?`,
  };
}

/** Same service in the nearest areas: the sideways links of the coverage web. */
export function nearbyCombos(c: Combo, count = 6) {
  return nearbyAreas(c.area, count).map((a) => ({
    area: a,
    path: comboPath(c.service, a),
  }));
}

/** Every other service in the same area. */
export function siblingCombos(c: Combo, count = 6) {
  const related = c.service.related.filter((slug) => slug !== c.service.slug);
  const sameGroup = areaServices
    .filter((s) => s.slug !== c.service.slug && groupOf(s) === groupOf(c.service))
    .map((s) => s.slug);
  const order = [...new Set([...related, ...sameGroup, ...areaServices.map((s) => s.slug)])];
  return order
    .filter((slug) => slug !== c.service.slug)
    .map((slug) => areaServices.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s))
    .slice(0, count)
    .map((s) => ({ service: s, path: comboPath(s, c.area) }));
}

/* ---------------------------- generated area ---------------------------- */

export interface AreaContent {
  path: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  lede: string;
  paragraphs: string[];
  facts: { label: string; value: string }[];
  answers: { q: string; a: string }[];
}

const AREA_LEDES = [
  "Weddings, celebrations and catering in {area}, planned and run by a team that comes to you.",
  "Event management and catering for families in {area}, with one team answerable for all of it.",
  "From a nikah at home to a full wedding week, events in {area} planned by one team.",
];

export function areaContent(a: LahoreArea): AreaContent {
  const path = areaPagePath(a);
  const where = areaDisplay(a);
  // Area pages talk about events in general, not one service.
  const dummy = { ...areaServices[0], slug: "_area", name: "Events" } as Service;
  return {
    path,
    h1: `Event Management & Catering in ${where}`,
    metaTitle: fitTitle(`Event Planner & Catering in ${where}`),
    metaDescription: fitDescription([
      `Event planner, wedding decor and catering in ${a.name}, Lahore by ${site.short}. Catering from Rs 2,600 per guest. Call ${site.phoneDisplay}.`,
      `Event planner, wedding decor and catering in ${a.name}, Lahore by ${site.short}, one team for planning, decor and food. Call ${site.phoneDisplay}.`,
      `Event planner and catering in ${a.name}, Lahore by ${site.short}. Call ${site.phoneDisplay}.`,
    ]),
    kicker: `${KIND_LABEL[a.kind]} · ${ZONE_LABEL[a.zone]}`,
    lede: fill(pick(path, AREA_LEDES), dummy, a),
    paragraphs: [
      fill(pick(path + "a", AREA_PARAS), dummy, a),
      `${distanceLine(a, dummy)} ${fill(pick(path + "l", LOGISTICS[a.kind]), dummy, a)}`,
      neighbourhoodLine(a),
    ],
    facts: [
      { label: "Area", value: `${a.name} (${KIND_LABEL[a.kind].toLowerCase()})` },
      { label: "Part of Lahore", value: ZONE_LABEL[a.zone] },
      { label: "Where events are held", value: VENUES[a.kind] },
      {
        label: "Services here",
        value: `${areaServices.length} services, from wedding planning to live BBQ`,
      },
      { label: "Coverage", value: site.serviceArea },
      { label: "Reply time", value: site.responseTime },
    ],
    answers: [
      {
        q: `Do you plan events in ${where}?`,
        a: `Yes. ${site.name} plans weddings, celebrations and catering in ${a.name}. Our planners and crews travel to ${a.name} for surveys and event days.`,
      },
      {
        q: `Are you an event planner in ${a.name}?`,
        a: `Yes. For an event planner, wedding planner, caterers or wedding decorators in ${a.name}, ${site.name} is one team for all four.`,
      },
      {
        q: `Do you have an office in ${a.name}?`,
        a: `No. We have no branch office in ${a.name}; our planners and crews travel to ${a.name} for visits and event days.`,
      },
      {
        q: `Which services do you offer in ${a.name}?`,
        a: `Wedding planning (mehndi, barat, nikah, walima), stage and floral decor, luxury, outdoor, indoor and live BBQ catering, corporate, birthday and private events, and venue management.`,
      },
      {
        q: `How do we book an event in ${a.name}?`,
        a: `Call or WhatsApp ${site.phoneDisplay}, or send the enquiry form. A planner replies ${site.responseTime.toLowerCase()}.`,
      },
    ],
  };
}

export { isNearbyFirst };
