import type { IndustryPage } from "../types";

export const page: IndustryPage = {
  slug: "creative-agencies",
  title: "SEO for Photographers, Design Studios and Agencies | Shinobi",
  description:
    "SEO for photographers, design studios and creative agencies. We turn image-only portfolios and vague service lists into pages a client can find and brief from.",
  h1: "SEO FOR PHOTOGRAPHERS,",
  h1Red: "DESIGN STUDIOS AND CREATIVE AGENCIES.",
  slogan: "YOUR POINT OF VIEW. CLEARLY FOUND.",
  intro:
    "Most studios and photographers get work through referrals, and the website is where the referred person goes to check. Search is the other route: someone who has never heard of you typing what they need. A site built as a wall of images with a one-line about page serves the first visitor and is invisible to the second.",
  sections: [
    {
      kind: "compare",
      kicker: "Two visitors",
      heading: "What a referral sees, and what a search engine sees",
      intro:
        "The same portfolio page, read two ways. The gap between the columns is most of the work.",
      left: {
        title: "The referred client",
        items: [
          "Arrives knowing your name and what you did for someone they trust.",
          "Looks at the pictures and decides in a minute whether the taste fits.",
          "Does not care that the page has no heading or that the project is called \"Untitled 04\".",
          "Finds the contact link because they are looking for it.",
        ],
      },
      right: {
        title: "Google, and the stranger using it",
        items: [
          "Reads text and links. A grid of images with no captions says very little about what the work was or who it was for.",
          "Cannot tell a wedding photographer from a product photographer if neither phrase appears on the site.",
          "Has no page to show for \"packaging design studio\" when packaging is one word in a list on the homepage.",
          "May never load the projects at all if the gallery only builds itself in the browser after a script runs.",
        ],
      },
    },
    {
      kind: "prose",
      kicker: "Photographers",
      heading: "Speciality plus place is how photographers are searched for",
      paragraphs: [
        "People rarely search for \"photographer\". They search for a wedding photographer in a named city, a newborn photographer near them, a food photographer for a restaurant launch. Each of those is a separate page: what you shoot, where you work, what a booking involves and a selection of that work with captions. One gallery covering everything ranks for none of them.",
        "Place has to be true. A page for a city you travel to for shoots is fair if it says so and shows work made there. A row of near-identical pages for towns you have never worked in is the kind of thing Google's spam policies call doorway pages. If you have a studio that clients visit, a Google Business Profile at that address matters as much as the site.",
        "Then the images themselves. Gallery plugins often serve full-size files, name them IMG_4417.jpg and leave the alt text empty. Google Images reads the file name, the alt text and the words around the picture. A descriptive file name, a plain alt sentence and a caption give each image a chance of being found on its own. Resizing the files stops the gallery taking ten seconds to appear on a phone.",
      ],
    },
    {
      kind: "points",
      kicker: "Studios and agencies",
      heading: "Give each kind of work you want its own page",
      intro:
        "An agency homepage listing every possible craft is a menu. A brand manager searching for one of those crafts needs a page about that one.",
      items: [
        {
          name: "Service pages for the work that pays",
          text: "Branding, packaging, web, film, content: whichever you want more of. Each page says what the client gets, how a project runs and which projects show it.",
        },
        {
          name: "Case studies with the facts in text",
          text: "Name the sector and the job. \"Hotel brand identity\" and \"FMCG packaging redesign\" are things people search for. A mood title with twelve full-bleed images is not, however good the work is.",
        },
        {
          name: "Sector pages only where you have the work",
          text: "A hospitality page with no hospitality projects on it is a keyword in a costume. Two sectors you can show are worth more than ten you would like.",
        },
        {
          name: "The offer outside the credentials deck",
          text: "If the clearest account of what you do lives in a PDF you email to prospects, search cannot use it and nobody reads it on a phone. Put the same content on a page and offer the PDF as a download.",
        },
        {
          name: "Real people",
          text: "Named leads with their roles. Stock portraits and anonymous testimonials make a careful buyer trust the site less.",
        },
      ],
    },
    {
      kind: "questions",
      kicker: "Asked by studios",
      heading: "Three things studios raise before they start",
      items: [
        {
          q: "Our best work is under NDA. What can we publish?",
          a: "More than most studios assume, as long as the client is left out. You can describe the type of client, the brief, the constraints and your method without a name or a logo. A page that says \"identity and packaging for a regional coffee roaster\" with process images you own is searchable and breaks no agreement. Check the wording of each NDA first. Some forbid mentioning the engagement at all.",
        },
        {
          q: "Will adding text ruin the design?",
          a: "It does not have to sit on top of the images. A project page can open full-bleed and carry its brief, role and credits further down. The text needs to be in the page's HTML and readable, and where it goes is a design decision. To see what Google receives from your own project pages, follow the [portfolio rendering check](/blog/portfolio-rendering-checks).",
        },
        {
          q: "We resell SEO to our own clients. Is that this page?",
          a: "No, that is [white label SEO](/seo-services/white-label), where we do the work under your name. This page is about your own site being found. Keep the two on separate proposals.",
        },
      ],
    },
    {
      kind: "prose",
      kicker: "Expectations",
      heading: "What search will and will not do for a referral-led studio",
      paragraphs: [
        "Referrals will stay the main source of work for most studios and photographers, and search does not replace them. What it adds is a second source that keeps running when the referrals slow down, and enquiries from people who have already read what you do and what a project involves.",
        "We start with an [audit of the site as it stands](/seo-services/seo-audits): which pages exist, what Google can read on them and which searches you could reasonably appear for. If the honest answer is that three new service pages and captions on forty projects would do more than a monthly retainer, we say that.",
      ],
    },
  ],
  relatedNotes: ["portfolio-rendering-checks", "video-performance-without-losing-design"],
  relatedServices: ["seo-audits", "technical-seo", "white-label"],
  cta: "Which kind of work do you want more of? Tell us, and we will show you what search can read of it today.",
};
