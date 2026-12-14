import { companyFacts } from "@/content/proof-and-people";

export const site = {
  name: "Shinobi",
  legal: "Shinobi Studio",
  email: companyFacts.email,
  phone: companyFacts.phone,
  city: "Quezon City · Manila",
  serving: "Philippines · UK · US · AU",
  experience: `${companyFacts.experienceYears}+`,
  parentName: "Bright Forge SEO",
  parentUrl: "https://brightforge.com.ph",
};

/** Navigation records. Page copy lives in src/lib/service-pages.ts. */
export const services = [
  {
    slug: "technical-seo",
    index: "01",
    name: "Technical SEO",
    mangaName: "Code Ninjutsu",
    lede: "Find out whether a search engine can read a site built from video, animation and JavaScript, and fix the templates where it cannot.",
  },
  {
    slug: "seo-audits",
    index: "02",
    name: "SEO Audits",
    mangaName: "Status Scan",
    lede: "A page-by-page reading of a creative site, a short list of what to fix first, and the rewriting that follows.",
  },
  {
    slug: "ecommerce-seo",
    index: "03",
    name: "Ecommerce SEO",
    mangaName: "Catalogue Form",
    lede: "For fashion labels, merch stores and design-led shops. Category and product pages that keep ranking after the drop has sold out.",
  },
  {
    slug: "ai-search",
    index: "04",
    name: "AI Search",
    mangaName: "Oracle Form",
    lede: "Make your own site the source an AI answer quotes about your studio, title, artist or venue, and measure it honestly.",
  },
  {
    slug: "website-migration",
    index: "05",
    name: "Website Migration",
    mangaName: "Realm Shift",
    lede: "Relaunching for a release, a rebrand or a new season. Every old address is mapped so the new site keeps the search traffic the old one earned.",
  },
  {
    slug: "white-label",
    index: "06",
    name: "White Label SEO",
    mangaName: "Shadow Pact",
    lede: "For creative and web agencies that sell SEO without an SEO team. We do the work and your name goes on it.",
  },
];

/** Navigation records. Page copy lives in src/content/industries. */
export const industries = [
  {
    slug: "gaming",
    group: "Play & Interactive",
    name: "Games & Interactive",
    mangaName: "Raid Form",
    lede: "Game studios and publishers. Getting your own site to rank for your own titles, from the announcement through launch and each patch after it.",
  },
  {
    slug: "film-production",
    group: "Screen & Sound",
    name: "Film, TV & Video Production",
    mangaName: "Reel Arc",
    lede: "Production companies, post houses and filmmakers. Credits, capabilities and locations made searchable on a site that is mostly a reel.",
  },
  {
    slug: "animation-vfx",
    group: "Screen & Sound",
    name: "Animation, VFX & Motion",
    mangaName: "Motion Frame",
    lede: "Animation studios, VFX houses and motion designers. Portfolio pages that load quickly and say in words what each project was.",
  },
  {
    slug: "music-entertainment",
    group: "Screen & Sound",
    name: "Music & Entertainment",
    mangaName: "Signal Stage",
    lede: "Artists, labels and recording studios. A place for your own site in the search for your own name, and release pages that last beyond launch week.",
  },
  {
    slug: "media-publishing",
    group: "Live & Editorial",
    name: "Podcasts, Media & Publishing",
    mangaName: "Broadcast Ink",
    lede: "Podcasts, magazines and creator sites. Episode and article pages with enough on them to rank, and an archive that stays in order.",
  },
  {
    slug: "arts-culture",
    group: "Art & Culture",
    name: "Arts & Culture",
    mangaName: "Gallery Scroll",
    lede: "Artists, galleries and museums. Exhibition, collection and artist pages that can still be found after the show closes.",
  },
  {
    slug: "events-experiential",
    group: "Live & Editorial",
    name: "Events, Festivals & Venues",
    mangaName: "Live Circuit",
    lede: "Festivals, venues and event producers. One lasting address per event, so each year's edition builds on the one before.",
  },
  {
    slug: "creative-agencies",
    group: "Art & Culture",
    name: "Creative Agencies & Photographers",
    mangaName: "Studio Pact",
    lede: "Design studios, agencies and photographers. A portfolio of images turned into pages a client can find by the kind of work and the place.",
  },
  {
    slug: "fashion-lifestyle",
    group: "Art & Culture",
    name: "Fashion, Lifestyle & Design",
    mangaName: "Style Guild",
    lede: "Independent labels, jewellery and design-led shops. Categories that keep their rankings while collections come and go.",
  },
];

export const first90 = [
  {
    days: "Weeks 1 and 2",
    name: "Read the site the way Google does",
    text: "We fetch your pages without JavaScript, crawl the whole site and go through Search Console. You get a short list of what is hidden, broken or missing, in order of importance.",
  },
  {
    days: "Weeks 3 and 4",
    name: "Fix what blocks everything else",
    text: "Pages that cannot be indexed, text that only exists inside a video or a script, slow templates and broken redirects. These come first because the rest of the work depends on them.",
  },
  {
    days: "Month 2",
    name: "Rewrite the pages that should earn",
    text: "Title, service, product and project pages get headings and copy that match what people type into a search box, written in your voice.",
  },
  {
    days: "Month 3",
    name: "Check what changed",
    text: "We compare Search Console before and after, page by page, and agree with you what the next three months should cover.",
  },
];

export const nextSteps = [
  {
    n: "01",
    name: "We read the site",
    text: "How it is built, what Google has indexed and which pages ought to be bringing people in.",
  },
  {
    n: "02",
    name: "We list what is in the way",
    text: "Hidden text, heavy media, pages that were never written, vague headings and dead ends where a visitor should be able to act.",
  },
  {
    n: "03",
    name: "We write the plan",
    text: "What to fix first, what to rewrite and what to leave alone, with the reason for each.",
  },
  {
    n: "04",
    name: "We quote only if it fits",
    text: "If more SEO is not what the site needs yet, we tell you that instead.",
  },
];

export const whoWeHelp = [
  {
    name: "Game studios and publishers",
    href: "/industries/gaming",
    text: "The store page ranks for your game and your own site does not. We work on title pages, press kits and the timing around a launch.",
  },
  {
    name: "Film, video and animation",
    href: "/industries/film-production",
    text: "The reel is the whole site. We add the words, credits and pages that let a producer find you by what you make and where you shoot.",
  },
  {
    name: "Musicians, labels and studios",
    href: "/industries/music-entertainment",
    text: "Streaming and social profiles hold the results for your name. We build the pages that earn your own site a place beside them.",
  },
  {
    name: "Podcasts and publishers",
    href: "/industries/media-publishing",
    text: "An episode page that is only a player gives a search engine nothing to read. We sort out show notes, transcripts and the archive.",
  },
  {
    name: "Artists, galleries and events",
    href: "/industries/arts-culture",
    text: "Exhibition and event pages tend to vanish when the date passes. We keep them, date them properly and link each year to the next.",
  },
  {
    name: "Agencies, photographers and fashion",
    href: "/industries/creative-agencies",
    text: "Portfolios and lookbooks are made of images. We turn them into pages people can find by the type of work, the place or the product.",
  },
];

/** Home page questions. Shown on the page and published as FAQ structured data, so each answer must be true. */
export const faqs = [
  {
    q: "Is Shinobi part of Bright Forge SEO?",
    a: "Yes. Bright Forge SEO is the parent company and Shinobi is its studio for creative businesses. It is the same team in the same Quezon City office.",
  },
  {
    q: "Have you worked with a game studio, a film company or a musician?",
    a: "We have not published a case study from those sectors yet. The results on our case study page come from Bright Forge SEO clients in fashion, ecommerce, sport software and local services, and they are labelled that way. Creative-sector cases will be added as clients agree to them.",
  },
  {
    q: "Where are you based, and do you work with clients overseas?",
    a: "The team is in Quezon City in the Philippines and Ben Lowe, who is British, leads the strategy. We work with clients in the Philippines, the UK, the US and Australia.",
  },
  {
    q: "How long before anything changes?",
    a: "A fix to a page Google could not read can show in Search Console within weeks. Steady growth in enquiries or sales usually takes three to six months, and longer where the competition is strong.",
  },
  {
    q: "Do you guarantee rankings?",
    a: "No. Google decides the results and other sites keep moving. What we can promise is that you will see what we changed and what happened afterwards.",
  },
  {
    q: "Do we still need SEO now that people ask AI assistants?",
    a: "Yes. An AI answer is put together from pages the system can read and trust, so the groundwork is the same as for search. What changes is how you measure it.",
  },
];

/** How the team runs the work. Shown on the about page. */
export const operations = [
  {
    name: "Watching the site",
    text: "Search Console, rankings and page changes are checked all month, so a drop after a launch or a template change is seen within days.",
  },
  {
    name: "Finding the next job",
    text: "Pages that are shown often and clicked rarely, searches with no page to answer them, and pages nothing links to.",
  },
  {
    name: "Checking before it is called done",
    text: "Each change is checked on the live site against what was asked for before anyone marks it finished.",
  },
  {
    name: "Reports written in sentences",
    text: "What changed, why it matters and what comes next. You should be able to read one in five minutes.",
  },
  {
    name: "A person approves",
    text: "Software can suggest. Publishing, messages to your team and anything that changes a live site are approved by a person first.",
  },
];
