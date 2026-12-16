import { media } from "@/lib/media";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/content/PageHero";
import { Rich, Sections } from "@/components/content/Sections";
import { SiteShell } from "@/components/layout/SiteShell";
import { buttonVariants } from "@/components/ui/button";
import { developmentPage as page } from "@/content/development";

export const Route = createFileRoute("/development/")({
  component: Page,
  head: () => ({
    meta: [{ title: page.title }, { name: "description", content: page.description }],
  }),
});

function Page() {
  return (
    <SiteShell>
      <PageHero
        chapter="00"
        art={media.caseKite}
        treatment="screen"
        action={{ label: "Talk through the build", href: "/contact" }}
        jp="開"
        kicker="Web development"
        title={page.h1}
        red={page.h1Red}
        slogan={page.slogan}
      >
        <Rich text={page.intro} />
      </PageHero>

      <Sections sections={page.sections} />

      <section className="bg-manga-red-deep text-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <p className="max-w-2xl -skew-x-3 font-display text-3xl uppercase leading-tight sm:text-4xl">
            {page.cta}
          </p>
          <Link to="/contact" className={buttonVariants({ variant: "invert", size: "lg" })}>
            Talk through the build
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
