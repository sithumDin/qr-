import Link from "next/link";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { QrStudio } from "./QrStudio";
import { IndustryHero } from "./UseCaseArt";
import { AnalyticsPreview, PrintTips, StaticVsDynamic } from "./Visuals";
import { HowItWorks } from "./Manual";
import { breadcrumbLd, faqLd, softwareLd } from "@/lib/seo";
import type { Landing } from "@/content/types";

export function LandingPage({ page, path, parent }: { page: Landing; path: string; parent?: { name: string; path: string } }) {
  const crumbs = [{ name: "Home", path: "/" }, ...(parent ? [parent] : []), { name: page.name, path }];
  const faqs = [
    ...page.faqs,
    { q: "Do I need to sign up to use the generator?", a: "No. The generator on this page works instantly in your browser with no signup. Sign up only if you want editable, trackable dynamic QR codes." },
  ];
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <JsonLd data={[breadcrumbLd(crumbs), faqLd(faqs), softwareLd()]} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">{page.h1}</h1>
      <p className="mt-3 text-lg text-muted">{page.intro}</p>
      {parent?.path === "/use-cases" && <IndustryHero slug={page.slug} />}
      <div className="my-6"><QrStudio mode={page.mode} placeholder={page.placeholder} showTabs={false} /></div>
      <div className="-mx-4"><HowItWorks /><StaticVsDynamic /></div>
      <article className="prose-qr mt-12">
        {page.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p?.map((t, i) => <p key={i}>{t}</p>)}
            {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
        <section>
          <h2>How our free QR code generator works</h2>
          <p>Everything on this page runs in your browser: type your content, choose colours, and download a crisp PNG or scalable SVG. Static codes are free forever, with no watermark and no time limit. When you need a code you can change after printing, create a free account and make a dynamic QR code that redirects through a short link, with scan analytics showing totals, the last 30 days, countries, devices and operating systems.</p>
        </section>
      </article>
      <div className="-mx-4"><PrintTips /><AnalyticsPreview /></div>
      <section className="card mt-16 text-center">
        <h2 className="text-xl font-bold">Edit it later. Track every scan. Still free.</h2>
        <p className="mt-1 text-muted">Dynamic QR codes are free: change the destination any time, pause or resume, and see who scans. No subscription.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn btn-primary">Create a free dynamic QR</Link></div>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-3 grid gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="card">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-2 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <nav aria-label="Related pages" className="mt-10">
        <h2 className="text-lg font-bold">Related</h2>
        <ul className="mt-2 flex flex-wrap gap-3">
          {page.related.map((r) => <li key={r.href}><Link className="btn" href={r.href}>{r.label}</Link></li>)}
        </ul>
      </nav>
    </main>
  );
}
