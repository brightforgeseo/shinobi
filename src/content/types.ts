/**
 * Shapes for page content. Text fields accept inline links written as
 * [label](/internal-path) or [label](https://external.example).
 */
export type Block = { name: string; text: string };

export type Section =
  /** Heading on the left, paragraphs on the right. Optional boxed aside under the paragraphs. */
  | { kind: "prose"; kicker?: string; heading: string; paragraphs: string[]; aside?: { title: string; text: string } }
  /** Numbered rule list: short name, one or two sentences each. */
  | { kind: "points"; kicker?: string; heading: string; intro?: string; items: Block[] }
  /** Ordered timeline with a red spine. Use only where order matters. */
  | { kind: "steps"; kicker?: string; heading: string; intro?: string; items: Block[] }
  /** Plain table. Every row must have one cell per column. */
  | { kind: "table"; kicker?: string; heading: string; intro?: string; columns: string[]; rows: string[][] }
  /** Questions people in the sector ask, answered in full. Visible text only, no FAQ schema. */
  | { kind: "questions"; kicker?: string; heading: string; items: { q: string; a: string }[] }
  /** Two columns set against each other. */
  | { kind: "compare"; kicker?: string; heading: string; intro?: string; left: { title: string; items: string[] }; right: { title: string; items: string[] } }
  /** Grid of bordered panels. */
  | { kind: "cards"; kicker?: string; heading: string; intro?: string; items: Block[] };

export type IndustryPage = {
  slug: string;
  /** Page title tag, 50 to 60 characters. */
  title: string;
  /** Meta description, 150 to 160 characters. */
  description: string;
  /** First line of the H1. States the search the page is for. */
  h1: string;
  /** Second line of the H1, shown in red. Completes the phrase. */
  h1Red?: string;
  /** Old display slogan, kept as a line under the H1. Not part of the heading. */
  slogan?: string;
  intro: string;
  sections: Section[];
  /** Field note slugs to link from this page. */
  relatedNotes: string[];
  /** Service slugs to link from this page. */
  relatedServices: string[];
  cta: string;
};

export type HubPage = {
  /** Page title tag, 50 to 60 characters. */
  title: string;
  /** Meta description, 150 to 160 characters. */
  description: string;
  h1: string;
  h1Red?: string;
  slogan?: string;
  intro: string;
  sections: Section[];
  cta: string;
};

export type FieldNote = {
  slug: string;
  /** ISO date first published. */
  published: string;
  /** ISO date of the last real edit. */
  updated: string;
  readingTime: string;
  /** Other field note slugs shown under "Keep reading". */
  related: string[];
  /** Industry and service paths this note belongs with. */
  seeAlso: { href: string; label: string }[];
  /**
   * "# H1", body, then "Meta title:" and "Meta description:" lines.
   * Supported: paragraphs, "## " headings, "- " lists, inline links. Nothing else.
   */
  markdown: string;
};
