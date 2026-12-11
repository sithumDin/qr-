import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { guides, guideBySlug } from "@/content/guides";
import { pageMetadata, breadcrumbLd, faqLd, howToLd, articleLd } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: P) {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return pageMetadata({ title: g.title, description: g.description, path: `/guides/${g.slug}` });
}

export default async function Page({ params }: P) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: g.h1, path }];
  const ld: object[] = [breadcrumbLd(crumbs), faqLd(g.faqs), articleLd({ title: g.title, description: g.description, path, date: g.date })];
  if (g.steps) ld.push(howToLd(g.h1, g.steps));
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <JsonLd data={ld} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{g.h1}</h1>
      <p className="mt-1 text-sm text-muted"><time dateTime={g.date}>{new Date(g.date).toLocaleDateString("en-GB", { dateStyle: "long" })}</time></p>
      <p className="mt-4 text-lg text-muted">{g.intro}</p>
      <article className="prose-qr">
        {g.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p?.map((t, i) => <p key={i}>{t}</p>)}
            {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
        {g.steps && (
          <section>
            <h2>Quick steps</h2>
            <ol>{g.steps.map((s) => <li key={s.name}><strong>{s.name}.</strong> {s.text}</li>)}</ol>
          </section>
        )}
      </article>
      <section className="card mt-8 text-center">
        <h2 className="text-xl font-bold">Try it free</h2>
        <p className="mt-1 text-muted">Generate a QR code instantly, or create a dynamic one you can edit and track.</p>
        <div className="mt-4 flex justify-center gap-3"><Link href="/" className="btn">Free QR generator</Link><Link href="/signup" className="btn btn-primary">Create a free dynamic QR</Link></div>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-3 grid gap-3">
          {g.faqs.map((f) => <details key={f.q} className="card"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2 text-muted">{f.a}</p></details>)}
        </div>
      </section>
      <nav aria-label="Related" className="mt-10"><h2 className="text-lg font-bold">Related</h2>
        <ul className="mt-2 flex flex-wrap gap-3">{g.related.map((r) => <li key={r.href}><Link className="btn" href={r.href}>{r.label}</Link></li>)}</ul></nav>
    </main>
  );
}
