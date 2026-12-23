import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { useLiveRating } from "@/hooks/use-live-rating";


import { site, consultationSteps, stats } from "@/content/site";
import { photo, photosByIds } from "@/content/images";
import { services } from "@/content/services";
import { locations } from "@/content/locations";
import { portfolioCategories } from "@/content/portfolio";
import { testimonials } from "@/content/testimonials";
import { articlesByDate } from "@/content/journal";
import { homeFaqs } from "@/content/faqs";
import { uniqueFaqs } from "@/lib/entity-graph";
import { CtaBand } from "@/components/CtaBand";
import { CinematicBackdrop } from "@/components/CinematicBackdrop";
import { Plate } from "@/components/Plate";
import { Reveal, RevealOnLoad, RevealWords } from "@/components/motion/Reveal";
import { LuxLink, LuxTextLink } from "@/components/ui/LuxButton";
import { GoogleProfileLink } from "@/components/GoogleProfileLink";
import { ReviewQr } from "@/components/reviews/ReviewQr";
import { LuxAccordion } from "@/components/services/LuxAccordion";
import { pageMeta, jsonLd, itemListSchema, faqScripts } from "@/lib/seo";
import { preloadLinks } from "@/lib/img";
import { SmartImg } from "@/components/ui/SmartImg";

const HERO = "ae-22";
const HERO_FRAMES = ["ae-22", "ae-13", "ae-16", "ae-26"];
const HOME_PHOTOS = ["ae-13", "ae-14", "ae-10", "ae-16", "ae-26", "ae-03"];

export const Route = createFileRoute("/")({
  head: () => {
    const meta = pageMeta({
      title: "Event Planner & Wedding Catering in Lahore | Anayat Events",
      description:
        "Event planner and organizer in Lahore since 2016: weddings, mehndi, corporate events and decor, with catering from Rs 2,600 per guest. WhatsApp 0321 033 3224.",
      path: "/",
      image: photo(HERO).url,
    });
    const heroPreload = preloadLinks(HERO, photo(HERO).url, "100vw", true);
    return {
    ...meta,
    links: [
      ...(meta.links ?? []),
      // Discover the first cinematic frame in the initial document.
      ...heroPreload,
    ],
    scripts: [
      jsonLd(
        itemListSchema({
          name: "Signature services",
          path: "/",
          items: services.slice(0, 8).map((s) => ({
            name: s.name,
            path: `/services/${s.slug}`,
          })),
        }),
      ),
      // FAQPage for the homepage answers. uniqueFaqs() keeps this the only
      // page on the site marking these questions up.
      ...faqScripts(uniqueFaqs("/", homeFaqs), "/"),
    ],
    };
  },
  component: Home,
});

function Home() {
  const liveRating = useLiveRating();
  const frames = photosByIds(HERO_FRAMES);
  const gallery = photosByIds(HOME_PHOTOS);
  const featured = services.slice(0, 6);
  const journal = articlesByDate.slice(0, 3);

  return (
    <main className="overflow-x-clip bg-background">
      {/* ── I. Overture ─────────────────────────────────────────────── */}
      <RevealOnLoad>
      <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden">
        <CinematicBackdrop frames={frames} />

        {/* Vertical eyebrow rail */}
        <div className="pointer-events-none absolute top-1/2 left-6 hidden -translate-y-1/2 items-center gap-4 lg:flex">
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-gold [writing-mode:vertical-rl] rotate-180">
            Event management in Lahore · since {site.founded}
          </span>
          <span className="h-16 w-px bg-gradient-to-b from-gold to-transparent" />
        </div>

        <div className="relative mx-auto grid w-full max-w-[92rem] grid-cols-12 items-end gap-x-6 px-5 pt-28 pb-24 sm:px-6 sm:pt-32 sm:pb-28 md:px-12 lg:pl-24 lg:pb-24">
          {/* Headline column */}
          <div className="col-span-12 flex min-w-0 flex-col lg:col-span-7 lg:pr-12">
            <p className="mb-5 flex items-center gap-4 font-sans text-[10px] tracking-[0.4em] uppercase text-gold sm:mb-8 lg:hidden">
              <span className="h-px w-8 shrink-0 bg-gold" />
              Event management in Lahore · since {site.founded}
            </p>
            <h1 className="font-display text-[clamp(2.6rem,12vw,5rem)] leading-[0.94] font-light tracking-tight text-ivory lg:text-[6rem] xl:text-[7.4rem]">
              <RevealWords text="Event management" delay={120} step={60} />{" "}
              <span className="mt-1 block pl-4 sm:pl-10 md:pl-24">
                <span className="italic text-gold-light">
                  <RevealWords text="& wedding" delay={340} />
                </span>{" "}
                <RevealWords text="planning" delay={460} />
              </span>{" "}
              <span className="mt-1 block">
                <RevealWords text="in Lahore." delay={620} step={60} />
              </span>
            </h1>

            {/* The house line — the brand's signature phrase, kept in the hero
                directly beneath the headline rather than lost to the rewrite. */}
            <Reveal delay={700}>
              <p className="mt-5 font-display text-[1.15rem] leading-snug font-light text-ivory/75 italic sm:text-[1.35rem]">
                An evening built before you arrive at it.
              </p>
            </Reveal>

            <div className="mt-6 max-w-md">
              <Reveal delay={780}>
                <p className="font-sans text-[15px] leading-[1.85] font-light tracking-wide text-foreground/80 sm:text-[14px] sm:leading-[1.95]">
                  A luxury event management, wedding planning and catering house in Lahore — designing Barat,
                  Walima and corporate occasions with bespoke decor and gourmet menus. Trusted
                  across DHA, Bahria Town, Gulberg and every corner of the city.
                </p>
              </Reveal>
              {/* Mobile: full-width, thumb-sized actions. Desktop keeps the
                  hairline typographic links. */}
              <Reveal
                delay={900}
                className="mt-8 sm:mt-9"
                innerClassName="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-12 sm:gap-y-6"
              >
                <LuxLink
                  to="/contact"
                  tone="foil"
                  className="w-full justify-center py-4 text-center sm:hidden"
                >
                  Begin an enquiry
                </LuxLink>
                <LuxLink
                  to="/portfolio"
                  tone="ghost"
                  className="w-full justify-center py-4 text-center sm:hidden"
                >
                  View the work
                </LuxLink>

                <LuxLink to="/contact" tone="rule" className="hidden px-0 py-0 sm:inline-flex">
                  Begin an enquiry
                </LuxLink>
                <LuxLink
                  to="/portfolio"
                  tone="quiet"
                  arrow={false}
                  className="hidden px-0 py-0 text-ivory sm:inline-flex"
                >
                  View the work
                </LuxLink>
              </Reveal>
              <Reveal delay={1020} className="mt-7 sm:mt-8">
                <GoogleProfileLink label={`${liveRating.rating} on Google · ${liveRating.count} reviews`} />
              </Reveal>

            </div>
          </div>



          {/* Floating framed plate */}
          <div className="hidden self-center lg:col-span-4 lg:block">
            <Reveal variant="mask" delay={520}>
              <div className="aspect-[3/4] w-full border-[0.5px] border-gold/30 p-4">
                <div className="relative h-full w-full overflow-hidden">
                  <SmartImg
                    id="ae-05"
                    fallbackUrl={photo("ae-05").url}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    alt={photo("ae-05").alt}
                    className="h-full w-full object-cover contrast-125 transition-transform duration-[1400ms] [transition-timing-function:var(--ease-lux)] hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.45)]" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex sm:bottom-16 sm:gap-4 lg:bottom-10">
          <span className="h-9 w-px bg-gradient-to-b from-transparent via-gold to-transparent sm:h-12" />
          <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-ivory/70">
            Explore
          </span>
        </div>
      </section>
      </RevealOnLoad>

      {/* ── II. The count — type as architecture, no boxes ──────────── */}
      <section className="chapter light-left relative mx-auto max-w-[92rem] px-5 py-16 sm:px-6 sm:py-20 md:px-12 md:py-28 lg:py-40">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-16 sm:gap-y-16 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 110} className="relative min-w-0">
              <p className="font-display text-[2.6rem] leading-[0.85] font-light text-foil sm:text-[4.5rem] lg:text-[5.5rem]">
                {s.value}
              </p>
              <p className="mt-3 font-sans text-[10px] tracking-[0.28em] uppercase text-ivory sm:mt-6 sm:tracking-[0.34em]">
                {s.label}
              </p>
              <p className="mt-2 max-w-[26ch] font-sans text-[12.5px] leading-relaxed font-light text-muted-foreground sm:text-[13px]">
                {s.sub}
              </p>
            </Reveal>
          ))}
        </div>
      </section>



      {/* ── III. Manifesto — type-led, hairline creed, twin small plates ── */}
      <section className="chapter relative overflow-hidden pt-16 pb-16 sm:pt-20 sm:pb-20 md:pt-24 md:pb-24 lg:pt-36 lg:pb-40">
        <div className="mx-auto max-w-[92rem] px-5 sm:px-6 md:px-12">
          <div className="grid gap-y-12 md:gap-y-16 lg:grid-cols-12 lg:gap-x-16">
            {/* Statement */}
            <Reveal className="min-w-0 lg:col-span-7">
              <p className="flex items-center gap-5 font-sans text-[10px] tracking-[0.42em] uppercase text-gold">
                <span className="h-px w-10 shrink-0 bg-gold/60" />
                The house
              </p>
              <h2 className="mt-7 font-display text-[clamp(2rem,8.5vw,4.2rem)] leading-[1] font-light text-ivory md:mt-10">
                We do not sell decor.
                <span className="mt-2 block pl-5 italic text-gold-light sm:pl-8 lg:pl-20">
                  We take responsibility
                </span>
                <span className="block">for an evening.</span>
              </h2>
            </Reveal>

            {/* Offset narrow plate */}
            <Reveal variant="mask" delay={180} className="lg:col-span-4 lg:col-start-9 lg:mt-6">
              <div className="relative mx-auto w-full max-w-[16rem] sm:max-w-[19rem] lg:ml-auto lg:mr-0">
                <Plate image={photo("ae-05")} ratio="3/4" speed={0.5} sizes="(min-width: 640px) 19rem, 16rem" />
                <span className="pointer-events-none absolute -inset-3 border-[0.5px] border-gold/20" />
              </div>
            </Reveal>
          </div>

          {/* Creed — three tenets on hairlines, breaking the grid */}
          <div className="mt-16 grid gap-y-10 md:gap-y-14 lg:mt-28 lg:grid-cols-12 lg:gap-x-16">
            <Reveal delay={120} className="lg:col-span-3 lg:col-start-1 lg:pt-24">
              <div className="relative w-full max-w-[11rem] sm:max-w-[15rem]">
                <Plate
                  image={photo("ae-17")}
                  ratio="4/5"
                  speed={0.9}
                  fade="bottom"
                  sizes="(min-width: 640px) 15rem, 11rem"
                />
              </div>
            </Reveal>


            <div className="lg:col-span-8 lg:col-start-5">
              {[
                {
                  n: "I",
                  head: "One house, no strangers",
                  body: "Design, fabrication, florals, lighting and the kitchen all sit under one roof. Nothing is handed to a subcontractor and then hoped for.",
                },
                {
                  n: "II",
                  head: "The same face, first to last",
                  body: "The person who reads your first message stands at your gate on the night, and is still standing there when the last car leaves.",
                },
                {
                  n: "III",
                  head: "Held to the hour",
                  body: "It is why four hundred guests sit down within minutes of each other, and why the marigold is still fresh at one in the morning.",
                },
              ].map((t, i) => (
                <Reveal key={t.n} delay={i * 110}>
                  <article className="group/creed relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-5 py-8 sm:gap-x-8 md:py-10 lg:gap-x-14">
                    <span className="font-display text-[1.25rem] leading-none font-light text-gold-deep transition-colors duration-700 group-hover/creed:text-gold sm:text-[1.5rem]">
                      {t.n}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-[1.35rem] leading-tight font-light text-ivory sm:text-[1.5rem] lg:text-[2rem]">
                        {t.head}
                      </h3>
                      <p className="mt-3 max-w-xl font-sans text-[14px] leading-[1.9] font-light text-muted-foreground sm:mt-4 sm:leading-[2]">
                        {t.body}
                      </p>
                    </div>

                    <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-border" />
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-[900ms] [transition-timing-function:var(--ease-lux)] group-hover/creed:scale-x-100" />
                  </article>
                </Reveal>
              ))}

              <Reveal delay={260}>
                <LuxTextLink to="/about" className="mt-10">
                  Our story
                </LuxTextLink>
              </Reveal>
            </div>
          </div>
        </div>


        <Reveal
          variant="fade"
          duration={1600}
          className="pointer-events-none absolute -bottom-6 left-0 hidden w-full overflow-hidden lg:block"
        >
          <p className="ghost-word px-12 text-[9rem] whitespace-nowrap xl:text-[12rem]">
            You Think. We Do.
          </p>
        </Reveal>
      </section>

      {/* ── IV. Disciplines — staggered editorial index, no card grid ── */}
      <section className="chapter light-right relative mx-auto max-w-[92rem] px-5 py-16 sm:px-6 sm:py-20 md:px-12 md:py-28 lg:py-40">
        <div className="grid gap-10 md:gap-12 lg:grid-cols-[0.9fr_1.3fr]">
          <Reveal className="min-w-0 lg:sticky lg:top-32 lg:self-start">
            <p className="font-sans text-[10px] tracking-[0.42em] uppercase text-gold">What we do</p>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,8.5vw,4rem)] leading-[1.04] font-light text-ivory md:mt-8">
              Seventeen disciplines,
              <span className="block italic text-gold-light">one crew.</span>
            </h2>
            <p className="mt-6 max-w-md font-sans text-[14px] leading-[1.9] font-light text-muted-foreground">
              Wedding catering services in Lahore, luxury Barat and Walima decor, marquees,
              florals, lighting and full production — planned by the best event planners in
              Lahore, under one roof.
            </p>
            <LuxTextLink to="/services" className="mt-8 md:mt-10">
              All services
            </LuxTextLink>
          </Reveal>

          <ol className="min-w-0 lg:pt-6">
            {featured.map((s, i) => (
              <li key={s.slug} className="group/row relative">
                <Reveal delay={i * 60}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="relative grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4 py-6 sm:gap-x-8 sm:py-7 md:py-9 lg:ml-[var(--row-indent)] lg:gap-x-14"
                    style={{ "--row-indent": `${(i % 3) * 1.75}rem` } as CSSProperties}

                  >
                    <span className="font-sans text-[10px] tracking-[0.3em] text-gold-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[1.65rem] leading-tight font-light text-ivory transition-[color,transform] duration-[900ms] [transition-timing-function:var(--ease-lux)] group-hover/row:translate-x-2 group-hover/row:text-gold sm:text-[1.9rem] lg:text-[2.6rem]">
                        {s.name}
                      </span>
                      <span className="mt-3 block max-w-xl font-sans text-[14px] leading-[1.9] font-light text-muted-foreground opacity-80 transition-opacity duration-700 group-hover/row:opacity-100">
                        {s.lede}
                      </span>
                    </span>
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-100 bg-border" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-[900ms] [transition-timing-function:var(--ease-lux)] group-hover/row:scale-x-100" />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── V. Immersive frame — full bleed, blending both ends ─────── */}
      <section className="relative isolate">
        <Plate
          image={photo("ae-19")}
          ratio="16/9"
          speed={1.4}
          fade="both"
          sizes="100vw"
          className="min-h-[62svh] [&>div]:min-h-[62svh] md:min-h-[70svh] md:[&>div]:min-h-[70svh]"
        />
        {/* Legibility scrim — sits under the quote only, so the far side of the
            frame keeps its colour. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, color-mix(in oklab, var(--background) 84%, transparent) 0%, color-mix(in oklab, var(--background) 58%, transparent) 45%, color-mix(in oklab, var(--background) 12%, transparent) 85%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[92rem] px-5 sm:px-6 md:px-12">
            <Reveal variant="mask" duration={1400}>
              <p className="max-w-3xl font-display text-[clamp(1.5rem,6.2vw,3.2rem)] leading-[1.3] font-light text-ivory italic [text-shadow:0_2px_30px_rgba(0,0,0,0.85)]">
                “Light first. Then flowers. Then the food that people will still
                talk about in March.”
              </p>
            </Reveal>
          </div>
        </div>
      </section>


      {/* ── VI. Selected work — floating, uneven, magazine framing ──── */}
      <section className="chapter relative mx-auto max-w-[92rem] px-5 py-16 sm:px-6 sm:py-20 md:px-12 md:py-28 lg:py-40">
        <div className="flex flex-wrap items-end justify-between gap-6 md:gap-8">
          <Reveal className="min-w-0">
            <p className="font-sans text-[10px] tracking-[0.42em] uppercase text-gold">
              Selected work
            </p>
            <h2 className="mt-6 max-w-[14ch] font-display text-[clamp(2.1rem,8.5vw,4rem)] leading-[1.04] font-light text-ivory md:mt-8">
              Six rooms from a longer archive.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <LuxTextLink to="/vault">Enter the Vault</LuxTextLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-10 md:mt-20 md:gap-y-16 lg:grid-cols-12">

          <Reveal variant="mask" className="lg:col-span-5 lg:mt-24">
            <Plate image={gallery[0]} ratio="3/4" caption speed={0.6} />
          </Reveal>
          <Reveal variant="mask" delay={120} className="lg:col-span-7">
            <Plate image={gallery[1]} ratio="4/3" caption speed={0.35} />
          </Reveal>
          <Reveal variant="mask" delay={60} className="lg:col-span-4 lg:col-start-2">
            <Plate image={gallery[2]} ratio="1/1" caption speed={0.5} />
          </Reveal>
          <Reveal variant="mask" delay={140} className="lg:col-span-5 lg:mt-28">
            <Plate image={gallery[3]} ratio="4/5" caption speed={0.7} />
          </Reveal>
          <Reveal variant="mask" delay={100} className="lg:col-span-7">
            <Plate image={gallery[4]} ratio="16/10" caption speed={0.4} />
          </Reveal>
          <Reveal variant="mask" delay={180} className="lg:col-span-4 lg:col-start-8 lg:-mt-40">
            <Plate image={gallery[5]} ratio="3/4" caption speed={0.8} />
          </Reveal>
        </div>

        <Reveal className="mt-12 sm:mt-16 lg:mt-24" innerClassName="flex flex-wrap gap-x-8 gap-y-2 sm:gap-y-4 sm:gap-x-10 sm:gap-y-5">
          {portfolioCategories.map((c) => (
            <Link
              key={c.slug}
              to="/portfolio/$slug"
              params={{ slug: c.slug }}
              className="group/cat relative inline-flex min-h-11 items-center font-display text-xl font-light sm:min-h-0 text-muted-foreground transition-colors duration-500 hover:text-gold sm:text-2xl lg:text-3xl"
            >
              {c.name}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-[800ms] [transition-timing-function:var(--ease-lux)] group-hover/cat:origin-left group-hover/cat:scale-x-100" />
            </Link>
          ))}
        </Reveal>
      </section>

      {/* ── VII. Process — horizontal timeline over a dark plate ────── */}
      <section className="relative isolate overflow-hidden py-16 sm:py-20 md:py-28 lg:py-40">
        <div className="absolute inset-0 -z-10">
          <SmartImg
            id="ae-08"
            fallbackUrl={photo("ae-08").url}
            sizes="(max-width: 640px) 360px, 100vw"
            alt={photo("ae-08").alt}
            aria-hidden="true"
            className="h-full w-full object-cover opacity-[0.18] drift-slow"
          />
          {/* Legibility stack — this section is entirely type over photography. */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, var(--background) 0%, color-mix(in oklab, var(--background) 80%, transparent) 30%, color-mix(in oklab, var(--background) 80%, transparent) 70%, var(--background) 100%)",
            }}
          />
          <div className="absolute inset-0 vignette" />
        </div>

        <div className="mx-auto max-w-[92rem] px-5 sm:px-6 md:px-12">
          <Reveal>
            <p className="font-sans text-[10px] tracking-[0.42em] uppercase text-gold">
              The process
            </p>
            <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(2rem,8vw,3.6rem)] leading-[1.06] font-light text-ivory md:mt-8">
              Five unhurried movements, from first message to last guest.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-y-10 sm:grid-cols-2 sm:gap-x-10 md:mt-20 md:grid-cols-3 md:gap-x-12 md:gap-y-14 lg:grid-cols-5">
            {consultationSteps.map((s, i) => (
              <Reveal key={s.step} delay={i * 110} className="group/step relative min-w-0">
                <div className="mb-4 flex items-center gap-4 md:mb-6">
                  <span className="font-display text-[2.2rem] leading-none font-light text-gold-deep transition-colors duration-700 group-hover/step:text-gold md:text-[2.6rem]">
                    {s.step}
                  </span>
                  <span className="hairline flex-1 opacity-60" />
                </div>
                <h3 className="font-display text-lg font-light text-ivory md:text-xl">{s.title}</h3>
                <p className="mt-3 font-sans text-[13px] leading-[1.9] font-light text-muted-foreground md:mt-4">
                  {s.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* ── VIII. Voices — oversized pull quotes, no card walls ─────── */}
      <section className="chapter light-left relative mx-auto max-w-[92rem] px-5 py-16 sm:px-6 sm:py-20 md:px-12 md:py-28 lg:py-40">
        <Reveal>
          <p className="font-sans text-[10px] tracking-[0.42em] uppercase text-gold">
            {liveRating.rating} from {liveRating.count} Google reviews
          </p>
        </Reveal>

        <div className="mt-10 space-y-14 md:mt-16 md:space-y-20 lg:space-y-28">
          {testimonials.slice(0, 3).map((t, i) => (
            <Reveal
              key={t.id}
              delay={60}
              className={
                i === 1
                  ? "lg:ml-auto lg:max-w-3xl lg:text-right"
                  : i === 2
                    ? "lg:mx-auto lg:max-w-2xl"
                    : "lg:max-w-3xl"
              }
            >
              <blockquote className="font-display text-[clamp(1.35rem,5.6vw,2.6rem)] leading-[1.34] font-light text-ivory italic">
                “{t.quote}”
              </blockquote>
              <p className="mt-5 font-sans text-[10px] leading-[1.9] tracking-[0.28em] uppercase text-gold-deep md:mt-7 md:tracking-[0.32em]">
                {t.name} · {t.event} · {t.area}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 md:mt-20">
          <LuxTextLink to="/reviews">Read all reviews</LuxTextLink>
        </Reveal>

        <div className="mt-16 border-t-[0.5px] border-gold/20 pt-14 md:mt-24 md:pt-20">
          <ReviewQr />
        </div>
      </section>


      {/* ── IX. Territory — split screen ────────────────────────────── */}
      <section className="relative grid items-stretch lg:grid-cols-[1fr_1fr]">
        <div className="relative order-2 min-h-[44svh] md:min-h-[50svh] lg:order-1">
          <Plate
            image={photo("ae-24")}
            ratio="3/4"
            speed={0.9}
            fade="sides"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full [&>div]:h-full"
          />
        </div>
        <div className="order-1 flex items-center px-5 py-16 sm:px-6 md:px-12 md:py-24 lg:order-2 lg:py-40 lg:pr-[max(3rem,calc((100vw-92rem)/2+3rem))]">
          <div className="min-w-0">
            <Reveal>
              <p className="font-sans text-[10px] tracking-[0.42em] uppercase text-gold">
                Where we work
              </p>
              <h2 className="mt-6 max-w-[16ch] font-display text-[clamp(2rem,8vw,3.4rem)] leading-[1.06] font-light text-ivory md:mt-8">
                From DHA to Bahria Town — every corner of Lahore, produced by the same team.
              </h2>
            </Reveal>
            <Reveal delay={140} className="mt-8 md:mt-12" innerClassName="flex flex-wrap gap-x-6 gap-y-4 sm:gap-x-8">

              {locations.map((l) => (
                <Link
                  key={l.slug}
                  to="/areas/$slug"
                  params={{ slug: l.slug }}
                  className="group/area relative inline-flex min-h-11 items-center font-sans text-[11px] tracking-[0.22em] uppercase text-muted-foreground transition-colors duration-500 hover:text-gold sm:min-h-0 sm:tracking-[0.26em]"
                >
                  {l.shortName}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-700 group-hover/area:origin-left group-hover/area:scale-x-100" />
                </Link>
              ))}
            </Reveal>
            <Reveal delay={220} className="mt-10 md:mt-14">
              <LuxLink to="/areas" tone="ghost">
                All service areas
              </LuxLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── X. Journal — one lead story, two whispers ───────────────── */}
      <section className="chapter relative mx-auto max-w-[92rem] px-5 py-16 sm:px-6 sm:py-20 md:px-12 md:py-28 lg:py-40">
        <div className="flex flex-wrap items-end justify-between gap-6 md:gap-8">
          <Reveal className="min-w-0">
            <p className="font-sans text-[10px] tracking-[0.42em] uppercase text-gold">
              The journal
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,8.5vw,4rem)] leading-[1.04] font-light text-ivory md:mt-8">
              Written by the people
              <span className="block italic text-gold-light">who build it.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <LuxTextLink to="/journal">All writing</LuxTextLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-16 gap-y-12 md:mt-20 md:gap-y-14 lg:grid-cols-[1.35fr_1fr]">

          {journal[0] && (
            <Reveal variant="mask">
              <Link to="/journal/$slug" params={{ slug: journal[0].slug }} className="group/lead block">
                <Plate image={photo("ae-11")} ratio="16/10" />
                <p className="mt-6 font-sans text-[10px] tracking-[0.3em] uppercase text-gold-deep md:mt-8">
                  {journal[0].category} · {journal[0].readingTime}
                </p>
                <h3 className="mt-4 max-w-2xl font-display text-[clamp(1.6rem,6vw,2.6rem)] leading-[1.14] font-light text-ivory transition-colors duration-700 group-hover/lead:text-gold md:mt-5">
                  {journal[0].title}
                </h3>
                <p className="mt-4 max-w-xl font-sans text-[14px] leading-[1.9] font-light text-muted-foreground md:mt-5">

                  {journal[0].excerpt}
                </p>
              </Link>
            </Reveal>
          )}

          <div className="flex flex-col justify-center gap-10 md:gap-14 lg:pt-10">
            {journal.slice(1).map((a, i) => (
              <Reveal key={a.slug} delay={i * 120}>
                <Link to="/journal/$slug" params={{ slug: a.slug }} className="group/story block">
                  <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-deep">
                    {a.category} · {a.readingTime}
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(1.4rem,5.4vw,2rem)] leading-tight font-light text-ivory transition-[color,transform] duration-700 group-hover/story:translate-x-1.5 group-hover/story:text-gold md:mt-4">
                    {a.title}
                  </h3>
                  <p className="mt-3 font-sans text-[13px] leading-[1.9] font-light text-muted-foreground md:mt-4">
                    {a.excerpt}
                  </p>
                  <span className="mt-5 block h-px w-full origin-left scale-x-100 bg-border transition-colors duration-700 group-hover/story:bg-gold md:mt-6" />

                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── XI. Answers — the questions asked before the first call ──── */}
      <section className="chapter light-left relative mx-auto max-w-[92rem] px-5 py-16 sm:px-6 sm:py-20 md:px-12 md:py-28 lg:py-40">
        <div className="grid gap-10 md:gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-x-16">
          <Reveal className="min-w-0 lg:sticky lg:top-32 lg:self-start">
            <p className="font-sans text-[10px] tracking-[0.42em] uppercase text-gold">
              Before you call
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,8.5vw,4rem)] leading-[1.04] font-light text-ivory md:mt-8">
              The questions
              <span className="block italic text-gold-light">everyone asks first.</span>
            </h2>
            <p className="mt-6 max-w-md font-sans text-[14px] leading-[1.9] font-light text-muted-foreground">
              Straight answers on cost, coverage across Lahore, and how a full wedding week is
              actually run. More in the FAQ centre.
            </p>
            <LuxTextLink to="/faq" className="mt-8 md:mt-10">
              All answers
            </LuxTextLink>
          </Reveal>

          <div className="min-w-0">
            <LuxAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
