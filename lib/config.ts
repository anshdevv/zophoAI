/**
 * Every value a visitor sees that you may want to change lives in .env.
 * Edit .env, restart `npm run dev` (or redeploy), and the whole site updates.
 */
const env = (v: string | undefined, fallback = "") => (v ?? "").trim() || fallback;

/** Production URL. A localhost value (e.g. copied from a local .env) is ignored in production builds. */
const PRODUCTION_URL = "https://www.zophoai.com";
function resolveSiteUrl(): string {
  const raw = env(process.env.NEXT_PUBLIC_SITE_URL, PRODUCTION_URL).replace(/\/$/, "");
  const isLocal = /\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:|\/|$)/i.test(raw);
  if (isLocal && process.env.NODE_ENV === "production") return PRODUCTION_URL;
  return raw;
}

const whatsappRaw = env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);

export const siteConfig = {
  name:         env(process.env.NEXT_PUBLIC_COMPANY_NAME, "ZophoAI"),
  tagline:      env(process.env.NEXT_PUBLIC_COMPANY_TAGLINE, "AI Systems That Grow Your Business"),
  url:          resolveSiteUrl(),
  contactEmail: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "anshdev.udassi@zophoai.com"),
  logoUrl:      env(process.env.NEXT_PUBLIC_LOGO_URL),

  /** Shown as typed, e.g. "+92 300 1234567". Leave empty to hide WhatsApp everywhere. */
  whatsappDisplay: whatsappRaw,
  /** wa.me link built from the digits of NEXT_PUBLIC_WHATSAPP_NUMBER. */
  whatsappLink: whatsappRaw
    ? `https://wa.me/${whatsappRaw.replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I'd like a free website audit.")}`
    : "",

  founderName:  env(process.env.NEXT_PUBLIC_FOUNDER_NAME, "Ansh Dev"),
  founderTitle: env(process.env.NEXT_PUBLIC_FOUNDER_TITLE, "Founder and AI engineer"),
  location:     env(process.env.NEXT_PUBLIC_LOCATION, "Pakistan"),

  /** e.g. "From $1,500". Leave empty to show "Fixed quote". */
  pilotPrice:   env(process.env.NEXT_PUBLIC_PILOT_PRICE),
  /** e.g. "From $3,000". Leave empty to show "Monthly". */
  squadPrice:   env(process.env.NEXT_PUBLIC_SQUAD_PRICE),

  /** Optional Calendly / Cal.com link. When set, a "Book a call" button appears on the contact page. */
  bookingUrl:   env(process.env.NEXT_PUBLIC_BOOKING_URL),

  socials: {
    linkedin:  env(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    x:         env(process.env.NEXT_PUBLIC_X_URL),
  },
} as const;

/**
 * Splits a company name into [main, accent] for the text logo.
 * "ZophoAI" → ["Zopho", "AI"], "ZOPHOAI" → ["ZOPHO", "AI"], "Nova Labs" → ["Nova", "Labs"]
 */
export function splitBrandName(name: string): [string, string] {
  const trimmed = name.trim();
  const parts = trimmed.split(/\s+/);
  if (parts.length > 1) {
    const accent = parts.pop()!;
    return [parts.join(" "), accent];
  }
  const m = trimmed.match(/^(.+?)(AI)$/i);
  if (m) return [m[1], m[2].toUpperCase()];
  return [trimmed, ""];
}
