import type { HubPage } from "./types";

export const developmentPage: HubPage = {
  title: "Web Development for Creative Studios and Brands | Shinobi",
  description:
    "Web development for studios, labels, festivals and design-led brands. Sites with video and motion that still give search engines the words, links and pages.",
  h1: "WEB DEVELOPMENT",
  h1Red: "FOR CREATIVE STUDIOS AND BRANDS.",
  slogan: "BUILT TO BE FOUND.",
  intro:
    "We build and rebuild websites for people whose work is visual: studios, labels, festivals, galleries and design-led shops. The brief is usually to make it feel like the work. Ours adds a second line: every project, title or product must still exist as a page with words on it once the video and animation are taken away. We check both versions before anything launches.",
  sections: [
    {
      kind: "prose",
      kicker: "The usual fault",
      heading: "Where a beautiful build goes wrong",
      paragraphs: [
        "The common failure has little to do with which framework was chosen. A designer wants transitions with no page reloads, so the whole portfolio becomes one address and projects swap in and out with JavaScript. Or the case study is told entirely in a film, with the client's name and the studio's role appearing only as captions inside it. Or the catalogue is drawn on a canvas because it looks better in motion.",
        "A visitor sees a finished site. A search engine asks for the project URL and gets a page with no text, or finds there is no project URL at all. Google does render JavaScript, but it reads the HTML that results, and it does not click, scroll or watch. You can test your own site for this in a few minutes with our [portfolio rendering check](/blog/portfolio-rendering-checks).",
        "The fix is a decision made at the start of the build: each thing worth finding gets its own URL, and that URL returns its text and links in the HTML. Motion goes on top.",
      ],
    },
    {
      kind: "table",
      kicker: "Choosing the stack",
      heading: "Which tool for which job",
      intro:
        "We build in five stacks and have no favourite. The choice follows from how often the content changes, who edits it and how much of the page is an application.",
      columns: ["Stack", "We would pick it for", "Watch out for"],
      rows: [
        [
          "Astro",
          "Portfolios, festival and exhibition sites, archives and magazines. Pages are mostly documents, and Astro sends HTML with no JavaScript unless a component asks for it.",
          "Heavy interactive sections are added as islands. If most of the page is one, another stack suits better.",
        ],
        [
          "Next.js",
          "Sites with accounts, ticketing, large catalogues or content drawn from several systems, where the team already works in React. Pages can be rendered on the server.",
          "More moving parts to host and maintain. It is easy to mark a component as client-only and lose its text from the HTML.",
        ],
        [
          "React, client-rendered",
          "Tools and interactive pieces inside a site: a configurator, a playable demo, a visualiser.",
          "On its own it returns an almost empty page until scripts run. We do not use it for pages that need to be found in search.",
        ],
        [
          "SvelteKit",
          "Motion-heavy sites that still need server-rendered pages. It renders on the server by default and ships little script, which helps on phones.",
          "A smaller pool of developers to hand the site to afterwards.",
        ],
        [
          "WordPress",
          "Teams that publish often and want to edit without a developer: publishers, venues, labels with news and tour dates.",
          "Page-builder plugins and stacked plugins slow it down. We build lean custom themes and keep the plugin list short.",
        ],
      ],
    },
    {
      kind: "points",
      kicker: "In every build",
      heading: "What each template has to contain",
      intro:
        "These are written into the specification before design is signed off, so they are not left to a retrofit.",
      items: [
        {
          name: "A URL for each piece of work",
          text: "Project, title, release, event and product pages reached by ordinary links, with addresses that will not need to change next season.",
        },
        {
          name: "Text in the HTML",
          text: "Name, client or credit, role, date and a description, present in the server response. Design can style it however it likes.",
        },
        {
          name: "Video that waits its turn",
          text: "A poster image first, the film after the page is usable, and the full file fetched only when someone plays it. See our note on [video performance](/blog/video-performance-without-losing-design).",
        },
        {
          name: "Titles and structured data from the CMS",
          text: "Each page type builds its own title, description and markup from fields an editor fills in, so new work is published correctly without us.",
        },
        {
          name: "Editing your team can manage",
          text: "Adding a project or an event should take minutes and should not break the layout. If it needs a developer, the site goes stale.",
        },
        {
          name: "A working enquiry route",
          text: "A form that delivers, with analytics recording each submission, tested before launch and again after it.",
        },
      ],
    },
    {
      kind: "steps",
      kicker: "Rebuilds",
      heading: "Launching without losing what you have",
      intro:
        "A rebuild replaces a site that already has pages in Google and links from elsewhere. This order of work protects them. The full service is described under [website migration](/seo-services/website-migration).",
      items: [
        {
          name: "List the old site",
          text: "Every live address and every address other sites link to, each marked keep, redirect or retire.",
        },
        {
          name: "Fix the new URL structure early",
          text: "Agreed before templates are built. Old projects and past editions get a place in it.",
        },
        {
          name: "Review on staging",
          text: "We read the HTML of each template with JavaScript off, check titles and copy against the old pages, and confirm the staging site is hidden from search.",
        },
        {
          name: "Launch with redirects in place",
          text: "Permanent redirects from each old address to its replacement, tested against the live site the same day.",
        },
        {
          name: "Watch for a month",
          text: "Search Console and a fresh crawl each week, with faults fixed as they appear.",
        },
      ],
    },
    {
      kind: "questions",
      kicker: "Before you ask",
      heading: "Three things studios ask first",
      items: [
        {
          q: "Do we need a whole new site?",
          a: "Often not. If the problem is missing text or slow video on an otherwise sound site, changing the templates is cheaper than starting again. A [technical review](/seo-services/technical-seo) will tell you which it is, and we say so when a rebuild is not justified.",
        },
        {
          q: "Can you work with our designer or our existing developer?",
          a: "Yes. We can build from your designer's files, or leave the build to your developer and supply the specification, the staging review and the launch checks.",
        },
        {
          q: "Will a new site rank better?",
          a: "A build can remove what was holding pages back, such as missing text, slow loading or broken links. Where the site ranks after that depends on its content and on who else is competing, and we do not promise positions.",
        },
      ],
    },
  ],
  cta: "Planning a build or a rebuild? Tell us what the site has to show and when it has to launch.",
};
