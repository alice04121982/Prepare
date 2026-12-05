import { guides } from "@/data/guides";
import { householdKits } from "@/data/household-kits";

/** The one public address. www redirects here (next.config.ts). */
export const SITE_URL = "https://stayprepared.co.uk";

/**
 * The public contact address, shown on /privacy (UK GDPR needs one). The
 * mailbox must exist before this ships: set it up on the domain first.
 */
export const CONTACT_EMAIL = "hello@stayprepared.co.uk";

/**
 * Every indexable page, in the order the sitemap lists them. A new page is
 * added here once, and the sitemap picks it up; guides come from guides.ts.
 */
export const PAGES = [
  "/",
  "/checklist",
  "/72-hour-kit",
  "/30-day-kit",
  "/safety",
  "/neighbour-plan",
  ...householdKits.map((k) => `/72-hour-kit/${k.slug}`),
  "/what-you-can-do-now",
  "/what-might-stop",
  "/worried",
  "/community",
  "/sources",
  "/how-we-choose-products",
  "/privacy",
  "/medical-disclaimer",
  "/medical-conditions",
  "/guides",
  ...guides.map((g) => `/guides/${g.slug}`),
];
