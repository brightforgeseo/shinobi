import { useState } from "react";
import {
  ChevronDown,
  CodeXml,
  Files,
  ShoppingBag,
  Sparkles,
  Route as RouteIcon,
  Users,
  type LucideIcon,
} from "lucide-react";
import { media } from "@/lib/media";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/content/PageHero";
import { SiteShell } from "@/components/layout/SiteShell";
import { buttonVariants } from "@/components/ui/button";
import { first90, services, site } from "@/lib/site-data";

export const Route = createFileRoute("/seo-services/")({
  component: Page,
  head: () => ({
    meta: [
      { title: "SEO Services for Creative Businesses and Studios | Shinobi" },
      {
        name: "description",
        content:
          "Six SEO services for creative websites: technical SEO, audits and rewrites, ecommerce, AI search, website migration and white label work for agencies.",
      },
    ],
  }),
});

const icons: Record<string, LucideIcon> = {
  "technical-seo": CodeXml,
  "seo-audits": Files,
  "ecommerce-seo": ShoppingBag,
  "ai-search": Sparkles,
  "website-migration": RouteIcon,
  "white-label": Users,
};

const startingPoints = [
  {
    problem: "Nobody finds our site",
    slug: "seo-audits",
    answer:
      "Start with an SEO audit. If the cause is that the pages cannot be read, technical SEO follows.",
  },
  {
    problem: "Our work loads on click",
    slug: "technical-seo",
    answer:
      "Check what search engines receive before a visitor clicks. Make each piece of work available at its own web address.",
  },
  {
    problem: "We’re relaunching",
    slug: "website-migration",
    answer:
      "Plan the website migration before the new design is signed off. Match old addresses to the new pages so customers can still find you.",
  },
  {
    problem: "We sell products online",
    slug: "ecommerce-seo",
    answer:
      "Start with ecommerce SEO for categories, collections and product pages. Give seasonal launches somewhere to send shoppers when the range changes.",
  },
  {
    problem: "AI gets our details wrong",
    slug: "ai-search",
    answer:
      "Check what your site says about the studio, your work and your people. Then measure which AI answers cite or refer visitors to those pages.",
  },
  {
    problem: "Our client needs SEO",
    slug: "white-label",
    answer:
      "White label SEO lets your team keep the client relationship. We handle the search work and provide reports under your name.",
  },
  {
    problem: "We need a website first",
    slug: "development",
    answer:
      "Plan the site structure with the design. Make sure every release, collection or project has a page people can find and share.",
  },
];

function ServiceFinder() {
  const [index, setIndex] = useState(0);
  const point = startingPoints[index];
  const service = services.find((item) => item.slug === point.slug);
  return (
    <section id="service-finder" className="border-b-[3px] border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-16">
        <div className="min-w-0">
          <h2 className="mb-3 -skew-x-3 font-display text-4xl leading-tight uppercase sm:text-5xl">
            Which service do you need?
          </h2>
          <p className="max-w-lg leading-relaxed text-paper/85">
            Most projects start with an audit, because it tells both of us which of the others is
            worth paying for.
          </p>
          <label htmlFor="service-question" className="mt-6 mb-2 block font-bold">
            What best describes your project?
          </label>
          <div className="relative">
            <select
              id="service-question"
              className="w-full min-w-0 appearance-none rounded-none border-2 border-paper bg-paper px-3 py-3 pr-10 text-ellipsis font-bold text-ink focus-visible:outline-offset-4 focus-visible:outline-paper"
              value={index}
              onChange={(event) => setIndex(Number(event.target.value))}
            >
              {startingPoints.map((item, i) => (
                <option key={item.slug} value={i}>
                  {item.problem}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-ink"
              aria-hidden="true"
            />
          </div>
        </div>
        <div aria-live="polite" className="manga-panel-red p-6 text-ink sm:p-8">
          <p className="text-sm font-bold tracking-widest text-manga-red-deep uppercase">
            Where to start
          </p>
          <h3 className="mt-3 font-display text-3xl uppercase">
            {service?.name ?? "Web development"}
          </h3>
          <p className="mt-3 mb-5 max-w-prose leading-relaxed text-ink-soft">{point.answer}</p>
          {service ? (
            <Link
              to="/seo-services/$slug"
              params={{ slug: service.slug }}
              className={buttonVariants({ variant: "primary" })}
            >
              View service
            </Link>
          ) : (
            <Link to="/development" className={buttonVariants({ variant: "primary" })}>
              View web development
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

function Page() {
  return (
    <SiteShell>
      <PageHero
        chapter="02"
        jp="術"
        kicker="SEO services"
        title="SEO SERVICES"
        red="FOR CREATIVE BUSINESSES."
        slogan="DISCOVERY FOR CREATIVE WORK."
        art={media.strategyTable}
        action={{ label: "Find the right service", href: "#service-finder" }}
      >
        Six services, each one for sites where the work is visual, timed to a release or sold
        through a catalogue. If you need general SEO for another kind of business, our parent
        company{" "}
        <a
          href={site.parentUrl}
          className="text-ink underline underline-offset-4 hover:text-manga-red-deep"
        >
          {site.parentName}
        </a>{" "}
        is the better fit.
      </PageHero>
      <ServiceFinder />
      <section className="border-b-[3px] border-ink">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
          <h2 className="origin-left -skew-x-3 font-display text-4xl uppercase sm:text-5xl">
            What we do
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = icons[s.slug] ?? CodeXml;
              return (
                <li key={s.slug}>
                  <Link
                    to="/seo-services/$slug"
                    params={{ slug: s.slug }}
                    className="manga-panel group flex h-full flex-col items-start gap-4 p-6 transition-shadow hover:shadow-[6px_6px_0_var(--color-manga-red)]"
                  >
                    <Icon aria-hidden="true" size={34} className="text-manga-red-deep" />
                    <h3 className="font-display text-3xl leading-tight uppercase group-hover:text-manga-red-deep">
                      {s.name}
                    </h3>
                    <p className="mb-2 leading-relaxed text-muted">{s.lede}</p>
                    <span className="mt-auto font-bold underline decoration-manga-red decoration-2 underline-offset-4">
                      See what’s included
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="border-b-[3px] border-ink bg-paper-2/45">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-20">
          <div>
            <h2 className="origin-left -skew-x-3 font-display text-4xl uppercase leading-tight sm:text-5xl">
              The first{" "}
              <span className="block -rotate-2 text-manga-red [font-family:var(--brush)]">
                three months
              </span>
            </h2>
          </div>
          <ol className="divide-y-2 divide-ink border-y-2 border-ink">
            {first90.map((s) => (
              <li key={s.days} className="grid gap-3 py-6 sm:grid-cols-[8rem_1fr]">
                <p className="font-bold text-manga-red-deep">{s.days}</p>
                <div>
                  <h3 className="text-xl font-bold leading-tight tracking-tight">{s.name}</h3>
                  <p className="mt-2 max-w-prose leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-manga-red-deep text-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <p className="max-w-2xl -skew-x-3 font-display text-3xl leading-tight uppercase sm:text-4xl">
            Send the site and tell us what you want it to bring in.
          </p>
          <Link to="/contact" className={buttonVariants({ variant: "invert", size: "lg" })}>
            Request a review
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
