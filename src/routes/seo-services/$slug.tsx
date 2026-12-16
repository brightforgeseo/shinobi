import { media } from "@/lib/media";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/content/PageHero";
import { ServiceBody } from "@/components/content/ServiceBody";
import { SiteShell } from "@/components/layout/SiteShell";
import { getServicePage } from "@/lib/service-pages";
import { industries } from "@/lib/site-data";

export const Route = createFileRoute("/seo-services/$slug")({
  loader: ({ params }) => {
    const item = getServicePage(params.slug);
    if (!item) throw notFound();
    return item;
  },
  component: Page,
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.seoTitle ?? "SEO Services | Shinobi" },
      {
        name: "description",
        content: loaderData?.metaDescription ?? "",
      },
    ],
  }),
});

const covers = {
  crawl: { art: media.caseKite, treatment: "screen" },
  findings: { art: media.strategyTable, treatment: "photo" },
  cluster: { art: media.caseHelio, treatment: "print" },
  answer: { art: media.heroShinobi, treatment: "poster" },
  timeline: { art: "/images/war-map-v2.jpg", treatment: "print" },
  split: { art: "/images/studio-desk.jpg", treatment: "poster" },
} as const;

function Page() {
  const s = Route.useLoaderData();

  return (
    <SiteShell>
      <PageHero
        {...covers[s.shape]}
        action={{ label: "Request an SEO review", href: "/contact" }}
        chapter={s.index}
        jp={s.jp}
        kicker="SEO services"
        title={s.h1}
        red={s.red}
      >
        {s.intro}
      </PageHero>
      <ServiceBody s={s} />
      <section className="border-b-[3px] border-ink bg-paper-2/45">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 sm:px-8 lg:grid-cols-12">
          <p className="font-display uppercase text-3xl lg:col-span-4">
            How this applies in your sector
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:col-span-8">
            {industries.map((industry) => (
              <li key={industry.slug}>
                <Link
                  to="/industries/$slug"
                  params={{ slug: industry.slug }}
                  className="text-base underline decoration-manga-red underline-offset-4 hover:text-manga-red-deep"
                >
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
