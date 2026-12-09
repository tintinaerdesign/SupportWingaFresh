export const APP_NAME = "WingaFresh";

export const SUPPORT_EMAIL = "toengmoon2@gmail.com";

export const APPLE_EULA_URL =
  "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

export const PRIVACY_UPDATED_LABEL = "December 6, 2026";

export const PRIVACY_UPDATED_ISO = "2026-12-06";

export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/support", label: "Support" },
] as const;

export type SitePath = (typeof NAV_ITEMS)[number]["href"];

export const textLinkClassName =
  "font-bold text-accent underline decoration-accent/70 underline-offset-4 hover:text-accent-deep hover:decoration-accent-deep";
