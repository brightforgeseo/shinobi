import type { IndustryPage } from "../types";

export const page: IndustryPage = {
  slug: "media-publishing",
  title: "SEO for Podcasts, Publishers and Creators | Shinobi",
  description:
    "SEO for podcasts, publishers and creators: episode pages with words on them, transcripts, guest and topic searches, and archives that stay in Google's index.",
  h1: "SEO FOR PODCASTS,",
  h1Red: "PUBLISHERS AND CREATORS.",
  slogan: "PUBLISH OFTEN. STAY FINDABLE.",
  intro:
    "A podcast is audio, and Google ranks text. That one fact explains why most shows are found only by people who already know the name. We give each episode a page that can be read as well as played, and we do the equivalent job for magazines and creator sites whose archives have grown faster than their structure.",
  sections: [
    {
      kind: "prose",
      kicker: "Podcasts first",
      heading: "The show name is found in the apps. Everything else is open.",
      paragraphs: [
        "Search for a show by name and the listings in Apple Podcasts, Spotify and YouTube usually come up first. That is fine. Those are where people press play, and you do not need to outrank your own listing.",
        "The searches worth working on are the other kind. Someone types a guest's name, a question you spent forty minutes answering, or the subject of a whole series. They have never heard of the show. An episode with a real page can meet that search. An episode that exists only as a file in a feed cannot.",
        "Many shows have a website made automatically by the podcast host, on the host's domain, with one line of description per episode. It counts as a site. It does very little.",
      ],
    },
    {
      kind: "compare",
      kicker: "Same episode, two pages",
      heading: "What Google can read on an episode page",
      intro:
        "Both pages below carry the same audio. Only one of them gives a search engine anything to match against a query.",
      left: {
        title: "A player and a title",
        items: [
          "The episode number and a clever title that names no subject",
          "An embedded player loaded from the host",
          "Two lines of description copied from the feed",
          "Links to the apps and nothing else on the site",
        ],
      },
      right: {
        title: "A page about the episode",
        items: [
          "A title that says who the guest is and what the conversation covers",
          "A written summary of the main points, in your own words",
          "The transcript, edited enough to read, on the same address as the player",
          "The guest's full name and role, with links to their other episodes and to related ones",
          "Sources, books and people mentioned, written out as show notes",
        ],
      },
    },
    {
      kind: "steps",
      kicker: "For each new episode",
      heading: "The order we set up for a production team",
      intro:
        "This is a routine, and it has to fit into the hour after an edit is finished or nobody will keep it up.",
      items: [
        {
          name: "Title the episode for a stranger",
          text: "Write the title someone would search for, then add the show's own flavour. The guest's name and the subject go first, since apps and search results both cut long titles short.",
        },
        {
          name: "Publish the page on your own domain",
          text: "The feed, the apps and any clips should all link back to one permanent address for the episode. If the host's site is the only one, we move the show to a domain you own and [redirect the old addresses](/seo-services/website-migration).",
        },
        {
          name: "Add the transcript and notes",
          text: "A machine transcript is a starting point. Correct the names and the technical terms, break it into sections with headings, and put the show notes above it.",
        },
        {
          name: "Link it into the archive",
          text: "Add the episode to its guest page and its topic page, and link two or three older episodes from it. A back catalogue of two hundred episodes is only useful to search if the episodes point at each other.",
        },
      ],
    },
    {
      kind: "points",
      kicker: "Publishers and magazines",
      heading: "Where a growing archive goes wrong",
      intro:
        "Text publishers have the opposite problem to podcasts. There are plenty of words. The trouble is how they are filed.",
      items: [
        {
          name: "Tags nobody governs",
          text: "Every tag creates an archive page. A site with thousands of tags used once or twice each is asking Google to crawl thousands of near-empty pages. We cut the list down to topics that deserve a page, and redirect or remove the rest.",
        },
        {
          name: "Authors without pages",
          text: "A byline that links nowhere tells a reader and a search engine nothing about who wrote the piece. Each writer gets a page with a short biography, their beat and their articles.",
        },
        {
          name: "News and evergreen in one pile",
          text: "A news story is worth most on the day. A guide or an explainer is worth more each year if it is kept up to date. They need different templates, different dates shown, and a plan for revising the second kind instead of publishing it again.",
        },
        {
          name: "Paywalls set up without telling Google",
          text: "Google supports subscription content, but the page has to declare which part is behind the wall using structured data. Without it, showing a crawler more than a reader sees can be treated as cloaking.",
        },
        {
          name: "Creator sites that are only a shop window",
          text: "A newsletter writer or video creator often has a site with a signup box and a store. The back issues and video write-ups live elsewhere. Bringing them onto the site gives it pages that can be found. A store with real product pages is [ecommerce work](/seo-services/ecommerce-seo).",
        },
      ],
    },
  ],
  relatedNotes: ["ai-referrals-versus-citations", "video-performance-without-losing-design"],
  relatedServices: ["seo-audits", "technical-seo", "ai-search"],
  cta: "Ten episode or article pages are enough to tell what a search engine can read. Send us the show or the archive.",
};
