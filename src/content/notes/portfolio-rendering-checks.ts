import type { FieldNote } from "../types";

export const note: FieldNote = {
  slug: "portfolio-rendering-checks",
  published: "2026-09-11",
  updated: "2026-12-14",
  readingTime: "8 min read",
  related: [
    "video-performance-without-losing-design",
    "seo-for-game-studios",
    "ai-referrals-versus-citations",
  ],
  seeAlso: [
    { href: "/seo-services/technical-seo", label: "Technical SEO" },
    { href: "/industries/animation-vfx", label: "SEO for animation and VFX studios" },
    { href: "/industries/creative-agencies", label: "SEO for creative agencies and studios" },
  ],
  markdown: `# Can search read your creative portfolio?

A portfolio can look finished in your browser and still leave one thing unknown. Does a search engine receive the project description, or only the scripts that will eventually draw it? It cuts the other way as well. A cinematic site may already deliver its text and links before any animation starts. You cannot tell which by looking at it.

Search can read a JavaScript portfolio. Whether it reads yours depends on three things: what the server sends, what exists after the scripts have run, and what Google's own tools report. Before anyone cuts the motion or quotes for a rebuild, compare those three for one project that matters.

The check needs a browser and Search Console, nothing more. It tells you whether a crawler reaches a page that names the project, says what you did on it and links to the service it demonstrates.

## Pick one project and two things to follow

Choose a published project you would like a commissioner or collaborator to find, and use its own URL. The homepage can introduce the studio perfectly well while the project template fails to deliver the detail that makes one job relevant to the next client.

From that page, pick one distinctive sentence in the project description. A sentence about what your team did is better than a line about creative ambition. Then pick one useful link, for example to the related capability page or to a similar project.

That sentence and that link are your reference points for the whole check. Following the same two things stops you from counting the studio navigation in the first response as proof that the project itself is readable.

If the project has no description, stop here. A rendering fix cannot supply words that were never written. A reel shows the finished piece but does not say whether your part was direction, editing, grade or sound. Write that down for the person judging whether to hire you, then come back.

## The response and the rendered page are different documents

The response HTML is what the server sends when a browser or crawler asks for the URL. It may already hold the project heading, description and links. Or it may hold a thin shell and a set of scripts that have to run before the project appears.

The rendered DOM is the browser's working copy of the page after those scripts have run. Scripts can add text, swap headings, generate links and pull project data in. What you see on screen is that later state.

[Google's JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) states: "Googlebot queues pages for both crawling and rendering." Google parses the response for links, renders the page, parses the rendered HTML for links again and indexes from the rendered HTML. Rendering is a normal part of how it processes a page.

Two expensive mistakes follow from mixing the documents up. Text missing from the first response does not prove Google cannot see it. Text showing in your browser does not prove Google received and rendered the same thing. You have to look at each stage.

## Look for the project in the first response

Open the project URL directly. In the browser's developer tools, go to the Network panel, find the main document request and open its response. Make sure it is the document for the project and not a script, an image or a data request.

Search the response for your sentence. If it is there, look at where. It might sit in the page as a paragraph under the project heading. It might only exist inside a block of script data waiting to be turned into content. Those are different results, so write down which one you have.

Then find your link. A link a crawler can follow is an anchor element with an href attribute holding the destination. A project card that looks like a link may be a click handler with no href at all. It works when you click it, and that tells you nothing about how a crawler finds the page behind it.

Record what is present: the description as page content, the link and its destination, and anything missing. Resist summarising the result as "a JavaScript site" or "an HTML site". Plenty of portfolios return full HTML and still use heavy JavaScript for transitions, filters and playback.

If both reference points are in the response, a large part of the question is answered. Nobody should recommend server rendering just because the site moves. Carry on and check that rendering keeps the content, and that Google can reach the page.

## See what rendering adds or takes away

Switch to the Elements panel, which shows the rendered document. Find the sentence and the link again, and compare the wording and the destination with what was in the response.

If the sentence was missing from the response but is in the DOM, JavaScript supplied it. That is a dependency to look into. If the sentence was in the response and has gone or changed after rendering, that matters just as much, because Google indexes the rendered version.

Note the steps it took to reveal the work. Did the description appear on a direct visit, or only after you clicked a thumbnail, opened an overlay or scrolled through a sequence? Content that needs an interaction was reached by your browsing session. It did not arrive with the page.

Open your chosen link's destination directly too. A project that only loads when you enter through the portfolio grid is a different problem from one that loads at its own address.

Turning JavaScript off gives a quick view of what the page holds without it. It does not show you what Googlebot sees, because Google runs JavaScript. Use it to understand the dependency, then go to Google's own evidence.

## Compare with what Google reports

In Search Console, run the URL Inspection tool on the same project URL. Where the rendered HTML is available, search it for your sentence and your link destination.

Keep the indexed result and the live test apart. The indexed result is Google's record from the last time it crawled the page. The live test fetches the page now. If the template has changed since the last crawl, the two can disagree without anything being broken. Note which one you are reading.

The screenshot shows whether the page rendered recognisably. The HTML answers the precise question, which is whether the description and the link are in the rendered document. A familiar poster frame and a logo do not show that the text arrived.

If your browser has the description and Google's rendered HTML does not, look at the resources needed to produce it. Google's guidance says it will not render JavaScript from blocked files or on blocked pages. Check robots.txt and the scripts or data requests the description depends on before anyone rewrites the copy.

If you also have a crawl export, find out whether that crawler ran JavaScript. A crawl with rendering and a crawl without it answer different questions, and neither is "what Google sees". They help you locate the stage where the content appears. Search Console is the evidence specific to Google.

## Match the fix to what is missing

The comparison should end in a specific decision. "Make the site more SEO-friendly" is not one.

The sentence and link are present in the response, the DOM and Google's rendered HTML. Rendering is not your problem. If the project still does not show up in search, look at indexing controls, the canonical tag, how many internal links point to the page and whether the page says enough to be useful. A rebuild would fix nothing here.

The content appears only after JavaScript runs, and Google receives it. Decide whether you are comfortable with core project information depending on that. Google recommends server-side rendering or pre-rendering and notes that not every bot runs JavaScript. Putting the core text and links in the response removes the dependency and leaves the interactive presentation alone.

Google is missing content your browser shows. Name the missing element and the stage where it drops out. A useful brief for a developer lists the affected project URLs, the text or links that are missing and how the fix will be checked. This is the core of our [technical SEO](/seo-services/technical-seo) work, and we can write those instructions for your developer or make the change ourselves.

The page has no real description in any version. That is a writing job. Explain the project, your role and the craft involved. Delivering a bare title and a reel more reliably still leaves a commissioner guessing what they could hire you for.

## Keep the motion and strengthen the page under it

A portfolio does not have to turn into a plain directory to give search engines something to read. The project title, description, credits and links can sit in the page as ordinary HTML, with the transitions and playback layered on top.

People arriving from search need the same thing. Someone who lands on a project page has not seen your homepage or your showreel. Give them enough to understand the commission and your part in it, then a link to the relevant capability page or to an enquiry form.

Where the check points to a template change, that is usually all it is. A missing paragraph or an unreliable project link rarely justifies rebuilding the whole site. Our [development work](/development) covers server-rendered content where it is needed, and we are just as happy to give direction and check the result while your own developer does the build. If the film itself is what slows the page, the note on [video performance](/blog/video-performance-without-losing-design) deals with that separately.

After any fix, run the comparison again with the same sentence and the same link. Then repeat it on other projects that use the template, especially ones with different media or layouts. One passing project tells you about that page only.

If the versions disagree and you would like a second opinion, [send us](/contact) the project URL, the missing sentence or link, and the inspection result. That is enough for us to say whether the job is a content fix, an access fix or a template change. Studios whose work is mostly film and motion will find the wider picture on our page for [animation and VFX studios](/industries/animation-vfx).

Meta title: Can Search Read Your Creative Portfolio? A Simple Check

Meta description: Follow one project sentence and one link from the server response to the rendered page to Google's own tools, and find out what search can read in a portfolio.
`,
};
