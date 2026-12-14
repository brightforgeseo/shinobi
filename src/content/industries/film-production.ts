import type { IndustryPage } from "../types";

export const page: IndustryPage = {
  slug: "film-production",
  title: "SEO for Film and Video Production Companies | Shinobi",
  description:
    "SEO for film and video production companies: project pages with real credits, capability pages a producer can find, and a reel that does not hide the site.",
  h1: "SEO FOR FILM AND VIDEO",
  h1Red: "PRODUCTION COMPANIES.",
  slogan: "MAKE THE WORK. MAKE IT FINDABLE.",
  intro:
    "A production company's site is usually a showreel, a grid of stills and a contact address. It wins the meeting once someone has your name. It does very little for the agency producer or commissioner who has a brief, a city and a deadline, and is searching for a company they have not heard of yet.",
  sections: [
    {
      kind: "prose",
      kicker: "The reel",
      heading: "Search cannot watch your showreel",
      paragraphs: [
        "A Vimeo or YouTube embed is a frame from another site. The title, the client and the credits shown inside the player belong to that site's page. If the only description of a project lives in the video, your own page has nothing on it for Google to index.",
        "The reel does not have to go. Each project needs a few lines of ordinary text beside it: the title, who it was for where you are free to say, the year, the format and what your company did on it. Directed, produced, shot, cut, graded. A mood line under a still is no substitute for a credit.",
        "It takes a few minutes to test this on your own site. The method is in [Can search read your creative portfolio?](/blog/portfolio-rendering-checks), which compares what the server sends with what the browser shows.",
      ],
    },
    {
      kind: "compare",
      kicker: "The brief",
      heading: "What a producer searches for, and what they find",
      intro:
        "People hiring a production company rarely search for a company by name the first time. They search for the job.",
      left: {
        title: "What gets typed",
        items: [
          "A format and a place: commercial production company, a city or country",
          "A capability: documentary crew, live event filming, aerial unit, post-production house",
          "A service for visiting shoots: fixer, line producer, location services",
          "A film or campaign they saw, to find out who made it",
        ],
      },
      right: {
        title: "What most production sites offer",
        items: [
          "A homepage titled with the company name and nothing else",
          "A services line listing every format in one sentence",
          "No statement of where the company is based or where it will travel",
          "Project pages with a title and a player, and no credit to match a search to",
        ],
      },
    },
    {
      kind: "points",
      kicker: "Project pages",
      heading: "What each project page should carry",
      intro:
        "Most production companies already have enough work on the site. What is missing is the template that makes each piece findable. Fix it once and every new project inherits it.",
      items: [
        {
          name: "Your role, in words",
          text: "State the contribution: full production, service production, direction only, post only. This is what connects a later search for the film to your company.",
        },
        {
          name: "Named people",
          text: "Director, DP, editor and producer in text, each linked to their own page if you represent them. Directors are searched by name, and a roster page per director gives that search somewhere to land.",
        },
        {
          name: "Format, length and year",
          text: "A 30-second commercial and a feature documentary answer different briefs. Say which this is. The year helps a producer judge how current the work is.",
        },
        {
          name: "A link to the capability",
          text: "Every project should point to the service page it proves, and every service page should show the projects behind it. A grid of untitled stills does neither.",
        },
        {
          name: "A poster before the player",
          text: "Load a still first and the video on demand. Ten embeds on one page will slow it badly on a phone. See our note on [video performance](/blog/video-performance-without-losing-design).",
        },
      ],
    },
    {
      kind: "prose",
      kicker: "Capabilities and place",
      heading: "One page per thing you can staff",
      paragraphs: [
        "Give a capability its own page only when the offer is real: crew, kit, examples and a way to enquire. Commercials, branded documentary, music video and post-production can each earn a page if you do each of them regularly. Ten service labels sharing one cloned paragraph help nobody.",
        "Be exact about location. Say where you are based and where you travel. If you provide production services for overseas companies shooting in your country, that is a distinct offer with its own searches, and it deserves a page covering permits, crew, kit and how you quote. Do not publish a page for a city where you have no base and cannot explain how you work there.",
        "A Google Business Profile is worth keeping if clients visit a studio, a stage or an edit suite. For a company that only ever meets on location it matters far less.",
      ],
      aside: {
        title: "Work under NDA",
        text: "Much of the best commercial work cannot be shown or named. You can still describe it without breaking the agreement: the sector, the format, the scale of the shoot and your role. A page that says a confidential automotive launch film was shot over four days with a two-camera unit is more use to a producer than a blank gap in the reel. Check the wording against the contract first.",
      },
    },
    {
      kind: "questions",
      kicker: "Before you ask",
      heading: "What production companies ask us",
      items: [
        {
          q: "Should we write a blog about filmmaking?",
          a: "Probably not yet. Articles about camera choice or how to write a brief attract students and other filmmakers. The pages that bring briefs are project and capability pages, so fix those first. A journal earns its place later, if you have something to say that a client would read.",
        },
        {
          q: "Our old work still gets found. Should we take it down?",
          a: "Leave it up unless the client asks you to remove it. Archive pages keep earning searches from people trying to remember who made something. Date the work clearly and link it to what you do now.",
        },
        {
          q: "Can you make our films rank on YouTube?",
          a: "That is a different job. We work on your own website and how it appears in Google. Titles and descriptions on YouTube and Vimeo are worth getting right, and we will say so in a review, but we do not run channel growth.",
        },
      ],
    },
  ],
  relatedNotes: ["portfolio-rendering-checks", "video-performance-without-losing-design"],
  relatedServices: ["technical-seo", "seo-audits", "website-migration"],
  cta: "Pick two projects you want more work like. We will check what search can read on each.",
};
