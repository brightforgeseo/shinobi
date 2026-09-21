import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { HomePage } from "@/components/home/HomePage";
import { media } from "@/lib/media";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "SEO Agency Philippines for Creative Brands | Shinobi" },
      {
        name: "description",
        content:
          "SEO and web development from the Philippines for creative brands and ambitious businesses competing worldwide. A Bright Forge SEO studio.",
      },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        href: media.heroPoster,
        fetchPriority: "high",
      },
    ],
  }),
});

function Home() {
  return (
    <SiteShell>
      <HomePage />
    </SiteShell>
  );
}
