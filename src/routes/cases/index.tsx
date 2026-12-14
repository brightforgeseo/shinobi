import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/content/PageHero";
import { SiteShell } from "@/components/layout/SiteShell";
import { buttonVariants } from "@/components/ui/button";
import { creativeCases, parentCases } from "@/content/proof-and-people";
import { site } from "@/lib/site-data";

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

function Page() {
  return (
    <SiteShell>
      <PageHero
        chapter="07"
        jp="伝説"
        kicker="Case studies"
        title="SEO CASE STUDIES"
        red="AND WHERE THEY COME FROM."
      >
        Every result on this page was produced by our team for a client of{" "}
        {site.parentName}, the parent company. They are here because the same
        people do the work at Shinobi. None of them is from games, film, music
        or the arts, and we would rather say so than let you assume.
      </PageHero>

      <section className="border-b-[3px] border-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-xs tracking-[0.18em] text-manga-red">
              CREATIVE-SECTOR CASES
            </p>
            <h2 className="mt-3 font-display text-3xl text-paper">
              {creativeCases.length === 0 ? "None published yet." : "Our own work."}
            </h2>
          </div>
          <div className="space-y-6 lg:col-span-8">
            {creativeCases.length === 0 ? (
              <p className="max-w-3xl text-lg leading-relaxed text-paper/75">
                We have not published a case study from games, film, music or
                the arts. When we do, it will appear here with the client's
                permission, the dates, the numbers and what we changed.
              </p>
            ) : (
              creativeCases.map((c) => (
                <article key={c.client} className="border-[3px] border-paper/35 p-5">
                  <h3 className="font-display text-2xl">{c.client}</h3>
                  <p className="mt-2 leading-relaxed text-paper/75">{c.problem}</p>
                  <ul className="mt-3 space-y-1 text-sm text-paper/75">
                    {c.work.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                  <p className="mt-3">
                    {c.result} <span className="text-sm text-paper/60">Source: {c.source}.</span>
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="border-b-[3px] border-ink">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <h2 className="font-display text-3xl">Results from {site.parentName} clients</h2>
          <p className="mt-4 max-w-prose leading-relaxed text-muted">
            Figures and periods are as {site.parentName} recorded them. Each
            entry links to the full write-up on the parent company's site, which
            has the dates and the comparison behind the percentage. Clients are
            named only where they are already named on this site.
          </p>
          <ol className="mt-10 divide-y-[3px] divide-ink border-y-[3px] border-ink">
            {parentCases.map((c) => (
              <li key={c.id} id={c.id} className="grid gap-4 py-8 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <p className="font-display text-4xl text-manga-red">{c.result}</p>
                  <p className="mt-1 text-sm text-muted">{c.resultLabel}</p>
                </div>
                <div className="lg:col-span-9">
                  <p className="text-[0.75rem] uppercase tracking-[0.14em] text-muted">
                    {c.sector} · {c.period}
                  </p>
                  <h3 className="mt-1 font-display text-2xl">
                    {c.named ? c.clientName : c.description}
                  </h3>
                  <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">{c.summary}</p>
                  <a
                    href={c.parentUrl}
                    className="mt-4 inline-block font-display text-sm text-manga-red underline underline-offset-4"
                  >
                    Read the full case study on brightforge.com.ph
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b-[3px] border-ink bg-paper-2/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
          <h2 className="font-display text-3xl lg:col-span-4">What carries over to a creative site</h2>
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted lg:col-span-8">
            <p className="max-w-prose">
              The two fashion results are the nearest to our sectors: a bridal
              designer and a leather goods brand, both selling through
              image-led pages. The work was on what each page says it is for
              and on what the search result promises, which is where we would
              start on a{" "}
              <Link to="/industries/$slug" params={{ slug: "fashion-lifestyle" }} className="text-ink underline underline-offset-4 hover:text-manga-red">
                fashion label's site
              </Link>{" "}
              or any{" "}
              <Link to="/seo-services/$slug" params={{ slug: "ecommerce-seo" }} className="text-ink underline underline-offset-4 hover:text-manga-red">
                design-led shop
              </Link>
              .
            </p>
            <p className="max-w-prose">
              The rest show how the team works on technical faults, catalogue
              pages and AI referrals. They do not show that we know your sector.
              Our sector pages and{" "}
              <Link to="/blog" className="text-ink underline underline-offset-4 hover:text-manga-red">
                field notes
              </Link>{" "}
              are where you can judge that.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-manga-red text-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-3xl">
            Want to be the first creative-sector case on this page?
          </p>
          <Link to="/contact" className={buttonVariants({ variant: "invert", size: "lg" })}>
            Request a review
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
