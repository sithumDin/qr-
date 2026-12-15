export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://qr.thingsstring.com").replace(/\/$/, "");
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "ThingsString QR";
export const GOOGLE_ENABLED = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
// Google Analytics 4 measurement ID. Only a well-formed ID is used, since it is written into a script tag.
export const GA_ID = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID || "") ? process.env.NEXT_PUBLIC_GA_ID! : "";
