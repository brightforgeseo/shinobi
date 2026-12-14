import removed from '../redirect-map.js';
// Canonicalise public GET/HEAD requests only. Leave account/auth/API origins intact.
// A removed URL goes straight to its replacement on the canonical host, in one hop.
const canonicalHosts = ['shinobiseo.com', 'www.shinobiseo.com', 'shinobiseo.netlify.app'];
export default function canonical(request, context) {
  const url = new URL(request.url);
  if (!['GET', 'HEAD'].includes(request.method) ||
      /^\/(api|auth|__grok|login)(\/|$)/.test(url.pathname)) return context.next();
  const clean = url.pathname.replace(/\/+$/, '') || '/';
  const path = removed[clean] || clean;
  if (!canonicalHosts.includes(url.hostname)) {
    // Preview deploys and local hosts: keep the host, still honour removed URLs.
    return path === clean ? context.next() : new Response(null, { status: 301, headers: { Location: `${url.origin}${path}${url.search}` } });
  }
  if (url.origin === 'https://shinobiseo.com' && url.pathname === path) return context.next();
  return new Response(null, { status: 301, headers: { Location: `https://shinobiseo.com${path}${url.search}` } });
}
