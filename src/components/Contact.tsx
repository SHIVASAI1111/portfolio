"use client";
import { useState } from "react";
import { portfolio as p } from "@/data/portfolio";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);

  const show = (m: string) => { setToast(m); setTimeout(() => setToast(""), 4000); };

  const copy = async () => {
    try { await navigator.clipboard.writeText(p.email); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { show("Couldn't copy. Select the email text instead."); }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const message = String(f.get("message") || "").trim();
    const errs: Errors = {};
    if (name.length < 2) errs.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email address.";
    if (message.length < 10) errs.message = "Write at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // TODO: Replace mailto with a backend/service (Formspree, Resend, etc.) if you want in-page sending.
    window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(`Portfolio message from ${name}`)}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`;
    show("Message ready. Your email app will open to send it.");
    e.currentTarget.reset();
  };

  const field = "w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm";
  return (
    <section id="contact" className="mx-auto max-w-3xl px-5 py-20">
      <h2 className="mb-3 text-2xl font-semibold">Contact</h2>
      <p className="mb-8 text-muted">Open to entry-level roles in data analytics, AI/ML and software engineering.</p>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="font-mono text-sm">{p.email}</span>
        <button onClick={copy} className="rounded-lg border border-line px-3 py-1.5 text-sm hover:border-accent">{copied ? "Copied" : "Copy email"}</button>
      </div>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        {(["name", "email", "message"] as const).map((k) => (
          <div key={k}>
            <label htmlFor={k} className="mb-1 block text-sm capitalize">{k}</label>
            {k === "message" ? (
              <textarea id={k} name={k} rows={5} className={field} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} />
            ) : (
              <input id={k} name={k} type={k === "email" ? "email" : "text"} className={field} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} />
            )}
            {errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-red-500">{errors[k]}</p>}
          </div>
        ))}
        <button type="submit" className="rounded-lg bg-accent px-5 py-2.5 font-medium text-bg">Send message</button>
      </form>
      <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
        {toast && <p className="rounded-lg border border-line bg-surface px-4 py-2 text-sm shadow-xl">{toast}</p>}
      </div>
    </section>
  );
}
