import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./env";

export function pageMetadata(o: { title: string; description: string; path: string; image?: string; absoluteTitle?: boolean }): Metadata {
  const url = `${SITE_URL}${o.path}`;
  const images = o.image ? [{ url: `${SITE_URL}${o.image}`, width: 1080, height: 1350 }] : undefined;
  return {
    title: o.absoluteTitle ? { absolute: o.title } : o.title,
    description: o.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
    openGraph: { title: o.title, description: o.description, url, siteName: SITE_NAME, type: "website", locale: "en_US", images },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: images?.map((i) => i.url) },
  };
}

export const abs = (p: string) => `${SITE_URL}${p}`;

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: abs("/icon.svg"),
});
export const websiteLd = () => ({ "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, alternateName: `${SITE_NAME} – Free QR Code Generator`, url: SITE_URL, inLanguage: "en" });
/** Names the key pages so search engines can show them as sitelinks under the homepage result. */
export const siteNavLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@graph": items.map((i) => ({ "@type": "SiteNavigationElement", name: i.name, url: abs(i.path) })),
});
export const softwareLd = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: `${SITE_NAME} QR Code Generator`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: SITE_URL,
});
export const faqLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});
export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name,
  step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
});
export const articleLd = (o: { title: string; description: string; path: string; date: string }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: o.title,
  description: o.description,
  datePublished: o.date,
  dateModified: o.date,
  mainEntityOfPage: abs(o.path),
  author: { "@type": "Organization", name: SITE_NAME },
  publisher: { "@type": "Organization", name: SITE_NAME },
});
