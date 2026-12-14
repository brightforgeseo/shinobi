import { Kicker, Note, RuleList, Spine } from "@/components/content/Editorial";
import { BlogInline } from "@/lib/blog-markdown";
import type { Block, Section } from "@/content/types";

/** Text with [label](/path) links turned into anchors. */
export function Rich({ text }: { text: string }) {
  return <BlogInline text={text} />;
}

function Head({ s, wide = false }: { s: Section; wide?: boolean }) {
  return (
    <div className={wide ? "max-w-3xl" : undefined}>
      {s.kicker ? <Kicker>{s.kicker}</Kicker> : null}
      <h2 className={`font-display text-3xl leading-tight ${s.kicker ? "mt-3" : ""}`}>{s.heading}</h2>
      {"intro" in s && s.intro ? (
        <p className="mt-4 max-w-prose leading-relaxed text-muted">
          <Rich text={s.intro} />
        </p>
      ) : null}
    </div>
  );
}

const rich = (items: Block[]) =>
  items.map((item) => ({ name: item.name, text: <Rich text={item.text} /> }));

function Body({ s }: { s: Section }) {
  switch (s.kind) {
    case "prose":
      return (
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Head s={s} />
          </div>
          <div className="space-y-5 lg:col-span-8">
            {s.paragraphs.map((p, i) => (
              <p key={i} className="max-w-prose text-[1.05rem] leading-relaxed text-muted">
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
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Head s={s} />
          </div>
          <div className="lg:col-span-8">
            <Spine items={rich(s.items)} />
          </div>
        </div>
      );
    case "table":
      return (
        <>
          <Head s={s} wide />
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-[3px] border-ink text-left text-sm">
              <thead className="bg-ink font-display text-paper">
                <tr>
                  {s.columns.map((c) => (
                    <th key={c} scope="col" className="px-4 py-3">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.rows.map((row, i) => (
                  <tr key={i} className="border-t-[2px] border-ink align-top">
                    {row.map((cell, j) => (
                      <td key={j} className={j === 0 ? "px-4 py-4 font-semibold" : "px-4 py-4 text-muted"}>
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
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Head s={s} />
          </div>
          <dl className="divide-y-[2px] divide-ink border-y-[2px] border-ink lg:col-span-8">
            {s.items.map((item) => (
              <div key={item.q} className="py-5">
                <dt className="font-display text-lg leading-snug">{item.q}</dt>
                <dd className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
                  <Rich text={item.a} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case "compare":
      return (
        <>
          <Head s={s} wide />
          <div className="mt-8 grid border-[3px] border-ink md:grid-cols-2">
            {[s.left, s.right].map((side, i) => (
              <div
                key={side.title}
                className={
                  i === 0
                    ? "border-b-[3px] border-ink p-6 md:border-b-0 md:border-r-[3px]"
                    : "bg-ink p-6 text-paper"
                }
              >
                <h3 className={`font-display text-xl ${i === 0 ? "" : "text-paper"}`}>{side.title}</h3>
                <ul className="mt-4 space-y-3">
                  {side.items.map((item) => (
                    <li
                      key={item}
                      className={`border-l-[3px] border-manga-red pl-3 text-sm leading-relaxed ${i === 0 ? "text-muted" : "text-paper/75"}`}
                    >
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
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {s.items.map((item, i) => (
              <li key={item.name} className={i % 3 === 0 ? "manga-panel-red p-5" : "manga-panel p-5"}>
                <h3 className="font-display text-xl">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  <Rich text={item.text} />
                </p>
              </li>
            ))}
          </ul>
        </>
      );
  }
}

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s, i) => (
        <section
          key={s.heading}
          className={`border-b-[3px] border-ink ${i % 2 ? "bg-paper-2/50" : ""}`}
        >
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <Body s={s} />
          </div>
        </section>
      ))}
    </>
  );
}
