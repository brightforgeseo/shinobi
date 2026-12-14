"use client";

import { type ReactNode, useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { industries, services, site } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { AuthSlot } from "@/components/layout/AuthSlot";

const industryGroups = [...new Set(industries.map((i) => i.group))];
// Balance the three columns by number of links, not number of groups: the
// largest groups are placed first, each into the shortest column so far. Each
// column then keeps the original group order, and the columns are ordered by
// their first group, so the first sector in the data still leads the menu.
const groupSize = (group: string) => industries.filter((i) => i.group === group).length;
const industryColumns = (() => {
  const columns: string[][] = [[], [], []];
  const sizes = [0, 0, 0];
  [...industryGroups]
    .sort((x, y) => groupSize(y) - groupSize(x))
    .forEach((group) => {
      const target = sizes.indexOf(Math.min(...sizes));
      columns[target].push(group);
      sizes[target] += groupSize(group);
    });
  const order = (group: string) => industryGroups.indexOf(group);
  columns.forEach((column) => column.sort((x, y) => order(x) - order(y)));
  return columns
    .filter((column) => column.length > 0)
    .sort((x, y) => order(x[0]) - order(y[0]));
})();

type Panel = "seo" | "ind" | null;

export function MegaNav() {
  const [panel, setPanel] = useState<Panel>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<Panel>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setPanel(null);
    setMobile(false);
  }, [pathname]);

  return (
    <header
      className="sticky top-0 z-50 overflow-visible border-b-[3px] border-ink bg-paper/95"
      onMouseLeave={() => setPanel(null)}
    >
      <div className="mx-auto flex h-[8.25rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex h-full shrink-0 items-center overflow-visible py-1">
          <picture>
            <source
              type="image/webp"
              srcSet="/logo-lockup-290.webp 290w, /logo-lockup-580.webp 580w, /logo-lockup-870.webp 870w"
              sizes="290px"
            />
            <img
              src="/logo-lockup.png"
              alt="Shinobi Search Dojo"
              width={1280}
              height={512}
              className="block h-[7.25rem] w-auto max-w-none object-contain object-left lg:h-[5.5rem] xl:h-[7.25rem]"
            />
          </picture>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <MegaTrigger
            label="SEO Services"
            open={panel === "seo"}
            active={pathname.startsWith("/seo-services")}
            onEnter={() => setPanel("seo")}
          />
          <PlainLink href="/development" label="Development" pathname={pathname} />
          <MegaTrigger
            label="Industries"
            open={panel === "ind"}
            active={pathname.startsWith("/industries")}
            onEnter={() => setPanel("ind")}
          />
          <PlainLink href="/cases" label="Case Studies" pathname={pathname} />
          <PlainLink href="/blog" label="Field Notes" pathname={pathname} />
          <PlainLink href="/about" label="Dojo" pathname={pathname} />
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <AuthSlot />
          <Link
            to="/contact"
            className={buttonVariants({ variant: "accent", size: "sm" })}
          >
            Request a review
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center border-[3px] border-ink bg-panel lg:hidden"
          aria-expanded={mobile}
          aria-label={mobile ? "Close menu" : "Open menu"}
          onClick={() => setMobile((v) => !v)}
        >
          {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {panel ? (
        <div
          className="absolute inset-x-0 top-full hidden border-b-[3px] border-ink bg-paper shadow-[0_16px_0_0_rgba(12,12,16,0.08)] lg:block"
          onMouseLeave={() => setPanel(null)}
        >
          <div className="mx-auto max-w-7xl px-6 py-7">
            {panel === "seo" ? <SeoMega /> : null}
            {panel === "ind" ? <IndMega /> : null}
          </div>
        </div>
      ) : null}

      {mobile ? (
        <div className="max-h-[80dvh] overflow-y-auto border-t-[3px] border-ink bg-paper px-4 py-4 lg:hidden">
          <MobileGroup
            label="SEO Services"
            open={mobileOpen === "seo"}
            onToggle={() => setMobileOpen((v) => (v === "seo" ? null : "seo"))}
          >
            <Link to="/seo-services" className="block py-2 font-display text-sm text-manga-red">
              All SEO services
            </Link>
            {services.map((s) => (
              <Link
                key={s.slug}
                to="/seo-services/$slug"
                params={{ slug: s.slug }}
                className="block py-2 text-sm"
              >
                {s.name}
              </Link>
            ))}
          </MobileGroup>
          <Link to="/development" className="flex min-h-11 items-center font-display">
            Development
          </Link>
          <MobileGroup
            label="Industries"
            open={mobileOpen === "ind"}
            onToggle={() => setMobileOpen((v) => (v === "ind" ? null : "ind"))}
          >
            <Link to="/industries" className="block py-2 font-display text-sm text-manga-red">
              All industries
            </Link>
            {industries.map((i) => (
              <Link
                key={i.slug}
                to="/industries/$slug"
                params={{ slug: i.slug }}
                className="block py-2 text-sm"
              >
                {i.name}
              </Link>
            ))}
          </MobileGroup>
          <Link to="/cases" className="flex min-h-11 items-center font-display">
            Case Studies
          </Link>
          <Link to="/blog" className="flex min-h-11 items-center font-display">
            Field Notes
          </Link>
          <Link to="/about" className="flex min-h-11 items-center font-display">
            Dojo
          </Link>
          <Link
            to="/contact"
            className={cn(buttonVariants({ variant: "accent", size: "md" }), "mt-3 w-full")}
          >
            Request a review
          </Link>
          <p className="mt-4 text-xs text-faint">
            {site.city} · {site.serving}
          </p>
        </div>
      ) : null}
    </header>
  );
}

function MegaTrigger({
  label,
  open,
  active,
  onEnter,
}: {
  label: string;
  open: boolean;
  active: boolean;
  onEnter: () => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={onEnter}
      onFocus={onEnter}
      onClick={onEnter}
      aria-expanded={open}
      className={cn(
        "inline-flex items-center gap-1 px-2 xl:whitespace-nowrap py-2 font-display text-[0.78rem] tracking-wide xl:px-3",
        open || active ? "text-manga-red" : "text-ink hover:text-manga-red",
      )}
    >
      {label}
      <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
    </button>
  );
}

function PlainLink({
  href,
  label,
  pathname,
}: {
  href: "/cases" | "/blog" | "/about" | "/development";
  label: string;
  pathname: string;
}) {
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      to={href}
      className={cn(
        "px-2 py-2 font-display xl:whitespace-nowrap text-[0.78rem] tracking-wide xl:px-3",
        active ? "text-manga-red" : "text-ink hover:text-manga-red",
      )}
    >
      {label}
    </Link>
  );
}

function SeoMega() {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-9">
        <p className="font-display text-xs tracking-[0.18em] text-manga-red">SEO SERVICES</p>
        <ul className="mt-3 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                to="/seo-services/$slug"
                params={{ slug: s.slug }}
                className="block border-[2px] border-transparent px-2 py-2 hover:border-ink hover:bg-panel"
              >
                <span className="font-display text-sm">{s.name}</span>
                <span className="mt-0.5 block text-xs text-muted">{s.mangaName}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="manga-panel-red p-4 lg:col-span-3">
        <p className="font-display text-xl">Not sure which?</p>
        <p className="mt-2 text-sm text-muted">
          The services page says which one fits which problem.
        </p>
        <Link
          to="/seo-services"
          className="mt-4 inline-block font-display text-sm text-manga-red"
        >
          All SEO services →
        </Link>
      </div>
    </div>
  );
}

function IndMega() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {industryColumns.map((groups, columnIndex) => (
        <div key={columnIndex} className="space-y-8">
          {groups.map((g) => (
            <div key={g}>
              <p className="font-display text-xs tracking-[0.18em] text-manga-red">
                {g.toUpperCase()}
              </p>
              <ul className="mt-3 space-y-1">
                {industries
                  .filter((i) => i.group === g)
                  .map((i) => (
                    <li key={i.slug}>
                      <Link
                        to="/industries/$slug"
                        params={{ slug: i.slug }}
                        className="block px-2 py-2 hover:bg-panel"
                      >
                        <span className="font-display text-sm">{i.name}</span>
                        <span className="mt-0.5 block text-xs text-muted">{i.mangaName}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function MobileGroup({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-ink/15 py-1">
      <button
        type="button"
        onClick={onToggle}
        className="flex min-h-11 w-full items-center justify-between font-display"
      >
        {label}
        <ChevronDown className={cn("size-4", open && "rotate-180")} />
      </button>
      {open ? <div className="pb-3 pl-2">{children}</div> : null}
    </div>
  );
}
