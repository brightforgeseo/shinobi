import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/content/PageHero";
import { SiteShell } from "@/components/layout/SiteShell";
import { buttonVariants } from "@/components/ui/button";
import { people } from "@/content/proof-and-people";
import { operations, site } from "@/lib/site-data";
import { media } from "@/lib/media";
import { FrameImg } from "@/components/ui/frame-img";

export const Route = createFileRoute("/about")({
  component: Page,
  head: () => ({
    meta: [
      { title: "About Shinobi: the Creative Studio of Bright Forge SEO" },
      {
        name: "description",
        content:
          "Shinobi is the creative-sector studio of Bright Forge SEO: who runs it, where the team works, how the work is checked and what proof we can show so far.",
      },
    ],
  }),
});

const linkStyle =
  "font-bold text-ink underline decoration-manga-red decoration-2 underline-offset-4 hover:text-manga-red-deep";

function Page() {
  return (
    <SiteShell>
      <PageHero
        chapter="00"
        jp="堂"
        kicker="The dojo"
        title="ABOUT"
        red="SHINOBI."
        slogan="British-led. Philippines-based."
        art={media.kanjiSplash}
        treatment="print"
      >
        Shinobi is the creative studio of{" "}
        <a href={site.parentUrl} className={linkStyle}>
          {site.parentName}
        </a>
        . We share a team and an office in Quezon City. We work with clients in the Philippines, the
        UK, the US and Australia.
      </PageHero>

      <section className="border-b-[3px] border-ink">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl uppercase sm:text-5xl">
              Meet the{" "}
              <span
                className="inline-block -rotate-3 text-manga-red"
                style={{ fontFamily: "var(--brush)" }}
              >
                team.
              </span>
            </h2>
            <p className="text-sm text-muted">Our team, illustrated in the Shinobi style.</p>
          </div>
          <ul className="mt-9 grid gap-7 md:grid-cols-3 md:gap-5 lg:gap-8">
            {people.map((person) => (
              <li key={person.name} className="manga-panel group">
                <div className="relative border-b-[3px] border-ink">
                  <FrameImg
                    src={person.photo ?? media[person.image]}
                    alt=""
                    className="aspect-[4/3] w-full md:aspect-square [&_img]:object-[center_24%] motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-105"
                  />
                  <span className="absolute -bottom-3 left-4 -rotate-3 bg-ink px-3 py-1.5 text-sm font-bold tracking-wide text-paper uppercase">
                    {person.role}
                  </span>
                </div>
                <div className="px-5 pt-8 pb-6 lg:px-6">
                  <h3 className="font-display text-2xl uppercase lg:text-3xl">
                    {person.profileUrl ? (
                      <a href={person.profileUrl} className={linkStyle}>
                        {person.name}
                      </a>
                    ) : (
                      person.name
                    )}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{person.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl items-start gap-9 px-5 py-14 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-20">
          <div>
            <h2 className="font-display text-4xl uppercase sm:text-5xl">How we work</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-paper/85">
              Ben leads strategy. The team in the Philippines checks the work at each stage, from
              spotting a problem to reporting the result.
            </p>
            <div className="mt-7 -rotate-1 border-[3px] border-paper shadow-[5px_5px_var(--color-manga-red)]">
              <FrameImg src={media.strategyTable} className="aspect-[2/1] w-full" />
            </div>
          </div>
          <div className="divide-y-2 divide-paper/35 border-y-2 border-paper/35">
            {operations.map((operation, index) => (
              <details key={operation.name} className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-bold hover:text-paper-3 sm:text-xl [&::-webkit-details-marker]:hidden">
                  {operation.name}
                  <Plus
                    aria-hidden="true"
                    className="size-6 shrink-0 text-paper group-open:rotate-45 group-open:text-[#ff655d] motion-safe:transition-transform"
                  />
                </summary>
                <p className="max-w-prose pb-6 leading-relaxed text-paper/85">{operation.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b-[3px] border-ink">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <h2 className="font-display text-3xl uppercase sm:text-4xl">Why creative sites?</h2>
            <p className="mt-5 leading-relaxed text-muted">
              A director can spot the right production team in seconds from a showreel. A search
              engine needs the credits, location and type of work in a form it can read. We give
              each project that context while keeping the reel centre stage.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Our{" "}
              <Link to="/industries" className={linkStyle}>
                industry guides
              </Link>{" "}
              explain how this works for game studios, film companies, labels, podcasts, publishers,
              galleries, events, agencies and fashion brands.
            </p>
          </div>
          <div>
            <h2 className="font-display text-3xl uppercase sm:text-4xl">
              Whose results are these?
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Our{" "}
              <Link to="/cases" className={linkStyle}>
                case studies
              </Link>{" "}
              cover {site.parentName} clients in fashion, ecommerce, sports software and local
              services.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              We have yet to publish a case study from games, film, music or the arts. We’ll share
              those results as clients give us permission.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-paper-2/50">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <h2 className="font-display text-3xl uppercase sm:text-4xl">What are you working on?</h2>
          <Link to="/contact" className={buttonVariants({ variant: "accent", size: "lg" })}>
            Request an SEO review
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
