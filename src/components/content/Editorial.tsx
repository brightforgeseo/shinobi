import { useState, type ReactNode } from "react";
import { Check, Sparkle } from "lucide-react";

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-sans text-[.825rem] font-bold uppercase tracking-[.12em]">
      <Sparkle
        aria-hidden="true"
        className="size-5 shrink-0 rotate-12 fill-manga-red stroke-manga-red"
      />
      {children}
    </p>
  );
}

export function RuleList({
  items,
  dark = false,
}: {
  items: { name: string; text: ReactNode; n?: string }[];
  dark?: boolean;
}) {
  return (
    <ol
      className={
        dark
          ? "divide-y divide-paper/25 border-y border-paper/25"
          : "divide-y-2 divide-ink border-y-2 border-ink"
      }
    >
      {items.map((item, i) => (
        <li key={item.name} className="grid gap-3 py-6 md:grid-cols-[1fr_2fr] md:gap-10">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className={`-skew-x-6 font-display text-2xl ${dark ? "text-red-400" : "text-manga-red-deep"}`}
            >
              {item.n ?? String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-sans text-xl font-bold leading-snug tracking-tight">{item.name}</h3>
          </div>
          <p className={`max-w-prose leading-relaxed ${dark ? "text-paper/80" : "text-ink-soft"}`}>
            {item.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function Spine({ items }: { items: { name: string; text: ReactNode }[] }) {
  const [done, setDone] = useState<string[]>([]);
  return (
    <div>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-3">
        <p aria-live="polite" className="font-bold">
          {done.length} of {items.length} steps checked
        </p>
        <button
          type="button"
          onClick={() => setDone([])}
          disabled={!done.length}
          className="min-h-10 font-bold underline decoration-manga-red underline-offset-4 disabled:text-ink/50 disabled:no-underline"
        >
          Reset checklist
        </button>
      </div>
      <ol className="relative">
        {items.map(({ name, text }, i) => {
          const checked = done.includes(name);
          return (
            <li key={name} className="relative pb-8 last:pb-0">
              {i < items.length - 1 ? (
                <span aria-hidden="true" className="absolute top-5 bottom-0 left-5 w-0.5 bg-ink" />
              ) : null}
              <h3>
                <button
                  type="button"
                  aria-pressed={checked}
                  aria-label={`Check step ${i + 1}: ${name}`}
                  className="group relative flex min-h-11 items-center gap-4 text-left text-xl leading-tight font-bold tracking-tight"
                  onClick={() =>
                    setDone((current) =>
                      checked ? current.filter((x) => x !== name) : [...current, name],
                    )
                  }
                >
                  <span
                    aria-hidden="true"
                    className={`grid size-10 shrink-0 -skew-x-6 place-items-center border-2 border-ink font-display shadow-[3px_3px_0_var(--color-ink)] transition-colors group-hover:bg-manga-red-deep group-hover:text-paper ${checked ? "bg-manga-red-deep text-paper" : "bg-panel"}`}
                  >
                    {checked ? <Check className="size-6" /> : String(i + 1).padStart(2, "0")}
                  </span>
                  {name}
                </button>
              </h3>
              <p className="mt-1 ml-14 max-w-prose leading-relaxed text-ink-soft">{text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="manga-panel-red px-5 py-5">
      <p className="font-bold text-lg">{title}</p>
      <p className="mt-2 leading-relaxed text-ink-soft">{children}</p>
    </aside>
  );
}
