export type Section = { h: string; p?: string[]; list?: string[] };
export type Faq = { q: string; a: string };
export type Mode = "url" | "text" | "wifi" | "whatsapp" | "vcard" | "location";
export type Landing = {
  slug: string;
  name: string; // short label for nav/breadcrumbs
  title: string; // meta title
  h1: string;
  description: string;
  intro: string;
  mode: Mode;
  placeholder?: string;
  sections: Section[];
  faqs: Faq[];
  related: { href: string; label: string }[];
};
export type Guide = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  date: string;
  intro: string;
  sections: Section[];
  steps?: { name: string; text: string }[];
  faqs: Faq[];
  related: { href: string; label: string }[];
};
