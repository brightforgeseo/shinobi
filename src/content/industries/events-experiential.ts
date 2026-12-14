import type { IndustryPage } from "../types";

export const page: IndustryPage = {
  slug: "events-experiential",
  title: "Event SEO for Festivals, Venues and Live Shows | Shinobi",
  description:
    "Event SEO for festivals, venues and experiential producers: edition URLs, line-up and ticket pages, Event structured data, and what to do once the date passes.",
  h1: "EVENT SEO",
  h1Red: "FOR FESTIVALS AND VENUES.",
  slogan: "THE DATE PASSES. THE VALUE SHOULD NOT.",
  intro:
    "An event site has a problem most websites never meet: its most important page goes out of date on a known day. Search for the event by name and the ticketing platform or a listings site often sits above the organiser. We plan the URLs, dates and practical pages so your own site is the result people land on, this year and next.",
  sections: [
    {
      kind: "prose",
      kicker: "The yearly reset",
      heading: "Every edition starts from nothing unless the URL survives",
      paragraphs: [
        "Most festival sites are rebuilt around the next date. The homepage changes, last year's line-up is deleted and any link a newspaper or blog made to the old page now points at a 404. Whatever standing that page had with Google goes with it.",
        "There are two workable patterns. One keeps a permanent address for the event, such as /festival, which always shows the current edition, and moves each finished year to an archive address like /festival/2026. The other gives every edition its own dated URL from the start and keeps a permanent hub that links to all of them. Either works. Publishing each year at a new address with nothing joining them does not, and nor does overwriting the only page you have.",
        "We pick the pattern with you before the announcement goes out, because the address in the press release is the one people will link to.",
      ],
      aside: {
        title: "If the site is being rebuilt for the next edition",
        text: "Map the old addresses to the new ones before launch. Our [website migration](/seo-services/website-migration) work covers the redirect list and the checks after go-live.",
      },
    },
    {
      kind: "table",
      kicker: "Who ranks for your event",
      heading: "The pages that outrank organisers, and what your own page needs",
      intro:
        "Ticket sellers and listings sites are large, fast and full of structured dates. You will not remove them from the results, and you need most of them. The aim is for your page to be the fullest answer, so it takes the top place for the event's own name.",
      columns: ["Search", "What usually shows", "What your page needs"],
      rows: [
        [
          "The event name",
          "Your ticketing partner's listing, social profiles, last year's news coverage",
          "One clear page for the current edition with the date, place and ticket link in text, plus Event structured data",
        ],
        [
          "Event name plus tickets",
          "The ticket seller and resale sites",
          "A ticket page on your domain that states prices, release dates and the official seller, and says plainly when it is sold out",
        ],
        [
          "Event name plus line-up",
          "Music press and fan sites",
          "The line-up as text and links on the page. A poster image on its own cannot be read by search",
        ],
        [
          "Things to do in a city, on a date",
          "Listings sites and Google's own events panel",
          "Correct structured data, and accurate entries on the listings sites that feed that panel",
        ],
        [
          "How to get there, parking, access",
          "Forum threads and old social posts",
          "A travel and access page that stays up all year and is updated, not replaced",
        ],
      ],
    },
    {
      kind: "points",
      kicker: "Dates and data",
      heading: "What Event structured data has to say",
      intro:
        "Google can show events with their date and venue directly in results, and it reads that from structured data on the page. The markup has to match what a visitor sees.",
      items: [
        {
          name: "One event, one URL",
          text: "Google asks for each event to have its own address. A what's-on page listing twenty shows is a list. Each show still needs a page of its own.",
        },
        {
          name: "Start date, end date, place",
          text: "The start date with its time zone, the end date for a multi-day event, and the venue's name and full address. For an online event, the URL where it happens.",
        },
        {
          name: "Status",
          text: "Events are postponed, rescheduled and cancelled. The markup has a status field for each of those. Change it on the day you tell ticket holders, and keep the page live.",
        },
        {
          name: "Tickets",
          text: "Price, currency, the date sales open and whether tickets are still available. A sold-out event marked as on sale is the kind of mismatch Google's guidelines warn against.",
        },
      ],
    },
    {
      kind: "steps",
      kicker: "Before, during, after",
      heading: "A calendar for the event page",
      items: [
        {
          name: "Announcement",
          text: "Publish the edition page with the confirmed date and place before the first press release, so coverage links to a page that will still exist next year.",
        },
        {
          name: "Line-up and on-sale",
          text: "Add each artist, speaker or exhibitor as text. For a large programme, give acts their own pages and link them from the schedule. Update the ticket details the hour sales open.",
        },
        {
          name: "The weeks before",
          text: "Searches shift to times, travel, what you can bring and accessibility. Put those answers on the site first and link to them from social, in that order.",
        },
        {
          name: "Sold out",
          text: "Say so on the page and in the markup. Leave the page up. People still search for the event and need the official word on resale and waiting lists.",
        },
        {
          name: "After the date",
          text: "Move the edition to its archive address or mark it as past. Keep the line-up, add photographs or a short account, and link to the next edition as soon as it has a date.",
        },
      ],
    },
    {
      kind: "cards",
      kicker: "Different kinds of live business",
      heading: "Venues, festivals and experiential producers are three separate jobs",
      items: [
        {
          name: "Venues and clubs",
          text: "A what's-on page changes weekly, so individual show pages do the ranking. The venue itself needs permanent pages for hire, capacity, access and location, and an accurate Google Business Profile for the door people arrive at.",
        },
        {
          name: "Festivals and fairs",
          text: "The edition structure above, plus pages for exhibitors or artists that carry over between years where the same names return.",
        },
        {
          name: "Experiential and event production",
          text: "Your buyer is a brand or an agency looking for someone to build an installation or run a launch. That is a portfolio problem: project pages with words on them, by format and by type of client. Start with the [portfolio rendering check](/blog/portfolio-rendering-checks).",
        },
        {
          name: "Promoters with many dates",
          text: "Tour and series pages that link to every date, with each date on its own URL. Heavy trailer video on those pages needs handling so it does not slow them down, which we cover in [video performance](/blog/video-performance-without-losing-design).",
        },
      ],
    },
  ],
  relatedNotes: ["portfolio-rendering-checks", "video-performance-without-losing-design"],
  relatedServices: ["technical-seo", "website-migration", "seo-audits"],
  cta: "When is the next edition? Tell us the date and we will work back from the announcement.",
};
