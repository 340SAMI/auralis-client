"use client";

import { useState } from "react";
import Link from "next/link";

const CONTACT_OPTIONS = [
  {
    icon: (
      <svg className="h-5 w-5 text-[#14532D]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: "Email Support",
    value: "support@auralis.app",
    href: "mailto:support@auralis.app",
    sublabel: "Typical reply within 24 hours",
  },
  {
    icon: (
      <svg className="h-5 w-5 text-[#14532D]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    label: "Live Chat",
    value: "Chat with us now",
    href: "/chat",
    sublabel: "Available for registered users",
  },
  {
    icon: (
      <svg className="h-5 w-5 text-[#14532D]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    ),
    label: "Help Center",
    value: "Browse our FAQ",
    href: "/faq",
    sublabel: "Common questions answered",
  },
];

type FormStatus = "idle" | "sending" | "sent" | "error";

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    // Simulated form send — replace with real API call
    await new Promise((r) => setTimeout(r, 1400));
    setFormStatus("sent");
  };

  return (
    <main className="min-h-screen bg-[#FAFAF8]">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 -top-20 h-[340px] w-[340px] rounded-full bg-[#14532D]/5 blur-3xl" />
          <div className="absolute -right-20 top-10 h-[280px] w-[280px] rounded-full bg-[#F97316]/7 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-2xl px-6 text-center md:px-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/15 bg-[#14532D]/6 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#14532D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            Get in Touch
          </span>
          <h1 className="mt-5 font-[family-name:var(--font-fraunces)] text-4xl font-bold tracking-tight text-[#1F2320] sm:text-5xl">
            We&rsquo;d love to hear from you
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#1F2320]/65">
            Have a question, feedback, or a feature request? Reach out — our team typically responds within 24 hours.
          </p>
        </div>
      </section>

      {/* ── Contact Options + Form ── */}
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_2fr]">

            {/* Left: Contact Channels */}
            <div className="space-y-4">
              {CONTACT_OPTIONS.map((opt) => (
                <Link
                  key={opt.label}
                  href={opt.href}
                  className="group flex items-start gap-4 rounded-2xl border border-[#14532D]/10 bg-white p-5 shadow-xs transition-all duration-300 hover:border-[#14532D]/25 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#14532D]/10 bg-[#14532D]/5 transition-colors group-hover:bg-[#14532D]/10">
                    {opt.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1F2320]/50">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#14532D]">{opt.value}</p>
                    <p className="mt-0.5 text-xs text-[#1F2320]/55">{opt.sublabel}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Right: Contact Form */}
            <div className="rounded-2xl border border-[#14532D]/10 bg-white p-8 shadow-xs">
              {formStatus === "sent" ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#14532D]/10 text-[#14532D]">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-fraunces)] text-2xl font-bold text-[#1F2320]">
                    Message sent!
                  </h3>
                  <p className="mt-2 text-sm text-[#1F2320]/65">
                    Thanks for reaching out. We&rsquo;ll be in touch within 24 hours.
                  </p>
                  <button
                    onClick={() => { setFormStatus("idle"); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="mt-6 text-xs font-medium text-[#14532D] underline underline-offset-4 hover:no-underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-[#1F2320]/70">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Alex Rivera"
                        className="mt-1.5 w-full rounded-xl border border-[#1F2320]/12 bg-[#FAFAF8] px-4 py-2.5 text-sm text-[#1F2320] placeholder:text-[#1F2320]/35 focus:border-[#14532D]/50 focus:outline-none focus:ring-2 focus:ring-[#14532D]/15"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#1F2320]/70">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#1F2320]/12 bg-[#FAFAF8] px-4 py-2.5 text-sm text-[#1F2320] placeholder:text-[#1F2320]/35 focus:border-[#14532D]/50 focus:outline-none focus:ring-2 focus:ring-[#14532D]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold text-[#1F2320]/70">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-[#1F2320]/12 bg-[#FAFAF8] px-4 py-2.5 text-sm text-[#1F2320] focus:border-[#14532D]/50 focus:outline-none focus:ring-2 focus:ring-[#14532D]/15"
                    >
                      <option value="">Select a topic...</option>
                      <option value="itinerary">Itinerary question</option>
                      <option value="billing">Billing & subscription</option>
                      <option value="bug">Report a bug</option>
                      <option value="feature">Feature request</option>
                      <option value="other">Something else</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#1F2320]/70">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describe your question or feedback..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-[#1F2320]/12 bg-[#FAFAF8] px-4 py-2.5 text-sm text-[#1F2320] placeholder:text-[#1F2320]/35 focus:border-[#14532D]/50 focus:outline-none focus:ring-2 focus:ring-[#14532D]/15"
                    />
                  </div>

                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={formStatus === "sending"}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#14532D] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#14532D]/90 hover:shadow-md disabled:opacity-60"
                  >
                    {formStatus === "sending" ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
