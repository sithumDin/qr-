import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { qrCodes } from "@/db/schema";
import type { LinksData, MenuData, VcardData } from "@/lib/validation";

export const dynamic = "force-dynamic";

async function load(slug: string) {
  if (!/^[A-Za-z0-9_-]{4,16}$/.test(slug)) return null;
  const [qr] = await db.select().from(qrCodes).where(eq(qrCodes.slug, slug));
  return qr && qr.active ? qr : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const qr = await load(slug);
  const name = qr ? ((qr.data as { name?: string }).name ?? qr.title) : "QR code";
  return { title: name, robots: { index: false, follow: false } };
}

const tel = (s: string) => s.replace(/[^\d+]/g, "");

function Menu({ d }: { d: MenuData }) {
  return (
    <>
      <h1 className="text-3xl font-extrabold">{d.name}</h1>
      {d.description && <p className="mt-2 text-muted">{d.description}</p>}
      {d.pdfUrl && <p className="mt-4"><a className="btn" href={d.pdfUrl} rel="noopener noreferrer nofollow">Open PDF menu</a></p>}
      {d.sections.map((s, i) => (
        <section key={i} className="mt-8" aria-labelledby={`sec-${i}`}>
          <h2 id={`sec-${i}`} className="mb-3 border-b border-border pb-1 text-xl font-bold">{s.name}</h2>
          <ul className="grid gap-4">
            {s.items.map((it, k) => (
              <li key={k} className="flex justify-between gap-4">
                <div><p className="font-semibold">{it.name}</p>{it.description && <p className="text-sm text-muted">{it.description}</p>}</div>
                {it.price && <p className="shrink-0 font-semibold">{d.currency} {it.price}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

function Vcard({ d, slug }: { d: VcardData; slug: string }) {
  const rows: [string, string, string][] = [];
  if (d.phone) rows.push(["Call", d.phone, `tel:${tel(d.phone)}`]);
  if (d.whatsapp) rows.push(["WhatsApp", d.whatsapp, `https://wa.me/${tel(d.whatsapp).replace("+", "")}`]);
  if (d.email) rows.push(["Email", d.email, `mailto:${d.email}`]);
  if (d.website) rows.push(["Website", d.website, d.website]);
  return (
    <>
      <h1 className="text-3xl font-extrabold">{d.name}</h1>
      {(d.jobTitle || d.company) && <p className="mt-1 text-muted">{[d.jobTitle, d.company].filter(Boolean).join(" · ")}</p>}
      <ul className="mt-6 grid gap-2">
        {rows.map(([label, text, href]) => (
          <li key={label}><a className="card flex justify-between gap-3 hover:border-brand" href={href} rel="noopener noreferrer"><span className="font-semibold">{label}</span><span className="truncate text-muted">{text}</span></a></li>
        ))}
      </ul>
      {d.address && <p className="mt-4 text-sm text-muted">{d.address}</p>}
      {d.note && <p className="mt-2 text-sm text-muted">{d.note}</p>}
      <p className="mt-6"><a className="btn btn-primary" href={`/api/vcard/${slug}`}>Save to contacts</a></p>
    </>
  );
}

function Links({ d }: { d: LinksData }) {
  return (
    <div className="text-center">
      {d.avatarUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={d.avatarUrl} alt="" width={96} height={96} className="mx-auto mb-3 h-24 w-24 rounded-full object-cover" referrerPolicy="no-referrer" />
      )}
      <h1 className="text-2xl font-extrabold">{d.name}</h1>
      {d.bio && <p className="mt-2 text-muted">{d.bio}</p>}
      <ul className="mt-6 grid gap-3">
        {d.links.map((l, i) => (
          <li key={i}><a className="btn w-full" href={l.url} rel="noopener noreferrer nofollow">{l.label}</a></li>
        ))}
      </ul>
    </div>
  );
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const qr = await load(slug);
  if (!qr) notFound();
  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      {qr.type === "menu" && <Menu d={qr.data as MenuData} />}
      {qr.type === "vcard" && <Vcard d={qr.data as VcardData} slug={slug} />}
      {qr.type === "links" && <Links d={qr.data as LinksData} />}
      {qr.type === "url" && (
        <p>Redirecting… <a className="text-fg underline underline-offset-4" href={(qr.data as { url: string }).url}>Continue</a></p>
      )}
    </main>
  );
}
