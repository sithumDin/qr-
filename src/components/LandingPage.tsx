import Link from "next/link";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { StaticGenerator } from "./StaticGenerator";
import { breadcrumbLd, faqLd, softwareLd } from "@/lib/seo";
import type { Landing } from "@/content/types";

export function LandingPage({ page, path, parent }: { page: Landing; path: string; parent?: { name: string; path: string } }) {
  const crumbs = [{ name: "Home", path: "/" }, ...(parent ? [parent] : []), { name: page.name, path }];
  const faqs = [
    ...page.faqs,
    { q: "Do I need to sign up to use the generator?", a: "No. The generator on this page works instantly in your browser with no signup. Sign up only if you want editable, trackable dynamic QR codes." },
  ];
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <JsonLd data={[breadcrumbLd(crumbs), faqLd(faqs), softwareLd()]} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{page.h1}</h1>
      <p className="mt-3 text-lg text-muted">{page.intro}</p>
      <div className="my-6"><StaticGenerator mode={page.mode} placeholder={page.placeholder} /></div>
      <article className="prose-qr">
        {page.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p?.map((t, i) => <p key={i}>{t}</p>)}
            {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
        <section>
          <h2>How our free QR code generator works</h2>
          <p>Everything on this page runs in your browser: type your content, choose colours, and download a crisp PNG or scalable SVG. We never charge, never add a watermark and never put a time limit on static codes. When you need a code you can change after printing, create a free account and make a dynamic QR code that redirects through a short link, with scan analytics showing totals, the last 30 days, countries, devices and operating systems.</p>
        </section>
      </article>
      <section className="card mt-8 text-center">
        <h2 className="text-xl font-bold">Want to edit it later and track scans?</h2>
        <p className="mt-1 text-muted">Dynamic QR codes are 100% free: change the destination any time, pause or resume, and see who scans.</p>
        <Link href="/signup" className="btn btn-primary mt-4">Create a free dynamic QR</Link>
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
