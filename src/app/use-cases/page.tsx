import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { IndustryScene, INDUSTRY, USE_COLS } from "@/components/UseCaseArt";
import { useCases } from "@/content/usecases";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { STAND_PATH } from "@/lib/business";

export const metadata = pageMetadata({ title: "QR Codes for Every Industry: Restaurants, Hotels, Shops & More", description: "See how restaurants, hotels, real estate, shops, events, tutors, tourism and salons use free QR codes. Menus, reviews, WiFi, WhatsApp, booking and maps.", path: "/use-cases" });

const PLACES: [string, string, string][] = [
  ["Table tents", "Menus, reviews, WiFi", "M4 20h16L17 6H7z"],
  ["Windows & doors", "Passers-by, after-hours orders", "M5 3h14v18H5zM5 12h14M12 3v18"],
  ["Posters & flyers", "Events, classes, offers", "M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"],
  ["Packaging", "Reorder, reviews, manuals", "M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9"],
  ["Receipts & bills", "Google reviews", "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"],
  ["Business cards", "Save contact in one tap", "M3 6h18v12H3zM7 10h5M7 14h8"],
];

export default function Page() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Use cases", path: "/use-cases" }];
  return (
    <main className="pb-8">
      <JsonLd data={[breadcrumbLd(crumbs)]} />
      <section className="relative overflow-hidden">
        <div className="hero-bg absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-8">
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="badge badge-accent mx-auto w-fit">8 industries · all free</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-6xl">QR codes for every industry</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">See how restaurants, hotels, shops, events and more put QR codes to work, then make yours in a minute.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/#generator" className="btn btn-primary btn-lg">Create a QR code</Link><Link href="/signup" className="btn btn-lg">Make a dynamic QR</Link></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4" aria-label="Industries">
        <ul className="grid gap-5 sm:grid-cols-2">
          {useCases.map((t, i) => (
            <li key={t.slug} className={i === 0 ? "sm:col-span-2" : ""}>
              <Link href={`/use-cases/${t.slug}`} className={`card card-hover group grid h-full gap-5 !p-4 ${i === 0 ? "md:grid-cols-[1.1fr_1fr] md:items-center" : ""}`}>
                <IndustryScene slug={t.slug} className="transition-transform duration-500 group-hover:scale-[1.02]" />
                <div className="p-2">
                  <h2 className="text-xl font-extrabold">{t.name}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{t.description}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">{INDUSTRY[t.slug]?.codes.map((c) => <li key={c} className="badge !text-[11px]">{c}</li>)}</ul>
                  <p className="mt-4 text-sm font-semibold">Explore {t.name.toLowerCase()} QR codes <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4" aria-labelledby="where">
        <p className="eyebrow">Placement guide</p>
        <h2 id="where" className="mt-2 text-3xl font-bold sm:text-4xl">Where to put your QR code</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {PLACES.map(([t, d, icon]) => (
            <li key={t} className="card card-hover !p-5"><span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-brand text-brand-fg"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icon} /></svg></span><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4" aria-labelledby="matrix">
        <p className="eyebrow">At a glance</p>
        <h2 id="matrix" className="mt-2 text-3xl font-bold sm:text-4xl">Popular uses by industry</h2>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[40rem] text-sm">
            <caption className="sr-only">Popular QR code uses by industry</caption>
            <thead className="bg-card"><tr><th scope="col" className="p-3 text-left font-semibold">Industry</th>{USE_COLS.map((c) => <th key={c} scope="col" className="p-3 text-center font-semibold">{c}</th>)}</tr></thead>
            <tbody>
              {useCases.map((t) => (
                <tr key={t.slug} className="border-t border-border"><th scope="row" className="p-3 text-left font-medium"><Link href={`/use-cases/${t.slug}`} className="hover:underline">{t.name}</Link></th>
                  {INDUSTRY[t.slug]?.uses.map((on, i) => <td key={i} className="p-3 text-center">{on ? <span className="grid place-items-center"><span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-[11px] font-extrabold text-white" aria-label="Yes">✓</span></span> : <span className="text-border" aria-label="Not typical">–</span>}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4">
        <div className="card card-dark flex flex-wrap items-center justify-between gap-6 !p-8">
          <div><h2 className="text-2xl font-extrabold sm:text-3xl">Ready to make yours?</h2><p className="mt-1 opacity-80">Free, no watermark, works on every phone. Want a physical stand? <Link href={STAND_PATH} className="underline underline-offset-4">See our 3D printed stands</Link>.</p></div>
          <Link href="/#generator" className="btn btn-lg !border-transparent !bg-white !text-black">Create a QR code</Link>
        </div>
      </section>
    </main>
  );
}
