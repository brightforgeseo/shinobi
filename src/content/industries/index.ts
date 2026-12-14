import { page as gaming } from "./gaming.ts";
import { page as filmProduction } from "./film-production.ts";
import { page as animationVfx } from "./animation-vfx.ts";
import { page as musicEntertainment } from "./music-entertainment.ts";
import { page as mediaPublishing } from "./media-publishing.ts";
import { page as artsCulture } from "./arts-culture.ts";
import { page as eventsExperiential } from "./events-experiential.ts";
import { page as creativeAgencies } from "./creative-agencies.ts";
import { page as fashionLifestyle } from "./fashion-lifestyle.ts";
import type { IndustryPage } from "../types";

export const industryPages: IndustryPage[] = [
  gaming,
  filmProduction,
  animationVfx,
  musicEntertainment,
  mediaPublishing,
  artsCulture,
  eventsExperiential,
  creativeAgencies,
  fashionLifestyle,
];
