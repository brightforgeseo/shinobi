"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Mail, Menu, UserRound, X } from "lucide-react";
import { industries, services } from "@/lib/site-data";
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
  return columns.filter((column) => column.length > 0).sort((x, y) => order(x[0]) - order(y[0]));
})();

type Panel = "seo" | "ind" | "account" | null;

export function MegaNav() {
  const [panel, setPanel] = useState<Panel>(null);
  const [mobile, setMobile] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const header = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);

  function close() {
    setPanel(null);
    setMobile(false);
  }

  useEffect(() => {
    close();
    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [pathname]);

  useEffect(() => {
    if (!panel && !mobile) return;
    function onPointerDown(e: PointerEvent) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) close();
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [panel, mobile]);

  return (
    <header
      ref={header}
      className="dojo-header dojo-surface sticky top-0 z-50 border-b-[3px] border-ink bg-paper text-ink"
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (panel) {
          header.current
            ?.querySelector<HTMLButtonElement>('[aria-controls="dojo-' + panel + '"]')
            ?.focus();
          setPanel(null);
        } else if (mobile) {
          mobileToggle.current?.focus();
          close();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onClick={(e) => {
        if (e.target instanceof Element && e.target.closest("a")) close();
      }}
    >
      <div className="dojo-frame dojo-mast flex items-center justify-between">
        <Link to="/" className="dojo-brand shrink-0" onFocus={close}>
          <picture>
            <source
              type="image/webp"
              srcSet="/logo-lockup-290.webp 290w, /logo-lockup-580.webp 580w, /logo-lockup-870.webp 870w"
              sizes="(max-width: 700px) 138px, (max-width: 1160px) 152px, (max-width: 1588px) 14vw, 220px"
            />
            <img
              src="/logo-lockup.png"
              alt="Shinobi Search Dojo"
              width={1280}
              height={512}
              className="block h-auto w-full mix-blend-multiply"
            />
          </picture>
        </Link>
        <button
          ref={mobileToggle}
          type="button"
          className="order-last -mr-2 grid size-11 shrink-0 place-items-center lg:hidden"
          aria-expanded={mobile}
          aria-controls="dojo-primary"
          aria-label={mobile ? "Close menu" : "Open menu"}
          onClick={() => {
            setPanel(null);
            setMobile((open) => !open);
          }}
        >
          {mobile ? <X aria-hidden /> : <Menu aria-hidden size={28} strokeWidth={2.6} />}
        </button>
        <nav
          aria-label="Primary"
          id="dojo-primary"
          className={cn("dojo-nav font-bold lg:flex lg:items-center", !mobile && "hidden")}
        >
          <Disclosure
            id="seo"
            label="SEO Services"
            active={pathname.startsWith("/seo-services")}
            expanded={panel === "seo"}
            onToggle={() => setPanel(panel === "seo" ? null : "seo")}
          >
            <PanelIntro heading="SEO services" href="/seo-services" link="All SEO services" />
            <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    className="dojo-sub-link"
                    to="/seo-services/$slug"
                    params={{ slug: service.slug }}
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Disclosure>
          <Link className="dojo-nav-link" to="/development" onFocus={() => setPanel(null)}>
            Development
          </Link>
          <Disclosure
            id="ind"
            label="Industries"
            active={pathname.startsWith("/industries")}
            expanded={panel === "ind"}
            onToggle={() => setPanel(panel === "ind" ? null : "ind")}
          >
            <PanelIntro heading="Industries" href="/industries" link="All industries" />
            <div className="grid gap-x-6 md:grid-cols-3">
              {industryColumns.map((groups, columnIndex) => (
                <div key={columnIndex} className="space-y-8 max-lg:space-y-0">
                  {groups.map((group) => (
                    <div key={group}>
                      <p className="mb-1 hidden text-xs tracking-[0.11em] text-manga-red-deep uppercase lg:block">
                        {group}
                      </p>
                      <ul>
                        {industries
                          .filter((industry) => industry.group === group)
                          .map((industry) => (
                            <li key={industry.slug}>
                              <Link
                                className="dojo-sub-link"
                                to="/industries/$slug"
                                params={{ slug: industry.slug }}
                              >
                                {industry.name}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Disclosure>
          <Link className="dojo-nav-link" to="/cases" onFocus={() => setPanel(null)}>
            Case Studies
          </Link>
          <Link className="dojo-nav-link" to="/blog" onFocus={() => setPanel(null)}>
            Field Notes
          </Link>
          <Link className="dojo-nav-link" to="/about" onFocus={() => setPanel(null)}>
            The Dojo
          </Link>
          <div className="relative">
            <button
              type="button"
              className="dojo-nav-link hidden size-11 justify-center lg:inline-flex"
              aria-expanded={panel === "account"}
              aria-controls="dojo-account"
              aria-label="Client account"
              onClick={() => setPanel(panel === "account" ? null : "account")}
            >
              <UserRound aria-hidden size={20} />
            </button>
            <div
              id="dojo-account"
              hidden={!mobile && panel !== "account"}
              className="dojo-account py-3 lg:absolute lg:top-full lg:right-0 lg:border-2 lg:border-ink lg:bg-paper lg:px-5 lg:shadow-[4px_4px_0_var(--color-ink)]"
            >
              <AuthSlot />
            </div>
          </div>
        </nav>
        <Link
          to="/contact"
          onFocus={close}
          className={cn(buttonVariants({ variant: "ink", size: "sm" }), "dojo-contact")}
        >
          <span className="inline-flex items-center gap-2.5">
            <Mail aria-hidden size={18} className="max-[700px]:hidden" />
            Get in touch
          </span>
        </Link>
      </div>
    </header>
  );
}

function Disclosure({
  id,
  label,
  active,
  expanded,
  onToggle,
  children,
}: {
  id: "seo" | "ind";
  label: string;
  active: boolean;
  expanded: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={"dojo-" + id}
        className={cn("dojo-nav-link inline-flex", active && "text-manga-red-deep")}
        onClick={onToggle}
      >
        {label}
        <ChevronDown
          aria-hidden
          size={15}
          strokeWidth={2.8}
          className={cn("transition-transform", expanded && "rotate-180")}
        />
      </button>
      <div className="dojo-panel" id={"dojo-" + id} hidden={!expanded}>
        <div className="dojo-frame grid items-start lg:grid-cols-[23%_1fr] lg:gap-7">
          {children}
        </div>
      </div>
    </div>
  );
}

function PanelIntro({
  heading,
  href,
  link,
}: {
  heading: string;
  href: "/seo-services" | "/industries";
  link: string;
}) {
  return (
    <div>
      <p className="mb-3 hidden -skew-x-6 font-display text-[clamp(2rem,3vw,3rem)] leading-none font-normal uppercase lg:block">
        {heading}
      </p>
      <Link
        to={href}
        className="inline-flex min-h-11 items-center underline decoration-manga-red decoration-2 underline-offset-4"
      >
        {link}
      </Link>
    </div>
  );
}
