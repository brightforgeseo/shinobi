import type { FieldNote } from "../types";

export const note: FieldNote = {
  slug: "seo-for-game-studios",
  published: "2026-09-11",
  updated: "2026-12-14",
  readingTime: "10 min read",
  related: [
    "portfolio-rendering-checks",
    "video-performance-without-losing-design",
    "ai-referrals-versus-citations",
  ],
  seeAlso: [
    { href: "/industries/gaming", label: "Gaming SEO for studios and publishers" },
    { href: "/seo-services/website-migration", label: "Website migration" },
    { href: "/seo-services/technical-seo", label: "Technical SEO" },
  ],
  markdown: `# SEO for game studios: which page answers which search

A game studio's website gets searched by two different crowds. Players type the name of a game, a platform, an error message. Publishers, co-development partners and job applicants type the name of the studio, or the kind of work it does. Most studio sites answer both from the same handful of pages, and the page that ends up in the results is often a reveal post from two years ago.

The fix is a plan for which page gives the main answer to each kind of question. That is a smaller job than it sounds. It does not mean one URL per keyword, and Google will not read your planning document. It means each page has one clear purpose, enough confirmed information to fulfil it, and links to the pages that answer whatever the visitor asks next.

The plan has to survive reveals, delays, patches and the day the servers close. So start with the answers that last, then decide how announcements and updates connect to them.

## Two audiences, two sets of pages

Studio searches are business searches: co-development, art outsourcing, porting, work in a particular engine, a publishing enquiry. Player searches are about a title: what it is, which platforms it is on, whether it is out, how to fix a problem.

When the homepage tries to serve both, the studio looks vague to a partner and the game looks unfinished to a player. Give the studio its own pages that say what you sell and show the work behind it. Give each game a page written for someone who has never seen the trailer.

A publisher with several studios needs the same split one level up: publisher, studio, title. Players do not care about the company structure. They care which page answers what they typed.

## Give each question one home

Two pages can cover the same game and still do different jobs. A title overview helps someone decide whether the game is for them. A troubleshooting guide helps someone who already owns it. Sharing a title name is no reason to merge them.

The reverse also holds. Different phrasings often belong on one page. "What platforms is it on" and "where can I buy it" can both be answered in a single availability section. Splitting them into two pages because the wording differs leaves players comparing two nearly identical answers.

[Google's SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) says logical organisation helps people and search engines understand how pages relate, and that Google can match a page to searches that do not appear on it word for word. So organise around useful answers and let the phrase variations look after themselves.

Before anyone writes copy, note four things for each proposed page: the question it answers, what the visitor should do next, which existing page it overlaps with, and who keeps its facts current. If you cannot fill those in, the page needs a sharper purpose before it needs a draft.

## What each page is responsible for

This is a planning model. It is not drawn from a client site or from search data, and the number of URLs you end up with depends on your own titles.

- The title page answers "what is this game?" Name the game in the heading. Say what it is, which platforms it is on, and whether it is announced, in early access, released or no longer sold. Link to the store or the wishlist. A trailer can sit beside that text. It cannot replace it.
- The franchise hub answers "how do these games relate?" It helps someone who knows only the series name choose which entry to look at. It should tell the games apart, with a link to each, and leave the full descriptions to the title pages.
- Platform and availability information answers "can I play it, and where do I get it?" Start with a section on the title page.
- A release announcement answers "what was announced?" It records an event on a date.
- Support pages answer "how do I fix this now?" A support landing page can route people to individual problems without holding every procedure itself.
- Patch notes answer "what changed in this update?" They keep version-specific detail out of the title page.

If you have one game and nothing to say at series level, skip the franchise hub. An empty hub adds a click and answers nothing. A catalogue you might have one day is no reason to publish the structure now.

Where both a hub and title pages exist, link them in both directions. A player should not have to go back to the studio homepage to find the sequel.

## Keep current facts apart from release history

Announcements belong to a moment. Availability and support have to stay right long after it. If the reveal post is the only place the release date appears, every delay leaves you with a choice between rewriting history and leaving a wrong date live.

So keep the announcement as a record and put the current position on the title page. When a date moves, say so on the title page and add a line to the old post pointing there. Do not edit the announcement until it reads as if it had always carried the new date. Readers should be able to tell the original event from the situation today.

Patches work the same way. The notes say a feature changed. The support guide says how to use the feature now. When a patch changes an instruction, update the guide as well, so nobody has to read the whole update history before following a procedure.

When a game is delisted or its servers close, say so on the same title URL. People keep searching for old games, and if your page is gone the results fill up with resellers and fan sites. If a game will become unplayable after a certain date, publish that before the date.

Decide who maintains each page at the same time as you decide what it answers. The person posting the announcement knows what changed. Someone else usually owns the support pages. A short checklist of the other pages each new fact touches stops the news post being right while the title page is wrong.

## When a new URL is justified

A page earns its own URL when it gives an answer that is useful by itself and can be kept current without editing three other pages. A keyword, a campaign label or a change of wording does not meet that test.

Take platforms. If the facts for each platform differ only in which store the button goes to, one availability section does the job, and a page per platform only gives you more places to update. If there is substantial confirmed detail per platform that players look up separately, a dedicated page makes sense. The title page then carries the short answer and links to the detail.

Language versions are the same decision with a technical condition. If you publish a localised page, it needs its own crawlable URL and correct hreflang. A widget that swaps the text at one address does not give Google a second page to index. Shipping in English only is a perfectly good answer.

For existing pages that overlap, compare their purposes before merging. An announcement and a current overview are different pages even though both mention the release. Two current overviews saying much the same thing are a real candidate for consolidation.

Google does not treat duplicate content as a spam violation, but it does say duplicates can confuse users and waste crawling. Its advice is to redirect the versions you do not want to the one you do, or to use a canonical link element where a redirect is not possible. A canonical tag will not decide what each page should say. That part is yours.

## What to settle before the announce and before launch

The cheapest time to get this right is while the game has a name and a platform list and the site can still change. After the trailer is out and links are circulating, every URL decision costs a redirect.

Before the announce:

- The title URL, in a directory or on a hostname you are willing to keep for years.
- Whether there is a franchise hub.
- Where support will live after day one.
- A stable address for the press kit. Journalists link to it, and a changed slug on launch morning sends embargoed coverage to an error page.
- Which campaign pages are temporary, and where each will redirect when it comes down.

Before launch:

- Store links tested for each region, with a plain-text line on platform and region in case a store widget fails to load.
- The same age rating, platforms and regions on the title page as on the store listings.
- Staging, QA and press-only hosts kept out of the index, and no leftover noindex on the live site.
- A freeze list of titles, URLs and redirects that the web, publishing and legal teams have all seen.

If a publisher runs its own page for the game, agree in the contract who owns which URL and who handles redirects. Without that, two official pages compete for the same name.

If translation is going through a vendor, send them the page titles and descriptions along with the on-page text. A localised page with an English title tag is half translated.

After launch, check Search Console in the first week to confirm the title page is indexed under its own name. Then look at what people search for. The Starter Guide notes that some changes show up within hours and others take months, so check on a schedule instead of waiting. Players will be typing bug names, platform errors and phrases nobody on the marketing team wrote, and those tell you which support pages to add.

## Keeping links when pages change

When a title moves from coming soon to released, update the page at its existing address. That address is the one players have shared and the press has linked to.

When a page is retired, redirect it to the page that replaces its answer. Sending every retired game page to the studio homepage leaves the visitor with no route to the title they came for. Campaign microsites should redirect to the title page once the campaign ends. If the change is bigger, a new domain or a rebuilt site, plan it as a [website migration](/seo-services/website-migration) with every old URL mapped before launch day.

A redirect only looks after the old address. Your own links should point straight at the current page, so check the franchise hub, title pages, news posts and support articles as well as the main menu.

Write link text that says what is at the other end. "Platforms and store links" sets a different expectation from "release notes", and that small difference is how a visitor gets from discovery to buying to support without guessing.

## Check that Google can read what you built

A panel that slides in on an interactive site is not a page Google can send someone to. Every answer that has its own job needs an address that opens it directly.

Google's JavaScript SEO documentation says: "Googlebot queues pages for both crawling and rendering." Google indexes the rendered HTML and finds links there. The question is whether the game's name, the platform list and the store link are in that rendered HTML, which is a separate matter from whether the animation plays in your browser. Title sites often put their text behind a canvas layer, and that is the first thing to test.

Open each URL directly. Confirm that navigation uses real links, that page titles tell the pages apart, and that the answer is in the page as text. The method is the same one we set out in the note on [whether search can read a creative portfolio](/blog/portfolio-rendering-checks). If the trailer is slowing the title page, the note on [video performance](/blog/video-performance-without-losing-design) covers how to test that without losing the footage. If you would like someone else to run the check, it is part of our [technical SEO](/seo-services/technical-seo) work.

Then read the published pages against the plan. A title page that still reads like a launch announcement needs rewriting even if the code is sound.

## Where to start

List your existing title pages and write beside each one the player questions it should answer. Mark the gaps, the answers that appear twice, and the old posts that need a line pointing to current information. Do the same for the studio pages with the questions a publisher or partner would ask.

That list is usually enough to see what to improve, connect or merge before anyone adds a URL. Our page on [gaming SEO](/industries/gaming) sets out how we take this on for studios and publishers. If you have a title in development and the URLs are not yet fixed, [send us the site](/contact) while they can still change.

Meta title: SEO for Game Studios: Which Page Answers Which Search

Meta description: A guide for game studios to which page should answer each search, when a title needs its own URL, what to settle before launch and how to keep links alive.
`,
};
