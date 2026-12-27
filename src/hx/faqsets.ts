/* Which existing (verified) FAQ entries each page shows. Used by the page
   and by its FAQPage structured data, so markup always matches the page. */
import { HOME_FAQ, PROJECTS, serviceBySlug } from "../content/site";

const pick = (idx: number[]) => idx.map((i) => HOME_FAQ[i]).filter(Boolean);

export const STEP_FAQ: Record<string, number[]> = {
  "free-strategy-call": [0, 2],
  "plan-and-quote": [2, 3],
  "build-and-launch": [4, 3],
  "support-and-improve": [5, 1],
};
export const stepFaq = (slug: string) => pick(STEP_FAQ[slug] ?? []);
export const contactFaq = () => pick([2, 3, 1, 5]);
export const workFaq = () => pick([5, 1, 4]);
export const aboutFaq = () => pick([0, 1, 4]);
export const caseFaq = (slug: string) => {
  const web = serviceBySlug("web-development")?.faq ?? [];
  const i = Math.max(0, PROJECTS.findIndex((p) => p.slug === slug));
  const n = web.length;
  // two questions about this kind of site, then one general one, rotated per project
  return [...(PROJECTS[i]?.faq ?? []), ...(n ? [web[i % n]] : [])];
};

/* related GTA guides for each case study (only slugs that exist are used) */
export const CASE_GUIDES: Record<string, string[]> = {
  "royal-caspian": ["home-service-business-websites", "local-seo-toronto", "website-redesign-toronto"],
  "healexa-clinic": ["clinic-website-design", "ai-consulting-for-clinics", "dental-clinic-website-toronto"],
  "mehri-noshad": ["real-estate-agent-websites", "ai-automation-for-real-estate", "web-design-toronto"],
  "six-side-marketing": ["web-design-toronto", "digital-marketing-gta", "social-media-automation-toronto"],
  "noctavius-aviation": ["small-business-website-toronto", "web-design-toronto", "local-seo-toronto"],
};
