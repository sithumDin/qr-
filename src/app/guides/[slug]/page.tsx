import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Faq } from "@/components/Faq";
import { GuideCover, GuideInfographic, META, readMinutes, slugify } from "@/components/GuideArt";
import { AnalyticsPreview, StaticVsDynamic } from "@/components/Visuals";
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
  const toc = [...g.sections.map((s) => s.h), ...(g.steps ? ["Quick steps"] : []), "Frequently asked questions"];
  const more = guides.filter((x) => x.slug !== g.slug).slice(0, 3);
  return (
    <main>
      <span aria-hidden className="read-progress fixed inset-x-0 top-16 z-30 h-0.5 origin-left bg-accent" />
      <JsonLd data={ld} />
      <div className="mx-auto max-w-5xl px-4 py-8">
        <Breadcrumbs items={crumbs} />
        <header className="mt-6 grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="flex flex-wrap items-center gap-2"><span className="badge badge-accent">{META[g.slug]?.cat ?? "Guide"}</span><span className="badge">{readMinutes(g)} min read</span><time className="text-xs text-muted" dateTime={g.date}>{new Date(g.date).toLocaleDateString("en-GB", { dateStyle: "long" })}</time></p>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{g.h1}</h1>
            <p className="mt-4 text-lg text-muted">{g.intro}</p>
          </div>
          <GuideCover slug={g.slug} />
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_16rem]">
          <article className="min-w-0 max-w-3xl">
            {g.slug === "static-vs-dynamic-qr-codes" && <div className="-mx-4"><StaticVsDynamic /></div>}
            {g.slug === "how-to-track-qr-code-scans" && <div className="-mx-4"><AnalyticsPreview /></div>}
            <GuideInfographic g={g} />
            <div className="prose-qr">
              {g.sections.map((s, i) => {
                const num = s.h.match(/^(\d+)\.\s*/)?.[1] ?? String(i + 1);
                return (
                  <section key={s.h} id={slugify(s.h)} className="scroll-mt-24">
                    <h2 className="flex items-start gap-3"><span aria-hidden className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-sm font-extrabold text-brand-fg">{num}</span><span>{s.h.replace(/^\d+\.\s*/, "")}</span></h2>
                    {s.p?.map((t, k) => <p key={k}>{t}</p>)}
                    {s.list && <ul className="!ml-0 grid list-none gap-2 sm:grid-cols-2">{s.list.map((l) => <li key={l} className="check rounded-xl border border-border bg-card px-4 py-3 text-sm !text-fg">{l}</li>)}</ul>}
                  </section>
                );
              })}
            </div>
            {g.steps && (
              <section id="quick-steps" className="mt-12 scroll-mt-24">
                <h2 className="text-2xl font-bold">Quick steps</h2>
                <ol className="mt-5 grid gap-3">
                  {g.steps.map((s, i) => (
                    <li key={s.name} className="card flex items-start gap-4 !p-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-extrabold text-white">{i + 1}</span><div><p className="font-bold">{s.name}</p><p className="text-sm text-muted">{s.text}</p></div></li>
                  ))}
                </ol>
              </section>
            )}
            <section className="card card-dark mt-12 text-center">
              <h2 className="text-xl font-bold">Try it free</h2>
              <p className="muted mt-1">Generate a QR code instantly, or create a dynamic one you can edit and track.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-3"><Link href="/#generator" className="btn !border-transparent !bg-white !text-black">Free QR generator</Link><Link href="/signup" className="btn !border-white/30 !bg-transparent !text-inherit">Make a dynamic QR</Link></div>
            </section>
            <div id="frequently-asked-questions" className="mt-12 scroll-mt-24"><Faq faqs={g.faqs} /></div>
          </article>

          <aside className="hidden lg:block">
            <nav aria-label="In this guide" className="sticky top-24 rounded-2xl border border-border bg-card p-4">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[.15em] text-muted">In this guide</p>
              <ol className="grid gap-1 text-sm">
                {toc.map((h) => <li key={h}><a href={`#${slugify(h)}`} className="block rounded-lg px-2 py-1.5 text-muted transition-colors hover:bg-bg hover:text-fg">{h.replace(/^\d+\.\s*/, "")}</a></li>)}
              </ol>
            </nav>
          </aside>
        </div>

        <section className="mt-20" aria-labelledby="more">
          <h2 id="more" className="text-2xl font-bold sm:text-3xl">Keep reading</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {more.map((x) => (
              <li key={x.slug}><Link href={`/guides/${x.slug}`} className="card card-hover group grid h-full content-start gap-3 !p-3"><GuideCover slug={x.slug} className="!min-h-[9rem] !p-3" /><div className="px-2 pb-2"><span className="badge !text-[10px]">{META[x.slug]?.cat}</span><h3 className="mt-2 font-bold leading-snug">{x.h1}</h3><p className="mt-1 text-xs text-muted">{readMinutes(x)} min read</p></div></Link></li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3" aria-label="Related pages">{g.related.map((r) => <li key={r.href}><Link className="btn" href={r.href}>{r.label}</Link></li>)}</ul>
        </section>
      </div>
    </main>
  );
}
