import { portfolio as p } from "@/data/portfolio";
import { HoverCard, Reveal } from "./Motion";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="mb-8 text-2xl font-semibold">Projects</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {p.projects.map((pr, i) => (
          <Reveal key={pr.title} delay={i * 0.08}>
            <HoverCard className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-shadow hover:shadow-xl hover:shadow-accent/10">
              <h3 className="text-lg font-semibold">{pr.title}</h3>
              <p className="mt-3 text-sm text-muted"><span className="text-fg">Problem: </span>{pr.problem}</p>
              <p className="mt-2 flex-1 text-sm text-muted">{pr.impact}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {pr.stack.map((s) => <li key={s} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs">{s}</li>)}
              </ul>
              <div className="mt-5 flex gap-3 text-sm">
                <a href={pr.demo} className="rounded-lg bg-accent px-4 py-1.5 font-medium text-bg" aria-label={`Live demo of ${pr.title}`}>Live demo</a>
                <a href={pr.source} className="rounded-lg border border-line px-4 py-1.5 hover:border-accent" aria-label={`Source code of ${pr.title}`}>Source code</a>
              </div>
            </HoverCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
