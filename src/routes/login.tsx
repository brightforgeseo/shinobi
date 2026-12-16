import { createFileRoute, Link } from "@tanstack/react-router";
import { GROK_PROVIDERS, authEnabled, signIn } from "@/lib/auth/client";
import { Button } from "@/components/ui/button";
import { media } from "@/lib/media";

export const Route = createFileRoute("/login")({
  component: Login,
  head: () => ({
    meta: [{ title: "Sign in | Shinobi" }],
  }),
});

function Login() {
  return (
    <main className="relative isolate flex min-h-dvh items-center overflow-hidden bg-ink px-5 py-12 text-ink">
      <img
        src={media.heroPoster}
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover object-[28%_18%]"
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/75 via-ink/30 to-transparent sm:bg-gradient-to-l sm:from-ink/90 sm:via-ink/30 sm:to-transparent"
      />
      <div className="mx-auto w-full max-w-6xl sm:pr-8">
        <div className="manga-panel-red mx-auto mt-[20dvh] max-w-md p-6 sm:mt-0 sm:mr-0 sm:p-10">
          <Link to="/" className="inline-block">
            <img
              className="w-40"
              src="/logo-lockup-580.webp"
              width={580}
              height={232}
              alt="Shinobi Search Dojo"
            />
          </Link>
          <h1 className="mt-6 -skew-x-6 font-display text-5xl uppercase sm:text-6xl">
            Client{" "}
            <span className="inline-block -rotate-3 text-manga-red [font-family:var(--brush)]">
              room
            </span>
          </h1>
          <p className="mt-3 leading-relaxed text-muted">
            Reports, briefs and project documents for current clients.
          </p>
          <div className="my-7 space-y-4 border-y-2 border-ink py-6">
            {authEnabled ? (
              GROK_PROVIDERS.map((provider) => (
                <Button
                  key={provider.providerId}
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => signIn(provider.providerId, { callbackURL: "/" })}
                >
                  Continue with {provider.label}
                </Button>
              ))
            ) : (
              <p>
                Sign-in is disabled.{" "}
                <Link
                  to="/contact"
                  className="font-bold underline decoration-manga-red decoration-2 underline-offset-4"
                >
                  Contact the studio
                </Link>{" "}
                for help with your project.
              </p>
            )}
          </div>
          <Link
            to="/"
            className="font-bold underline decoration-manga-red decoration-2 underline-offset-4 hover:text-manga-red-deep"
          >
            Back to the studio
          </Link>
        </div>
      </div>
    </main>
  );
}
