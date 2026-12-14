import { createFileRoute, Link } from "@tanstack/react-router";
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

function Page() {
  return (
    <SiteShell>
      <PageHero
        chapter="11"
        jp="手記"
        kicker="Field notes"
        title="FIELD NOTES"
        red="ON SEARCH FOR CREATIVE SITES."
        slogan="THINGS WE KEEP WRITING DOWN."
      >
        Five guides, each on one problem that creative sites keep running into.
        We cut this list from seventeen in December 2026 and kept the ones a
        studio could act on without us.
      </PageHero>
      <section>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12">
          <div className="manga-panel overflow-hidden lg:col-span-4">
            <FrameImg src={media.fieldNotes} alt="" className="aspect-[4/3] w-full" />
          </div>
          <ul className="divide-y-[3px] divide-ink border-y-[3px] border-ink lg:col-span-8">
            {noteList.map((n) => (
              <li key={n.slug} className="bg-panel px-4 py-5">
                <p className="text-[0.7rem] uppercase tracking-wider text-muted">
                  <time dateTime={n.published}>{longDate(n.published)}</time>
                  {n.updated !== n.published ? (
                    <>
                      {" · updated "}
                      <time dateTime={n.updated}>{longDate(n.updated)}</time>
                    </>
                  ) : null}
                </p>
                <h2 className="mt-1 font-display text-2xl">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: n.slug }}
                    className="hover:text-manga-red"
                  >
                    {n.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-muted">{n.excerpt}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
