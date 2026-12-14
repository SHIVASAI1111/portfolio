import { portfolio as p } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted">
        <p>© {new Date().getFullYear()} {p.name}</p>
        <ul className="flex gap-5">
          <li><a href={p.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">LinkedIn</a></li>
          <li><a href={p.links.github} className="hover:text-fg">GitHub</a></li>
          <li><a href={`mailto:${p.email}`} className="hover:text-fg">Email</a></li>
        </ul>
        <a href="#top" className="hover:text-fg">Back to top</a>
      </div>
    </footer>
  );
}
