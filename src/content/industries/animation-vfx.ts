import type { IndustryPage } from "../types";

export const page: IndustryPage = {
  slug: "animation-vfx",
  title: "SEO for Animation Studios, VFX and Motion Design | Shinobi",
  description:
    "SEO for animation studios, VFX houses and motion designers: technique pages clients search for, breakdowns Google can read and heavy reels that still load.",
  h1: "SEO FOR ANIMATION STUDIOS,",
  h1Red: "VFX AND MOTION DESIGN.",
  slogan: "WORK THAT MOVES. PAGES THAT LOAD.",
  intro:
    "An animation or VFX studio sells with moving pictures, and its website tends to be built the same way: a full-screen reel, a wall of looping thumbnails and very few words. That works on someone who already has the link. A search engine reading the same page gets a studio name and little else.",
  sections: [
    {
      kind: "compare",
      kicker: "Two audiences",
      heading: "Clients and artists search the same studio differently",
      intro:
        "Studio sites have two sets of visitors with almost nothing in common. Mixing them on one page makes the studio look vague to both.",
      left: {
        title: "People with a budget",
        items: [
          "Search by output: explainer animation, character animation, product visualisation, title sequence, VFX for commercials",
          "Often add a sector or a place",
          "Want to see similar work, who it was for and how to ask for a quote",
          "Belong on technique and sector pages that lead to an enquiry form",
        ],
      },
      right: {
        title: "People who want a job",
        items: [
          "Search the studio name plus careers, jobs, internship or a role such as compositor or rigger",
          "Look for the software and pipeline you use",
          "Want open roles, what a showreel should contain and where to send it",
          "Belong on a careers page of its own, kept out of the client route",
        ],
      },
    },
    {
      kind: "prose",
      kicker: "The words problem",
      heading: "A reel proves taste. It cannot be searched.",
      paragraphs: [
        "Nothing inside a video file tells Google what the shot is. A breakdown reel may show a clean plate, a roto pass, a CG build and the final comp, and every second of it is invisible to search unless the page says so in text.",
        "Breakdowns are the best material a studio has for this. Write up the shot beside the video: what was asked for, what was built, which parts were practical and which were CG, and how many shots the sequence ran to if you are allowed to say. Those paragraphs carry the same terms a producer or VFX supervisor types.",
        "Our note on [whether search can read a creative portfolio](/blog/portfolio-rendering-checks) explains how to see your own project page as a crawler does.",
      ],
    },
    {
      kind: "table",
      kicker: "Vocabulary",
      heading: "Which terms belong on which page",
      intro:
        "Animation has more precise vocabulary than most trades, and people search with it. The mistake is to pile every term into one services paragraph.",
      columns: ["Kind of term", "Examples", "Where it goes"],
      rows: [
        [
          "Technique",
          "2D animation, 3D character animation, stop motion, motion graphics, compositing, matchmove",
          "A page per technique you sell regularly, with projects that prove it",
        ],
        [
          "Output",
          "Explainer video, animated commercial, game cinematic, title sequence, architectural visualisation",
          "A page per output if clients ask for it by that name, linked to the technique behind it",
        ],
        [
          "Software and pipeline",
          "Houdini, Nuke, Maya, Blender, Unreal Engine, After Effects",
          "Project breakdowns and the careers page. A client page only where the tool is the offer, such as real-time work in Unreal",
        ],
        [
          "Sector",
          "Advertising, film and television, games, pharmaceutical, education",
          "Sector pages only where you have enough work to fill one",
        ],
      ],
    },
    {
      kind: "points",
      kicker: "Performance",
      heading: "Heavy pages, and what to do about them",
      intro:
        "Studio sites are among the heaviest on the web, and the weight is usually in the first screen. None of the fixes below changes how the site looks once it has loaded.",
      items: [
        {
          name: "Autoplaying thumbnails",
          text: "A grid of twenty looping clips asks the browser for twenty videos at once. Show stills and play a clip on hover or when it scrolls into view.",
        },
        {
          name: "The hero reel",
          text: "Serve a poster image immediately and start the video after the page is usable. Encode a smaller file for phones. The tests are in [Improving video performance without losing the design](/blog/video-performance-without-losing-design).",
        },
        {
          name: "Canvas and WebGL sites",
          text: "If the whole site is drawn in a canvas, the project text may never reach the HTML. Keep the scene and render the words as real page content underneath or alongside it. We handle this under [technical SEO](/seo-services/technical-seo).",
        },
        {
          name: "One address per project",
          text: "A project that opens in an overlay with no URL of its own cannot be indexed or linked to. Each piece of work needs a page.",
        },
      ],
    },
    {
      kind: "questions",
      kicker: "Confidential work and credits",
      heading: "Three things studios ask first",
      items: [
        {
          q: "Most of our shots are under NDA until release, and some for good. What can we publish?",
          a: "Describe the kind of work without the title: the technique, the type of production and your part in it. When the embargo lifts, add the name and the shots to the same page so it keeps its history. Read the contract before either step. We will not advise you to publish anything it forbids.",
        },
        {
          q: "We were one of several vendors on a film. Can we say we worked on it?",
          a: "Say exactly what you did. A page stating that you delivered a set number of shots of creature work on a named film is accurate and searchable. A page that implies you were the sole vendor is neither honest nor safe.",
        },
        {
          q: "Is a Vimeo or ArtStation profile enough?",
          a: "They are good places to be seen by other artists. A client searching for a studio to hire is looking for a company site with services, past work and a way to get a quote, and you control none of that on a profile page.",
        },
      ],
    },
  ],
  relatedNotes: ["portfolio-rendering-checks", "video-performance-without-losing-design"],
  relatedServices: ["technical-seo", "seo-audits", "ai-search"],
  cta: "One reel page and one project breakdown are enough for us to show you what a search engine gets.",
};
