import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Brush,
  Clapperboard,
  Gamepad2,
  Layers3,
  LayoutGrid,
  Music2,
  PenTool,
  Play,
  Plus,
  Search,
} from "lucide-react";
import { media } from "@/lib/media";
import heroVideo from "@/assets/video/hero.mp4";
import { parentCases, people, testimonials } from "@/content/proof-and-people";
import { noteList } from "@/lib/note-list";
import { faqs, first90, nextSteps, services, site } from "@/lib/site-data";
import { sectorExamples } from "./sector-examples";

function Star({ className = "" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 32 32">
      <path
        fillRule="evenodd"
        fill="currentColor"
        stroke="none"
        d="M18.2.3C17.5 8.5 21 11.9 31.8 18.2 22.9 17.1 19.8 21 13.8 31.8 14.4 23.1 11.2 19.7.2 13.7 9 14.5 12.4 11.2 18.2.3ZM16 13A3 3 0 1 0 16 19 3 3 0 1 0 16 13Z"
      />
    </svg>
  );
}

function ReviewLink() {
  return (
    <Link className="sh-action sh-primary" to="/contact">
      <span>
        <Star className="spin" />
        Get an SEO review
      </span>
    </Link>
  );
}

function Scene() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = true;
    const sync = () => {
      if (document.hidden || !visible) video.pause();
      else if (video.getAttribute("src")) video.play().catch(() => {});
    };
    const start = () => {
      video.src = heroVideo;
      sync();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.removeEventListener("load", start);
      document.removeEventListener("visibilitychange", sync);
      observer.disconnect();
      video.pause();
    };
  }, []);
  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={media.heroPoster}
      aria-hidden="true"
    />
  );
}
function Hero() {
  const [cinema, setCinema] = useState(false);
  return (
    <section className={cinema ? "hero cinematic" : "hero"} aria-labelledby="headline">
      <div className="ink-art" aria-hidden="true">
        <div className="ink-illustration" />
        <div className="streaks" />
      </div>
      <div className="scene" aria-hidden="true">
        {cinema && <Scene />}
      </div>
      <div className="hero-layout home-wrap">
        <div className="hero-copy">
          <div className="smallcap kicker">
            <Star />A Bright Forge SEO studio
          </div>
          <h1 id="headline" aria-label="SEO for games, film, music and the arts.">
            <span className="blockprint">SEO for games, </span>
            <span className="blockprint">film, music </span>
            <span className="brush">
              <i>&amp;</i> the arts.
            </span>
          </h1>
          <p>
            SEO and web development for studios, labels and galleries. Turn searches into wishlists,
            bookings and ticket sales.
          </p>
          <div className="sh-actions">
            <ReviewLink />
            <a href="#industries" className="sh-action sh-secondary">
              <span>Find your industry</span>
            </a>
          </div>
        </div>
      </div>
      <div className="switch" role="group" aria-label="Choose the cover style">
        <button aria-pressed={!cinema} onClick={() => setCinema(false)}>
          <PenTool aria-hidden /> Manga
        </button>
        <button aria-pressed={cinema} onClick={() => setCinema(true)}>
          <Play fill="currentColor" aria-hidden /> Cinematic
        </button>
      </div>
    </section>
  );
}

const icons = {
  games: Gamepad2,
  film: Clapperboard,
  music: Music2,
  arts: Brush,
  animation: Layers3,
};
function IndustryExamples() {
  const [choice, choose] = useState(0);
  const sector = sectorExamples[choice];
  const Icon = icons[sector.icon];
  const picker = useRef<HTMLSelectElement>(null);
  function go(i: number) {
    choose(i);
    document.getElementById("industries")?.scrollIntoView();
    picker.current?.focus({ preventScroll: true });
  }
  return (
    <>
      <nav className="rail" aria-label="Explore a creative industry">
        <div className="home-wrap">
          {sectorExamples.slice(0, 5).map((s, i) => {
            const Pic = icons[s.icon];
            return (
              <Fragment key={s.slug}>
                <button onClick={() => go(i)}>
                  <Pic aria-hidden />
                  {s.short}
                </button>
                <Star />
              </Fragment>
            );
          })}
          <Link to="/industries">
            <LayoutGrid aria-hidden />
            All industries
          </Link>
        </div>
      </nav>
      <section id="industries" className="pad">
        <div className="home-wrap">
          <div className="eyebrow">Industries</div>
          <div className="row-title">
            <h2>
              SEO for <em>your industry.</em>
            </h2>
            <div className="pick">
              <label htmlFor="select-sector">Choose your industry</label>
              <select
                ref={picker}
                id="select-sector"
                value={choice}
                onChange={(e) => choose(Number(e.target.value))}
              >
                {sectorExamples.map((s, i) => (
                  <option value={i} key={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="sector-demo" aria-live="polite" aria-atomic="true">
            <div className="sector-search">
              <div className="sector-symbol">
                <Icon aria-hidden />
              </div>
              <p className="smallcap">{sector.audience}</p>
              <p className="query">
                <Search aria-hidden />
                <span>{sector.query}</span>
              </p>
            </div>
            <div className="sector-answer">
              <h3>What gets in the way</h3>
              <p>{sector.problem}</p>
              <h3>How Shinobi helps</h3>
              <p>{sector.solution}</p>
              <Link className="textlink" to="/industries/$slug" params={{ slug: sector.slug }}>
                {sector.label}
              </Link>
            </div>
          </div>
          <Link className="textlink" to="/industries">
            View all nine industries
          </Link>
        </div>
      </section>
    </>
  );
}

function Services() {
  return (
    <section className="night-band pad divided" id="services">
      <div className="home-wrap services-layout">
        <div>
          <div className="eyebrow">Our services</div>
          <h2>
            Inside the <em>dojo.</em>
          </h2>
          <p className="lead">
            The brief might be a game launch, a gallery archive or a tour. Pick a service to see
            where we start.
          </p>
          <div className="still">
            <img
              loading="lazy"
              width={960}
              height={540}
              src={media.strategyTable}
              alt="A map, a site plan and a laptop on the Shinobi studio desk"
            />
          </div>
        </div>
        <div className="folds">
          {services.map((s, i) => (
            <details key={s.slug} open={i === 0}>
              <summary>
                {s.name}
                <Plus aria-hidden />
              </summary>
              <p>{s.lede}</p>
              <Link to="/seo-services/$slug" params={{ slug: s.slug }} className="textlink">
                Explore {s.name}
              </Link>
            </details>
          ))}
          <details>
            <summary>
              Web development
              <Plus aria-hidden />
            </summary>
            <p>
              We build fast project pages with video previews, full credits and clear links to book,
              buy or get in touch.
            </p>
            <Link className="textlink" to="/development">
              Explore web development
            </Link>
          </details>
        </div>
      </div>
    </section>
  );
}
const flags = [
  [39.5, 65.6],
  [65.6, 55.4],
  [55.8, 43.2],
  [84.9, 42.4],
];
function Plan() {
  const [step, setStep] = useState(0);
  return (
    <section id="plan" className="pad divided">
      <div className="home-wrap">
        <div className="eyebrow">Our approach</div>
        <h2>
          Your first <em>90 days.</em>
        </h2>
        <div className="plan-grid">
          <div className="map">
            <img
              loading="lazy"
              width={2560}
              height={1440}
              src="/images/war-map-v2.jpg"
              alt="An illustrated route across mountains and rivers, marked by red flags."
            />
            {first90.map((s, i) => (
              <button
                aria-pressed={i === step}
                aria-label={s.days + " · " + s.name}
                aria-controls={"step-" + i}
                onClick={() => setStep(i)}
                key={s.days}
                style={{ left: flags[i][0] + "%", top: flags[i][1] + "%" }}
              >
                <Star />
              </button>
            ))}
          </div>
          <div className="timeline">
            {first90.map((s, i) => (
              <Fragment key={s.days}>
                <button
                  aria-expanded={i === step}
                  aria-controls={"step-" + i}
                  onClick={() => setStep(step === i ? -1 : i)}
                >
                  <span>
                    <small>{s.days}</small>
                    {s.name}
                  </span>
                  <Plus aria-hidden />
                </button>
                <p id={"step-" + i} hidden={step !== i}>
                  {s.text}
                </p>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const examples = ["football-app", "speediance-uk", "bridal-designer"]
  .map((id) => parentCases.find((c) => c.id === id))
  .filter((c) => c !== undefined);
function Results() {
  const [chosen, select] = useState(0);
  const c = examples[chosen];
  if (!c) return null;
  const quotes = testimonials.filter((q) => q.published);
  return (
    <section id="cases" className="pad divided">
      <div className="home-wrap">
        <div className="eyebrow">Case studies</div>
        <div className="row-title">
          <h2>
            Bright Forge <em>results.</em>
          </h2>
          <p>
            Shinobi is the creative studio of{" "}
            <a href={site.parentUrl} className="textlink">
              {site.parentName}
            </a>
            . These are projects our team delivered for Bright Forge clients.
          </p>
        </div>
        <div className="proof">
          {examples.map((item, i) => (
            <button key={item.id} aria-pressed={chosen === i} onClick={() => select(i)}>
              <strong>{item.named ? item.clientName : item.description}</strong>
              <b>{item.result}</b>
              <span>
                {item.resultLabel.split(",")[0]} in {item.period}
              </span>
            </button>
          ))}
        </div>
        <div className="case-detail" aria-live="polite">
          <p>
            {c.summary}{" "}
            <a className="textlink" href={c.parentUrl}>
              Read the case study
            </a>
          </p>
          <Link className="textlink" to="/cases">
            All case studies
          </Link>
        </div>
        {quotes.map((q) => (
          <figure className="client-quote" key={q.author}>
            <blockquote>“{q.text}”</blockquote>
            <figcaption>
              {q.author} · {q.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="dojo" className="pad divided">
      <div className="home-wrap">
        <div className="eyebrow">The dojo</div>
        <div className="row-title">
          <h2>
            Meet the <em>team.</em>
          </h2>
          <p>
            British-led and based in Quezon City. We work with clients in the Philippines, the UK,
            the US and Australia.
          </p>
        </div>
        <div className="cast">
          {people.map((p) => (
            <article key={p.name}>
              <img src={p.photo ?? media[p.image]} alt="" width={480} height={600} loading="lazy" />
              <h3>{p.name}</h3>
              <p>{p.bio}</p>
            </article>
          ))}
        </div>
        <Link className="textlink" to="/about">
          About Shinobi
        </Link>
      </div>
    </section>
  );
}

function Resources() {
  return (
    <>
      <section className="pad divided" id="notes">
        <div className="home-wrap services-layout">
          <div>
            <div className="eyebrow">From the studio</div>
            <h2>
              Field <em>notes.</em>
            </h2>
            <div className="still">
              <img
                loading="lazy"
                src={media.fieldNotes}
                alt="An illustrated notebook and a cup of tea at the window"
                width={800}
                height={600}
              />
            </div>
          </div>
          <div className="reading">
            {noteList.map((n) => (
              <Link to="/blog/$slug" params={{ slug: n.slug }} key={n.slug}>
                <Star />
                <span>{n.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="pad divided" id="questions">
        <div className="home-wrap services-layout">
          <div>
            <div className="eyebrow">FAQs</div>
            <h2>
              Straight <em>answers.</em>
            </h2>
          </div>
          <div id="faq" className="folds">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <Plus aria-hidden />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
function CloseBlock() {
  return (
    <section className="end divided">
      <div className="home-wrap">
        <div>
          <div className="eyebrow">Request a review</div>
          <h2>
            What’s your <em>next release?</em>
          </h2>
          <p>
            Send us your site and tell us what you want people to find. We’ll show you what’s in the
            way and where we’d start.
          </p>
          <ReviewLink />
          <details className="next-steps">
            <summary>
              What happens next?
              <Plus aria-hidden />
            </summary>
            {nextSteps.map((step) => (
              <p key={step.name}>
                <strong>{step.name}. </strong>
                {step.text}
              </p>
            ))}
          </details>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <div className="dojo-home">
      <Hero />
      <IndustryExamples />
      <Services />
      <Plan />
      <Results />
      <Team />
      <Resources />
      <CloseBlock />
    </div>
  );
}
