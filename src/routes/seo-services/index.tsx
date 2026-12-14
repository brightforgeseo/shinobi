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
      >
        Six services, each one for sites where the work is visual, timed to a
        release or sold through a catalogue. If you need general SEO for another
        kind of business, our parent company{" "}
        <a href={site.parentUrl} className="text-ink underline underline-offset-4 hover:text-manga-red">
          {site.parentName}
        </a>{" "}
        is the better fit.
      </PageHero>

      <section className="border-b-[3px] border-ink">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <h2 className="font-display text-3xl">What we do</h2>
          <ol className="mt-8 divide-y-[3px] divide-ink border-y-[3px] border-ink">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/seo-services/$slug"
                  params={{ slug: s.slug }}
                  className="grid gap-3 py-6 hover:bg-paper-2/60 sm:grid-cols-12 sm:items-start sm:px-3"
                >
                  <p className="font-display text-xs text-manga-red sm:col-span-2">
                    {s.index} · {s.mangaName}
                  </p>
                  <h3 className="font-display text-2xl sm:col-span-4">{s.name}</h3>
                  <p className="text-sm leading-relaxed text-muted sm:col-span-5">{s.lede}</p>
                  <span className="font-display text-sm text-manga-red sm:text-right">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b-[3px] border-ink bg-paper-2/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl">Which one do you need?</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-muted">
              Most projects start with an audit, because it tells both of us
              which of the others is worth paying for.
            </p>
          </div>
          <dl className="divide-y-[2px] divide-ink border-y-[3px] border-ink lg:col-span-8">
            {[
              ["The site looks right and nobody finds it", "Start with an SEO audit. If the cause is that the pages cannot be read, technical SEO follows."],
              ["A rebuild or relaunch is coming", "Website migration, planned before the new design is signed off."],
              ["You sell products", "Ecommerce SEO, for categories, collections and product pages."],
              ["AI assistants describe you wrongly, or leave you out", "AI search."],
              ["You are an agency and your client wants SEO", "White label SEO."],
              ["The site has to be built first", "See web development."],
            ].map(([q, a]) => (
              <div key={q} className="grid gap-2 py-5 sm:grid-cols-[18rem_1fr]">
                <dt className="font-display text-lg">{q}</dt>
                <dd className="text-sm leading-relaxed text-muted">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b-[3px] border-ink">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <h2 className="font-display text-3xl">The first three months</h2>
          <ol className="mt-8 border-l-[5px] border-manga-red">
            {first90.map((s) => (
              <li
                key={s.days}
                className="grid gap-2 border-b-[2px] border-ink px-5 py-6 last:border-b-0 sm:grid-cols-[8rem_12rem_1fr]"
              >
                <p className="font-display text-xs text-manga-red">{s.days}</p>
                <h3 className="font-display text-xl">{s.name}</h3>
                <p className="text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-manga-red text-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-3xl">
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
