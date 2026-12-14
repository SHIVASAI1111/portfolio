"use client";
import { useState } from "react";
import { portfolio as p } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="font-mono text-sm font-semibold" aria-label={`${p.name}, back to top`}>{p.initials}</a>
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} className="text-sm text-muted transition hover:text-fg">{l.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={p.resumeUrl} download className="hidden rounded-lg bg-accent px-4 py-1.5 text-sm font-medium text-bg sm:inline-block">Download resume</a>
          <button className="rounded-lg border border-line px-3 py-1.5 text-sm md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block py-2 text-muted">{l.label}</a></li>
          ))}
          <li><a href={p.resumeUrl} download className="block py-2 font-medium text-accent">Download resume</a></li>
        </ul>
      )}
    </header>
  );
}
