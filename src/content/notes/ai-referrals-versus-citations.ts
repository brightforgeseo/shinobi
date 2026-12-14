import type { FieldNote } from "../types";

export const note: FieldNote = {
  slug: "ai-referrals-versus-citations",
  published: "2026-09-11",
  updated: "2026-12-14",
  readingTime: "9 min read",
  related: [
    "portfolio-rendering-checks",
    "seo-for-game-studios",
    "collections-versus-categories",
  ],
  seeAlso: [
    { href: "/seo-services/ai-search", label: "AI search optimisation" },
    { href: "/seo-services/seo-audits", label: "SEO audits for creative sites" },
    { href: "/industries/creative-agencies", label: "SEO for creative agencies and studios" },
  ],
  markdown: `# AI referrals are not citation share

An AI answer can cite your studio and send nobody to your portfolio. A visitor can arrive from an AI platform without your analytics ever learning what they asked. And neither fact tells you whether anyone sent a project brief worth having.

These are three separate measurements. Citation monitoring asks whether your pages appear in a defined sample of answers. Referral reporting asks which recorded sessions came from a source you can identify. Enquiry reporting asks whether visitors went on to do something commercially useful.

Rolling them into one "AI visibility" score hides the differences that should decide where you spend next. For a creative business, being cited in a broad definition is a long way from helping a buyer shortlist a production partner. A report has to keep that distinction before it can guide any work on your pages.

## Define what you are counting

An AI referral session is a recorded website session attributed to a source you have classed as an AI platform. What it means depends on the analytics dimensions and the classification rules you use. It counts recorded arrivals at your site. It does not count the occasions an AI answer mentioned you.

A citation observation is a record that a source appeared in an answer you inspected. Decide what qualifies before you start collecting. A linked portfolio page, an unlinked studio name and a link to a third-party directory are three different things. If you are measuring citations to your own site, a directory's description of your studio should not slip into the count.

Citation share needs a stated denominator, and there are two obvious candidates. One is your site's qualifying citations as a share of all qualifying citations across the sampled answers, which describes your presence among cited sources. The other is the proportion of inspected answers that cite your site at all, which describes how widely you appear across the sample. Give them different names.

An enquiry belongs in its own record. Say whether you mean a completed contact form, a request for availability or a qualified brief that matches your services. A click on a contact button is weaker than a submitted form, and a submitted form may still be a project you would turn down. The definition keeps attention on the work you want and away from the easiest event to count.

## Keep referral reporting at session scope

Google Analytics reports traffic sources at user, session and event scope. For a report about arriving sessions, use the session-scoped source throughout. First-user source describes how the user was first acquired. Event-scoped attribution answers another question again. Mix the scopes and two figures that look comparable will describe different parts of a visitor's history.

The [Google Analytics traffic-source documentation](https://support.google.com/analytics/answer/11242841?hl=en) states: "Each session is associated with only one campaign or traffic source". It also explains that new campaign or traffic-source values collected during an existing session do not replace that session's source, although they can be associated with events.

So a session-source report is a partial record of what someone consulted. A prospective client may research a studio, look through projects and come back days later before getting in touch. The source assigned to one session cannot explain that whole decision.

For a referral report you can repeat, record the date range, the session source and medium, the landing page and the exact source values in your AI grouping. Keep the grouping where others can inspect it. If you add a source later, note the change or reprocess the comparison period under the same rule. Otherwise part of any increase is just a wider definition.

Landing pages make the numbers more useful. Sessions that reach a description of your production services raise different questions from sessions that reach a journal article or an old release announcement. Check that each landing page gives the visitor a sensible route to the relevant portfolio, collection or enquiry page. Source totals cannot show that.

## Missing referrers leave a gap you should state

Analytics depends on the campaign and source information it manages to collect. Google documents that a session can be processed as direct traffic when referral information is unavailable, or when the referring source or search term has been set to be ignored.

That makes identifiable AI referrals an undercount of visits influenced by AI. It does not license relabelling direct traffic as hidden AI traffic. Without identifying evidence the origin is unknown, and assigning those sessions to AI replaces a gap in measurement with a claim nobody can support.

Put the limitation next to the figure: this report covers sessions attributed to the sources in our defined grouping. A decision maker then knows what is included and can still use the number.

Google Search needs a note of its own. [Google's AI search guidance](https://developers.google.com/search/docs/appearance/ai-features) says that sites appearing in AI Overviews and AI Mode are included in overall Search Console traffic, in the Performance report's "Web" search type. A total from that report therefore covers ordinary search results as well as AI features. Do not present it as an AI referral figure.

That describes one report. Other tools may offer dedicated AI reporting. When you evaluate one, look at its definition, coverage and collection method. A dashboard label does not tell you what its figures represent.

## Build a citation sample you can repeat

Citation monitoring earns its keep when you can explain why the questions were chosen and run them again under the same conditions. What follows is a method we propose. It is not a study we have run.

Start with a fixed set of questions tied to decisions your buyers make. For a production studio those might concern whether a service fits, relevant project experience or a location requirement. Keep broad research questions apart from supplier-selection questions. Otherwise frequent appearances in introductory answers will mask your absence from the questions closest to an enquiry.

Do not pick only questions where you already appear. That gives you a flattering set of examples and no baseline. Give each question a fixed identifier and keep its exact wording. Keep branded questions separate from unbranded ones, because asking about a named studio tests something different from asking which studio might suit a project.

For each observation, record:

- The exact question and its identifier.
- The platform, feature or mode, and any model information shown.
- The date, time, location setting and login state.
- Whether it was a fresh conversation or carried earlier context.
- The answer and the qualifying source links.
- Whether your site appeared, which page appeared and how the citation was used.
- Any access error, incomplete response or other failure.

Those details are what make a later comparison readable. If the platform or the settings change, mark the break. Google notes that AI Overviews and AI Mode can use different models and techniques and that their responses and links vary. Pool them without labels and you hide a difference that may matter.

Keep enough of each answer to see what role the citation played. A project page used to support a statement about your work is one thing. A homepage dropped into a list with no explanation is another. Both may count under your rule, and the surrounding text shows whether your services are being described accurately.

## Publish the denominator and the failures

Set the counting rules before you look at results. If you count source links, decide whether repeated links to one domain within an answer count separately. If you count answers that include your site, count each answer once however many of your pages it links to.

For citation share among sources, the denominator is every qualifying citation in the sample. For answer coverage, it is every successfully inspected answer under the chosen rule. Report the scope of the sample beside either figure. Neither one is your share of every answer a platform gives to every user.

Failures have to stay visible. A request that never completed is a different outcome from an answer with no citation. An answer that completed and contained no qualifying sources is different again. Keep the categories apart so that collection problems do not read as lost visibility.

For Google AI Overviews, also separate a search where no Overview appeared from an Overview that appeared and did not cite you. Google says Overviews often do not trigger. Whether those searches belong in a given denominator depends on the question you are asking, but the rule must be written down and held steady between comparisons.

Decide in advance how to treat retries and repeat runs. Retrying until your page shows up biases the sample. If repeat observations are part of the method, apply them every time and keep the differing outcomes. You can change the sample later, but that starts a new comparison unless a common subset carries over.

## Read the measures side by side

Citation observations, referrals and enquiries can share a report. They should not be drawn as stages of one funnel.

A sampled answer is no measure of how many people saw that answer. Your analytics sessions rarely identify the exact answer that came before them. Dividing referrals by sampled citations gives a number that looks like a click-through rate and is not one, because the two figures describe different populations.

Use each measure to choose what to investigate.

If citations rise while recorded referrals stay flat, look at the questions and the cited pages before commissioning more content. Are those answers about buyer decisions, or about things people can settle without visiting anyone's site? The pattern tells you where to look. It does not tell you why people did not click.

If identifiable referrals reach your portfolio and enquiries stay weak, look at the landing page and the route to an enquiry. Can a visitor tell what your role was on each project, what service you provide and how to discuss a commission? A portfolio can prove visual quality and still leave those questions open. A related check, on what the page delivers as text, is in [Can search read your creative portfolio?](/blog/portfolio-rendering-checks)

If enquiries rise, keep the recorded attribution and the client's own account as separate records. A prospect saying they found you through an AI answer is useful evidence. It is no reason to overwrite an unrelated session source. Holding both gives you more context and overstates neither.

## Choose the work the evidence points to

A citation gap is a reason to inspect the pages that ought to answer the sampled questions. It is not an automatic order for more articles. Our [AI search optimisation](/seo-services/ai-search) work looks at technical access, how clearly the site says who you are, whether pages give useful answers, visible proof and which competitors are being cited. For a creative studio that often comes down to stating who delivered a project, which service it demonstrates and why the page helps a buyer compare.

When the trouble runs across discovery, landing pages and enquiries, an [SEO audit](/seo-services/seo-audits) is the better place to start. It ties crawlability, content, internal links and enquiry routes into one ordered list, which is what you need when you cannot yet tell whether the obstacle is access, thin service detail or an unclear next step.

For a review, [bring us](/contact) your source-grouping rules, the sampled questions, the landing pages that matter most and your definition of an enquiry. That gives us something concrete to examine: whether buyers can find your work, understand it and act on it. A higher citation count is not the result we would be aiming for. More on how this applies to agencies and studios is on our page for [creative agencies](/industries/creative-agencies).

Meta title: AI Referrals Are Not Citation Share: What to Measure

Meta description: AI referral sessions, sampled citations and enquiries are three separate measures. How to define each one, repeat the checks and decide what work comes next.
`,
};
