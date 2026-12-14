import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Chapter } from "@/components/content/Chapter";

import { FrameImg } from "@/components/ui/frame-img";
import { buttonVariants } from "@/components/ui/button";
import { media } from "@/lib/media";
import heroVideo from "@/assets/video/hero.mp4";
import {
  clientStrip,
  creativeCases,
  parentCases,
  people,
  testimonials,
} from "@/content/proof-and-people";
import { noteList } from "@/lib/note-list";
import {
  faqs,
  first90,
  industries,
  nextSteps,
  services,
  site,
  whoWeHelp,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

function SpeechBubble({
  text,
  author,
  role,
}: {
  text: string;
  author: string;
  role: string;
}) {
  return (
    <figure className="relative max-w-xl border-[3px] border-ink bg-paper px-5 py-4">
      <p className="text-[1.05rem] leading-relaxed">“{text}”</p>
      <figcaption className="mt-3 text-sm">
        <span className="font-semibold">{author}</span>
        <span className="text-muted"> · {role}</span>
      </figcaption>
    </figure>
  );
}

/**
 * The poster image is the first paint. The 2.2 MB video is not in the HTML and
 * is not requested until the page has finished loading, and not at all for
 * visitors who ask for less data or less motion.
 */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let idle = 0;
    const start = () => {
      idle = window.setTimeout(() => {
        video.src = heroVideo;
        video.play().catch(() => {});
      }, 400);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(idle);
    };
  }, []);
  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full bg-ink object-cover object-[32%_16%] sm:object-[40%_14%] lg:object-[45%_12%]"
      poster={media.heroPoster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
    />
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b-[3px] border-ink">
      <div className="relative grid h-[calc(100svh-8.25rem-3px)] min-h-min max-h-[52rem] w-full">
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/55 to-paper/10 sm:bg-none" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-paper/70 via-paper/20 to-transparent sm:block lg:bg-gradient-to-l" />
        <div className="absolute inset-x-0 bottom-0 hidden h-32 bg-gradient-to-t from-paper/35 to-transparent sm:block" />
        <span className="absolute right-4 top-4 font-display text-3xl text-manga-red drop-shadow-[2px_2px_0_#fff6e8] sm:right-6 sm:top-6 sm:text-4xl lg:right-10 lg:text-5xl">
          参上
        </span>
        <div className="relative z-10 self-end pt-40">
          <div className="mx-auto max-w-7xl px-4 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:px-8 sm:pb-12 lg:pb-16">
            <div className="max-w-xl lg:ml-auto">
              <p className="font-display text-[0.62rem] tracking-[0.14em] text-manga-red sm:text-xs sm:tracking-[0.22em]">
                <span className="sm:hidden">第01話 · CREATIVE SEO</span>
                <span className="hidden sm:inline">
                  第01話 · CREATIVE SEO · {site.serving}
                </span>
              </p>
              <h1 className="mt-3 font-display text-[1.7rem] leading-[1.12] sm:mt-4 sm:text-4xl lg:text-[2.85rem]">
                <span className="block text-[0.52em] tracking-[0.08em] text-paper/80">
                  SHINOBI SEO
                </span>
                SEO FOR GAMES, FILM,
                <span className="block text-manga-red">MUSIC AND THE ARTS.</span>
              </h1>
              <p className="manga-panel mt-3 max-w-md bg-paper/95 px-3 py-2 text-sm font-bold leading-relaxed text-ink sm:mt-5 sm:text-[1.05rem] sm:leading-[1.65]">
                Search and web development for studios, labels, galleries and
                other creative businesses whose best work sits where a search
                engine cannot read it. Based in Quezon City, working with
                clients overseas. Shinobi is a studio of{" "}
                <a
                  href={site.parentUrl}
                  className="font-bold text-manga-red underline underline-offset-4 hover:text-ink"
                >
                  {site.parentName}
                </a>
                , the parent company.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
                <Link
                  to="/contact"
                  className={cn(
                    buttonVariants({ variant: "accent", size: "lg" }),
                    "w-full sm:w-auto",
                  )}
                >
                  Request an SEO review
                </Link>
                <Link
                  to="/industries"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "w-full sm:w-auto",
                  )}
                >
                  Find your sector
                </Link>
              </div>
              <div className="mt-5 grid max-w-md grid-cols-3 gap-2 sm:mt-10 sm:gap-3">
                {[
                  { k: "Lead's SEO experience", v: `${site.experience} yrs` },
                  { k: "Parent-company cases", v: String(parentCases.length) },
                  { k: "Creative sectors", v: String(industries.length) },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="manga-panel bg-paper/90 px-2 py-2 text-center sm:px-3 sm:py-3"
                  >
                    <p className="font-display text-base leading-none sm:text-lg">
                      {s.v}
                    </p>
                    <p className="mt-1 text-[0.58rem] uppercase tracking-wider text-muted sm:mt-1.5 sm:text-[0.65rem]">
                      {s.k}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientStrip() {
  return (
    <section className="border-b-[3px] border-ink bg-ink text-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-8 sm:px-8">
        <p className="shrink-0 font-display text-xs tracking-[0.18em] text-manga-red">
          BRIGHT FORGE SEO CLIENTS
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/80">
          {clientStrip.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhoBlock() {
  return (
    <section className="border-b-[3px] border-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Chapter n="02" jp="誰">
            Who this is for
          </Chapter>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Each creative sector loses search
            <span className="text-manga-red"> in its own way.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            A game, a reel, an album and an exhibition are found through
            different searches and lost to different competitors. These are the
            problems we are asked about most.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {whoWeHelp.map((w) => (
            <li key={w.name}>
              <a href={w.href} className="manga-panel block h-full p-5 hover:bg-paper-2">
                <h3 className="font-display text-xl">{w.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServicesBlock() {
  return (
    <section className="border-b-[3px] border-ink">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <Chapter n="03" jp="術">
          SEO services
        </Chapter>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl">
          Six services.
          <span className="text-manga-red"> All for creative sites.</span>
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link
                to="/seo-services/$slug"
                params={{ slug: s.slug }}
                className={cn(
                  "flex h-full min-h-[210px] flex-col justify-between p-5",
                  i % 2 === 0 ? "manga-panel" : "manga-panel-red",
                )}
              >
                <p className="font-display text-xs text-manga-red">{s.index}</p>
                <div>
                  <p className="font-display text-xl">{s.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-faint">{s.mangaName}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.lede}</p>
                </div>
                <p className="mt-4 font-display text-xs text-manga-red">Open →</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/seo-services" className={buttonVariants({ variant: "outline" })}>
            All SEO services
          </Link>
          <Link to="/development" className={buttonVariants({ variant: "outline" })}>
            Web development
          </Link>
        </div>
      </div>
    </section>
  );
}

function First90() {
  return (
    <section className="border-b-[3px] border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Chapter n="04" jp="九十">
            First 90 days
          </Chapter>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            What the first three months look like.
          </h2>
          <div className="manga-panel mt-6 overflow-hidden">
            <FrameImg
              src={media.strategyTable}
              alt=""
              className="aspect-[16/10] w-full"
            />
          </div>
        </div>
        <ol className="lg:col-span-8">
          {first90.map((s) => (
            <li
              key={s.days}
              className="border-b border-paper/20 py-5 first:pt-0 last:border-0"
            >
              <p className="font-display text-xs text-manga-red">{s.days}</p>
              <h3 className="mt-1 text-xl font-semibold">{s.name}</h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-paper/70">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CasesBlock() {
  const shown = parentCases.slice(0, 3);
  const images = [media.caseKite, media.caseHelio, media.caseNorthline];
  return (
    <section className="border-b-[3px] border-ink">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <Chapter n="05" jp="伝説">
          Case studies
        </Chapter>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl">
          What we can show you
          <span className="text-manga-red"> so far.</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          {creativeCases.length === 0
            ? "We have not published a case from games, film, music or the arts yet, and we will not pass off another sector's result as one. "
            : ""}
          The results below are from clients of{" "}
          <a
            href={site.parentUrl}
            className="underline underline-offset-4 hover:text-manga-red"
          >
            {site.parentName}
          </a>
          , our parent company. Same team, same methods.
        </p>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {shown.map((c, i) => (
            <li key={c.id} className="manga-panel overflow-hidden">
              <FrameImg src={images[i % images.length]} alt="" className="aspect-[16/9] w-full" />
              <div className="border-t-[3px] border-ink p-5">
                <p className="text-[0.7rem] uppercase tracking-wider text-muted">
                  {c.sector} · {c.period} · {site.parentName}
                </p>
                <h3 className="mt-1 font-display text-xl">
                  {c.named ? c.clientName : c.description}
                </h3>
                <p className="mt-3 font-display text-3xl text-manga-red">{c.result}</p>
                <p className="text-xs text-muted">{c.resultLabel}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/cases" className={cn(buttonVariants({ variant: "outline" }), "mt-8")}>
          All case studies
        </Link>
      </div>
    </section>
  );
}

function CastBlock() {
  return (
    <section className="border-b-[3px] border-ink">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <Chapter n="06" jp="忍">
          The dojo
        </Chapter>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl">
          British-led.
          <span className="text-manga-red"> Philippines-based.</span>
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {people.map((p) => (
            <li key={p.name} className="manga-panel overflow-hidden">
              <FrameImg
                src={p.photo ?? media[p.image]}
                alt=""
                className="aspect-[4/5] w-full border-b-[3px] border-ink"
              />
              <div className="p-4">
                <h3 className="font-display text-xl">{p.name}</h3>
                <p className="mt-1 text-[0.7rem] uppercase tracking-wider text-manga-red">
                  {p.role}
                </p>
                <p className="mt-2 text-sm text-muted">{p.bio}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/about" className={cn(buttonVariants({ variant: "outline" }), "mt-8")}>
          About Shinobi
        </Link>
      </div>
    </section>
  );
}

function QuotesBlock() {
  const shown = testimonials.filter((q) => q.published);
  if (shown.length === 0) return null;
  return (
    <section className="border-b-[3px] border-ink bg-paper-2/50">
      <div className="mx-auto max-w-7xl space-y-5 px-5 py-14 sm:px-8">
        <Chapter n="07" jp="声">
          From a Bright Forge SEO client
        </Chapter>
        {shown.map((q) => (
          <SpeechBubble key={q.author} text={q.text} author={q.author} role={q.role} />
        ))}
      </div>
    </section>
  );
}

function IndustriesBlock() {
  return (
    <section className="border-b-[3px] border-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Chapter n="08" jp="領">
            Industries
          </Chapter>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Games, screens, stages
            <span className="text-manga-red"> and subcultures.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Nine sectors, one page each. Every page covers the search problems
            that sector has and what we do about them.
          </p>
          <Link
            to="/industries"
            className={cn(buttonVariants({ variant: "outline" }), "mt-7")}
          >
            All nine sectors
          </Link>
        </div>
        <ol className="divide-y-[2px] divide-ink border-y-[2px] border-ink lg:col-span-8">
          {industries.map((i, index) => (
            <li key={i.slug}>
              <Link
                to="/industries/$slug"
                params={{ slug: i.slug }}
                className="grid gap-2 py-5 transition-colors hover:text-manga-red sm:grid-cols-[3rem_1fr_2fr] sm:items-start sm:gap-5"
              >
                <span className="font-display text-xs text-manga-red">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-lg">{i.name}</span>
                  <span className="mt-1 block text-[0.65rem] uppercase tracking-wider text-faint">
                    {i.mangaName}
                  </span>
                </span>
                <span className="text-sm leading-relaxed text-muted">{i.lede}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function NotesBlock() {
  return (
    <section className="border-b-[3px] border-ink bg-paper-2/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Chapter n="09" jp="手記">
            Field notes
          </Chapter>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl">
            Five guides you can use
            <span className="text-manga-red"> without hiring us.</span>
          </h2>
        </div>
        <ul className="divide-y-[2px] divide-ink border-y-[2px] border-ink lg:col-span-8">
          {noteList.map((n) => (
            <li key={n.slug}>
              <Link
                to="/blog/$slug"
                params={{ slug: n.slug }}
                className="block py-4 font-display text-lg hover:text-manga-red"
              >
                {n.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FaqBlock() {
  return (
    <section className="border-b-[3px] border-ink">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <Chapter n="10" jp="問">
          Questions
        </Chapter>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl">
          Straight answers.
        </h2>
        <dl className="mt-8 divide-y-[2px] divide-ink border-y-[2px] border-ink">
          {faqs.map((f) => (
            <div key={f.q} className="grid gap-3 py-6 lg:grid-cols-12">
              <dt className="font-display text-lg lg:col-span-5">{f.q}</dt>
              <dd className="text-sm leading-relaxed text-muted lg:col-span-7">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CloseBlock() {
  return (
    <section className="border-t-[3px] border-ink bg-paper-2 text-ink">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:items-center lg:py-14">
        <div className="lg:col-span-5">
          <Chapter n="11" jp="次">
            Next
          </Chapter>
          <h2 className="mt-4 max-w-md font-display text-4xl sm:text-5xl">
            Request a review.
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            Send us the site and tell us what you want more of: wishlists,
            bookings, ticket sales, commissions or subscribers. We read it
            before we say anything about price.
          </p>
          <Link
            to="/contact"
            className={cn(buttonVariants({ variant: "accent", size: "lg" }), "mt-7")}
          >
            Request an SEO review
          </Link>
        </div>
        <ol className="border-[3px] border-ink bg-paper lg:col-span-7">
          {nextSteps.map((step, index) => (
            <li
              key={step.name}
              className="grid gap-2 border-b-2 border-ink px-4 py-4 last:border-b-0 sm:grid-cols-[3rem_12rem_1fr] sm:items-start sm:gap-4 sm:px-5"
            >
              <span className="font-display text-sm text-manga-red">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-semibold leading-snug">{step.name}</h3>
              <p className="text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <ClientStrip />
      <WhoBlock />
      <ServicesBlock />
      <First90 />
      <CasesBlock />
      <CastBlock />
      <QuotesBlock />
      <IndustriesBlock />
      <NotesBlock />
      <FaqBlock />
      <CloseBlock />
    </>
  );
}
