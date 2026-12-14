import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Kicker } from "@/components/content/Editorial";
import { PageHero } from "@/components/content/PageHero";
import { Rich, Sections } from "@/components/content/Sections";
import { SiteShell } from "@/components/layout/SiteShell";
import { buttonVariants } from "@/components/ui/button";
import { industryPages } from "@/content/industries/index";
import { creativeCases, parentCases } from "@/content/proof-and-people";
import { noteList } from "@/lib/note-list";
import { industries, services, site } from "@/lib/site-data";

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => {
    const page = industryPages.find((p) => p.slug === params.slug);
    const nav = industries.find((i) => i.slug === params.slug);
    if (!page || !nav) throw notFound();
    return { ...nav, ...page };
  },
  component: Page,
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.title ?? "Industry SEO | Shinobi" },
      { name: "description", content: loaderData?.description ?? "" },
    ],
  }),
});

/** Says plainly what proof exists for this sector. Reads src/content/proof-and-people.ts. */
function Proof({ slug }: { slug: string }) {
  const own = creativeCases.filter((c) => c.sectors.includes(slug));
  const parent = parentCases.filter((c) => c.sectors.includes(slug));
  return (
    <section className="border-b-[3px] border-ink bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-manga-red">
            Proof
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-paper">
            What we can show you in this sector
          </h2>
        </div>
        <div className="space-y-6 lg:col-span-8">
          {own.map((c) => (
            <div key={c.client} className="border-[3px] border-paper/35 p-5">
              <p className="font-display text-xl">{c.client}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">{c.problem}</p>
              <ul className="mt-3 space-y-1 text-sm text-paper/75">
                {c.work.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm">
                {c.result} <span className="text-paper/60">Source: {c.source}.</span>
              </p>
            </div>
          ))}
          {own.length === 0 ? (
            <p className="max-w-prose leading-relaxed text-paper/75">
              {parent.length > 0
                ? `Shinobi has no case study of its own in this sector yet. The nearest work is below. It was done by the same team for clients of ${site.parentName}, our parent company.`
                : "No case study from this sector is published yet. When a client agrees to one, it will go here."}
            </p>
          ) : null}
          {parent.map((c) => (
            <div key={c.id} className="border-[3px] border-paper/35 p-5">
              <p className="text-[0.7rem] uppercase tracking-wider text-paper/60">
                {c.sector} · {c.period} · {site.parentName}
              </p>
              <p className="mt-1 font-display text-xl">{c.named ? c.clientName : c.description}</p>
              <p className="mt-2">
                <span className="font-display text-2xl text-manga-red">{c.result}</span>{" "}
                <span className="text-sm text-paper/75">{c.resultLabel}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">{c.summary}</p>
              <a
                href={c.parentUrl}
                className="mt-3 inline-block text-sm underline underline-offset-4 hover:text-manga-red"
              >
                Full write-up on brightforge.com.ph
              </a>
            </div>
          ))}
          <Link to="/cases" className="inline-block font-display text-sm text-manga-red underline underline-offset-4">
            {own.length + parent.length > 0 ? "See every case study" : `See the ${site.parentName} results we can show`}
          </Link>
        </div>
      </div>
    </section>
  );
}

function Page() {
  const i = Route.useLoaderData();
  const others = industries.filter((x) => x.slug !== i.slug);
  const notes = noteList.filter((n) => i.relatedNotes.includes(n.slug));
  const related = services.filter((s) => i.relatedServices.includes(s.slug));

  return (
    <SiteShell>
      <PageHero
        chapter="09"
        jp="領域"
        kicker={`${i.mangaName} · ${i.name}`}
        title={i.h1}
        red={i.h1Red}
        slogan={i.slogan}
      >
        <Rich text={i.intro} />
      </PageHero>

      <Sections sections={i.sections} />

      <Proof slug={i.slug} />

      <section className="border-b-[3px] border-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-3">
          {notes.length > 0 ? (
            <div>
              <Kicker>Field notes for this sector</Kicker>
              <ul className="mt-4 space-y-3">
                {notes.map((n) => (
                  <li key={n.slug}>
                    <Link
                      to="/blog/$slug"
                      params={{ slug: n.slug }}
                      className="text-sm underline decoration-ink/30 underline-offset-4 hover:text-manga-red"
                    >
                      {n.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {related.length > 0 ? (
            <div>
              <Kicker>Services this usually involves</Kicker>
              <ul className="mt-4 space-y-3">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to="/seo-services/$slug"
                      params={{ slug: s.slug }}
                      className="text-sm underline decoration-ink/30 underline-offset-4 hover:text-manga-red"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div>
            <Kicker>Other sectors</Kicker>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {others.map((r) => (
                <li key={r.slug}>
                  <Link
                    to="/industries/$slug"
                    params={{ slug: r.slug }}
                    className="text-sm underline decoration-ink/30 underline-offset-4 hover:text-manga-red"
                  >
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-manga-red text-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-3xl">{i.cta}</p>
          <Link to="/contact" className={buttonVariants({ variant: "invert", size: "lg" })}>
            Request a review
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
