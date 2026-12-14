import { services, industries } from "./site-data";
import { noteList } from "./note-list";
// Detail identifiers share the navigation source; the inventory test compares all loaders.
// Avoid importing every article body and service detail into the root browser bundle.
export const publicRoutes = [
  "/", "/about", "/contact", "/seo-services", "/industries", "/development", "/cases", "/blog",
  ...services.map(item => `/seo-services/${item.slug}`),
  ...industries.map(item => `/industries/${item.slug}`),
  ...noteList.map(item => `/blog/${item.slug}`),
];
