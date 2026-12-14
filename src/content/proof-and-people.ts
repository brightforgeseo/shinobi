/**
 * PROOF AND PEOPLE: the one file Ben fills in.
 *
 * Everything on the site that names a client, quotes a person, states a result
 * or gives a job title is read from here. Nothing in this file may be invented.
 * Search for "BEN:" to find every open item. An empty list or `published: false`
 * keeps the item off the site; the pages already say honestly what is missing.
 */

/* ------------------------------------------------------------------ */
/* 1. Creative-sector cases (games, film, music, arts and so on)       */
/* ------------------------------------------------------------------ */

export type CreativeCase = {
  /** Industry page slugs this case belongs on, e.g. ["gaming"]. */
  sectors: string[];
  /** Client name, or a plain description if they have not agreed to be named. */
  client: string;
  /** True only with the client's written permission to be named. */
  named: boolean;
  /** One sentence: what the site was and what was wrong. */
  problem: string;
  /** What we changed, in plain words. */
  work: string[];
  /** The measured result with its dates, e.g. "Organic clicks 1,200 to 2,900, Jan to Mar 2027 against Jan to Mar 2026". */
  result: string;
  /** Where the number comes from, e.g. "Google Search Console". */
  source: string;
};

/**
 * BEN: add one entry per creative-sector client once they agree to a write-up.
 * While this list is empty, the case study page and every industry page say
 * plainly that Shinobi has no published creative-sector case yet.
 */
export const creativeCases: CreativeCase[] = [];

/* ------------------------------------------------------------------ */
/* 2. Parent-company cases shown on Shinobi                            */
/* ------------------------------------------------------------------ */

export type ParentCase = {
  id: string;
  /** Shown when `named` is true. */
  clientName: string;
  /** Shown when `named` is false. */
  description: string;
  named: boolean;
  sector: string;
  /** Industry page slugs where this case is relevant proof. */
  sectors: string[];
  result: string;
  resultLabel: string;
  period: string;
  /** What the work was, one sentence. */
  summary: string;
  /** The full write-up on brightforge.com.ph. */
  parentUrl: string;
};

/**
 * These six results are Bright Forge SEO work, carried over unchanged from the
 * previous Shinobi site. Figures and periods are as that site published them.
 *
 * Naming follows what the Shinobi home page already showed in public before
 * this change: TeamStats and Speediance by name, the rest described.
 *
 * BEN: Bright Forge names Emily Bridalwear, Lost Dutchman Leather and
 * ThermoPest openly on brightforge.com.ph. They stay unnamed here until you
 * confirm each client is happy to appear on Shinobi as well. To name one, set
 * `named: true`. To take one down, delete the entry.
 */
export const parentCases: ParentCase[] = [
  {
    id: "bridal-designer",
    clientName: "Emily Bridalwear",
    description: "Bridal dress designer",
    named: false,
    sector: "Bridal fashion",
    sectors: ["fashion-lifestyle"],
    result: "+137.5%",
    resultLabel: "organic traffic, with impressions up 118.1%",
    period: "3 months",
    summary:
      "Commercial pages tightened around the searches people make before they book a fitting, with the quality of the image-led pages improved alongside.",
    parentUrl: "https://brightforge.com.ph/case-studies/bridal-dress-designer-seo/",
  },
  {
    id: "leather-wallet",
    clientName: "Lost Dutchman Leather",
    description: "Leather wallet brand",
    named: false,
    sector: "Ecommerce",
    sectors: ["fashion-lifestyle"],
    result: "+49.3%",
    resultLabel: "organic clicks, with click-through rate up 45.2%",
    period: "3 months",
    summary:
      "Search snippets improved and product pages matched to what the searcher wanted, so the message on Google and the page agreed.",
    parentUrl: "https://brightforge.com.ph/case-studies/leather-wallet-ecommerce-seo/",
  },
  {
    id: "football-app",
    clientName: "TeamStats",
    description: "Football app",
    named: true,
    sector: "Sport software",
    sectors: [],
    result: "+34%",
    resultLabel: "organic traffic, with impressions up 29.3%",
    period: "3 months",
    summary:
      "Pages built around the jobs football users search for before they pick an app, in place of feature names nobody types.",
    parentUrl: "https://brightforge.com.ph/case-studies/football-app-seo/",
  },
  {
    id: "speediance-uk",
    clientName: "Speediance",
    description: "Fitness equipment brand, UK",
    named: true,
    sector: "Fitness equipment, UK",
    sectors: [],
    result: "+119%",
    resultLabel: "organic clicks, with impressions up 135%",
    period: "3 months",
    summary:
      "Catalogue pages for the UK store tightened around the product searches that lead to a sale.",
    parentUrl: "https://brightforge.com.ph/case-studies/speediance-uk-fitness-seo/",
  },
  {
    id: "pest-control",
    clientName: "ThermoPest",
    description: "Pest control company",
    named: false,
    sector: "Local services",
    sectors: [],
    result: "+128%",
    resultLabel: "clicks after a Google core update, with impressions up 147%",
    period: "6 months",
    summary:
      "A site that lost traffic in a core update, recovered by fixing service pages, technical faults and local signals together.",
    parentUrl: "https://brightforge.com.ph/case-studies/pest-control-core-update-seo/",
  },
  {
    id: "fintech-saas",
    clientName: "",
    description: "FinTech software company",
    named: false,
    sector: "AI search",
    sectors: [],
    result: "+71.7%",
    resultLabel: "sessions referred by AI assistants (1,322 sessions from 80 countries)",
    period: "AI referral review",
    summary:
      "Educational articles and support documents that AI assistants began to cite and send visitors from.",
    parentUrl: "https://brightforge.com.ph/case-studies/ai-fintech-saas-geo/",
  },
];

/**
 * Names shown in the "In the field" strip on the home page.
 *
 * BEN: this list is the previous public strip with its duplicates removed
 * ("Football app" was TeamStats). Phoenix Spa was already named there and has
 * a Bright Forge case study, but no case on Shinobi. Confirm each named client
 * has agreed to appear on this site, or delete the name.
 */
export const clientStrip: string[] = [
  "TeamStats",
  "Speediance",
  "Phoenix Spa",
  "Bridal dress designer",
  "Leather wallet brand",
  "Pest control company",
  "FinTech software company",
];

/* ------------------------------------------------------------------ */
/* 3. Testimonials                                                     */
/* ------------------------------------------------------------------ */

export type Testimonial = {
  text: string;
  author: string;
  role: string;
  /** Where the quote came from: an email, a review, a call note, with its date. */
  source: string;
  /** Only `true` quotes are shown. */
  published: boolean;
};

export const testimonials: Testimonial[] = [
  {
    text: "Working with them has been a huge benefit for TeamStats. They understand our needs and deliver consistently.",
    author: "Tom Stanbury",
    role: "TeamStats",
    // BEN: named and attributed, so it stays up. Please add where it was given
    // (email, review site, date) and confirm Tom is happy for it to be on Shinobi.
    source: "",
    published: true,
  },
  {
    text: "The phone started ringing from people who were already looking. That is the only ranking report I care about.",
    author: "Operations lead",
    role: "Home services",
    // BEN: taken off the site on 14 Dec 2026. No name, no company, and the quote
    // is not on brightforge.com.ph. Give the person, company and source and set
    // published to true, or delete this entry.
    source: "",
    published: false,
  },
  {
    text: "They sat in the technical work instead of sending a PDF. Rankings and enquiries both moved.",
    author: "Growth lead",
    role: "Ecommerce",
    // BEN: taken off the site on 14 Dec 2026, same reason as the quote above.
    source: "",
    published: false,
  },
];

/* ------------------------------------------------------------------ */
/* 4. People                                                           */
/* ------------------------------------------------------------------ */

export type Person = {
  name: string;
  role: string;
  bio: string;
  /** Illustrated character used until a real photograph is supplied. */
  image: "castKenji" | "castMira" | "castAsha";
  /** BEN: a real photograph path under /public, e.g. "/people/ben.jpg". */
  photo?: string;
  /** BEN: LinkedIn or other public profile. */
  profileUrl?: string;
};

/**
 * BEN: job titles are unchanged from the previous Shinobi site and they do not
 * match Bright Forge. Shinobi says Ben is "Founder" and Sassin "Co-founder".
 * brightforge.com.ph says Sassin is "Owner and Founder" and Ben is "SEO
 * Director". Tell us which is right and both sites should use it.
 *
 * Bios keep only what the previous site stated. Add creative-sector experience
 * in your own words if you have it; none is claimed here.
 */
export const people: Person[] = [
  {
    name: "Ben Lowe",
    role: "Founder",
    bio: "Leads strategy and checks the work before it goes to a client. More than 15 years in SEO across technical, content, local and international campaigns. Marketing degree from London Metropolitan University.",
    image: "castKenji",
  },
  {
    name: "Sassin Lowe",
    role: "Co-founder",
    bio: "Decides which projects we take and how each one is scoped, so a client is quoted for work that can pay for itself.",
    image: "castMira",
  },
  {
    name: "Jani A. Cañonero",
    role: "Head of team",
    bio: "Leads the delivery team in the Philippines. Makes sure each task has an owner, each change is checked once it is live, and the report says what happened.",
    image: "castAsha",
  },
];

/* ------------------------------------------------------------------ */
/* 5. Field note authors                                               */
/* ------------------------------------------------------------------ */

/**
 * BEN: no field note has a named author anywhere in the repo, so the notes
 * show a date and "Shinobi" only. To add a byline, put the person who wrote
 * or genuinely checked each note here, keyed by the note's slug. Leave a note
 * out and it stays without a byline.
 */
export const noteAuthors: Record<string, { name: string; profileUrl?: string }> = {};

/* ------------------------------------------------------------------ */
/* 6. Company facts that need confirming                               */
/* ------------------------------------------------------------------ */

/**
 * BEN: carried over from the previous site without change. Please confirm.
 * - experienceYears: "more than 15 years" is Ben's own SEO experience.
 * - established: the old footer said "Est. 2019". Shinobi's site launched in
 *   September 2026, so the footer line has been removed until you say what
 *   2019 refers to.
 * - email: set to seo@brightforgeseo.com on Ben's instruction, 14 December
 *   2026 (was hello@shinobi.studio). Form notifications should go to the same
 *   address: set it in Netlify under Forms, Form notifications.
 */
export const companyFacts = {
  experienceYears: 15,
  established: "",
  email: "seo@brightforgeseo.com",
  phone: "+63 969 620 6182",
};
