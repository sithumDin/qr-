import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { GuideCover, META, readMinutes } from "@/components/GuideArt";
import { guides } from "@/content/guides";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "QR Code Guides & Tutorials: Menus, Print Size, Tracking", description: "Practical, illustrated guides on static vs dynamic QR codes, QR menus, print sizes, scan tracking, where to place QR codes and how to make codes that never expire.", path: "/guides" });

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function Page() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }];
  const sorted = [...guides].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;
  const path = ["static-vs-dynamic-qr-codes", "qr-code-size-and-print-guidelines", "best-places-to-put-a-qr-code-for-your-business", "how-to-track-qr-code-scans"].map((s) => guides.find((g) => g.slug === s)!).filter(Boolean);
  return (
    <main className="pb-8">
      <JsonLd data={[breadcrumbLd(crumbs)]} />
      <section className="relative overflow-hidden">
        <div className="hero-bg absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-8">
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="badge badge-accent mx-auto w-fit">{guides.length} illustrated guides</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-6xl">QR code guides</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">Short, practical tutorials with diagrams. Learn what to print, how big, where to put it and how to measure the result.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4" aria-labelledby="feat">
        <h2 id="feat" className="sr-only">Latest guide</h2>
        <Link href={`/guides/${featured.slug}`} className="card card-hover group grid gap-6 !p-4 md:grid-cols-[1.1fr_1fr] md:items-center">
          <GuideCover slug={featured.slug} className="transition-transform duration-500 group-hover:scale-[1.02]" />
          <div className="p-2">
            <p className="flex flex-wrap items-center gap-2"><span className="badge badge-accent">Latest</span><span className="badge">{META[featured.slug]?.cat}</span></p>
            <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">{featured.h1}</h3>
            <p className="mt-2 text-muted">{featured.description}</p>
            <p className="mt-4 text-xs text-muted">{readMinutes(featured)} min read · {fmt(featured.date)}</p>
            <p className="mt-4 text-sm font-semibold">Read the guide <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></p>
          </div>
        </Link>
      </section>

      <section className="mx-auto mt-10 max-w-5xl px-4" aria-labelledby="all">
        <h2 id="all" className="sr-only">All guides</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="card card-hover group grid h-full content-start gap-4 !p-3">
                <GuideCover slug={g.slug} className="!min-h-[11rem] transition-transform duration-500 group-hover:scale-[1.02]" />
                <div className="px-2 pb-2">
                  <p className="flex items-center gap-2"><span className="badge !text-[10px]">{META[g.slug]?.cat}</span><span className="text-xs text-muted">{readMinutes(g)} min read</span></p>
                  <h3 className="mt-2 text-lg font-bold leading-snug">{g.h1}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{g.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4" aria-labelledby="path">
        <p className="eyebrow">Learning path</p>
        <h2 id="path" className="mt-2 text-3xl font-bold sm:text-4xl">New to QR codes? Start here</h2>
        <ol className="relative mt-8 grid gap-4 md:grid-cols-4">
          <span aria-hidden className="absolute left-[12%] right-[12%] top-6 hidden border-t-2 border-dashed border-border md:block" />
          {path.map((g, i) => (
            <li key={g.slug} className="relative"><Link href={`/guides/${g.slug}`} className="card card-hover block h-full text-center">
              <span className="relative z-10 mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-brand text-lg font-extrabold text-brand-fg ring-8 ring-card">{i + 1}</span>
              <p className="eyebrow">{META[g.slug]?.cat}</p><h3 className="mt-1 text-sm font-bold">{META[g.slug]?.label}</h3><p className="mt-1 text-xs text-muted">{readMinutes(g)} min read</p></Link></li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4">
        <div className="card card-dark flex flex-wrap items-center justify-between gap-6 !p-8">
          <div><h2 className="text-2xl font-extrabold sm:text-3xl">Ready to try it?</h2><p className="mt-1 opacity-80">Make a free QR code in under a minute. No signup, no watermark.</p></div>
          <Link href="/#generator" className="btn btn-lg !border-transparent !bg-white !text-black">Create a QR code</Link>
        </div>
      </section>
    </main>
  );
}
