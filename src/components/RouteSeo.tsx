import { useRouterState } from "@tanstack/react-router";
import { pageGraph, seoPolicy, cleanPath, type ArticleMeta } from "@/lib/technical-seo";
import { faqs as homeFaqs } from "@/lib/site-data";
import { publicRoutes } from "@/lib/public-routes";
import { visibleServiceFaqs } from "@/lib/service-pages";
export function RouteSeo() {
  const { pathname, matches } = useRouterState({ select: state => ({ pathname: state.location.pathname, matches: state.matches }) });
  const policy = seoPolicy(pathname, publicRoutes);
  const meta = matches.flatMap(match => match.meta || []);
  const title = [...meta].reverse().find(item => item && "title" in item)?.title || "Shinobi";
  const description = [...meta].reverse().find(item => item && "name" in item && item.name === "description");
  const content = description && "content" in description ? description.content || "" : "";
  const article = /^\/blog\/[^/]+\/?$/.test(pathname);
  const data = matches.at(-1)?.loaderData as { faqs?: { q: string; a: string }[]; article?: { title: string }; articleMeta?: ArticleMeta } | undefined;
  const path = cleanPath(pathname);
  // FAQ schema only where the same questions and answers are visible on the page:
  // the home page and the service pages. Industry pages publish none.
  const faqs = path === "/" ? homeFaqs : path.startsWith("/seo-services/") && data?.faqs ? visibleServiceFaqs({ faqs: data.faqs }) : [];
  const schemaTitle = data?.article?.title || title;
  return <>
    <meta name="robots" content={policy.robots} />
    {policy.canonical && <><link rel="canonical" href={policy.canonical} /><meta property="og:url" content={policy.canonical} /></>}
    <meta property="og:type" content={article ? "article" : "website"} />
    <meta property="og:title" content={title} /><meta name="twitter:title" content={title} />
    <meta property="og:description" content={content} /><meta name="twitter:description" content={content} />
    {article && data?.articleMeta && <><meta property="article:published_time" content={data.articleMeta.published} /><meta property="article:modified_time" content={data.articleMeta.updated} /></>}
    {policy.canonical && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageGraph(path, schemaTitle, content, faqs, article ? data?.articleMeta : undefined)).replace(/</g, "\\u003c") }} />}
  </>;
}
