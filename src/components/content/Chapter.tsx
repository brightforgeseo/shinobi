import type { ReactNode } from "react";

export function Chapter({ n, jp, children }: { n: string; jp: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 font-sans text-[.82rem] font-bold uppercase tracking-[.1em] sm:text-sm">
      <span
        aria-hidden="true"
        lang="ja"
        className="inline-flex min-h-8 min-w-8 shrink-0 -rotate-6 items-center justify-center border-2 border-manga-red-deep bg-manga-red-deep px-1 font-serif text-lg leading-none font-bold tracking-normal text-paper shadow-[inset_0_0_0_1px_var(--color-paper)]"
      >
        {jp}
      </span>
      <span>{children || `Chapter ${n}`}</span>
      <span aria-hidden="true" className="hidden h-0.5 w-12 shrink-0 bg-current sm:block" />
    </div>
  );
}
