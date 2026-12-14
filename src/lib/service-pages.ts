import { services } from "./site-data";

export type ServiceBlock = { name: string; text: string };
export type ServiceFaq = { q: string; a: string };

/** Each shape is a layout in ServiceBody.tsx. The comments list the fields that layout shows. */
export type ServiceShape =
  /** why, included, process, who */
  | "crawl"
  /** why, who (first item is the lead panel), included, process */
  | "cluster"
  /** why, included (table), who, extra */
  | "findings"
  /** why, faqs (shown inline), included, extra */
  | "answer"
  /** why, process, included, who */
  | "timeline"
  /** extra (two items, side by side), why, who, included, avoid */
  | "split";

export type ServicePage = {
  slug: string;
  /** Title tag, 50 to 60 characters. */
  seoTitle: string;
  /** Meta description, 150 to 160 characters. */
  metaDescription: string;
  shape: ServiceShape;
  jp: string;
  cta: string;
  /** First line of the H1. With `red` it states the search the page is for. */
  h1: string;
  red: string;
  intro: string;
  whyTitle: string;
  why: string;
  includedTitle: string;
  included: ServiceBlock[];
  whoTitle: string;
  who: ServiceBlock[];
  processTitle: string;
  process: ServiceBlock[];
  extraTitle?: string;
  extra?: ServiceBlock[];
  avoidTitle?: string;
  avoid?: ServiceBlock[];
  /** At most four. Shown on the page and published as FAQ structured data. */
  faqs: ServiceFaq[];
};

export function visibleServiceFaqs(page: Pick<ServicePage, "faqs">) {
  return Array.from(new Map(page.faqs.map((item) => [item.q, item])).values()).slice(0, 4);
}

export const servicePages: ServicePage[] = [
  {
    slug: "technical-seo",
    seoTitle: "Technical SEO for Video and JavaScript Sites | Shinobi",
    metaDescription:
      "Technical SEO for portfolios, title sites and catalogues built on video and JavaScript. We check what Google can render, then write fixes a developer can ship.",
    shape: "crawl",
    jp: "技",
    cta: "Send us the URL of one project page. We will tell you what Google gets from it.",
    h1: "TECHNICAL SEO",
    red: "FOR VIDEO AND JAVASCRIPT SITES.",
    intro:
      "A studio site can win awards and still hand Google an almost empty page. The reel plays, the project grid animates in, and the words that say what you made and for whom never reach the HTML. Technical SEO for creative sites is mostly this one question, asked page by page: what does a search engine receive when it asks for this URL? We answer it with evidence, then write the fixes for whoever maintains the site.",
    whyTitle: "Where creative sites hide their own work",
    why: "Google indexes the HTML it ends up with after rendering a page. It does not read text that is burned into a video or drawn on a canvas, and it does not scroll, hover or click to make more content appear. So a project description that loads only when a visitor opens a lightbox is, for search, missing. A portfolio that swaps projects under one URL with a hash fragment has one page, however many projects it shows. None of this means the motion has to go. It means the words, links and metadata need to exist in the page underneath it.",
    includedTitle: "What we check",
    included: [
      {
        name: "Rendered content",
        text: "We compare the first HTML response with the rendered page for each template: home, project, title, collection, archive. Then we check the same URLs in Search Console's URL Inspection tool to see what Google itself rendered.",
      },
      {
        name: "One address per piece of work",
        text: "Every film, game, release, exhibition or product worth finding needs its own crawlable URL, reached by a normal link. We look for projects that exist only as overlays, filters or scroll positions.",
      },
      {
        name: "Video and image weight",
        text: "A full-screen hero video is often the largest thing the browser paints, so its poster and loading order decide how fast the page appears. We test on a mid-range phone, where the gap shows. See [video performance without losing the design](/blog/video-performance-without-losing-design).",
      },
      {
        name: "Video that can be indexed",
        text: "For a video to appear in Google's video results it needs a page where the video is the main content, a thumbnail at a stable address and, ideally, VideoObject structured data. A background loop on the home page does not qualify.",
      },
      {
        name: "Indexation and duplicates",
        text: "Staging copies, password-protected previews, tag archives, campaign microsites left online after the campaign. We list what is indexed that should not be, and what should be indexed and is not.",
      },
      {
        name: "Structured data that matches the page",
        text: "Organisation, video, event, product and breadcrumb markup, checked against what a visitor can see. Markup that claims something the page does not show gets removed.",
      },
    ],
    processTitle: "HOW THE WORK RUNS",
    process: [
      {
        name: "Crawl and render",
        text: "We crawl the site twice, with and without JavaScript, and pull Search Console's indexing and Core Web Vitals reports.",
      },
      {
        name: "Sort by page role",
        text: "A fault on the page that brings enquiries outranks a hundred warnings on an old archive. Each finding is ranked by what the page is for.",
      },
      {
        name: "Write the tickets",
        text: "Each fix names the template or URLs, the evidence, the behaviour we expect afterwards and the check that proves it.",
      },
      {
        name: "Retest live",
        text: "After release we rerun the same checks on the live site and watch Search Console as Google recrawls.",
      },
    ],
    whoTitle: "WHEN TO CALL US",
    who: [
      {
        name: "The portfolio is a single-page app",
        text: "Projects open without the address changing, or the page source shows little more than a script tag.",
      },
      {
        name: "The site got slower with every reel",
        text: "Autoplay video, uncompressed stills and animation libraries have piled up, and phone visitors wait.",
      },
      {
        name: "Pages are missing from Google",
        text: "You search for a project by its exact name and your own page for it does not appear.",
      },
      {
        name: "A rebuild is planned",
        text: "It costs far less to choose the rendering approach now than to retrofit it. See [website migration](/seo-services/website-migration) for the launch itself.",
      },
    ],
    faqs: [
      {
        q: "Can Google read a site built in React, Vue or Svelte?",
        a: "Yes, when the content ends up in the rendered HTML. Google renders JavaScript, but rendering is queued and can lag behind the first crawl, and anything that needs a click or scroll to load may never be seen. Server rendering or pre-rendering the pages that matter removes the doubt.",
      },
      {
        q: "Do we have to remove the background video?",
        a: "No. Keep it, give it a lightweight poster image, stop it blocking the text and navigation from loading, and make sure the page says in words what the video shows. The video is for visitors. The words are for visitors and for search.",
      },
      {
        q: "Will you fix the site or only report on it?",
        a: "Either. We write tickets your developer can work from and review their release on staging, or we make the changes ourselves when the platform and access allow it. In both cases we retest on the live site.",
      },
      {
        q: "How is this different from an SEO audit?",
        a: "An audit looks at the whole site, including content and page copy, and ends with a plan. Technical SEO is the engineering part of that plan carried through: rendering, speed, indexation and structured data, fixed and verified.",
      },
    ],
  },
  {
    slug: "seo-audits",
    seoTitle: "SEO Audits for Creative Websites and Portfolios | Shinobi",
    metaDescription:
      "An SEO audit for studio, portfolio and catalogue sites. We test what search can read, rank the faults by page, then rewrite the pages that bring in enquiries.",
    shape: "findings",
    jp: "診",
    cta: "Tell us which page should be bringing in work and is not.",
    h1: "SEO AUDITS",
    red: "FOR CREATIVE WEBSITES.",
    intro:
      "Most audits arrive as a spreadsheet of warnings with a score at the top. For a studio or a label that is close to useless, because the tool has no idea which pages earn you work. We audit a creative site by starting from those pages: the capability page a commissioner lands on, the title page a player searches for, the collection a buyer browses. Then we rewrite what needs rewriting, so the audit ends in changed pages and a way to check them.",
    whyTitle: "Every finding goes into one of four piles",
    why: "A crawler will flag a missing description on a ten-year-old news post and a project page with no text at all, and give them the same weight. They do not deserve the same attention. Before anything is ranked we ask what each affected page is for. A current collection, a case study that backs up a service and a private client preview all need different treatment, and making the private preview easier to find would be a mistake. Once the page's job is clear, each finding is sorted as below.",
    includedTitle: "The seven areas",
    included: [
      {
        name: "What search engines receive",
        text: "Raw and rendered HTML for each template, robots rules, canonicals, sitemaps and redirects. On portfolio sites the usual discovery is project text that never reaches the page source. The method is written up in our [portfolio rendering check](/blog/portfolio-rendering-checks).",
      },
      {
        name: "Titles and headings",
        text: "Whether each page's title and H1 say what the page is about. Creative sites are fond of a slogan in the H1 and the project name in a small label above it. Search needs them the other way round.",
      },
      {
        name: "Page copy",
        text: "Whether a project page states the client, your role, what was made and when. Whether a service page says what can be commissioned. Pictures alone leave both questions open.",
      },
      {
        name: "Which page answers which search",
        text: "Where two pages compete for one search, and where a search you care about has no page. Often the studio name is covered and the craft it sells is not.",
      },
      {
        name: "Internal links",
        text: "Whether a visitor, and a crawler, can get from a service to the work that proves it and on to a way of making contact, using ordinary links.",
      },
      {
        name: "Speed on a phone",
        text: "Core Web Vitals from Search Console's field data where the site has enough traffic to report it, and lab tests where it does not.",
      },
      {
        name: "The enquiry route",
        text: "Whether the contact form works, where it sends its submissions and whether analytics records them. An audit that skips this cannot tell you if search is paying.",
      },
    ],
    whoTitle: "What the audit hands over",
    who: [
      {
        name: "A short summary",
        text: "What is holding the site back, in plain English, with the few things to do first. Written for the person who signs it off.",
      },
      {
        name: "An issue brief for each real fault",
        text: "The affected URLs or template, the evidence and the date it was gathered, what it stops a visitor or a crawler doing, the proposed change, who can make it, and the check that will show it worked.",
      },
      {
        name: "A page map",
        text: "One row per search worth having, with the page that should answer it. Gaps and overlaps are marked.",
      },
      {
        name: "The appendix",
        text: "The full crawl data, for the developer who wants to see the scope behind a recommendation. Kept out of the summary on purpose.",
      },
    ],
    processTitle: "",
    process: [],
    extraTitle: "After the audit, the rewrite",
    extra: [
      {
        name: "Titles and headings first",
        text: "They are quick to change and they tell search what each page is. We write them for every template in the page map and you approve the wording.",
      },
      {
        name: "Then the pages that earn enquiries",
        text: "Service, capability and key project pages get proper copy: what you do, for whom, with which work as evidence. We draft in your voice from an interview and your existing material, and you edit.",
      },
      {
        name: "Links between them",
        text: "Each service links to its strongest projects and each project links back to the service it demonstrates.",
      },
      {
        name: "A second look",
        text: "Once the changes are live we rerun the audit checks on the changed pages and report what Search Console shows after Google has recrawled them.",
      },
    ],
    faqs: [
      {
        q: "We ran a free audit tool and it gave us a score. Is that enough?",
        a: "It is a starting list. The tool reports symptoms across every URL it finds and cannot tell an enquiry page from a forgotten tag archive. The work is deciding which findings matter for your site and turning those into tasks someone can finish.",
      },
      {
        q: "Do you need access to Search Console and analytics?",
        a: "Yes, read access to both. Without Search Console we cannot see which pages Google has indexed or which searches already show the site, and the audit becomes guesswork from the outside.",
      },
      {
        q: "Will you rewrite our case studies in SEO language?",
        a: "No. A project page needs facts a stranger can use: who it was for, what you did, what was delivered. We add those in your tone. The repeated-keyword style of copy does not help rankings and reads badly to the people you want to hire you.",
      },
      {
        q: "Can we take the audit and do the work ourselves?",
        a: "Yes. The issue briefs are written so your own developer and writer can act on them without us. The rewrite is a separate piece of work you can take or leave.",
      },
    ],
  },
  {
    slug: "ecommerce-seo",
    seoTitle: "Ecommerce SEO for Fashion and Design-Led Stores | Shinobi",
    metaDescription:
      "Ecommerce SEO for fashion labels, merch stores and design-led shops. Permanent categories, seasonal collections and product pages given clear jobs in search.",
    shape: "cluster",
    jp: "商",
    cta: "Send the store URL and tell us which range matters most this season.",
    h1: "ECOMMERCE SEO",
    red: "FOR FASHION AND DESIGN-LED STORES.",
    intro:
      "A fashion or design store is usually organised around drops: this season's collection, the collaboration, the tour merch. Search demand is organised around things: black leather tote, heavyweight hoodie, band t-shirt. When the store only has pages for the drops, nothing on it answers the search for the thing. Our ecommerce work gives the catalogue both layers and keeps the brand's own language on top.",
    whyTitle: "A drop ends. The search for the product carries on.",
    why: "A seasonal collection page is built for people who already follow you. It has a name only they know, it goes live with the campaign, and a few months later it is archived or deleted along with whatever standing it had earned. People who have never heard of the label search by product type, material, fit or use, all year. They need a page that stays put. Store platforms also create extra addresses for tags, filters and sort orders, and those thin copies compete with the pages you want found.",
    whoTitle: "STAYS ALL YEAR",
    who: [
      {
        name: "The permanent category",
        text: "Dresses, wallets, prints, vinyl. One page per product type people search for, live in every season, with a short introduction in your own voice and whatever is currently in stock.",
      },
      {
        name: "The seasonal collection",
        text: "Keeps its campaign name and art direction. It links to the permanent categories its pieces belong to, and when the season ends it stays online as an archive or redirects to the closest category.",
      },
      {
        name: "The product page",
        text: "Material, dimensions, fit, care and who made it, written as facts in the page text. A photograph cannot be searched for the word linen.",
      },
      {
        name: "The lookbook or story",
        text: "Editorial pages earn their keep when each one links to the products shown in it. Otherwise readers admire the pictures and leave.",
      },
    ],
    includedTitle: "What the work covers",
    included: [
      {
        name: "Category plan",
        text: "We match the product types people search for against the pages the store has, and list the categories to add, merge or rename. Names follow the customer's word where yours differs, with yours kept alongside.",
      },
      {
        name: "Collection life cycle",
        text: "A written rule for what happens to a collection URL at the end of its season, so nobody deletes it on a quiet afternoon. Our note on [collections and categories](/blog/collections-versus-categories) sets out the reasoning.",
      },
      {
        name: "Product page template",
        text: "Title pattern, description fields, image alt text and Product structured data with price and availability, which is what makes a listing eligible for Google's richer shopping results.",
      },
      {
        name: "Sold-out and discontinued items",
        text: "Keep the page and point to the nearest alternative, redirect it, or let it go. The choice depends on whether the item will return and whether other sites link to it.",
      },
      {
        name: "Filter and tag control",
        text: "We decide which filtered views deserve to be indexed and set canonicals and robots rules for the rest, so one range does not appear under a dozen addresses.",
      },
      {
        name: "Image weight",
        text: "Large campaign photography is the point of the site and also its slowest part. We set sizes and formats per template so product grids load quickly on a phone.",
      },
    ],
    processTitle: "Order of work",
    process: [
      {
        name: "Crawl the catalogue",
        text: "Every category, collection, product and generated URL, set beside Search Console data for the same pages.",
      },
      {
        name: "Give each search an owner",
        text: "One page per product search. Where two compete, one is chosen and the other points to it.",
      },
      {
        name: "Change the templates",
        text: "Most fixes are made once in a template and apply to every product, which keeps the cost down on a large range.",
      },
      {
        name: "Check after the next drop",
        text: "A new collection is the real test of whether the rules hold when the team is busy.",
      },
    ],
    faqs: [
      {
        q: "Does this work on Shopify?",
        a: "Yes. Shopify fixes parts of the URL structure, such as the /collections/ and /products/ folders, and it already points collection-scoped product URLs at one canonical product address. Category planning, product copy, structured data, internal links and collection life cycle are all within your control on it.",
      },
      {
        q: "Should we delete a collection page when the season ends?",
        a: "Usually not. If the page has earned links or still gets visits, keep it as an archive that links to current categories, or redirect it to the closest permanent category. Deleting it returns an error to anyone who follows an old link, and the page's standing is lost.",
      },
      {
        q: "Do we need a written description for every product?",
        a: "Every product needs its facts on the page: what it is, what it is made of, its size. That can be short. Long descriptions written only to fill space do not help, and copying the same paragraph across variants creates duplicates.",
      },
      {
        q: "We sell merch alongside music or games. Is that a different job?",
        a: "The store work is the same. The extra step is linking it properly from the artist, release or title pages, so someone who searches for the band's or the game's merchandise lands on your store and not a reseller's.",
      },
    ],
  },
  {
    slug: "ai-search",
    seoTitle: "AI Search Optimisation for Creative Brands | Shinobi SEO",
    metaDescription:
      "AI search optimisation for studios, artists, titles and venues. Make your own site the source an AI answer cites, and know the limits of measuring it honestly.",
    shape: "answer",
    jp: "答",
    cta: "Ask an AI assistant about your studio, then send us what it got wrong.",
    h1: "AI SEARCH OPTIMISATION",
    red: "FOR STUDIOS, ARTISTS AND VENUES.",
    intro:
      "Ask an AI assistant who made a particular game, where an artist is playing next or which studios do stop-motion, and it assembles an answer from pages it can read. If your own site states those facts plainly, it can be the source. If the facts live only in a showreel, a press PDF or an old interview on someone else's site, the answer is built from whatever else is out there, and it may be wrong. This service is about being the clearest source on your own work.",
    whyTitle: "It is the same web, read by a different reader",
    why: "Google has said that its AI features need no special markup or separate optimisation. A page has to be indexed and eligible to show a snippet, which is the standing requirement for ordinary search too. Other assistants run their own crawlers, and those crawlers obey robots.txt. So the work is familiar: pages that can be fetched, facts stated in text, and names used consistently. What changes is the cost of vagueness. A person will work out that a studio page full of mood imagery belongs to an animation company. A system that summarises text will not.",
    includedTitle: "What we do",
    included: [
      {
        name: "Fact pages for the things you are known for",
        text: "A studio, a title, an artist, a venue or a festival each gets one page that states the basics in sentences: what it is, who is behind it, where, since when, and what it has released or staged.",
      },
      {
        name: "Consistent names",
        text: "The same spelling of the studio, the people and the titles across your site, your social profiles, store pages and directory listings, so a system can tell they are one thing.",
      },
      {
        name: "Crawler access",
        text: "We check robots.txt and any firewall or bot-protection rules to see which AI crawlers are allowed in. Blocking them is a legitimate choice. It should be one you made on purpose.",
      },
      {
        name: "Structured data that agrees with the page",
        text: "Organisation, person, event, music and video markup where the page shows the same information in view. It helps a machine confirm what the text already says.",
      },
      {
        name: "Credits and dates",
        text: "Who did what on which project, and when. Credits are the question creative people get asked about most and the detail most often buried in an image.",
      },
      {
        name: "A baseline of current answers",
        text: "We record what the main assistants say today about your named work, with the date and exact prompt, so later checks have something to compare against.",
      },
    ],
    extraTitle: "What can and cannot be measured",
    extra: [
      {
        name: "Referral visits",
        text: "Some assistants pass a referrer when a person clicks through, and analytics can count those visits. Others pass nothing, and those arrive looking like direct traffic.",
      },
      {
        name: "Google's AI features",
        text: "Search Console counts clicks and impressions from AI Overviews inside its normal totals and offers no way to split them out.",
      },
      {
        name: "Citations",
        text: "Whether an answer names or links your site can only be sampled by asking. Answers vary between sessions, so a sample is an indication and should be reported as one.",
      },
      {
        name: "What we report",
        text: "Counted referrals, dated samples of answers, and enquiries that mention an assistant. We keep the three apart. The reasons are in [AI referrals are not citation share](/blog/ai-referrals-versus-citations).",
      },
    ],
    whoTitle: "",
    who: [],
    processTitle: "",
    process: [],
    faqs: [
      {
        q: "Can you get us mentioned by ChatGPT or in Google's AI Overviews?",
        a: "Nobody can promise that, and we will not. What we can do is make sure the pages are reachable, the facts are in text and the names are consistent, which is what those systems draw on when they answer.",
      },
      {
        q: "Should we block AI crawlers to protect our work?",
        a: "That is your decision and there are fair reasons either way. Some companies publish separate crawlers for training and for live search answers, so you can often refuse one and allow the other in robots.txt. We set it up whichever way you choose.",
      },
      {
        q: "Do we need a special file or new kind of markup for AI?",
        a: "Not for Google, which says its AI features use the same signals as ordinary search. Standard structured data and clear page text are the sensible investment. We would not spend your budget on formats no major system has committed to reading.",
      },
      {
        q: "An assistant gives wrong facts about us. Can that be corrected?",
        a: "Often, over time. Find where the wrong fact comes from, publish the right one clearly on your own site, and ask the other source to correct its page. There is no form that edits an AI answer directly.",
      },
    ],
  },
  {
    slug: "website-migration",
    seoTitle: "Website Migration SEO for Creative Relaunches | Shinobi",
    metaDescription:
      "SEO for a site relaunch around a release, rebrand or new season. We map title, project and archive URLs, plan redirects and check the launch as it goes live.",
    shape: "timeline",
    jp: "移",
    cta: "Tell us the launch date and we will tell you what has to be settled before it.",
    h1: "WEBSITE MIGRATION SEO",
    red: "FOR RELAUNCHES AND REBRANDS.",
    intro:
      "Creative businesses rebuild their sites at the worst possible moment for search: just before a game ships, a festival announces its line-up or a label rebrands. The new design goes live on the day attention peaks, and half the old addresses stop working. Press coverage, wiki references and fan links now point at error pages. We plan the move so those links keep working and Google can follow each old page to its replacement.",
    whyTitle: "What a redesign tends to throw away",
    why: "The pages a design team finds least interesting are often the ones with the most links pointing at them: the title page for a game released six years ago, last year's festival programme, the press page for a film now on streaming. A relaunch that keeps only current work deletes them. A rebrand that changes the domain moves every address at once. And a new site built as a single-page app can bring rendering problems the old one never had. All three can be handled if SEO is involved before the URL structure and templates are fixed.",
    processTitle: "Before, during and after launch",
    process: [
      {
        name: "Inventory",
        text: "Every live URL from a crawl, the sitemap and Search Console, plus any address other sites link to. Each one is marked keep, redirect, merge or retire.",
      },
      {
        name: "Decide what happens to the archive",
        text: "Old titles, past editions and finished projects either move to the new site or get a redirect to the nearest relevant page. Sending everything to the home page is not a plan, and Google tends to treat those redirects as missing pages.",
      },
      {
        name: "Redirect map",
        text: "One row per old address with its new destination, in a format your developer or host can load. Permanent redirects, one hop each.",
      },
      {
        name: "Staging review",
        text: "On the unreleased site we check titles, headings, copy that has been cut, canonicals, structured data, internal links and that the staging copy is blocked from being indexed.",
      },
      {
        name: "Launch day",
        text: "We test the redirect map against the live site, confirm the block on indexing has been lifted, submit the new sitemap and, for a domain change, file the change of address in Search Console.",
      },
      {
        name: "The weeks after",
        text: "We watch Search Console for pages dropping out and errors climbing, and fix what turns up. Redirects should stay in place for at least a year.",
      },
    ],
    includedTitle: "What you get",
    included: [
      {
        name: "URL inventory and redirect map",
        text: "The working document for the move, kept up to date as the new structure changes.",
      },
      {
        name: "Template requirements",
        text: "A short specification for the build team: what each page type must contain in its HTML, written before development starts.",
      },
      {
        name: "Staging report",
        text: "Faults found on the unreleased site, ranked, with the check that clears each one.",
      },
      {
        name: "Launch checklist",
        text: "The steps for the day, in order, with a named person against each.",
      },
      {
        name: "Post-launch log",
        text: "What we saw in Search Console and on the live site each week, and what was fixed.",
      },
    ],
    whoTitle: "Moves we plan for",
    who: [
      {
        name: "A relaunch tied to a release",
        text: "New site for a new game, film, album or season, with a date that cannot slip.",
      },
      {
        name: "A rebrand or new domain",
        text: "Every address changes, and the old name still has people searching for it.",
      },
      {
        name: "Bringing a title or campaign site home",
        text: "A standalone microsite folded into the main studio or publisher site.",
      },
      {
        name: "A change of platform",
        text: "WordPress to a JavaScript framework, or one store platform to another, with new URL rules.",
      },
    ],
    faqs: [
      {
        q: "Will traffic drop after the relaunch?",
        a: "Some movement in the first weeks is normal while Google recrawls and reprocesses the site. A sustained drop usually traces back to missing redirects, removed content or pages that no longer render. Those are the things the planning is there to prevent.",
      },
      {
        q: "When should you be brought in?",
        a: "Before the new URL structure and page templates are agreed. Once development is under way, changing either costs more. If the site has already launched and traffic has fallen, we can still trace the losses and recover what is recoverable.",
      },
      {
        q: "What should happen to the site for an old title or a past edition?",
        a: "Keep it reachable. Either move its pages into an archive section on the new site or redirect each one to the closest equivalent. People still search for old work by name, and old pages hold links from press and community sites.",
      },
      {
        q: "We launch in two weeks. Is it too late?",
        a: "It is late, and still worth doing. With two weeks the priorities are the redirect map for the pages with links and traffic, and a check that the new site is not blocked from indexing on launch day. The rest can follow.",
      },
    ],
  },
  {
    slug: "white-label",
    seoTitle: "White Label SEO for Creative and Web Agencies | Shinobi",
    metaDescription:
      "White label SEO for creative and web agencies. We do the technical and content work behind your brand, and you approve everything before your client sees it.",
    shape: "split",
    jp: "裏",
    cta: "Tell us about one client account. We will say what we would do with it.",
    h1: "WHITE LABEL SEO",
    red: "FOR CREATIVE AND WEB AGENCIES.",
    intro:
      "A design or web agency gets asked about SEO on nearly every build, usually by a client who wants one supplier. Hiring a specialist for occasional work rarely adds up. We are the specialist behind the agency: a studio of Bright Forge SEO in Quezon City that does the search work on your clients' sites, under your name, to a standard you can defend if the client reads every line.",
    extraTitle: "What your client sees and what you get",
    extra: [
      {
        name: "Reports in your brand",
        text: "What changed on their site, what happened in Search Console afterwards and what comes next, in plain English and in your template. No mention of us unless you choose to say you work with a specialist studio.",
      },
      {
        name: "The working behind them",
        text: "Our notes, the evidence for each recommendation and talking points for the client call, so your account lead can answer questions without phoning us first.",
      },
    ],
    whyTitle: "Why agencies with creative clients need a different partner",
    why: "Volume SEO resellers work from a playbook written for local service businesses. It has little to say about a site built in WebGL, a lookbook with no text or a game studio two months from launch. The result is a generic audit your developers resent and your client ignores. We work on rendering, media weight, launches and catalogues as the main job, and we write for the people who will make the changes.",
    whoTitle: "",
    who: [
      {
        name: "Web and design studios",
        text: "You build the site. We specify what search needs from the templates before development and check the build before launch.",
      },
      {
        name: "Brand and campaign agencies",
        text: "You run the relaunch or campaign. We make sure the pages it produces can be found afterwards.",
      },
      {
        name: "Paid and social agencies",
        text: "Your client asks why organic is flat. We give you an answer and a plan you can present.",
      },
      {
        name: "Small SEO teams",
        text: "You have the clients and not the hours. We take audits, technical tickets or migrations as overflow.",
      },
    ],
    includedTitle: "Work we take on",
    included: [
      {
        name: "Audits",
        text: "The same [SEO audit](/seo-services/seo-audits) we sell directly, delivered in your template.",
      },
      {
        name: "Technical SEO",
        text: "Rendering, speed, indexation and structured data, written as tickets for your developers or carried out by us.",
      },
      {
        name: "Build and launch support",
        text: "Template requirements at the start of a project, a staging review before launch and a redirect map for the move.",
      },
      {
        name: "Page copy",
        text: "Titles, headings and service or project copy drafted for your team to edit and present.",
      },
      {
        name: "Store work",
        text: "Category structure and product templates for clients who sell online.",
      },
      {
        name: "Monthly reporting",
        text: "Search Console and analytics read by a person, with the next actions stated.",
      },
    ],
    avoidTitle: "Ground rules",
    avoid: [
      {
        name: "Your client stays yours",
        text: "We do not contact them. If you want us on a call we agree beforehand how we are introduced.",
      },
      {
        name: "Nothing ships without a yes",
        text: "We propose changes. Your team approves anything published or sent to the client.",
      },
      {
        name: "Access comes first",
        text: "We need Search Console, analytics and a way to get changes deployed. Without those there is nothing useful we can do.",
      },
      {
        name: "No bought links and no ranking promises",
        text: "We will not put either under your name.",
      },
      {
        name: "Start with one account",
        text: "Pick a client with a developer who can deploy. We run a diagnosis and ship a few fixes, and you judge the work before committing more.",
      },
    ],
    processTitle: "",
    process: [],
    faqs: [
      {
        q: "Will our client know you exist?",
        a: "Only if you tell them. Some agencies say they work with a specialist search studio and some present the work as their own. We follow whichever you have agreed with your client and do not put our name on anything they see.",
      },
      {
        q: "Do you speak to our clients directly?",
        a: "Not by default. You hold the relationship and all messages go through your team. If you want us to join a technical call, we settle in advance who we are introduced as.",
      },
      {
        q: "How is the work priced?",
        a: "Per project for audits and migrations, and monthly for ongoing work. We quote once we have seen the account, because a five-page studio site and a store with thousands of products are different jobs. What you charge your client is your business.",
      },
      {
        q: "Our clients are overseas. Does the time difference cause problems?",
        a: "We are in the Philippines, and Bright Forge SEO, our parent company, works with clients in the UK, the US and Australia. Work is handed over in writing with the evidence attached, so little depends on both sides being online together.",
      },
    ],
  },
];

export function getServicePage(slug: string) {
  const page = servicePages.find((p) => p.slug === slug);
  const meta = services.find((s) => s.slug === slug);
  if (!page || !meta) return null;
  return { ...meta, ...page };
}

export function relatedServices(slug: string) {
  const rest = services.filter((s) => s.slug !== slug);
  const i = Math.max(0, services.findIndex((s) => s.slug === slug));
  return rest.slice(i).concat(rest.slice(0, i)).slice(0, 4);
}
