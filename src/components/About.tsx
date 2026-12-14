import { portfolio as p } from "@/data/portfolio";
import { Reveal } from "./Motion";

const card = "rounded-2xl border border-line bg-surface p-6";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="mb-8 text-2xl font-semibold">About me</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <Reveal className={`${card} md:col-span-2`}>
          <div className="space-y-4 leading-relaxed text-muted">
            {p.about.map((t, i) => <p key={i}>{t}</p>)}
          </div>
          <span className="mt-5 inline-block rounded-full border border-line px-3 py-1 font-mono text-xs">{p.location}</span>
        </Reveal>
        <Reveal className={card} delay={0.08}>
          <h3 className="mb-4 font-medium">Highlights</h3>
          <dl className="space-y-4 text-sm">
            {p.highlights.map((h) => (
              <div key={h.label}>
                <dt className="font-mono text-xs text-accent">{h.label}</dt>
                <dd className="text-muted">{h.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal className={`${card} md:col-span-3`} delay={0.12}>
          <h3 className="mb-4 font-medium">Tech stack</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.skills.map((g) => (
              <div key={g.group}>
                <p className="mb-2 text-sm text-muted">{g.group}</p>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => <li key={s} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs">{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
