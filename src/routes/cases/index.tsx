import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHero } from "@/components/content/PageHero";
import { SiteShell } from "@/components/layout/SiteShell";
import { buttonVariants } from "@/components/ui/button";
import { creativeCases, parentCases } from "@/content/proof-and-people";
import { site } from "@/lib/site-data";
import { media } from "@/lib/media";

export const Route = createFileRoute("/cases/")({
  component: Page,
  head: () => ({
    meta: [
      { title: "SEO Case Studies from Bright Forge SEO Clients | Shinobi" },
      {
        name: "description",
        content:
          "Six measured SEO results from Bright Forge SEO, Shinobi's parent company, in fashion, ecommerce, sport software and services. No creative-sector case yet.",
      },
    ],
  }),
});

const filters = [
  { label: "All results", metric: /^/ },
  { label: "Organic traffic", metric: /^organic traffic/i },
  { label: "Search clicks", metric: /^(organic )?clicks/i },
  { label: "AI referrals", metric: /^sessions referred by AI/i },
];

const linkStyle =
  "font-bold text-ink underline decoration-manga-red decoration-2 underline-offset-4 hover:text-manga-red-deep";

function Page() {
  const [filter, setFilter] = useState(filters[0]);
  const results = parentCases.filter((item) => filter.metric.test(item.resultLabel));
  return (
    <SiteShell>
      <PageHero
        chapter="07"
        jp="伝説"
        kicker="Client results"
        title="SEO CASE"
        red="STUDIES."
        art={media.caseKite}
        treatment="screen"
      >
        Our team delivered these results for clients of{" "}
        <a href={site.parentUrl} className={linkStyle}>
          {site.parentName}
        </a>
        , Shinobi’s parent company.
        {creativeCases.length === 0 &&
          " We have yet to publish a case study for games, film, music or the arts."}
      </PageHero>

      <section className="border-b-[3px] border-ink">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="grid items-end gap-5 lg:grid-cols-2">
            <h2 className="font-display text-4xl uppercase sm:text-5xl">
              Bright Forge{" "}
              <span
                className="inline-block -rotate-3 text-manga-red"
                style={{ fontFamily: "var(--brush)" }}
              >
                results.
              </span>
            </h2>
            <p className="max-w-prose leading-relaxed text-muted">
              Pick a metric to compare projects. Each study links to the dates and figures behind
              the change on the Bright Forge SEO site.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter results by metric"
              className="flex flex-wrap gap-2"
            >
              {filters.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={option === filter}
                  aria-controls="client-results"
                  onClick={() => setFilter(option)}
                  className="inline-flex min-h-11 appearance-none items-center gap-1.5 rounded-none border-2 border-ink bg-panel px-3 py-2 text-sm font-bold hover:bg-paper-2 aria-pressed:bg-ink aria-pressed:text-paper sm:px-4 sm:text-base"
                >
                  {option === filter && <Check aria-hidden="true" className="size-4" />}
                  {option.label}
                </button>
              ))}
            </div>
            <p role="status" className="text-sm font-bold text-muted">
              Showing {results.length} of {parentCases.length} case studies
            </p>
          </div>
          <ol
            id="client-results"
            className="mt-7 divide-y-[3px] divide-ink border-y-[3px] border-ink"
          >
            {results.map((item) => {
              const client = item.named ? item.clientName : item.description;
              return (
                <li
                  key={item.id}
                  id={item.id}
                  className="grid scroll-mt-32 items-center gap-6 py-7 sm:grid-cols-[minmax(14rem,0.8fr)_2fr] sm:gap-10 lg:gap-14 lg:py-10"
                >
                  <div className="border-l-[5px] border-manga-red px-4 py-1 lg:px-7">
                    <p className="inline-block -skew-x-6 font-display text-5xl leading-tight text-manga-red-deep lg:text-7xl">
                      {item.result}
                    </p>
                    <p className="mt-2 max-w-sm font-bold leading-snug">{item.resultLabel}</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold tracking-wider text-muted uppercase">
                      {item.sector} · {item.period}
                    </p>
                    <h3 className="mt-2 font-display text-3xl uppercase sm:text-4xl">{client}</h3>
                    <p className="mt-3 max-w-prose leading-relaxed text-muted">{item.summary}</p>
                    <a href={item.parentUrl} className={`mt-4 inline-block ${linkStyle}`}>
                      Read the full case study
                      <span className="sr-only">
                        {" "}
                        for {client} at {site.parentName}
                      </span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {creativeCases.length > 0 && (
        <section className="border-b-[3px] border-ink">
          <div className="mx-auto max-w-7xl space-y-7 px-5 py-14 sm:px-8">
            <h2 className="font-display text-4xl uppercase">Shinobi case studies</h2>
            {creativeCases.map((entry) => (
              <article key={entry.client} className="manga-panel p-6">
                <h3 className="font-display text-2xl">{entry.client}</h3>
                <p className="mt-2 leading-relaxed">{entry.problem}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
                  {entry.work.map((work) => (
                    <li key={work}>{work}</li>
                  ))}
                </ul>
                <p className="mt-4 text-lg font-bold">{entry.result}</p>
                <p className="text-sm text-muted">Figures from {entry.source}.</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="border-b-[3px] border-ink bg-paper-2/50">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-14 lg:py-16">
          <h2 className="font-display text-4xl uppercase sm:text-5xl">
            What applies to a creative site?
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              The bridal designer and leather goods brand both rely on image-led pages. We matched
              the copy on those pages to what shoppers expected to find in the search results.
              That’s where we’d start with a{" "}
              <Link
                to="/industries/$slug"
                params={{ slug: "fashion-lifestyle" }}
                className={linkStyle}
              >
                fashion label’s site
              </Link>{" "}
              or a{" "}
              <Link
                to="/seo-services/$slug"
                params={{ slug: "ecommerce-seo" }}
                className={linkStyle}
              >
                design-led shop
              </Link>
              .
            </p>
            <p>
              The other studies cover technical fixes, catalogue pages and AI referrals. Our{" "}
              <Link to="/industries" className={linkStyle}>
                industry guides
              </Link>{" "}
              and{" "}
              <Link to="/blog" className={linkStyle}>
                field notes
              </Link>{" "}
              show how we’d approach your type of work.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <h2 className="max-w-xl font-display text-3xl uppercase sm:text-4xl">
            What would you like to improve?
          </h2>
          <Link to="/contact" className={buttonVariants({ variant: "invert", size: "lg" })}>
            Request an SEO review
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
