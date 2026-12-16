import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { FileText, Plus, SquareCheckBig, Users } from "lucide-react";
import { Rich } from "@/components/content/Sections";
import { buttonVariants } from "@/components/ui/button";
import { media } from "@/lib/media";
import {
  relatedServices,
  visibleServiceFaqs,
  type ServiceBlock,
  type ServicePage,
} from "@/lib/service-pages";

type Props = { s: ServicePage };

const frame = "mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16";
const columns = "grid gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16";
const display =
  "origin-bottom-left -skew-x-6 font-display text-4xl leading-[1.15] uppercase sm:text-5xl";
const label = "text-sm font-bold uppercase tracking-[0.13em]";
const prose = "max-w-prose text-base leading-relaxed";
const subtitle = "text-xl font-bold leading-tight tracking-tight sm:text-2xl";

function Spread({
  children,
  dark = false,
  tint = false,
}: {
  children: ReactNode;
  dark?: boolean;
  tint?: boolean;
}) {
  return (
    <section
      className={`border-b-[3px] border-ink ${dark ? "bg-ink text-paper" : tint ? "bg-paper-2/50" : ""}`}
    >
      <div className={frame}>{children}</div>
    </section>
  );
}

function Why({ s, children }: Props & { children?: ReactNode }) {
  return (
    <Spread>
      <div
        className={`grid items-start gap-7 lg:gap-16 ${children ? "lg:grid-cols-2" : "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"}`}
      >
        <div>
          <h2 className={display}>{s.whyTitle}</h2>
          {children && (
            <p className={`${prose} mt-6 text-muted`}>
              <Rich text={s.why} />
            </p>
          )}
        </div>
        {children || (
          <p className="max-w-prose text-lg leading-relaxed text-muted">
            <Rich text={s.why} />
          </p>
        )}
      </div>
    </Spread>
  );
}

function WorkList({
  heading,
  items,
  dark = false,
}: {
  heading: string;
  items: ServiceBlock[];
  dark?: boolean;
}) {
  return (
    <Spread dark={dark}>
      <div className={columns}>
        <h2 className={display}>{heading}</h2>
        <ul className="divide-y-2 border-y-2">
          {items.map((item) => (
            <li key={item.name} className="py-5">
              <h3 className={subtitle}>{item.name}</h3>
              <p className={`${prose} mt-2 ${dark ? "text-paper/85" : "text-muted"}`}>
                <Rich text={item.text} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Spread>
  );
}

function Process({ heading, items }: { heading: string; items: ServiceBlock[] }) {
  return (
    <Spread tint>
      <h2 className={display}>{heading}</h2>
      <ol className="mt-8 grid gap-[3px] border-[3px] border-ink bg-ink shadow-[5px_5px_0_var(--color-ink)] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.name} className="bg-panel p-5 sm:p-6">
            <span
              aria-hidden="true"
              style={{ fontFamily: "var(--brush)" }}
              className="text-4xl text-manga-red-deep"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-xl leading-tight font-bold">{item.name}</h3>
            <p className={`${prose} mt-3 text-muted`}>
              <Rich text={item.text} />
            </p>
          </li>
        ))}
      </ol>
    </Spread>
  );
}

function Audience({ s }: Props) {
  return (
    <Spread>
      <h2 className={display}>{s.whoTitle || "Agencies we work with"}</h2>
      <dl className="mt-8 grid gap-7 sm:grid-cols-2 lg:gap-x-16">
        {s.who.map((item) => (
          <div key={item.name} className="border-l-4 border-manga-red pl-5">
            <dt className={subtitle}>{item.name}</dt>
            <dd className={`${prose} mt-2 text-muted`}>
              <Rich text={item.text} />
            </dd>
          </div>
        ))}
      </dl>
    </Spread>
  );
}

function Questions({ s }: Props) {
  const questions = visibleServiceFaqs(s);
  if (!questions.length) return null;
  const inline = s.shape === "answer";
  return (
    <Spread tint>
      <div className={columns}>
        <div>
          <p className={`${label} text-manga-red-deep`}>
            {inline ? "AI search" : "Before we start"}
          </p>
          <h2 className={`${display} mt-3`}>
            {inline ? "What can you control?" : "Questions worth answering."}
          </h2>
        </div>
        <div className="divide-y-2 divide-ink border-y-2 border-ink">
          {questions.map((item, i) => (
            <details open={inline && i === 0} key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-bold leading-snug tracking-tight hover:text-manga-red-deep sm:text-xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  aria-hidden="true"
                  className="size-6 shrink-0 group-open:rotate-45 group-open:text-manga-red-deep motion-safe:transition-transform"
                />
              </summary>
              <p className={`${prose} pb-6 text-muted`}>
                <Rich text={item.a} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </Spread>
  );
}

function Close({ s }: Props) {
  return (
    <section className="bg-ink text-paper">
      <div className={frame}>
        <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <h2 className="max-w-3xl -skew-x-6 font-display text-3xl uppercase leading-tight sm:text-4xl">
            {s.cta}
          </h2>
          <Link to="/contact" className={buttonVariants({ variant: "invert", size: "lg" })}>
            Request a review
          </Link>
        </div>
        <nav
          aria-label="Related SEO services"
          className="mt-9 flex flex-wrap items-baseline gap-x-6 gap-y-4 border-t border-paper/40 pt-6"
        >
          <span className={`${label} text-paper/80`}>Related services</span>
          {relatedServices(s.slug).map((r) => (
            <Link
              key={r.slug}
              to="/seo-services/$slug"
              params={{ slug: r.slug }}
              className="font-bold underline decoration-manga-red decoration-2 underline-offset-4 hover:decoration-paper"
            >
              {r.name}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

/** A static teaching example. Never guesses what a crawler saw on a real site. */
function TextExample() {
  const [showCaption, setShowCaption] = useState(false);
  return (
    <figure className="manga-panel-red self-center">
      <figcaption className="border-b-[3px] border-ink bg-ink p-4 font-bold text-paper">
        Example portfolio page
      </figcaption>
      <img
        src={media.kanjiSplash}
        loading="lazy"
        decoding="async"
        alt="An ink brush illustration with a red seal."
        className="aspect-[3/1] w-full object-cover"
      />
      <div className="border-t-[3px] border-ink p-5 sm:p-6">
        <p className={`${label} text-manga-red-deep`}>Text on the page</p>
        <p aria-live="polite" className="mt-2 text-lg font-bold">
          {showCaption
            ? "Shinobi Search Dojo. Brush lettering and ink illustration for the studio’s website."
            : "Selected work"}
        </p>
        <p className="mt-2 leading-relaxed text-muted">
          {showCaption
            ? "A visitor can now find the studio name and both techniques in the page text."
            : "The picture shows the work. The heading gives no clue who it was for or how it was made."}
        </p>
        <button
          type="button"
          className={`${buttonVariants({ variant: "outline" })} mt-5`}
          onClick={() => setShowCaption((value) => !value)}
        >
          {showCaption ? "Show original heading" : "Add a project caption"}
        </button>
      </div>
    </figure>
  );
}

const priorities = [
  [
    "Blocker",
    "A public project page still tells search engines to leave it out of their results. Check the instruction before writing more copy.",
  ],
  [
    "Opportunity",
    "Buyers search for linen dresses all year. The store only has a summer campaign page. Create a permanent category.",
  ],
  [
    "Quick win",
    "The portfolio already has a strong case study. Link to it from the service page where a client needs proof.",
  ],
  [
    "Noise",
    "An audit tool flags a private client preview as missing from search. Leave it private.",
  ],
] as const;

function FindingExamples() {
  const [active, setActive] = useState(0);
  return (
    <div className="manga-panel self-center">
      <div
        role="group"
        aria-label="Choose an audit finding"
        className="grid grid-cols-2 gap-[2px] border-b-2 border-ink bg-ink"
      >
        {priorities.map(([name], i) => (
          <button
            type="button"
            key={name}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className="min-h-14 bg-paper px-3 py-4 text-base font-bold text-ink hover:bg-paper-2 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-5px] aria-pressed:bg-ink aria-pressed:text-paper sm:text-xl"
          >
            {name}
          </button>
        ))}
      </div>
      <div className="p-5 sm:p-7" aria-live="polite">
        <h3 className={`${label} text-manga-red-deep`}>{priorities[active][0]} example</h3>
        <p className="mt-3 leading-relaxed sm:text-lg">{priorities[active][1]}</p>
      </div>
    </div>
  );
}

function Findings({ s }: Props) {
  return (
    <>
      <Why s={s}>
        <FindingExamples />
      </Why>
      <Spread>
        <h2 className={display}>{s.includedTitle}</h2>
        <table className="mt-8 w-full table-fixed border-[3px] border-ink bg-panel text-left [overflow-wrap:anywhere]">
          <thead className="bg-ink text-paper">
            <tr>
              <th scope="col" className="w-[32%] px-3 py-4 sm:px-6">
                Area
              </th>
              <th scope="col" className="px-3 py-4 sm:px-6">
                What we look at
              </th>
            </tr>
          </thead>
          <tbody>
            {s.included.map((item) => (
              <tr
                key={item.name}
                className="border-t-2 border-ink align-top even:bg-paper hover:bg-paper-2"
              >
                <th
                  scope="row"
                  className="border-r-2 border-ink px-3 py-4 leading-snug sm:px-6 sm:py-5 sm:text-lg"
                >
                  {item.name}
                </th>
                <td className="px-3 py-4 leading-relaxed text-muted sm:px-6 sm:py-5">
                  <Rich text={item.text} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Spread>
      <Audience s={s} />
      {s.extra?.length && s.extraTitle ? (
        <WorkList heading={s.extraTitle} items={s.extra} dark />
      ) : null}
    </>
  );
}

function Catalogue({ s }: Props) {
  const [category, ...otherPages] = s.who;
  return (
    <>
      <Why s={s} />
      <Spread tint>
        <div className={columns}>
          <div className="manga-panel-red self-start p-6 sm:p-8">
            <p className={`${label} text-manga-red-deep`}>{s.whoTitle}</p>
            <h2 className={`${display} mt-4`}>{category.name}</h2>
            <p className={`${prose} mt-5 text-muted`}>
              <Rich text={category.text} />
            </p>
          </div>
          <ul className="ml-2 space-y-6 border-l-2 border-ink pl-6">
            {otherPages.map((item) => (
              <li key={item.name} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-1.5 size-4 rotate-45 border-2 border-ink bg-manga-red"
                />
                <h3 className={subtitle}>{item.name}</h3>
                <p className={`${prose} mt-2 text-muted`}>
                  <Rich text={item.text} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Spread>
      <WorkList heading={s.includedTitle} items={s.included} dark />
      <Process heading={s.processTitle} items={s.process} />
    </>
  );
}

function LaunchChecklist({ s }: Props) {
  const [done, setDone] = useState<string[]>([]);
  return (
    <Spread dark>
      <div className={columns}>
        <div>
          <h2 className={display}>{s.processTitle}</h2>
          <p className="mt-5 text-lg text-paper/85">
            Tick the steps your team has already covered to see what’s left for the move.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span aria-live="polite" className="font-bold">
              {done.length} of {s.process.length} covered
            </span>
            <button
              type="button"
              disabled={!done.length}
              className="min-h-11 font-bold underline underline-offset-4 disabled:opacity-55"
              onClick={() => setDone([])}
            >
              Reset checklist
            </button>
          </div>
          <div className="h-2 bg-paper/25" aria-hidden="true">
            <div
              className="h-full bg-manga-red motion-safe:transition-[width]"
              style={{ width: (done.length / s.process.length) * 100 + "%" }}
            />
          </div>
          <p className="mt-4 text-sm text-paper/75">Your ticks clear when you leave this page.</p>
        </div>
        <ol className="divide-y divide-paper/40 border-y border-paper/40">
          {s.process.map((item) => (
            <li key={item.name}>
              <label className="flex cursor-pointer items-start gap-4 py-5 sm:gap-5">
                <input
                  type="checkbox"
                  checked={done.includes(item.name)}
                  onChange={() =>
                    setDone((list) =>
                      list.includes(item.name)
                        ? list.filter((name) => name !== item.name)
                        : [...list, item.name],
                    )
                  }
                  className="mt-0.5 size-6 shrink-0 cursor-pointer accent-manga-red"
                />
                <span>
                  <span className={`${subtitle} block`}>{item.name}</span>
                  <span className={`${prose} mt-2 block text-paper/85`}>
                    <Rich text={item.text} />
                  </span>
                </span>
              </label>
            </li>
          ))}
        </ol>
      </div>
    </Spread>
  );
}

function Agency({ s }: Props) {
  return (
    <>
      {s.extra?.length ? (
        <Spread>
          <h2 className={display}>{s.extraTitle}</h2>
          <div className="manga-panel-red mt-8 grid md:grid-cols-2">
            {s.extra.map((side, i) => {
              const Icon = i ? Users : FileText;
              return (
                <div key={side.name} className={`p-6 sm:p-9 ${i ? "bg-ink text-paper" : ""}`}>
                  <p
                    className={`${label} flex items-center gap-3 ${i ? "text-paper" : "text-manga-red-deep"}`}
                  >
                    <Icon aria-hidden="true" className="size-6" />
                    {i ? "For your agency" : "For your client"}
                  </p>
                  <h3 className="mt-6 text-2xl font-bold leading-tight sm:text-3xl">{side.name}</h3>
                  <p className={`${prose} mt-3 ${i ? "text-paper/85" : "text-muted"}`}>
                    <Rich text={side.text} />
                  </p>
                </div>
              );
            })}
          </div>
        </Spread>
      ) : null}
      <Why s={s} />
      <Audience s={s} />
      <WorkList heading={s.includedTitle} items={s.included} dark />
      {s.avoid?.length && s.avoidTitle ? (
        <Spread>
          <h2 className={display}>{s.avoidTitle}</h2>
          <ul className="mt-8 grid gap-7 md:grid-cols-2">
            {s.avoid.map((item) => (
              <li key={item.name} className="flex gap-4">
                <SquareCheckBig
                  aria-hidden="true"
                  className="size-6 shrink-0 text-manga-red-deep"
                />
                <div>
                  <h3 className="text-xl font-bold leading-tight">{item.name}</h3>
                  <p className={`${prose} mt-2 text-muted`}>
                    <Rich text={item.text} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Spread>
      ) : null}
    </>
  );
}

function ServiceLayout({ s }: Props) {
  switch (s.shape) {
    case "crawl":
      return (
        <>
          <Why s={s}>
            <TextExample />
          </Why>
          <WorkList heading={s.includedTitle} items={s.included} dark />
          <Process heading={s.processTitle} items={s.process} />
          <Audience s={s} />
        </>
      );
    case "findings":
      return <Findings s={s} />;
    case "cluster":
      return <Catalogue s={s} />;
    case "answer":
      return (
        <>
          <Why s={s} />
          <Questions s={s} />
          <WorkList heading={s.includedTitle} items={s.included} dark />
          {s.extra?.length && s.extraTitle ? (
            <WorkList heading={s.extraTitle} items={s.extra} />
          ) : null}
        </>
      );
    case "timeline":
      return (
        <>
          <Why s={s} />
          <LaunchChecklist s={s} />
          <WorkList heading={s.includedTitle} items={s.included} />
          <Audience s={s} />
        </>
      );
    case "split":
      return <Agency s={s} />;
  }
}

export function ServiceBody({ s }: Props) {
  return (
    <div className={`service-chapter service-${s.shape}`}>
      <span className="service-kanji" aria-hidden="true">
        {s.jp}
      </span>
      <ServiceLayout s={s} />
      {s.shape !== "answer" && <Questions s={s} />}
      <Close s={s} />
    </div>
  );
}
