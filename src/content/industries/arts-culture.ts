import type { IndustryPage } from "../types";

export const page: IndustryPage = {
  slug: "arts-culture",
  title: "SEO for Artists, Art Galleries and Museums | Shinobi",
  description:
    "SEO for artists, galleries and museums: artist and artwork pages with text, exhibition pages that outlast the show, and collections a search engine can reach.",
  h1: "SEO FOR ARTISTS,",
  h1Red: "GALLERIES AND MUSEUMS.",
  slogan: "PROGRAMMES, PEOPLE, PUBLIC MEMORY.",
  intro:
    "Arts websites are built around images and dates. Search engines read words and follow links. Most of our work for artists, galleries and museums comes down to that mismatch: the work is on the site, but the page holding it says almost nothing a search can match, or the page was taken down when the show closed.",
  sections: [
    {
      kind: "cards",
      kicker: "Four kinds of page",
      heading: "What people search for, and the page that should answer",
      items: [
        {
          name: "An artist's name",
          text: "The searcher may be a curator, a collector, a student or a journalist. They need a page with a biography in sentences, a list of exhibitions with years and venues, selected works, and who to contact. A grid of thumbnails with a CV as a download does not give them that, and it gives Google less.",
        },
        {
          name: "A work's title",
          text: "Artwork pages often show a large image and nothing else. The details a label on a gallery wall would carry belong on the page as text: artist, title, year, medium, dimensions, and where the work is held or shown. Add alt text that describes the image and a caption that names it.",
        },
        {
          name: "An exhibition or programme",
          text: "People search the title of a show before they visit, while it is on, and for years afterwards when they write about it. One page has to serve all three moments. More on that below.",
        },
        {
          name: "A visit",
          text: "Opening hours, address, admission, access and how to get there. This is the most searched information a venue has. It belongs on its own page in plain text, and it has to match the Google Business Profile exactly, including holiday closures.",
        },
      ],
    },
    {
      kind: "steps",
      kicker: "When a show closes",
      heading: "Keeping an exhibition page alive after the last day",
      intro:
        "The common habit is to delete the page, or to reuse the address for the next show. Both throw away every link and mention the exhibition earned.",
      items: [
        {
          name: "Give each exhibition its own permanent address",
          text: "Put the title in the address and never reuse a general one such as /current. The home page and the what's on page can point at whichever show is open.",
        },
        {
          name: "Change the page from invitation to record",
          text: "On closing, replace booking buttons with the dates the show ran. Keep the text, the artist list and the installation photographs. Add the essay or the press coverage if you have the rights.",
        },
        {
          name: "Link it both ways",
          text: "Each artist page lists the exhibition. The exhibition page lists each artist and each work shown. Past exhibitions sit in an archive ordered by year that a visitor can browse without a search box.",
        },
        {
          name: "Update the event markup",
          text: "While the show is open, event structured data helps the dates appear in search. After it closes, the page stays as an ordinary archive page.",
        },
      ],
    },
    {
      kind: "prose",
      kicker: "Collections",
      heading: "A collection behind a search form is closed to Google",
      paragraphs: [
        "Many museum and archive collections are published through a database with a search box on the front. A person can type a query and get results. A crawler follows links, and it will not reliably fill in a form. If the only way to reach an object record is to search for it, most records will never be indexed.",
        "The answer is to give the collection browsable routes: by artist, by period, by medium, by department. Every object record needs a stable address, a title of its own and a link from at least one of those lists. Filters that produce endless combinations of addresses need controlling so the crawler spends its time on the records.",
        "Collection sites are often large and old, and the database is usually supplied by a third party. We start with a crawl and a list of what is indexed against what exists. That is part of a [technical SEO review](/seo-services/technical-seo), and it tells you how big the gap is before anyone commits to rebuilding anything.",
      ],
    },
    {
      kind: "compare",
      kicker: "Press material",
      heading: "The PDF press release against a page",
      intro:
        "Galleries often publish the only written account of a show as a PDF. Google can index a PDF, but it makes a poor landing page.",
      left: {
        title: "As a PDF only",
        items: [
          "Opens outside the site, with no menu and no route to the exhibition or the artist",
          "Hard to read on a phone",
          "Usually carries a file name for a title in search results",
          "Images inside it are not found in image search with any useful caption",
        ],
      },
      right: {
        title: "As a page, with the PDF attached",
        items: [
          "The same text sits on the exhibition page, under a proper title",
          "Links run to the artist pages, the works and the visiting information",
          "Journalists can still download the PDF from a link on the page",
          "Other sites that mention the show have a page to link to",
        ],
      },
    },
    {
      kind: "questions",
      kicker: "From directors and studio managers",
      heading: "What arts organisations ask us",
      items: [
        {
          q: "We are a charity. Is our aim traffic?",
          a: "Rarely. The aims we hear are visits, bookings, school groups, loans, research enquiries and being findable when a funder looks you up. We agree which of those matters and measure that. A rise in visitors to the site that produces none of them is not a result.",
        },
        {
          q: "Will you rewrite our curatorial text to fit keywords?",
          a: "No. The interpretation stays as your curators wrote it. What we add sits around it: a clear page title, the factual details of the work or show, alt text, and a plain summary where the essay opens in a way a newcomer could not follow.",
        },
        {
          q: "An artist's site is five pages. Is there enough to work on?",
          a: "Yes, and it is usually a small job. A proper biography, a page per body of work, an exhibition list and contact details cover most of it. If the site is a portfolio that loads its content with scripts, our note on [whether search can read a portfolio](/blog/portfolio-rendering-checks) shows how to check.",
        },
      ],
    },
  ],
  relatedNotes: ["portfolio-rendering-checks", "video-performance-without-losing-design"],
  relatedServices: ["technical-seo", "seo-audits", "website-migration"],
  cta: "Think of an exhibition that has already closed. Send us its page and we will show you what is left of it in search.",
};
