import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { industries, services, site } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="dojo-footer border-t-[5px] border-manga-red bg-ink text-paper">
      <div className="dojo-frame grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_.86fr_1.2fr_.6fr] lg:py-16">
        <div>
          <Link
            to="/"
            className="inline-block -skew-x-6 font-display text-5xl leading-none uppercase"
          >
            Shinobi
            <span
              className="ml-2 inline-block -rotate-6 text-2xl tracking-tight text-[#ff584d]"
              style={{ fontFamily: "var(--brush)" }}
            >
              Search Dojo
            </span>
          </Link>
          <p className="mt-5 max-w-xs leading-relaxed text-paper/85">
            SEO and web development for studios, labels, galleries and other creative businesses. A
            studio of{" "}
            <a
              href={site.parentUrl}
              className="underline decoration-manga-red decoration-2 underline-offset-4"
            >
              {site.parentName}
            </a>
            .
          </p>
          <address className="mt-5 space-y-2 text-[.975rem] not-italic">
            <a href={"mailto:" + site.email} className="flex w-fit items-center gap-3 py-1">
              <Mail aria-hidden size={17} />
              {site.email}
            </a>
            <a
              href={"tel:" + site.phone.replace(/\s+/g, "")}
              className="flex w-fit items-center gap-3 py-1"
            >
              <Phone aria-hidden size={17} />
              {site.phone}
            </a>
            <p className="flex items-center gap-3 py-1">
              <MapPin aria-hidden size={17} />
              {site.city}
            </p>
          </address>
        </div>
        <nav aria-label="Services">
          <p className="mb-4 -skew-x-6 font-display text-2xl tracking-wide uppercase">
            <Link to="/seo-services">SEO services</Link>
          </p>
          <ul className="leading-snug text-paper/85">
            {services.map((service) => (
              <li key={service.slug}>
                <Link to="/seo-services/$slug" params={{ slug: service.slug }}>
                  {service.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/development">Web Development</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Industries">
          <p className="mb-4 -skew-x-6 font-display text-2xl tracking-wide uppercase">
            <Link to="/industries">Industries</Link>
          </p>
          <ul className="leading-snug text-paper/85">
            {industries.map((industry) => (
              <li key={industry.slug}>
                <Link to="/industries/$slug" params={{ slug: industry.slug }}>
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="The dojo">
          <p className="mb-4 -skew-x-6 font-display text-2xl tracking-wide uppercase">The dojo</p>
          <ul className="leading-snug text-paper/85">
            <li>
              <Link to="/cases">Case Studies</Link>
            </li>
            <li>
              <Link to="/blog">Field Notes</Link>
            </li>
            <li>
              <Link to="/about">About Shinobi</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <a href={site.parentUrl}>{site.parentName}</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-paper/25">
        <div className="dojo-frame flex flex-wrap justify-between gap-3 py-6 text-sm text-paper/80">
          <p>
            © {new Date().getFullYear()} {site.legal} · A {site.parentName} studio
          </p>
          <p>{site.serving}</p>
        </div>
      </div>
    </footer>
  );
}
