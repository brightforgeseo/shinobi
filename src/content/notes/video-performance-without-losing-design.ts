import type { FieldNote } from "../types";

export const note: FieldNote = {
  slug: "video-performance-without-losing-design",
  published: "2026-09-11",
  updated: "2026-12-14",
  readingTime: "9 min read",
  related: [
    "portfolio-rendering-checks",
    "seo-for-game-studios",
    "collections-versus-categories",
  ],
  seeAlso: [
    { href: "/industries/film-production", label: "SEO for film and video production companies" },
    { href: "/industries/animation-vfx", label: "SEO for animation and VFX studios" },
    { href: "/seo-services/technical-seo", label: "Technical SEO" },
  ],
  markdown: `# Improving video performance without losing the design

A showreel can be the reason someone hires your studio. Its pacing, colour and detail are the work. So when the reel makes the portfolio slow to open, nobody should be asking whether motion belongs on the page. Ask which parts of the delivery can change without weakening what the visitor sees.

A film that someone chooses to play has different needs from a background loop. A video at the top of a project page has different loading priorities from one further down. Once you separate what the video has to look like from how the browser fetches and plays it, most of the decisions get easier.

The method here is a comparison you can repeat: write down the current media, agree what must stay visually intact, test one change under fixed conditions, then judge the numbers and the picture together. It is guidance on how to test. It does not report results from a client site.

## Agree what the video has to keep

Before touching an export setting, say what the video is for. On an animation portfolio, timing and clean edges may be what proves the quality. On a fashion collection page it may be texture and colour. For a game trailer, the sound and how it sits against the cut can be essential.

Turn that into acceptance criteria a designer and a developer can both apply. "Keep it looking good" will not do. Name the fine detail that must stay visible, the crop that keeps the subject in frame and the transitions that must stay smooth.

Pick reference moments from the footage before you make any alternative files. Include the hard material: a dark gradient, a fast move, fine texture, lettering in the image. If you only review an easy static shot, you will miss damage elsewhere.

The moment before playback counts too. The poster image, the project title beside it and the play control are part of the design. A lighter file is no improvement if the first thing a visitor sees is an awkward crop, or if they cannot tell how to start the film.

## Write down what the page serves today

Record what the page sends to the browser. The filename of the original export tells you very little. Note the video's file size in bytes, its container, codec, pixel dimensions, duration and audio stream. If there are alternative sources, note their order and which one your test browser picks.

Container and codec are separate things. MP4 and WebM are containers. The video inside is compressed with a codec. The file extension does not tell you the compression settings or which version will serve you better.

Then record how the page behaves:

- Whether playback starts by itself or waits for the visitor.
- Whether the video is inside the first screen at the size you are testing.
- Which poster image shows, with its dimensions and file size.
- What the browser requests before playback, during it and after scrolling.
- Whether the player is a native video element or a third-party embed.

The size of the whole file and the amount transferred during the initial load are different measures. A large film that waits for a click may cost the opening view very little. A small loop that starts downloading immediately may cost more.

The browser's network panel shows the difference. Look at the video, poster and player requests together. A hosted player can bring its own JavaScript and other files, so recompressing the film may leave the main problem untouched.

## Set up a test you can repeat

[web.dev's explanation of lab and field data](https://web.dev/articles/lab-and-field-data-differences) starts from this definition: "Lab data is determined by loading a web page in a controlled environment with a predefined set of network and device conditions."

For a before-and-after comparison, write those conditions down and hold them still: the page URL, browser, viewport, device or emulation settings, network settings and cache state. Record which version of the page you tested, so that a later template edit does not quietly become part of the experiment.

Start with an empty cache, which shows loading with nothing stored. If repeat visits matter for your portfolio or catalogue, test a returning visit as a separate run. Never compare a cached candidate with an uncached baseline.

Run the baseline and the candidate several times under the same conditions. If one run looks unusually good, find out why before you quote it. Keep other changes to scripts, fonts and images out of the comparison where you can, because they affect the same few seconds.

Record more than a headline score. Identify the Largest Contentful Paint (LCP) element, note when the relevant requests begin and watch for the point where the page becomes usable. Then follow a fixed sequence: start playback, scroll to later media, use the project navigation and open the enquiry page.

A load test cannot tell you whether a deferred player shifts the layout when it wakes up, or whether navigation stays responsive while footage plays. Those belong in the comparison even when the first score looks fine.

## Decide what loads first

The first decision is about placement and purpose. Compression comes later.

For a film near the top of the page that the visitor starts themselves, a well-chosen poster can carry the page until the video is needed. The video element's preload attribute can ask the browser to fetch nothing, or only metadata, before playback. Browsers treat that attribute as a hint, so check the real requests in the browsers and devices you care about.

The poster may itself be the LCP element. Where your testing confirms that, it is worth comparing a run with the poster given higher loading priority. Do not prioritise every poster. An image that is not needed for the first screen will compete with files that are.

An autoplaying hero is a different case. If immediate motion is part of the agreed design, look at how soon the poster or first frame appears and how the handover into playback looks. A poster that flashes and is then replaced by a visibly different opening frame makes the page feel careless, whatever the measurement says.

For footage below the first screen, consider holding back the download until the visitor scrolls near it. [web.dev's video performance guidance](https://web.dev/learn/performance/video-performance) explains that autoplaying video can begin downloading even when it is off-screen. Being further down the page does not make a video lazy-loaded.

Whichever way you defer it, test the scroll into the video. A lighter opening view is no gain if the wait has only moved further down the page.

## Change the encoding and check the picture

Once the loading priorities are clear, prepare one candidate export that addresses one issue. If you change dimensions, compression, codec and playback behaviour all at once, you will not know which change helped and which did the damage.

Compare the encoded dimensions with the size the footage is shown at. A small preview and a full-width project presentation may justify different files. Judge that on the real layout and the screens you are targeting. The source resolution may be more than you need, and a smaller export may still be too soft.

Review compression by eye. Look at the agreed reference moments at their displayed size, then watch the whole sequence through. A still frame can show lost texture or damaged lettering. Only playback shows whether motion and transitions hold up.

Check the audio stream on its own. Muting playback does not remove audio data from the file. If a decorative loop needs no sound, stripping the audio stream makes the file smaller, even when that stream is silent. Keep the audio where it serves the work, as in a trailer cut to dialogue or music.

A newer codec is not automatically the better choice. Compare the resulting file, playback support and picture quality on the devices you intend to serve. Where you supply several sources, their order affects which one the browser takes. Confirm which file is used. It may not be the smallest.

Accept a candidate only when both reviews agree. A file that transfers fewer bytes but loses essential texture has failed. A file that looks right still needs the page-level measurement to show it solved the loading problem.

## Test the player and the page around it

Third-party hosting takes care of delivery, but the embedded player has a cost of its own. If your testing shows player files loading before anyone presses play, try a poster-based placeholder that loads the embed on click.

That changes the start of the viewing experience, so check it. The placeholder should clearly offer playback, work with keyboard and touch, and not leave the visitor waiting too long after they press it. Otherwise the page opens faster and the person who came to watch the reel gets a worse time.

Keep the space for the media fixed through poster, player loading and playback so nothing jumps. Check the mobile crop and where the controls fall, especially when project text or navigation sits close to the video.

The rest of the page still has work to do. A visitor should be able to tell what the project is, what the studio contributed and where to go next without relying on the film to explain it. That text is also what search engines read, which is the subject of our note on [whether search can read a creative portfolio](/blog/portfolio-rendering-checks).

Slow pages have more than one possible cause. When you cannot yet tell whether the trouble is the export, the player scripts or a shared template, that diagnosis is part of our [technical SEO](/seo-services/technical-seo) work.

## Use field data to set priorities

Lab tests isolate causes. Field data describes what real visitors experienced across their own devices, networks and habits. The two can differ and both be right.

Even the LCP element can change with screen size. A large display may show the hero video at once, while a phone gives most of its first screen to text. Real visitors may also arrive with files cached, or interact at a different point in the load.

Where you have field data, use it to choose which problems to work on. Use controlled tests to investigate those problems and compare fixes. A better lab result does not prove the same improvement for your whole audience.

Without field data, keep the claim narrow: the candidate performed differently under the recorded conditions. That is enough to make a technical decision. It is not a measured improvement for real users.

## What to bring to a developer

Collect the affected project URLs, the media inventory, the baseline conditions and the visual acceptance criteria. With those four things the job has a defined scope and a way to check it, and nobody needs to reach for a rebuild.

We do this as part of [development work](/development) on visual sites, and we can also advise and test while your own developer makes the change. Studios whose sites are built around film will find more on our page for [film and video production companies](/industries/film-production). If you would like us to look at a page, [send the URL](/contact) and tell us which video matters most.

Meta title: Improving Video Performance Without Losing the Design

Meta description: How to test video loading, encoding and playback on a portfolio or project page with repeatable checks, while keeping the detail the footage depends on.
`,
};
