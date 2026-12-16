import { useState } from "react";
import {
  Brush,
  Camera,
  Clapperboard,
  Gamepad2,
  Layers,
  Music,
  Podcast,
  Shirt,
  Ticket,
  type LucideIcon,
} from "lucide-react";
import { media } from "@/lib/media";
import { createFileRoute, Link } from "@tanstack/react-router";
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

const icons: Record<string, LucideIcon> = {
  gaming: Gamepad2,
  "film-production": Clapperboard,
  "animation-vfx": Layers,
  "music-entertainment": Music,
  "media-publishing": Podcast,
  "arts-culture": Brush,
  "events-experiential": Ticket,
  "creative-agencies": Camera,
  "fashion-lifestyle": Shirt,
};
const groups = [...new Set(industries.map((industry) => industry.group))];

function Page() {
  const [selection, setSelection] = useState("All sectors");
  return (
    <SiteShell>
      <PageHero
        chapter="09"
        jp="領域"
        kicker="Industries"
        title="SEO FOR"
        red="CREATIVE INDUSTRIES."
        slogan="MADE TO BE SEEN. BUILT TO BE FOUND."
        art={media.heroShinobi}
        treatment="print"
        action={{ href: "#industry-list", label: "Find your industry" }}
      >
        Nine sectors, from game studios to fashion labels. Each page below sets out how that sector
        gets found, where its sites usually go wrong and what we change.
      </PageHero>
      <section id="industry-list" aria-label="Industry directory">
        <div className="bg-ink text-paper">
          <div
            role="group"
            aria-label="Filter industries"
            className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-4 py-4 sm:gap-3 sm:px-8"
          >
            {["All sectors", ...groups].map((group) => (
              <button
                type="button"
                key={group}
                aria-pressed={group === selection}
                onClick={() => setSelection(group)}
                className="min-h-11 -skew-x-6 border-2 border-transparent px-3 py-2 text-sm font-bold transition-colors hover:border-paper aria-pressed:bg-paper aria-pressed:text-ink sm:px-4 sm:text-base"
              >
                <span className="inline-block skew-x-6">{group}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="sr-only" role="status">
          {selection === "All sectors" ? "Showing all nine industries" : `Showing ${selection}`}
        </div>
        {groups.map((group, index) => (
          <section
            key={group}
            hidden={selection !== "All sectors" && selection !== group}
            className={`border-b-[3px] border-ink ${index % 2 ? "bg-paper-2/40" : ""}`}
          >
            <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-16">
              <div>
                <h2 className="origin-left -skew-x-3 font-display text-4xl leading-tight uppercase sm:text-5xl">
                  {group}
                </h2>
                <p className="mt-4 max-w-prose leading-relaxed text-muted">{groupNotes[group]}</p>
              </div>
              <ul className="divide-y-2 divide-ink border-y-2 border-ink">
                {industries
                  .filter((industry) => industry.group === group)
                  .map((industry) => {
                    const Icon = icons[industry.slug] ?? Layers;
                    return (
                      <li key={industry.slug}>
                        <Link
                          to="/industries/$slug"
                          params={{ slug: industry.slug }}
                          className="group grid items-start gap-4 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-6"
                        >
                          <span className="grid size-12 -rotate-3 place-items-center border-2 border-ink bg-panel shadow-[3px_3px_var(--color-ink)] transition-all group-hover:rotate-0 group-hover:bg-ink group-hover:text-paper group-hover:shadow-[3px_3px_var(--color-manga-red)] sm:size-14">
                            <Icon size={28} aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="text-2xl font-bold leading-tight tracking-tight underline decoration-manga-red decoration-2 underline-offset-4 group-hover:text-manga-red-deep">
                              {industry.name}
                            </h3>
                            <p className="mt-3 max-w-prose leading-relaxed text-ink-soft">
                              {industry.lede}
                            </p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </div>
          </section>
        ))}
      </section>
      <section className="border-b-[3px] border-ink bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-red-400 uppercase">
              Why sector by sector
            </p>
            <h2 className="mt-3 -skew-x-3 font-display text-4xl uppercase">
              The work has a life cycle.
            </h2>
          </div>
          <p className="max-w-3xl text-lg leading-relaxed text-paper/85">
            A game has an announcement, a launch and years of patches. A film has a reel, credits
            and a festival run. A festival comes round every year, and a label has a back catalogue.
            What people search for follows those rhythms, so the plan for one sector rarely suits
            another.
          </p>
        </div>
      </section>
      <section className="bg-manga-red-deep text-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <p className="max-w-2xl -skew-x-3 font-display text-3xl leading-tight uppercase sm:text-4xl">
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
