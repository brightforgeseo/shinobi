import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Plus } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { nextSteps, site } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Shinobi: Request an SEO Review of Your Site" },
      {
        name: "description",
        content:
          "Send us your site and what you want it to bring in. We read it and reply with what we see. For game studios, film, music, arts and other creative businesses.",
      },
    ],
  }),
});

const FORM_NAME = "review-request";
const fieldClass =
  "rounded-none border-2 bg-panel text-base shadow-none placeholder:text-muted/80 focus-visible:shadow-[3px_3px_var(--color-manga-red)]";
const labelClass = "text-sm font-bold text-ink normal-case tracking-normal";
const linkClass =
  "font-bold text-ink underline decoration-manga-red decoration-2 underline-offset-4 hover:text-manga-red-deep";

function ContactPage() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!String(data.get("name") ?? "").trim()) return;
    setState("sending");
    try {
      // Netlify Forms: the form is declared in public/__forms.html and posted there.
      const body = new URLSearchParams();
      data.forEach((value, key) => body.append(key, String(value)));
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(String(response.status));
      setState("sent");
      toast.success("Review request sent.");
      form.reset();
    } catch {
      // Never tell a visitor the message arrived when it did not.
      setState("failed");
      toast.error(`The form could not send. Please email ${site.email} instead.`);
    }
  }

  return (
    <SiteShell>
      <section className="relative isolate border-b-[3px] border-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/speed-lines.jpg')] bg-cover bg-center opacity-35 mix-blend-multiply [mask-image:linear-gradient(105deg,transparent_40%,black_100%)]"
        />
        <div className="mx-auto grid max-w-7xl items-start gap-x-14 gap-y-8 px-5 py-10 sm:px-8 sm:py-16 lg:grid-cols-[.83fr_1.17fr] lg:grid-rows-[auto_1fr] xl:gap-x-20">
          <div>
            <p className="flex items-center gap-3 text-sm font-bold tracking-[0.13em] uppercase">
              <span aria-hidden="true" className="inline-block h-[3px] w-10 bg-manga-red" />
              Contact Shinobi
            </p>
            <h1 className="mt-6 origin-left -skew-x-6 font-display text-[clamp(2.75rem,5.6vw,5.1rem)] leading-[1.07] uppercase">
              Request an SEO{" "}
              <span className="mt-1 block -rotate-2 text-manga-red [font-family:var(--brush)]">
                review.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              Send us your website and tell us what you want people to find. We’ll look at the site
              before we reply and tell you where we’d start.
            </p>
          </div>

          <form
            name={FORM_NAME}
            method="post"
            action="/__forms.html"
            onSubmit={onSubmit}
            aria-busy={state === "sending"}
            className="manga-panel-red min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <input type="hidden" name="form-name" value={FORM_NAME} />
            <p className="hidden">
              <label>
                Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 bg-ink px-5 py-4 text-paper sm:px-8">
              <h2 className="font-display text-2xl tracking-wide uppercase">Your project</h2>
              <p className="text-sm text-paper/85">We’ll reply by email.</p>
            </div>
            <div className="space-y-5 p-5 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name" className={labelClass}>
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    className={fieldClass}
                    required
                    pattern=".*\S.*"
                    autoComplete="name"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className={labelClass}>
                    Work email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    className={fieldClass}
                    required
                    autoComplete="email"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="url" className={labelClass}>
                  Website URL
                </Label>
                <Input
                  id="url"
                  name="url"
                  type="url"
                  required
                  className={fieldClass}
                  autoComplete="url"
                  inputMode="url"
                  placeholder="https://yourstudio.com"
                  onBlur={(event) => {
                    const field = event.currentTarget;
                    const address = field.value.trim();
                    if (/^[^:/\s]+\.[^:/\s]+(?:[/?#].*)?$/.test(address))
                      field.value = "https://" + address;
                  }}
                />
              </div>
              <div>
                <Label htmlFor="market" className={labelClass}>
                  Main target market <span className="font-normal text-muted">(optional)</span>
                </Label>
                <Input
                  id="market"
                  name="market"
                  className={fieldClass}
                  placeholder="City, region or country"
                />
              </div>
              <div>
                <Label htmlFor="problem" className={labelClass}>
                  What would you like help with?
                </Label>
                <Textarea
                  id="problem"
                  name="problem"
                  required
                  rows={4}
                  className={fieldClass}
                  placeholder="For example, people can find our trailer but miss the page where they can try the demo."
                />
              </div>
              <div>
                <Label htmlFor="success" className={labelClass}>
                  What would success look like?{" "}
                  <span className="font-normal text-muted">(optional)</span>
                </Label>
                <Input
                  id="success"
                  name="success"
                  className={fieldClass}
                  placeholder="More wishlists, bookings or sales"
                />
              </div>
              <div className="pt-1">
                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  className="w-full"
                  disabled={state === "sending"}
                >
                  {state === "sending"
                    ? "Sending…"
                    : state === "sent"
                      ? "Send another request"
                      : "Request an SEO review"}
                </Button>
                <div role="status" aria-live="polite">
                  {state === "sent" && (
                    <p className="mt-5 font-bold">Request sent. We’ll reply by email.</p>
                  )}
                  {state === "failed" && (
                    <p className="mt-5">
                      The form didn’t send. Please email{" "}
                      <a href={`mailto:${site.email}`} className={linkClass}>
                        {site.email}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </div>
            </div>
          </form>

          <div className="space-y-6 lg:col-start-1">
            <dl className="space-y-5 border-t-[3px] border-ink pt-6">
              <div className="flex items-center gap-3">
                <dt>
                  <Mail className="size-5" aria-hidden="true" />
                  <span className="sr-only">Email</span>
                </dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className={`${linkClass} [overflow-wrap:anywhere]`}
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-center gap-3">
                <dt>
                  <Phone className="size-5" aria-hidden="true" />
                  <span className="sr-only">Phone</span>
                </dt>
                <dd>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={linkClass}>
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex items-start gap-3">
                <dt>
                  <MapPin aria-hidden="true" className="mt-0.5 size-5" />
                  <span className="sr-only">Studio</span>
                </dt>
                <dd>
                  {site.city}
                  <br />
                  {site.serving}
                </dd>
              </div>
            </dl>
            <p className="max-w-sm leading-relaxed text-muted">
              Shinobi is the creative studio of{" "}
              <a href={site.parentUrl} className={linkClass}>
                {site.parentName}
              </a>
              .
            </p>
            <div className="manga-panel hidden max-w-md -rotate-1 overflow-hidden lg:block">
              <img
                src="/images/studio-desk.jpg"
                className="aspect-[2.7] w-full object-cover"
                width={960}
                height={540}
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
      <section className="border-b-[3px] border-ink bg-paper-2/45">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-12 sm:px-8 lg:grid-cols-[.83fr_1.17fr] lg:gap-14 lg:py-16 xl:gap-20">
          <h2 className="font-display text-4xl uppercase sm:text-5xl">
            What happens{" "}
            <span className="inline-block -rotate-3 text-manga-red [font-family:var(--brush)]">
              next?
            </span>
          </h2>
          <div className="divide-y-2 divide-ink border-y-2 border-ink">
            {nextSteps.map((step, index) => (
              <details key={step.n} open={index === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-4 text-lg font-bold hover:text-manga-red-deep [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="font-display text-xl text-manga-red-deep">
                    {step.n}
                  </span>
                  {step.name}
                  <Plus
                    className="ml-auto size-5 shrink-0 group-open:rotate-45 motion-safe:transition-transform"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-prose pb-5 leading-relaxed text-muted">{step.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
