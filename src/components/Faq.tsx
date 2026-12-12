export function Faq({ faqs, title = "Frequently asked questions" }: { faqs: { q: string; a: string }[]; title?: string }) {
  return (
    <section aria-labelledby="faq">
      <h2 id="faq" className="text-2xl font-bold sm:text-3xl">{title}</h2>
      <div className="mt-5 grid gap-3">
        {faqs.map((f) => (
          <details key={f.q} className="card !p-5"><summary className="cursor-pointer pr-6 font-semibold">{f.q}</summary><p className="mt-3 leading-relaxed text-muted">{f.a}</p></details>
        ))}
      </div>
    </section>
  );
}
