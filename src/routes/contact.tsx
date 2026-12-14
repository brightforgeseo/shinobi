import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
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

function ContactPage() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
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
      <section className="relative overflow-hidden border-b-[3px] border-ink">
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="chapter-stamp">Final</span>
            <h1 className="mt-5 font-display text-4xl sm:text-6xl">
              CONTACT SHINOBI
              <span className="block text-manga-red">REQUEST A REVIEW.</span>
            </h1>
            <p className="mt-5 max-w-md text-muted">
              Send the site, and tell us about the project, release, catalogue
              or audience you want it to grow. Say what is stuck. We read the
              site before we reply, and if SEO is not what it needs yet, we
              will tell you. Shinobi is a studio of{" "}
              <a
                href={site.parentUrl}
                className="text-ink underline underline-offset-4 hover:text-manga-red"
              >
                {site.parentName}
              </a>
              , based in Quezon City.
            </p>
            <dl className="mt-10 space-y-4 border-t-[3px] border-ink pt-8 text-sm">
              <div>
                <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-faint">
                  Email
                </dt>
                <dd className="mt-1">
                  <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-manga-red">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-faint">
                  Phone
                </dt>
                <dd className="mt-1">{site.phone}</dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] uppercase tracking-[0.14em] text-faint">
                  Dojo
                </dt>
                <dd className="mt-1">
                  {site.city}
                  <br />
                  {site.serving}
                </dd>
              </div>
            </dl>
            <ol className="mt-10 space-y-3">
              {nextSteps.map((s) => (
                <li key={s.n} className="text-sm">
                  <span className="font-display text-manga-red">{s.n}</span>{" "}
                  {s.name}
                </li>
              ))}
            </ol>
          </div>

          <form
            name={FORM_NAME}
            method="post"
            onSubmit={onSubmit}
            className="manga-panel-red space-y-5 p-6 sm:p-8 lg:col-span-7"
          >
            <input type="hidden" name="form-name" value={FORM_NAME} />
            <p className="hidden">
              <label>
                Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" required autoComplete="name" />
              </div>
              <div>
                <Label htmlFor="email">Work email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="url">Website URL</Label>
              <Input id="url" name="url" type="url" required placeholder="https://" />
            </div>
            <div>
              <Label htmlFor="market">Main target market</Label>
              <Input
                id="market"
                name="market"
                placeholder="UK, US, Australia, Philippines"
              />
            </div>
            <div>
              <Label htmlFor="problem">The problem you want SEO to solve</Label>
              <Textarea
                id="problem"
                name="problem"
                required
                rows={5}
                placeholder="A launch, a portfolio nobody finds, a rebuild, ticket sales, signups or enquiries"
              />
            </div>
            <div>
              <Label htmlFor="success">What success should look like</Label>
              <Input
                id="success"
                name="success"
                placeholder="Wishlists, bookings, tickets, sales, streams or enquiries"
              />
            </div>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" variant="primary" size="lg" disabled={state === "sending"}>
                {state === "sending" ? "Sending" : state === "sent" ? "Send another" : "Request the review"}
              </Button>
              <p className="text-xs text-faint" role="status">
                {state === "sent"
                  ? "Sent. We will reply by email."
                  : state === "failed"
                    ? `That did not send. Please email ${site.email}.`
                    : "We reply by email."}
              </p>
            </div>
          </form>
        </div>
      </section>
    </SiteShell>
  );
}
