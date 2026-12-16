import type { ReactNode } from "react";
import { Chapter } from "./Chapter";
import { buttonVariants } from "@/components/ui/button";

type Treatment =
  "poster" | "film" | "record" | "ticket" | "animation" | "audio" | "screen" | "print" | "photo";

function Cover({
  art,
  treatment,
  slogan,
  focus,
}: {
  art: string;
  treatment: Treatment;
  slogan?: string;
  focus?: string;
}) {
  const record = treatment === "record";
  const film = treatment === "film";
  const screen = treatment === "screen";
  const animation = treatment === "animation";
  const print = treatment === "print" || treatment === "photo";
  return (
    <div className="relative isolate mx-auto w-full max-w-lg self-center px-2 py-3 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:p-3">
      <div
        className="pointer-events-none absolute -inset-x-1/4 -inset-y-1/2 -z-10 bg-cover bg-center opacity-35 mix-blend-multiply"
        style={{
          backgroundImage: "url('/images/speed-lines.jpg')",
          maskImage: "radial-gradient(ellipse at center,black 23%,transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative -rotate-2">
        {record ? (
          <div
            className="absolute top-[4%] right-0 grid aspect-square w-[60%] place-items-center rounded-full border-4 border-ink bg-ink shadow-[5px_6px_0_var(--color-ink)]"
            style={{
              backgroundImage:
                "repeating-radial-gradient(circle, transparent 0 3px, #ffffff26 3px 4px),conic-gradient(from 12deg,#101012,#484747 20%,#101012 40%,#101012 65%,#484747 80%,#101012)",
            }}
            aria-hidden="true"
          >
            <span className="grid aspect-square w-[32%] place-items-center rounded-full bg-manga-red">
              <span className="size-2 rounded-full bg-paper" />
            </span>
          </div>
        ) : null}
        <div
          className={`relative border-[3px] border-ink shadow-[6px_6px_0_var(--color-manga-red),9px_9px_0_var(--color-ink)] ${record ? "aspect-square w-[64%]" : "aspect-[2/1] sm:aspect-[16/9] lg:aspect-[5/4]"} ${print ? "bg-panel p-2 sm:p-3" : "bg-ink"}`}
        >
          <div
            className={`relative h-full overflow-hidden ${film ? "border-y-[1.3rem] border-ink" : screen ? "border-t-[1.45rem] border-ink" : ""}`}
          >
            <img
              src={art}
              width={960}
              height={540}
              alt=""
              fetchPriority="high"
              className="size-full object-cover"
              style={{
                objectPosition:
                  focus ??
                  (art.includes("hero-poster")
                    ? "30% 20%"
                    : art.includes("hero-shinobi")
                      ? "center 8%"
                      : "center"),
              }}
            />
            {animation ? (
              <div
                className="absolute inset-0 w-[44%] overflow-hidden border-r-[3px] border-ink"
                aria-hidden="true"
              >
                <img
                  src={art}
                  width={960}
                  height={540}
                  alt=""
                  className="h-full w-[227.273%] max-w-none object-cover grayscale contrast-125"
                  style={{ objectPosition: focus ?? "center 8%" }}
                />
              </div>
            ) : null}
            {treatment === "audio" ? (
              <div
                className="absolute inset-0 flex items-center justify-center gap-[.8%] bg-ink/40"
                aria-hidden="true"
              >
                {[
                  8, 15, 22, 14, 32, 53, 26, 11, 18, 8, 12, 20, 27, 62, 45, 34, 18, 27, 13, 19, 40,
                  21, 39, 12, 18, 8, 14, 37, 23, 28, 9, 6,
                ].map((height, index) => (
                  <span
                    key={index}
                    className={index < 14 ? "w-[1.35%] bg-manga-red" : "w-[1.35%] bg-paper"}
                    style={{ height: height + "%" }}
                  />
                ))}
              </div>
            ) : null}
            {treatment === "photo" ? (
              <div aria-hidden="true" className="absolute inset-[8%]">
                {[
                  "top-0 left-0 border-l-2 border-t-2",
                  "top-0 right-0 border-r-2 border-t-2",
                  "bottom-0 left-0 border-l-2 border-b-2",
                  "bottom-0 right-0 border-r-2 border-b-2",
                ].map((position) => (
                  <span key={position} className={`absolute size-8 border-white ${position}`} />
                ))}
              </div>
            ) : null}
          </div>
          {film ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1 inset-y-1 flex flex-col justify-between"
            >
              {["top", "bottom"].map((edge) => (
                <div
                  key={edge}
                  className="h-3"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg,var(--color-paper) 0 10px, transparent 10px 21px)",
                  }}
                />
              ))}
            </div>
          ) : null}
          {screen ? (
            <div className="absolute top-2 left-2 flex gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-manga-red" />
              <span className="size-2 rounded-full bg-paper" />
              <span className="size-2 rounded-full bg-paper" />
            </div>
          ) : null}
          {treatment === "ticket" ? (
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 flex w-[17%] items-center justify-center border-l-[3px] border-dashed border-ink bg-paper"
            >
              <span
                className="h-[81%] w-3/5"
                style={{
                  background:
                    "repeating-linear-gradient(black 0 2px,transparent 2px 4px,black 4px 9px,transparent 9px 12px,black 12px 13px,transparent 13px 16px)",
                }}
              />
            </div>
          ) : null}
        </div>
        {slogan ? (
          <p className="absolute -bottom-2 -left-1 max-w-[92%] rotate-3 border-2 border-ink bg-panel px-3 py-1.5 font-display text-[.9rem] leading-tight tracking-wide text-ink uppercase shadow-[3px_3px_0_var(--color-ink)] sm:text-lg">
            {slogan}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function PageHero({
  chapter,
  jp,
  kicker,
  title,
  red,
  slogan,
  children,
  art,
  treatment = "poster",
  focus,
  action,
}: {
  chapter: string;
  jp: string;
  kicker?: string;
  title: ReactNode;
  red?: string;
  slogan?: string;
  children?: ReactNode;
  art?: string;
  treatment?: Treatment;
  focus?: string;
  action?: { label: string; href: string };
}) {
  const long = typeof title === "string" && title.length > 28;
  return (
    <section className="relative isolate overflow-hidden border-b-[3px] border-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-20"
        style={{
          backgroundImage: "radial-gradient(var(--color-ink) 1px,transparent 1px)",
          backgroundSize: "6px 6px",
          maskImage:
            "radial-gradient(ellipse 21% 75% at 0 0,black,transparent), radial-gradient(ellipse 28% 75% at 100% 100%,black,transparent)",
        }}
      />
      <div
        className={`mx-auto grid max-w-7xl gap-y-6 px-5 py-11 sm:px-8 sm:py-16 lg:py-20 ${art ? "lg:grid-cols-[1.22fr_1fr] lg:gap-x-16" : ""}`}
      >
        <div
          className={`relative z-10 min-w-0 ${children || action ? "self-end" : "lg:row-span-2 lg:self-center"}`}
        >
          <Chapter n={chapter} jp={jp}>
            {kicker}
          </Chapter>
          <h1
            className={`mt-6 max-w-4xl origin-left -skew-x-6 pl-[.035em] font-display leading-[1.05] tracking-tight text-ink uppercase [overflow-wrap:anywhere] ${long ? "text-[clamp(2.3rem,5vw,4rem)]" : "text-[clamp(2.5rem,5.7vw,4.875rem)]"}`}
          >
            {title}
            {red ? (
              <>
                {" "}
                <span className="mt-2 block -rotate-1 text-[.72em] leading-[1.14] tracking-[-.045em] text-manga-red [font-family:var(--brush)]">
                  {red}
                </span>
              </>
            ) : null}
          </h1>
          {!art && slogan ? (
            <p className="mt-4 font-bold tracking-wide text-manga-red-deep">{slogan}</p>
          ) : null}
        </div>
        {art ? <Cover art={art} treatment={treatment} slogan={slogan} focus={focus} /> : null}
        {children || action ? (
          <div className="relative z-10 min-w-0 self-start lg:col-start-1">
            {children ? (
              <div className="max-w-prose text-[1.05rem] leading-relaxed text-ink-soft sm:text-lg">
                {children}
              </div>
            ) : null}
            {action ? (
              <a
                className={`${buttonVariants({ variant: "accent", size: "lg" })} mt-6`}
                href={action.href}
              >
                {action.label}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
