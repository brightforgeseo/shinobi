import type { IndustryPage } from "../types";

export const page: IndustryPage = {
  slug: "fashion-lifestyle",
  title: "Fashion SEO for Independent Labels and Brands | Shinobi",
  description:
    "Fashion SEO for independent labels, jewellery and design-led brands. Categories, drops, sold-out products and Shopify filter URLs put in order, in your voice.",
  h1: "FASHION SEO",
  h1Red: "FOR INDEPENDENT LABELS AND BRANDS.",
  slogan: "DESIRE FIRST. DISCOVERY BUILT IN.",
  intro:
    "People who already know a label search for its name. Everyone else searches for the thing: a linen shirt, a signet ring, a waxed canvas tote. A fashion site built around campaigns and drops tends to do well on the first kind of search and barely appear for the second, because the words a shopper types are in the lookbook and the Instagram caption and nowhere on a page that can be bought from.",
  sections: [
    {
      kind: "prose",
      kicker: "Two kinds of search",
      heading: "Your brand name is the easy part",
      paragraphs: [
        "Ranking for your own name mostly takes care of itself, and it measures how well the marketing is working more than the site. The growth is in product-type searches, where you compete with marketplaces and high-street retailers that have a category page for everything.",
        "A small label will not beat them on breadth. It can win on the specific searches they handle badly: a material, a cut, a size range, a use. \"Wide-fit leather loafers\" or \"recycled silver hoop earrings\" are searches where a focused category page with real product detail is a fair match for a department store's filter result.",
        "None of this requires writing like a marketplace. The title and heading name the product the way a shopper would. The rest of the page can sound like you.",
      ],
    },
    {
      kind: "compare",
      kicker: "Structure",
      heading: "Categories stay. Collections come and go.",
      intro:
        "Shoppers use both, and each needs a page only when it does a different job. We go through the reasoning in [seasonal collections or evergreen categories](/blog/collections-versus-categories).",
      left: {
        title: "Permanent categories",
        items: [
          "Answer a need that does not expire: jackets, rings, bags, lighting.",
          "Keep the same URL for years, so links and ranking build up on it.",
          "Carry a short introduction written for that category, and link to the size guide and care pages.",
          "Are where a sold-out seasonal piece should send people next.",
        ],
      },
      right: {
        title: "Seasonal collections and drops",
        items: [
          "Answer an invitation: this release, this collaboration, this colour story.",
          "Get searched by name for a few weeks, then hardly at all.",
          "Need a plan for the day stock runs out: keep as an archive page that still explains the work, or redirect to the nearest category.",
          "Should not list the same products under the same copy as a category. If two pages are identical, one of them is noise.",
        ],
      },
    },
    {
      kind: "table",
      kicker: "Shopify and similar platforms",
      heading: "Where the duplicate URLs come from",
      intro:
        "Most independent labels run on Shopify. It handles a good deal correctly out of the box, and it also produces several addresses for the same product. These are the ones we check first. Our [ecommerce SEO](/seo-services/ecommerce-seo) page covers the wider catalogue work.",
      columns: ["Source", "What happens", "What we do"],
      rows: [
        [
          "Products inside collections",
          "The same product can be reached at /products/name and at /collections/x/products/name. Shopify points the second at the first with a canonical tag, but many themes still link to the longer one.",
          "Change the theme's product links to the short address so internal links and the canonical agree.",
        ],
        [
          "Variants",
          "Each colour or size adds ?variant= to the address. All of them share one page.",
          "Decide whether a colour deserves its own product, which is worth it only when people search for that colour by name.",
        ],
        [
          "Filters and tags",
          "Filtering a collection by size, colour or tag creates more URLs, in combinations nobody planned.",
          "Leave open only the filtered pages that match a real search and have stock behind them. Keep the rest out of the index.",
        ],
        [
          "Sold-out and discontinued products",
          "The page is deleted, or stays live with no way forward.",
          "If the piece returns, keep the page and say when. If it will not, redirect to its closest replacement or its category.",
        ],
      ],
    },
    {
      kind: "points",
      kicker: "Product pages",
      heading: "Put the facts where they can be read",
      items: [
        {
          name: "Your own description",
          text: "Copy supplied by a manufacturer or wholesaler appears on every other shop stocking the piece. Google has no reason to prefer your copy of it. Even three sentences of your own change that.",
        },
        {
          name: "Material, fit and size in text",
          text: "Fabric weight, measurements, how it fits and what it is for, written out. Details behind a hotspot on an image or inside a size-chart picture are lost to search and to anyone using a screen reader.",
        },
        {
          name: "Lookbooks as pages",
          text: "A lookbook published as a PDF or a run of images has no words and no links. Build it as a page where every look links to the products in it.",
        },
        {
          name: "Size guides, shipping and returns",
          text: "These are the pages people read before deciding, and they are searched for directly. Write them in sentences and link them from every product.",
        },
        {
          name: "Product structured data",
          text: "Price, availability and reviews in the markup, matching the page. This is what lets Google show price and stock in the result. Preorder and made-to-order pieces should be marked as such, with the real dispatch date on the page.",
        },
      ],
    },
    {
      kind: "prose",
      kicker: "Selling abroad",
      heading: "Shipping overseas without inventing shops",
      paragraphs: [
        "Plenty of independent labels sell to buyers in other countries from one studio. Say where orders leave from, where you deliver and what duties a buyer should expect. That page gets read, and it answers searches such as the brand name plus a country.",
        "A Google Business Profile is for a shop or showroom a customer can walk into. An online-only label should not create one, and a weekend market stall is an event, not a branch. Our own team is in Quezon City and works with brands in several countries, so a client being far away is normal for us.",
      ],
    },
  ],
  relatedNotes: ["collections-versus-categories", "video-performance-without-losing-design"],
  relatedServices: ["ecommerce-seo", "technical-seo", "website-migration"],
  cta: "Before the next drop, find out which category, product and collection pages need fixing. Send us the shop.",
};
