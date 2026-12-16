import { Kicker, Note, RuleList, Spine } from "@/components/content/Editorial";
import { BlogInline } from "@/lib/blog-markdown";
import { Plus } from "lucide-react";
import type { Block, Section } from "@/content/types";

export function Rich({ text }: { text: string }) {
  return <BlogInline text={text} />;
}

function Head({ s, wide = false }: { s: Section; wide?: boolean }) {
  return (
    <div className={wide ? "max-w-4xl" : "lg:sticky lg:top-32 lg:self-start"}>
      {s.kicker ? <Kicker>{s.kicker}</Kicker> : null}
      <h2
        className={`origin-left -skew-x-3 font-display text-[clamp(2rem,3.2vw,3.3rem)] uppercase leading-[1.14] ${s.kicker ? "mt-4" : ""}`}
      >
        {s.heading}
      </h2>
      {"intro" in s && s.intro ? (
        <p className="mt-5 max-w-prose text-[1.065rem] leading-relaxed text-muted">
          <Rich text={s.intro} />
        </p>
      ) : null}
    </div>
  );
}

const rich = (items: Block[]) =>
  items.map(({ name, text }) => ({ name, text: <Rich text={text} /> }));
const columns = "grid gap-7 lg:grid-cols-[34%_1fr] lg:gap-16";

function Body({ s }: { s: Section }) {
  switch (s.kind) {
    case "prose":
      return (
        <div className={columns}>
          <Head s={s} />
          <div className="space-y-5">
            {s.paragraphs.map((p, i) => (
              <p key={i} className="max-w-prose text-[1.075rem] leading-[1.75] text-ink-soft">
                <Rich text={p} />
              </p>
            ))}
            {s.aside ? (
              <Note title={s.aside.title}>
                <Rich text={s.aside.text} />
              </Note>
            ) : null}
          </div>
        </div>
      );
    case "points":
      return (
        <>
          <Head s={s} wide />
          <div className="mt-8">
            <RuleList items={rich(s.items)} />
          </div>
        </>
      );
    case "steps":
      return (
        <div className={columns}>
          <Head s={s} />
          <Spine items={rich(s.items)} />
        </div>
      );
    case "table":
      return (
        <>
          <Head s={s} wide />
          <div className="manga-panel mt-8">
            <table
              className="block w-full table-fixed text-left [overflow-wrap:anywhere] md:table"
              aria-label={s.heading}
            >
              <thead className="bg-ink text-paper max-md:sr-only">
                <tr>
                  {s.columns.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={`px-5 py-4 text-lg leading-snug ${i === 0 ? "w-[24%]" : ""}`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="block md:table-row-group">
                {s.rows.map((row, i) => (
                  <tr
                    key={i}
                    className="block border-t-2 border-ink align-top first:border-t-0 md:table-row md:even:bg-paper md:hover:bg-paper-2"
                  >
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className={`block px-5 py-4 md:table-cell ${j === 0 ? "font-bold max-md:bg-ink max-md:text-lg max-md:text-paper" : "text-ink-soft max-md:last:pt-0"}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mb-1 block text-xs font-bold uppercase tracking-widest md:hidden ${j === 0 ? "text-paper/80" : "text-manga-red-deep"}`}
                        >
                          {s.columns[j]}
                        </span>
                        <Rich text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      );
    case "questions":
      return (
        <div className={columns}>
          <Head s={s} />
          <div className="divide-y-2 divide-ink border-y-2 border-ink">
            {s.items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex list-none items-start justify-between gap-5 py-5 text-xl leading-snug font-bold tracking-tight hover:text-manga-red-deep [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus
                    aria-hidden="true"
                    className="mt-1 size-6 shrink-0 motion-safe:transition-transform group-open:rotate-45 group-open:text-manga-red-deep"
                  />
                </summary>
                <p className="max-w-prose pb-6 leading-relaxed text-ink-soft">
                  <Rich text={item.a} />
                </p>
              </details>
            ))}
          </div>
        </div>
      );
    case "compare":
      return (
        <>
          <Head s={s} wide />
          <div className="manga-panel-red mt-8 grid md:grid-cols-2">
            {[s.left, s.right].map((side, i) => (
              <div key={side.title} className={`p-6 sm:p-9 ${i ? "bg-ink text-paper" : ""}`}>
                <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.3rem)] leading-tight uppercase">
                  {side.title}
                </h3>
                <ul className="mt-6 space-y-5">
                  {side.items.map((item) => (
                    <li key={item} className="border-l-[3px] border-manga-red pl-4 leading-relaxed">
                      <Rich text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      );
    case "cards":
      return (
        <>
          <Head s={s} wide />
          <ul
            className={`mt-8 grid gap-6 ${s.items.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}
          >
            {s.items.map((item, i) => (
              <li
                key={item.name}
                className={`p-6 ${i % 2 === 0 ? "manga-panel-red" : "manga-panel"}`}
              >
                <h3 className="font-display text-[1.7rem] leading-tight uppercase">{item.name}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  <Rich text={item.text} />
                </p>
              </li>
            ))}
          </ul>
        </>
      );
  }
}

const sectionId = (section: Section) =>
  (section.kicker || section.heading)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      <nav aria-label="On this page" className="bg-ink text-paper">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-5 sm:px-8">
          <span className="font-display text-lg tracking-wide uppercase text-red-400">
            On this page
          </span>
          {sections.map((s) => (
            <a
              key={s.heading}
              className="py-1 text-[.95rem] font-bold underline decoration-paper/40 underline-offset-4 hover:decoration-red-400"
              href={`#${sectionId(s)}`}
            >
              {s.kicker ?? s.heading}
            </a>
          ))}
        </div>
      </nav>
      {sections.map((s, i) => (
        <section
          id={sectionId(s)}
          key={s.heading}
          className={`border-b-[3px] border-ink ${i % 2 ? "bg-paper-2/40" : ""}`}
        >
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
            <Body s={s} />
          </div>
        </section>
      ))}
    </>
  );
}
