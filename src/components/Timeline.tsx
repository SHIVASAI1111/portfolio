import { portfolio as p } from "@/data/portfolio";
import { Reveal } from "./Motion";

export default function Timeline() {
  return (
    <section id="experience" className="mx-auto max-w-3xl px-5 py-20">
      <h2 className="mb-10 text-2xl font-semibold">Experience &amp; education</h2>
      <ol className="relative space-y-8 border-l border-line pl-8">
        {p.timeline.map((t, i) => (
          <li key={i} className="relative">
            <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden />
            <Reveal>
              <p className="font-mono text-xs text-muted">{t.date} · {t.kind}</p>
              <h3 className="mt-1 font-semibold">{t.title}</h3>
              <p className="text-sm text-accent">{t.org}</p>
              {t.bullets.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                  {t.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
