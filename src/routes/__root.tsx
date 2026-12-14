import {
  createRootRoute,
  HeadContent,
  Outlet,
  redirect,
  Scripts,
} from "@tanstack/react-router";
import { redirectFor } from "@/lib/redirects";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Toaster } from "sonner";
import { RouteSeo } from "@/components/RouteSeo";
import appCss from "../styles.css?url";

const APP_NAME = "Shinobi | SEO for Games, Film, Music and the Arts";
const OG_IMAGE = "https://shinobiseo.com/og.jpg";


export const Route = createRootRoute({
  // Removed URLs go to their replacement in one hop. The Netlify edge function
  // and netlify.toml do the same from the same map; this covers every other host.
  beforeLoad: ({ location }) => {
    const target = redirectFor(location.pathname);
    if (target) throw redirect({ href: `${target}${location.searchStr}`, statusCode: 301 });
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "google-site-verification", content: "oMcrKoNHGoaMhLUcbbfnAo918wSq0rVuQqD4qv5BajI" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "SEO and web development for game studios, film and video companies, musicians, podcasts, galleries and other creative businesses.",
      },
      { name: "apple-mobile-web-app-title", content: "Shinobi" },
      { name: "theme-color", content: "#fff6e8" },
      { name: "twitter:card", content: "summary_large_image" },

      { name: "twitter:image", content: OG_IMAGE },

      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:secure_url", content: OG_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Shinobi Search Dojo" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=IBM+Plex+Mono:wght@400..500&family=Noto+Sans+JP:wght@400..700&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <RouteSeo />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
          <Toaster
            position="bottom-right"
            toastOptions={{
              className: "font-sans",
            }}
          />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
