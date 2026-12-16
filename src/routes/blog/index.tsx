import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Clapperboard, Gamepad2, Images, ScanSearch, ShoppingBag } from "lucide-react";
import { PageHero } from "@/components/content/PageHero";
import { SiteShell } from "@/components/layout/SiteShell";
import { longDate } from "@/lib/dates";
import { noteList } from "@/lib/note-list";
import { media } from "@/lib/media";
import { FrameImg } from "@/components/ui/frame-img";

export const Route = createFileRoute("/blog/")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Field Notes: SEO Guides for Creative Websites | Shinobi" },
      {
        name: "description",
        content:
          "Five practical guides on search for creative sites: game studio pages, portfolios, video performance, fashion collections and how to measure AI referrals.",
      },
    ],
  }),
});

const topics: Record<string, { label: string; icon: typeof BookOpen; image: string }> = {
  "seo-for-game-studios": { label: "Games", icon: Gamepad2, image: media.strategyTable },
  "portfolio-rendering-checks": { label: "Portfolios", icon: Images, image: media.kanjiSplash },
  "video-performance-without-losing-design": {
    label: "Video",
    icon: Clapperboard,
    image: media.heroPoster,
  },
  "collections-versus-categories": {
    label: "Ecommerce",
    icon: ShoppingBag,
    image: media.caseHelio,
  },
  "ai-referrals-versus-citations": { label: "AI search", icon: ScanSearch, image: media.caseKite },
};
const all = { label: "All guides", icon: BookOpen, image: media.fieldNotes };
const filters = [all, ...Object.values(topics)];

function Page() {
  const [topic, setTopic] = useState(all.label);
  const guides = noteList.filter(
    (note) => topic === all.label || topics[note.slug]?.label === topic,
  );

  return (
    <SiteShell>
      <PageHero
        chapter="11"
        jp="手記"
        kicker="Field notes"
        title="FIELD NOTES"
        red="ON SEARCH FOR CREATIVE SITES."
        slogan="THINGS WE KEEP WRITING DOWN."
        art={media.fieldNotes}
        treatment="print"
      >
        Five guides, each on one problem that creative sites keep running into. We cut this list
        from seventeen in December 2026 and kept the ones a studio could act on without us.
      </PageHero>

      <div className="bg-ink text-paper" role="group" aria-label="Filter field notes by topic">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-3 gap-y-1 px-4 py-3 sm:gap-x-5 sm:px-8 sm:py-4">
          {filters.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => setTopic(label)}
              aria-pressed={topic === label}
              aria-controls="guides"
              className="inline-flex min-h-11 items-center gap-2 rounded-none border-b-[3px] border-transparent px-2 text-sm font-bold hover:border-paper/60 focus-visible:outline-2 focus-visible:outline-paper aria-pressed:border-manga-red aria-pressed:bg-paper aria-pressed:text-ink sm:px-4 sm:text-base"
            >
              <Icon aria-hidden="true" size={19} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14" aria-label="Field notes">
        <p className="sr-only" role="status">
          {guides.length} {guides.length === 1 ? "guide" : "guides"} shown for {topic}
        </p>
        <ul id="guides" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
          {guides.map((n, index) => {
            const visual = topics[n.slug] ?? all;
            const wide = index === 0;
            return (
              <li key={n.slug} className={wide ? "sm:col-span-2 lg:col-span-6" : "lg:col-span-3"}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: n.slug }}
                  aria-label={n.title}
                  className={`manga-panel group grid h-full overflow-hidden focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-manga-red ${wide ? "md:grid-cols-[45%_1fr]" : ""}`}
                >
                  <div
                    className={`relative border-b-[3px] border-ink ${wide ? "md:border-r-[3px] md:border-b-0" : ""}`}
                  >
                    <FrameImg
                      src={visual.image}
                      alt=""
                      className={`w-full motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-105 ${wide ? "aspect-[16/9] md:absolute md:inset-0 md:aspect-auto md:h-full" : "aspect-[5/2]"}`}
                    />
                    <span className="absolute top-4 left-4 -rotate-3 border-2 border-ink bg-paper px-3 py-1 text-xs font-bold tracking-widest uppercase shadow-[2px_2px_var(--color-ink)]">
                      {visual.label}
                    </span>
                  </div>
                  <div className={`flex flex-col p-5 sm:p-7 ${wide ? "lg:p-10" : ""}`}>
                    <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
                      <span>
                        Published <time dateTime={n.published}>{longDate(n.published)}</time>
                      </span>
                      {n.updated !== n.published ? (
                        <span>
                          Updated <time dateTime={n.updated}>{longDate(n.updated)}</time>
                        </span>
                      ) : null}
                    </p>
                    <h2
                      className={`mt-4 font-display text-3xl leading-tight group-hover:text-manga-red-deep ${wide ? "lg:text-5xl" : "lg:text-4xl"}`}
                    >
                      {n.title}
                    </h2>
                    <p className="mt-3 mb-6 max-w-prose text-base leading-relaxed text-muted sm:text-lg">
                      {n.excerpt}
                    </p>
                    <span className="mt-auto flex items-center gap-2 font-bold underline decoration-manga-red decoration-2 underline-offset-4">
                      <BookOpen aria-hidden="true" size={18} /> Read the guide
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </SiteShell>
  );
}
