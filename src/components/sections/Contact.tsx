"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { site } from "@/data/site";
import { PlaceholderHint } from "../ui/Media";
import { Magnetic, Reveal, SectionHeader } from "../ui/motion";

const REASONS = [
  { id: "sponsor", label: "Sponsor inquiries", body: "Partner with a team representing Vietnam." },
  { id: "community", label: "Community partnerships", body: "Workshops, outreach and CAS collaborations." },
  { id: "media", label: "Media inquiries", body: "Interviews, features and press." },
  { id: "general", label: "General contact", body: "Anything else — we read everything." },
];

type Status = "idle" | "sending" | "sent" | "error";

export function ContactSection() {
  const [reason, setReason] = useState("sponsor");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.name?.trim()) errs.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? "")) errs.email = "Please enter a valid email.";
    if (!data.message?.trim()) errs.message = "Please write a message.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    const reasonLabel = REASONS.find((r) => r.id === data.reason)?.label ?? data.reason;

    if (site.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, reason: reasonLabel }),
        });
        setStatus(res.ok ? "sent" : "error");
        if (res.ok) form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }
    // No backend configured: hand off to the visitor's email app.
    const body = `Name: ${data.name}\nEmail: ${data.email}\nOrganization: ${data.organization || "-"}\nReason: ${reasonLabel}\n\n${data.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`[${reasonLabel}] ${data.name}`)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  };

  const field =
    "peer w-full border-0 border-b border-white/15 bg-transparent px-0 pb-3 pt-6 text-base text-white placeholder-transparent transition-colors focus:border-vn-bright focus:outline-none focus:ring-0";
  const label =
    "pointer-events-none absolute left-0 top-6 font-mono text-[11px] uppercase tracking-[0.2em] text-silver-dim transition-all peer-focus:top-0 peer-focus:text-[9px] peer-focus:text-vn-bright peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[9px]";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_90%,rgba(218,37,29,0.14),transparent_55%)]" />
      <div className="container-x relative">
        <SectionHeader
          index="13"
          eyebrow="Contact"
          title="Join the journey"
          titleId="contact-title"
          lead="Sponsors, schools, media, future teammates — if you want to be part of what we’re building, we want to hear from you."
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <fieldset>
              <legend className="mb-4 hud">Reason for contacting</legend>
              <div className="grid gap-2 xs:grid-cols-2">
                {REASONS.map((r) => (
                  <label
                    key={r.id}
                    className={`relative cursor-pointer border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-vn-bright ${
                      reason === r.id ? "border-vn-bright/60 bg-vn/10" : "border-white/[0.08] hover:border-white/25"
                    }`}
                  >
                    <input
                      type="radio"
                      name="reason-picker"
                      value={r.id}
                      checked={reason === r.id}
                      onChange={() => setReason(r.id)}
                      className="sr-only"
                    />
                    <span className="block font-display text-sm font-semibold uppercase text-white">{r.label}</span>
                    <span className="mt-1 block text-xs text-silver-dim">{r.body}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-10 space-y-6">
              <div>
                <div className="hud">Email</div>
                <a href={`mailto:${site.email}`} className="mt-2 inline-block break-all font-display text-xl text-white hover:text-vn-bright sm:text-2xl">
                  {site.email}
                </a>
                <div className="mt-2">
                  <PlaceholderHint>Set real email in src/data/site.ts</PlaceholderHint>
                </div>
              </div>
              <div>
                <div className="hud">Social</div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {site.socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="chip min-h-[40px] hover:border-white/40 hover:text-white">
                        {s.label} <span aria-hidden>↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <Reveal>
            <form onSubmit={onSubmit} noValidate className="corner-brackets relative border border-white/[0.08] bg-ink-900/70 p-6 backdrop-blur sm:p-10">
              <div className="mb-8 flex items-center justify-between hud">
                <span>Transmission form</span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Channel open
                </span>
              </div>
              <input type="hidden" name="reason" value={reason} />
              <div className="grid gap-6 sm:grid-cols-2">
                <Field name="name" label="Name" autoComplete="name" error={errors.name} field={field} labelCls={label} required />
                <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} field={field} labelCls={label} required />
              </div>
              <div className="mt-6">
                <Field name="organization" label="Organization (optional)" autoComplete="organization" field={field} labelCls={label} />
              </div>
              <div className="mt-6">
                <label className="relative block">
                  <span className="sr-only">Reason for contacting</span>
                  <select
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full border-0 border-b border-white/15 bg-transparent px-0 pb-3 pt-6 text-base text-white focus:border-vn-bright focus:outline-none focus:ring-0"
                  >
                    {REASONS.map((r) => (
                      <option key={r.id} value={r.id} className="bg-ink">
                        {r.label}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute left-0 top-0 font-mono text-[9px] uppercase tracking-[0.2em] text-silver-dim">
                    Reason
                  </span>
                </label>
              </div>
              <div className="mt-6">
                <Field name="message" label="Message" textarea error={errors.message} field={field} labelCls={label} required />
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <Magnetic type="submit" className="btn-primary">
                  {status === "sending" ? "Transmitting…" : "Send message"} <span aria-hidden>→</span>
                </Magnetic>
                <AnimatePresence>
                  {(status === "sent" || status === "error") && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className={`font-mono text-[11px] uppercase tracking-[0.18em] ${status === "sent" ? "text-emerald-400" : "text-vn-bright"}`}
                    >
                      {status === "sent"
                        ? site.formEndpoint
                          ? "Message received — we’ll be in touch."
                          : "Opening your email app…"
                        : "Something went wrong — please email us directly."}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  textarea,
  error,
  field,
  labelCls,
  autoComplete,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  error?: string;
  field: string;
  labelCls: string;
  autoComplete?: string;
  required?: boolean;
}) {
  const id = `f-${name}`;
  const common = {
    id,
    name,
    placeholder: label,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-err` : undefined,
    required,
    autoComplete,
    className: `${field} ${error ? "!border-vn-bright" : ""}`,
  };
  return (
    <div className="relative">
      {textarea ? <textarea rows={5} {...common} className={`${common.className} resize-none`} /> : <input type={type} {...common} />}
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      {error && (
        <p id={`${id}-err`} className="mt-2 text-xs text-vn-bright">
          {error}
        </p>
      )}
    </div>
  );
}
