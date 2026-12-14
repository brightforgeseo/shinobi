import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/content/PageHero";
import { SiteShell } from "@/components/layout/SiteShell";
import { TiltCard } from "@/components/ui/tilt-card";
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

function Page() {
  return (
    <SiteShell>
      <PageHero
        chapter="00"
        jp="堂"
        kicker="The dojo"
        title="ABOUT SHINOBI,"
        red="THE CREATIVE STUDIO OF BRIGHT FORGE SEO."
        slogan="BRITISH-LED. PHILIPPINES-BASED."
      >
        Shinobi is the part of {site.parentName} that works with creative
        businesses: game studios, film and video companies, musicians and
        labels, podcasts and publishers, galleries, events, agencies and fashion
        brands.
      </PageHero>

      <section className="border-b-[3px] border-ink">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-12">
          <div className="manga-panel overflow-hidden lg:col-span-5">
            <FrameImg
              src={media.kanjiSplash}
              alt=""
              className="aspect-[4/3] w-full"
            />
          </div>
          <div className="space-y-4 text-[1.05rem] leading-relaxed text-muted lg:col-span-7">
            <h2 className="font-display text-3xl text-ink">Who we are</h2>
            <p className="text-ink">
              <a
                href={site.parentUrl}
                className="underline underline-offset-4 hover:text-manga-red"
              >
                {site.parentName}
              </a>{" "}
              is the parent company. Shinobi shares its team, its office in
              Quezon City and its way of working.
            </p>
            <p>
              Ben Lowe leads strategy and has worked in SEO for more than{" "}
              {site.experience.replace("+", "")} years. Delivery is run from the
              Philippines. Our clients are in the Philippines, the UK, the US
              and Australia.
            </p>
            <h2 className="pt-4 font-display text-3xl text-ink">What is different about creative sites</h2>
            <p>
              They fail in search for their own reasons. The work sits inside a
              video, a canvas or a grid of images, and the pages that would
              explain it were never written. A site designed to look like
              nothing else often gives a search engine nothing to read.
            </p>
            <p>
              Putting that right without flattening the design takes a
              different kind of care from ordinary SEO. It is the only work
              Shinobi takes on. Each{" "}
              <Link to="/industries" className="text-ink underline underline-offset-4 hover:text-manga-red">
                sector page
              </Link>{" "}
              sets out what it involves for that kind of business.
            </p>
            <h2 className="pt-4 font-display text-3xl text-ink">What we can and cannot show you</h2>
            <p>
              The results on our{" "}
              <Link to="/cases" className="text-ink underline underline-offset-4 hover:text-manga-red">
                case study page
              </Link>{" "}
              come from {site.parentName} clients in fashion, ecommerce, sport
              software and local services. We have not yet published a case
              from games, film, music or the arts, and we will not borrow one.
              Those will be added as clients agree to them.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b-[3px] border-ink">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <h2 className="font-display text-3xl">How the work is run</h2>
          <p className="mt-4 max-w-prose leading-relaxed text-muted">
            {site.parentName} calls this its Command Centre. In practice it is
            five habits.
          </p>
          <ol className="mt-8 divide-y-[2px] divide-ink border-y-[2px] border-ink">
            {operations.map((l, i) => (
              <li key={l.name} className="grid gap-2 py-6 sm:grid-cols-[4rem_1fr_2fr] sm:gap-5">
                <span className="font-display text-sm text-manga-red">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl">{l.name}</h3>
                <p className="text-sm leading-relaxed text-muted">{l.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b-[3px] border-ink bg-paper-2/50">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <h2 className="font-display text-3xl">The people</h2>
          <p className="mt-4 max-w-prose text-sm leading-relaxed text-muted">
            The portraits are illustrations in the house style.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {people.map((p) => (
              <li key={p.name}>
                <TiltCard className="manga-panel h-full overflow-hidden">
                  <FrameImg
                    src={p.photo ?? media[p.image]}
                    alt=""
                    className="aspect-[4/5] w-full"
                  />
                  <div className="border-t-[3px] border-ink p-4">
                    <h3 className="font-display text-xl">
                      {p.profileUrl ? <a href={p.profileUrl}>{p.name}</a> : p.name}
                    </h3>
                    <p className="mt-1 text-[0.7rem] uppercase tracking-wider text-manga-red">
                      {p.role}
                    </p>
                    <p className="mt-2 text-sm text-muted">{p.bio}</p>
                  </div>
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-3xl">
            Send us the site. We will tell you what we see.
          </p>
          <Link to="/contact" className={buttonVariants({ variant: "invert", size: "lg" })}>
            Request a review
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
