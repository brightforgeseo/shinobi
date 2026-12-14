import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { HomePage } from "@/components/home/HomePage";
import { media } from "@/lib/media";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Shinobi SEO: Search for Games, Film, Music and the Arts" },
      {
        name: "description",
        content:
          "Shinobi is the creative-sector studio of Bright Forge SEO. Search and web development for game studios, film companies, musicians, podcasts and galleries.",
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
