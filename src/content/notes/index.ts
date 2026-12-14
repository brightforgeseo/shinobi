import { note as seoForGameStudios } from "./seo-for-game-studios.ts";
import { note as portfolioRenderingChecks } from "./portfolio-rendering-checks.ts";
import { note as videoPerformanceWithoutLosingDesign } from "./video-performance-without-losing-design.ts";
import { note as collectionsVersusCategories } from "./collections-versus-categories.ts";
import { note as aiReferralsVersusCitations } from "./ai-referrals-versus-citations.ts";
import type { FieldNote } from "../types";

/** Newest first. */
export const fieldNotes: FieldNote[] = [
  seoForGameStudios,
  portfolioRenderingChecks,
  videoPerformanceWithoutLosingDesign,
  collectionsVersusCategories,
  aiReferralsVersusCitations,
];

export function getFieldNote(slug: string) {
  return fieldNotes.find((n) => n.slug === slug);
}
