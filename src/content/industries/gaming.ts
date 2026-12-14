import type { IndustryPage } from "../types";

export const page: IndustryPage = {
  slug: "gaming",
  title: "Gaming SEO for Game Studios and Publishers | Shinobi",
  description:
    "Gaming SEO for studios and publishers: title pages that hold their own beside the store listing, launch and patch planning, and sites Google can read.",
  h1: "GAMING SEO",
  h1Red: "FOR STUDIOS AND PUBLISHERS.",
  slogan: "BEFORE LAUNCH. AFTER THE PATCH.",
  intro:
    "Search for a game by name and the first result is often its store page. The studio's own site sits somewhere below, if it appears at all. We work on the pages a studio or publisher controls, so that players, press and partners who search can reach you directly, from the first announcement through years of patches.",
  sections: [
    {
      kind: "prose",
      kicker: "The storefront problem",
      heading: "The store ranks for your game. Should your site?",
      paragraphs: [
        "A Steam, console or app store listing is a strong page on a very strong domain, and for most titles it will rank for the name. That is fine. The store is where the sale or the wishlist happens, and nobody needs to beat it.",
        "The trouble starts with everything the store page cannot do. You cannot change its layout, add a press kit, explain the roadmap in your own words or collect an email address before the store page exists. You see little of who visited. And when the game is delisted or moves platform, the listing goes with it.",
        "So the aim is a title page on your own domain that ranks beside the store, says things the store does not, and sends people to the store when they are ready. Our guide to [SEO for game studios](/blog/seo-for-game-studios) sets out which page should answer which search.",
      ],
    },
    {
      kind: "table",
      kicker: "Three kinds of searcher",
      heading: "Players, press and partners want different pages",
      intro:
        "A studio homepage that tries to serve all three usually serves none. Each group searches in its own words and should land on a page written for it.",
      columns: ["Who is searching", "What they type", "The page that should answer"],
      rows: [
        [
          "Players",
          "The title, its platforms, release date, system requirements, whether it has co-op",
          "One title page per game, kept current, with store links for every platform",
        ],
        [
          "Press and creators",
          "The title plus press kit, screenshots, logo, review key",
          "A press page per title with facts in text and assets to download, linked from the title page",
        ],
        [
          "Publishers, investors and clients",
          "The studio name, or a service such as co-development, porting or game art outsourcing",
          "A studio page that states what you make or sell, what you have shipped and how to get in touch",
        ],
        [
          "Players with a problem",
          "The title plus crash, save file, controller, error text",
          "Support articles on your domain, so the answer does not live only in a chat server search cannot read",
        ],
      ],
    },
    {
      kind: "steps",
      kicker: "The release cycle",
      heading: "What the site needs at each stage of a title",
      intro:
        "The same URL should carry a game from reveal to its last patch. Campaign pages that are launched, shared and then abandoned take their links with them.",
      items: [
        {
          name: "Announcement",
          text: "Publish the title page on its permanent URL before the trailer goes out. Name the game in the heading, describe it in plain text and add a wishlist or sign-up link. Press coverage will link somewhere on reveal day, and it should be this page.",
        },
        {
          name: "Demo and festivals",
          text: "Update that same page with the demo link and dates. A separate microsite for a showcase splits the links and is usually dead within a year.",
        },
        {
          name: "Launch",
          text: "Change the page from coming soon to available: platforms, price where you can state it, store buttons, reviews you are allowed to quote. Redirect any teaser URLs to it.",
        },
        {
          name: "Patches and DLC",
          text: "Keep patch notes on their own linked pages so the title page stays readable. Give paid expansions their own pages only when people search for them by name.",
        },
        {
          name: "Sequels and sunset",
          text: "When a second game arrives, add a series page that explains how the titles relate. When a game is retired, say so on its page and leave it up. People still search old games.",
        },
      ],
    },
    {
      kind: "points",
      kicker: "Technical faults",
      heading: "Where game sites hide their own content",
      items: [
        {
          name: "Text drawn by JavaScript",
          text: "Many title sites are a canvas or a script-driven scene with the description loaded afterwards. Google can render JavaScript, but it does so later and less reliably than it reads plain HTML. We check what the first response contains and fix the template so the name, description and store links are in it. This is core [technical SEO](/seo-services/technical-seo) work.",
        },
        {
          name: "Age gates",
          text: "A date-of-birth screen that replaces the page stops a crawler as surely as it stops a child, because a crawler does not fill in forms. The gate can sit over the content and still leave the text in the HTML.",
        },
        {
          name: "Trailers that load first",
          text: "An autoplaying trailer at full size is often the slowest thing on the page. A poster image and a deferred video keep the look and cut the wait.",
        },
        {
          name: "One URL per language or region",
          text: "Localised pages need their own addresses and hreflang tags. A language switcher that changes the text without changing the URL leaves search with one language only.",
        },
      ],
    },
    {
      kind: "questions",
      kicker: "Asked by studios",
      heading: "Questions we get from game teams",
      items: [
        {
          q: "Wikis and fan sites rank for every guide search. Should we compete?",
          a: "Mostly no. Walkthroughs, builds and item lists are better kept by the community, and a studio that tries to out-publish its own fans wastes effort. Hold the searches only you can answer with authority: what the game is, where to get it, what changed in the last patch and how to fix a known fault.",
        },
        {
          q: "We are a small team with one game. Do we need a studio site and a game site?",
          a: "One domain is enough. Put the studio at the root and the game on its own page within it. A second domain means a second set of links to earn, and it is one more thing to renew and maintain.",
        },
        {
          q: "Can SEO increase wishlists?",
          a: "It can bring more people to a page with a wishlist button, and we can count clicks on that button. We cannot see inside the store, so we do not promise a wishlist number. Anyone who does is guessing.",
        },
      ],
    },
  ],
  relatedNotes: ["seo-for-game-studios", "portfolio-rendering-checks", "video-performance-without-losing-design"],
  relatedServices: ["technical-seo", "seo-audits", "website-migration"],
  cta: "Send us the title page and the store link. We will tell you what search can read and what to fix first.",
};
