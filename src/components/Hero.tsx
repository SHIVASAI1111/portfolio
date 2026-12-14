import { portfolio as p } from "@/data/portfolio";
import { Stagger } from "./Motion";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:pt-32">
      <Stagger className="max-w-3xl space-y-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden /> {p.availability}
        </span>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{p.name}</h1>
        <p className="font-mono text-lg text-accent">{p.role}</p>
        <p className="max-w-xl text-lg leading-relaxed text-muted">{p.subheadline}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href="#projects" className="rounded-lg bg-accent px-5 py-2.5 font-medium text-bg">View projects</a>
          <a href="#contact" className="rounded-lg border border-line px-5 py-2.5 font-medium hover:border-accent">Contact me</a>
        </div>
      </Stagger>
    </section>
  );
}
