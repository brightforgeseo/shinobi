import map from "../../netlify/redirect-map.js";

/** Removed URLs and their replacements. Source of truth: netlify/redirect-map.js. */
export const removedUrls: Record<string, string> = map;

export function redirectFor(pathname: string) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return removedUrls[clean];
}
