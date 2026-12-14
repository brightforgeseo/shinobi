import type { IndustryPage } from "../types";

export const page: IndustryPage = {
  slug: "music-entertainment",
  title: "SEO for Musicians, Labels and Recording Studios | Shinobi",
  description:
    "SEO for musicians, labels and recording studios: your own site for the artist name, release pages that last, tour dates, and local search for studios.",
  h1: "SEO FOR MUSICIANS,",
  h1Red: "LABELS AND RECORDING STUDIOS.",
  slogan: "RELEASES FADE. CATALOGUES COMPOUND.",
  intro:
    "Search your own artist name and look at who holds the page. Usually it is a streaming profile, two social accounts, a video channel and a panel Google assembled by itself. Your website, the one place you control, is somewhere below. We work on that gap for artists and labels, and on local search for recording studios.",
  sections: [
    {
      kind: "prose",
      kicker: "The name search",
      heading: "Most artist sites give Google nothing to rank",
      paragraphs: [
        "A typical artist site is one screen: a photo, a row of icons and a link-in-bio list pointing at other platforms. There is no text about the act, no page per release and no dates in a form a search engine can read. Google ranks the streaming profile above it because the streaming profile has more on it.",
        "The fix is plain. The site needs a biography written as text, a page for each release with its credits and track list, a tour page with real dates, and press quotes with their sources. Each of those gives the name search something to match, and each links out to where people listen or buy.",
        "Name clashes make this harder. If another act, a film or a common word shares your name, Google has to work out which one the searcher means. A site that states the genre, the home city, the members and the releases in words helps it tell you apart. A logo on a black background does none of that.",
      ],
      aside: {
        title: "About the knowledge panel",
        text: "Google builds the knowledge panel from sources it trusts across the web. You can claim it and suggest corrections once you are verified, but you cannot write it. A consistent name, biography and set of profile links on your own site is the part within your reach.",
      },
    },
    {
      kind: "table",
      kicker: "Search by search",
      heading: "Who holds each result, and what your site can do about it",
      intro:
        "Some music searches are not worth fighting for. Lyrics are a good example: Google often prints them in the result itself. Others are open to any act with a proper page.",
      columns: ["The search", "Who usually holds it", "What your site needs"],
      rows: [
        [
          "Artist or band name",
          "Streaming and social profiles, video, the knowledge panel",
          "A home page with a written biography, current release and links to every official profile",
        ],
        [
          "Album, EP or single title",
          "Streaming services, review sites, fan databases",
          "One permanent page per release: artwork, track list, credits, release date, where to hear and buy it",
        ],
        [
          "Tour dates and tickets",
          "Ticket sellers and listing sites",
          "A tour page with each date, venue and city as text, marked up as events, linking to the official ticket seller",
        ],
        [
          "Song lyrics",
          "Google's own lyrics box and licensed lyric sites",
          "Lyrics on the release page if you own the rights. Worth doing for fans, rarely a source of traffic",
        ],
        [
          "Merch and vinyl",
          "Marketplaces and resellers",
          "A store with product pages that name the release, format and pressing. See [ecommerce SEO](/seo-services/ecommerce-seo)",
        ],
      ],
    },
    {
      kind: "cards",
      kicker: "Three different jobs",
      heading: "An artist, a label and a studio do not need the same work",
      items: [
        {
          name: "Artists and bands",
          text: "The name search, the release pages and the tour page, as above. We also check that the site survives a release day: new pages added at fixed addresses, old ones kept, nothing overwritten because the home page changed its artwork.",
        },
        {
          name: "Labels",
          text: "A label site is a catalogue. Every artist and every release needs its own address, linked from the roster and from each other, with catalogue numbers and credits in text. Rosters built as one long scrolling page leave most of the catalogue invisible to search.",
        },
        {
          name: "Recording, mixing and mastering studios",
          text: "A studio is a local business. People search for a recording studio in a named city, or for mastering as a remote service. That means a complete Google Business Profile, pages for each room and service, a gear list in text, and rates or a clear way to ask for them.",
        },
        {
          name: "Venues and promoters",
          text: "Listings change weekly, so the structure matters more than any single page. That work is covered on our [events and festivals page](/industries/events-experiential).",
        },
      ],
    },
    {
      kind: "questions",
      kicker: "Asked before anything is agreed",
      heading: "What artists and managers ask us",
      items: [
        {
          q: "Our audience finds us on streaming and social. Why spend money on the website?",
          a: "Because you rent those profiles and the platform decides who sees them. The website is where you can sell merch yourself, send people to the official ticket seller, collect email addresses, and keep a release visible after the feed has moved on. Search is how people reach it once they already know your name.",
        },
        {
          q: "Will SEO get us more streams?",
          a: "Not directly, and we will not promise it. Search work brings people who typed your name, a release or a show to pages you own. Some of them go on to listen. Discovery inside a streaming app is decided by that app.",
        },
        {
          q: "Our site is built on a link-in-bio tool or a band page builder. Do we have to move?",
          a: "Sometimes. If the tool cannot give each release its own address with its own title and text, it will hold you back. We check that first and say plainly if a small site on your own domain is the better route. Any move is handled as a [migration](/seo-services/website-migration) so old links keep working.",
        },
      ],
    },
  ],
  relatedNotes: ["video-performance-without-losing-design", "ai-referrals-versus-citations"],
  relatedServices: ["technical-seo", "ecommerce-seo", "website-migration"],
  cta: "Search your artist, label or studio name, then send us the site. We will tell you which pages are missing.",
};
