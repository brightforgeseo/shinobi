import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Kicker } from "@/components/content/Editorial";
import { PageHero } from "@/components/content/PageHero";
import { SiteShell } from "@/components/layout/SiteShell";
import { buttonVariants } from "@/components/ui/button";
import { getFieldNote } from "@/content/notes/index";
import { noteAuthors } from "@/content/proof-and-people";
import { BlogInline, parseArticle, type ArticleBlock } from "@/lib/blog-markdown";
import { longDate } from "@/lib/dates";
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

function Blocks({ blocks, introduction = false }: { blocks: ArticleBlock[]; introduction?: boolean }) {
  return blocks.map((block, index) => block.kind === "paragraph" ? (
    <p key={index} data-article-block="paragraph" className={introduction && index === 0
      ? "border-l-[4px] border-manga-red pl-5 text-xl leading-relaxed"
      : "text-[1.05rem] leading-[1.75] text-muted"}>
      <BlogInline text={block.text} />
    </p>
  ) : (
    <ul key={index} className="space-y-3 border-y-[2px] border-ink py-5">
      {block.items.map((point, itemIndex) => (
        <li key={itemIndex} className="flex gap-3 text-sm leading-relaxed">
          <span aria-hidden="true" className="font-display text-manga-red">忍</span>
          <span data-article-block="list-item"><BlogInline text={point} /></span>
        </li>
      ))}
    </ul>
  ));
}

function FieldNotePage() {
  const { note, author, article } = Route.useLoaderData();
  const related = noteList.filter((entry) => note.related.includes(entry.slug));
  return (
    <SiteShell>
      <PageHero chapter="11" jp="手記" kicker="Field note" title={article.title} />
      <article>
        <section className="border-b-[3px] border-ink">
          <div className="mx-auto max-w-3xl space-y-5 px-5 py-12 sm:px-8">
            <p className="text-[0.75rem] uppercase tracking-[0.14em] text-muted">
              {author ? (
                <>
                  By{" "}
                  {author.profileUrl ? (
                    <a href={author.profileUrl} className="underline underline-offset-4">
                      {author.name}
                    </a>
                  ) : (
                    author.name
                  )}
                  {" · "}
                </>
              ) : null}
              Published <time dateTime={note.published}>{longDate(note.published)}</time>
              {note.updated !== note.published ? (
                <>
                  {" · Updated "}
                  <time dateTime={note.updated}>{longDate(note.updated)}</time>
                </>
              ) : null}
              {" · "}
              {note.readingTime}
            </p>
            <Blocks blocks={article.introduction} introduction />
          </div>
        </section>
        {article.sections.map((section, index) => (
          <section key={section.heading} className={index % 2 === 0 ? "border-b-[3px] border-ink" : "border-b-[3px] border-ink bg-paper-2/50"}>
            <div className="mx-auto grid max-w-5xl gap-7 px-5 py-12 sm:px-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Kicker>{String(index + 1).padStart(2, "0")}</Kicker>
                <h2 className="mt-3 font-display text-2xl leading-tight sm:text-3xl">{section.heading}</h2>
              </div>
              <div className="space-y-5 lg:col-span-8"><Blocks blocks={section.blocks} /></div>
            </div>
          </section>
        ))}
      </article>
      <section className="border-b-[3px] border-ink">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12">
          {note.seeAlso.length > 0 ? (
            <div className="lg:col-span-4">
              <Kicker>Where this applies</Kicker>
              <ul className="mt-5 space-y-3">
                {note.seeAlso.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-sm underline decoration-ink/30 underline-offset-4 hover:text-manga-red">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="lg:col-span-8">
            <Kicker>Keep reading</Kicker>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {related.map((entry) => (
                <li key={entry.slug}>
                  <Link to="/blog/$slug" params={{ slug: entry.slug }} className="manga-panel block h-full p-5 hover:bg-paper-2">
                    <span className="font-display text-lg">{entry.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-manga-red text-paper">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <p className="max-w-lg font-display text-3xl">Seeing this on your own site? Send us the address.</p>
          <Link to="/contact" className={buttonVariants({ variant: "invert", size: "lg" })}>Request an SEO review</Link>
        </div>
      </section>
    </SiteShell>
  );
}
