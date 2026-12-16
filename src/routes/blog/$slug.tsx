import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BookOpen, CheckCircle2, Clock, List, Pencil, RotateCcw } from "lucide-react";
import { PageHero } from "@/components/content/PageHero";
import { SiteShell } from "@/components/layout/SiteShell";
import { buttonVariants } from "@/components/ui/button";
import { getFieldNote } from "@/content/notes/index";
import { noteAuthors } from "@/content/proof-and-people";
import {
  BlogInline,
  parseArticle,
  type ArticleBlock,
  type ArticleSection,
} from "@/lib/blog-markdown";
import { longDate } from "@/lib/dates";
import { media } from "@/lib/media";
import { noteList } from "@/lib/note-list";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const record = getFieldNote(params.slug);
    if (!record) throw notFound();
    const { markdown, ...note } = record;
    const author = noteAuthors[record.slug];
    return {
      note,
      author,
      article: parseArticle(markdown),
      articleMeta: { published: record.published, updated: record.updated, author },
    };
  },
  component: FieldNotePage,
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.article.metaTitle ?? "Field note | Shinobi" },
      { name: "description", content: loaderData?.article.metaDescription ?? "" },
    ],
  }),
});

type Exercise = {
  image: string;
  treatment: "photo" | "print" | "film" | "screen" | "poster";
  prompt: string;
  choices: { label: string; correct?: boolean; feedback: string }[];
};

const exercises: Record<string, Exercise> = {
  "seo-for-game-studios": {
    image: media.strategyTable,
    treatment: "poster",
    prompt:
      "Your game has just launched. Where should players find its current platforms and store links?",
    choices: [
      {
        label: "The launch announcement",
        feedback:
          "The announcement records one moment. If a console version ships next year, readers of the old post may miss it.",
      },
      {
        label: "The game’s main page",
        correct: true,
        feedback:
          "Keep this page current as new platforms launch. Announcements can link here so players always find the latest options.",
      },
      {
        label: "The studio homepage",
        feedback:
          "A studio may have several games. Give players a direct route to the game they searched for.",
      },
    ],
  },
  "portfolio-rendering-checks": {
    image: media.kanjiSplash,
    treatment: "print",
    prompt:
      "Project credits appear in your browser after JavaScript runs. How can you check whether Google saw them?",
    choices: [
      {
        label: "Inspect the rendered HTML in Search Console",
        correct: true,
        feedback:
          "Use URL Inspection for the project page and look for a specific credit. Check whether you are viewing the indexed version or a live test.",
      },
      {
        label: "Check the screenshot of the page",
        feedback:
          "A screenshot shows the image and layout. You still need to find the exact credit in Google’s rendered HTML.",
      },
      {
        label: "Switch off JavaScript",
        feedback:
          "That tells you what depends on JavaScript. Google can run scripts, so check what Google actually rendered.",
      },
    ],
  },
  "video-performance-without-losing-design": {
    image: media.heroPoster,
    treatment: "film",
    prompt:
      "A showreel plays only when a visitor presses play. What would you test first to speed up the page while keeping the same footage?",
    choices: [
      {
        label: "Shorten the showreel",
        feedback:
          "This changes what the visitor sees. First check how much the page downloads before anyone decides to watch.",
      },
      {
        label: "Lower the film’s resolution",
        feedback:
          "A smaller film may lose important detail. You can test how the player loads while leaving the film alone.",
      },
      {
        label: "Show a poster first and defer playback files",
        correct: true,
        feedback:
          "Compare initial requests and the wait after pressing play on the same device. Check that the footage still looks right.",
      },
    ],
  },
  "collections-versus-categories": {
    image: media.caseHelio,
    treatment: "photo",
    prompt:
      "A shopper wants to compare all your silver rings, including pieces from previous seasons. Where should they land?",
    choices: [
      {
        label: "The current campaign page",
        feedback:
          "That page tells the story of one release. Pieces from earlier seasons would be hard to compare.",
      },
      {
        label: "A permanent silver rings category",
        correct: true,
        feedback:
          "A stable category can show all available pieces as collections change. Keep the seasonal page for people following that specific release.",
      },
      {
        label: "An individual ring page",
        feedback:
          "That works for someone looking for a specific piece. This shopper still wants to compare the range.",
      },
    ],
  },
  "ai-referrals-versus-citations": {
    image: media.caseKite,
    treatment: "screen",
    prompt:
      "In a sample of 20 AI answers, five cite your studio. What can you report from that sample alone?",
    choices: [
      {
        label: "25% of the answers cited the studio",
        correct: true,
        feedback:
          "Five divided by 20 gives the proportion of sampled answers that cited you. Count referral sessions and enquiries separately.",
      },
      {
        label: "25% of all citations were yours",
        feedback:
          "Each answer can include many citations. You need the total number of qualifying citations to calculate that share.",
      },
      {
        label: "Five visitors came to the website",
        feedback:
          "Someone can read a citation without clicking. You need analytics data to count recorded sessions.",
      },
    ],
  },
};

function QuickCheck({ exercise }: { exercise: Exercise }) {
  const [selection, setSelection] = useState<number | null>(null);
  const choice = selection === null ? null : exercise.choices[selection];
  return (
    <aside className="manga-panel-red my-10 p-5 sm:p-7" aria-label="Practice question">
      <p className="mb-3 flex items-center gap-2 text-sm font-bold tracking-widest text-manga-red-deep uppercase">
        <Pencil size={17} aria-hidden="true" /> Try it yourself
      </p>
      <fieldset>
        <legend className="mb-4 text-xl leading-snug font-bold">{exercise.prompt}</legend>
        <div className="grid gap-2">
          {exercise.choices.map(({ label }, index) => (
            <button
              type="button"
              key={label}
              aria-pressed={selection === index}
              onClick={() => setSelection(index)}
              className="flex w-full items-center gap-3 border-2 border-ink bg-paper px-4 py-3 text-left leading-snug font-bold hover:bg-paper-2 aria-pressed:bg-ink aria-pressed:text-paper"
            >
              <span aria-hidden="true" className="shrink-0 font-display text-lg">
                {String.fromCharCode(65 + index)}
              </span>
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <div role="status">
        {choice && (
          <p className="mt-4 border-l-4 border-manga-red pl-4 leading-relaxed">
            <strong className="mb-1 flex items-center gap-2">
              {choice.correct ? (
                <CheckCircle2 aria-hidden="true" size={18} />
              ) : (
                <RotateCcw aria-hidden="true" size={18} />
              )}
              {choice.correct ? "That’s right." : "Try another answer."}
            </strong>
            {choice.feedback}
          </p>
        )}
      </div>
    </aside>
  );
}

function Blocks({
  blocks,
  introduction = false,
}: {
  blocks: ArticleBlock[];
  introduction?: boolean;
}) {
  return blocks.map((block, index) =>
    block.kind === "paragraph" ? (
      <p
        key={index}
        data-article-block="paragraph"
        className={
          introduction && index === 0
            ? "border-l-[5px] border-manga-red pl-5 text-xl leading-relaxed font-bold tracking-tight sm:text-2xl"
            : "text-[1.0625rem] leading-[1.75] text-ink/90 sm:text-lg sm:leading-[1.75]"
        }
      >
        <BlogInline text={block.text} />
      </p>
    ) : (
      <ul key={index} className="space-y-4 border-y-2 border-ink bg-paper-2/45 px-4 py-6 sm:px-6">
        {block.items.map((point, itemIndex) => (
          <li key={itemIndex} className="flex gap-4 text-[1.0625rem] leading-relaxed sm:text-lg">
            <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rotate-45 bg-manga-red" />
            <span data-article-block="list-item">
              <BlogInline text={point} />
            </span>
          </li>
        ))}
      </ul>
    ),
  );
}

function sectionId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function Contents({ sections }: { sections: ArticleSection[] }) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const headings = sections.map((section) => document.getElementById(sectionId(section.heading)));
    function updateCurrent() {
      let visible = "";
      for (const heading of headings) {
        if (
          !heading ||
          heading.getBoundingClientRect().top > Math.max(180, window.innerHeight * 0.35)
        )
          break;
        visible = heading.id;
      }
      setCurrent(visible);
    }
    updateCurrent();
    window.addEventListener("scroll", updateCurrent, { passive: true });
    window.addEventListener("resize", updateCurrent);
    return () => {
      window.removeEventListener("scroll", updateCurrent);
      window.removeEventListener("resize", updateCurrent);
    };
  }, [sections]);

  const links = (
    <ol className="divide-y divide-ink/20 border-b-2 border-ink">
      {sections.map(({ heading }) => {
        const id = sectionId(heading);
        return (
          <li key={id}>
            <a
              className="block border-l-4 border-transparent py-3 pr-2 pl-3 text-[0.96rem] leading-snug hover:text-manga-red-deep aria-[current]:border-manga-red aria-[current]:bg-paper-2 aria-[current]:font-bold"
              href={`#${id}`}
              aria-current={id === current ? "location" : undefined}
            >
              {heading}
            </a>
          </li>
        );
      })}
    </ol>
  );
  return (
    <nav
      aria-label="Guide contents"
      className="min-w-0 self-start lg:sticky lg:top-32 lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto"
    >
      <div className="hidden lg:block">
        <p className="flex items-center gap-3 bg-ink px-4 py-3 font-display text-xl tracking-wide text-paper uppercase">
          <List aria-hidden="true" size={21} /> In this guide
        </p>
        {links}
      </div>
      <details className="border-y-2 border-ink lg:hidden">
        <summary className="cursor-pointer py-3 text-base font-bold">Jump to a section</summary>
        {links}
      </details>
    </nav>
  );
}

function FieldNotePage() {
  const { note, author, article } = Route.useLoaderData();
  const related = noteList.filter((entry) => note.related.includes(entry.slug));
  const exercise = exercises[note.slug];
  return (
    <SiteShell>
      <PageHero
        chapter="11"
        jp="手記"
        kicker="Field note"
        title={article.title}
        art={exercise?.image ?? media.fieldNotes}
        treatment={exercise?.treatment}
      >
        <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.95rem] leading-relaxed text-ink">
          {author ? (
            <span>
              By{" "}
              {author.profileUrl ? (
                <a href={author.profileUrl} className="underline underline-offset-4">
                  {author.name}
                </a>
              ) : (
                author.name
              )}
            </span>
          ) : null}
          <span>
            Published <time dateTime={note.published}>{longDate(note.published)}</time>
          </span>
          {note.updated !== note.published ? (
            <span>
              Updated <time dateTime={note.updated}>{longDate(note.updated)}</time>
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5 font-bold">
            <Clock aria-hidden="true" size={16} />
            {note.readingTime}
          </span>
        </p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-7 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16 lg:py-16">
        <Contents sections={article.sections} />
        <article className="mx-auto min-w-0 max-w-[45rem] [overflow-wrap:anywhere]">
          <div className="space-y-5">
            <Blocks blocks={article.introduction} introduction />
          </div>
          {exercise && <QuickCheck key={note.slug} exercise={exercise} />}
          {article.sections.map((section) => (
            <section
              key={section.heading}
              className="mt-10 border-t-[3px] border-ink pt-8 sm:mt-14"
            >
              <h2
                id={sectionId(section.heading)}
                className="mb-5 scroll-mt-4 font-display text-3xl leading-tight sm:text-4xl"
              >
                {section.heading}
              </h2>
              <div className="space-y-5">
                <Blocks blocks={section.blocks} />
              </div>
            </section>
          ))}
        </article>
      </div>
      <section className="border-y-[3px] border-ink bg-paper-2/70">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
          {note.seeAlso.length > 0 ? (
            <div>
              <h2 className="font-display text-2xl uppercase">Where this applies</h2>
              <ul className="mt-5 space-y-4">
                {note.seeAlso.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="underline decoration-manga-red underline-offset-4 hover:text-manga-red-deep"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-2xl uppercase">Keep reading</h2>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 font-bold underline decoration-manga-red decoration-2 underline-offset-4"
              >
                <BookOpen aria-hidden="true" size={18} /> All field notes
              </Link>
            </div>
            <ul className="mt-5 divide-y-2 divide-ink border-y-2 border-ink">
              {related.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: entry.slug }}
                    className="block py-4 text-lg leading-snug font-bold hover:text-manga-red-deep"
                  >
                    {entry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <p className="max-w-lg font-display text-3xl leading-tight sm:text-4xl">
            Seeing this on your own site? Send us the address.
          </p>
          <Link to="/contact" className={buttonVariants({ variant: "invert", size: "lg" })}>
            Request an SEO review
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
