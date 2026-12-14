import { createFileRoute, Link } from "@tanstack/react-router";
import { Chapter } from "@/components/content/Chapter";
import { PageHero } from "@/components/content/PageHero";
import { SiteShell } from "@/components/layout/SiteShell";
import { buttonVariants } from "@/components/ui/button";
import { industries } from "@/lib/site-data";

export const Route = createFileRoute("/industries/")({
  component: Page,
  head: () => ({
    meta: [
      { title: "SEO for Creative Industries: Games, Film, Music, Arts" },
      {
        name: "description",
        content:
          "Nine creative sectors, one page each: the search problems a game studio, film company, musician, podcast, gallery, event or fashion label has, and our fixes.",
      },
    ],
  }),
});

const groupNotes: Record<string, string> = {
  "Play & Interactive":
    "A game is searched for by its title long before and long after launch. The question is whose page answers.",
  "Screen & Sound":
    "Work that is watched or heard leaves very little text behind. Search needs some, and it has to be accurate.",
  "Art & Culture":
    "Sites built around images: a portfolio, a collection, a lookbook. The words that would let someone find them are usually missing.",
  "Live & Editorial":
    "Dates pass and new episodes arrive every week. The site has to keep its old pages useful while the new ones go up.",
};

function Page() {
  const groups = [...new Set(industries.map((industry) => industry.group))];

  return (
    <SiteShell>
      <PageHero
        chapter="09"
        jp="領域"
        kicker="Industries"
        title="SEO FOR"
        red="CREATIVE INDUSTRIES."
        slogan="MADE TO BE SEEN. BUILT TO BE FOUND."
      >
        Nine sectors, from game studios to fashion labels. Each page below sets
        out how that sector gets found, where its sites usually go wrong and
        what we change.
      </PageHero>

      <section className="border-b-[3px] border-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-xs tracking-[0.18em] text-manga-red">
              WHY SECTOR BY SECTOR
            </p>
            <h2 className="mt-3 font-display text-3xl">The work has a life cycle.</h2>
          </div>
          <p className="max-w-3xl text-lg leading-relaxed text-paper/75 lg:col-span-8">
            A game has an announcement, a launch and years of patches. A film has
            a reel, credits and a festival run. A festival comes round every
            year, and a label has a back catalogue. What people search for
            follows those rhythms, so the plan for one sector rarely suits
            another.
          </p>
        </div>
      </section>

      {groups.map((group, groupIndex) => {
        const groupIndustries = industries.filter((industry) => industry.group === group);
        return (
          <section
            key={group}
            className={`border-b-[3px] border-ink ${
              groupIndex % 2 ? "bg-paper-2/45" : "bg-paper"
            }`}
          >
            <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Chapter n={String(groupIndex + 1).padStart(2, "0")} jp="門">
                  {group}
                </Chapter>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
                  {groupNotes[group]}
                </p>
              </div>
              <ol className="divide-y-[2px] divide-ink border-y-[2px] border-ink lg:col-span-8">
                {groupIndustries.map((industry, index) => (
                  <li key={industry.slug}>
                    <Link
                      to="/industries/$slug"
                      params={{ slug: industry.slug }}
                      className="grid gap-3 py-6 transition-colors hover:text-manga-red sm:grid-cols-[3rem_1fr_2fr] sm:gap-5"
                    >
                      <span className="font-display text-xs text-manga-red">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block font-display text-xl">{industry.name}</span>
                        <span className="mt-1 block text-[0.65rem] uppercase tracking-wider text-faint">
                          {industry.mangaName}
                        </span>
                      </span>
                      <span className="text-sm leading-relaxed text-muted">
                        {industry.lede}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      })}

      <section className="bg-manga-red text-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-3xl">
            Sector not listed? Send us the site and tell us who needs to find it.
          </p>
          <Link to="/contact" className={buttonVariants({ variant: "invert", size: "lg" })}>
            Request a review
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
