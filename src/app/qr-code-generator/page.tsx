import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { QrStudio } from "@/components/QrStudio";
import { GROUPS, ScanResults, TYPE_META, TypeIcon } from "@/components/TypeArt";
import { HowItWorks } from "@/components/Manual";
import { StaticVsDynamic } from "@/components/Visuals";
import { tools } from "@/content/tools";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Free QR Code Generator: 12 Types, Custom Design, No Expiry", description: "Choose a free QR code generator: URL, menu, vCard, WhatsApp, WiFi, PDF, Google review, Facebook, Instagram, YouTube, link-in-bio and location. Custom colours, logo, PNG and SVG.", path: "/qr-code-generator" });

export default function Page() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "QR code generators", path: "/qr-code-generator" }];
  return (
    <main className="pb-8">
      <JsonLd data={[breadcrumbLd(crumbs)]} />
      <section className="relative overflow-hidden">
        <div className="hero-bg absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto max-w-5xl px-4 pt-8">
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="badge badge-accent mx-auto w-fit">12 QR code types · all free</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-6xl">Free QR code generators</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">Pick a type below or start right here. Customise with templates, colours and your logo, then download PNG or SVG. No signup, no watermark.</p>
          </div>
          <div id="generator" className="mt-10 scroll-mt-24 pb-4"><QrStudio mode="url" /></div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-5xl px-4" aria-labelledby="types">
        <p className="eyebrow">Choose a type</p>
        <h2 id="types" className="mt-2 text-3xl font-bold sm:text-4xl">What should your QR code do?</h2>
        {GROUPS.map((g) => (
          <div key={g} className="mt-10">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-muted">{g}</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tools.filter((t) => TYPE_META[t.slug]?.group === g).map((t) => {
                const m = TYPE_META[t.slug];
                return (
                  <li key={t.slug}>
                    <Link href={`/qr-code-generator/${t.slug}`} className="card card-hover group flex h-full items-center gap-4 !p-4">
                      <TypeIcon slug={t.slug} />
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold">{t.name} QR code</span>
                        <span className="block text-sm text-muted">{m.result}</span>
                        <span className={`badge mt-2 !px-2 !py-0.5 !text-[10px] ${m.kind !== "Static" ? "badge-accent" : ""}`}>{m.kind}</span>
                      </span>
                      <span aria-hidden className="text-muted transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4" aria-labelledby="scan">
        <p className="eyebrow">After the scan</p>
        <h2 id="scan" className="mt-2 text-3xl font-bold sm:text-4xl">What your customers see</h2>
        <p className="mt-3 max-w-2xl text-muted">No app needed. The phone camera does the work and opens the right action straight away.</p>
        <div className="mt-8"><ScanResults /></div>
      </section>

      <HowItWorks />
      <StaticVsDynamic />

      <section className="mx-auto mt-24 max-w-5xl px-4">
        <div className="card card-dark flex flex-wrap items-center justify-between gap-6 !p-8">
          <div><h2 className="text-2xl font-extrabold sm:text-3xl">Need to edit it after printing?</h2><p className="mt-1 opacity-80">Make a free dynamic QR code: change the link any time and see every scan.</p></div>
          <Link href="/signup" className="btn btn-lg !border-transparent !bg-white !text-black">Make a dynamic QR</Link>
        </div>
      </section>
    </main>
  );
}
