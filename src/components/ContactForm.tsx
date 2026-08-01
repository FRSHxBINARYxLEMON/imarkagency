"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  CaretLeft,
  CaretRight,
  PaperPlaneTilt,
  Check,
  User,
  BuildingOffice,
  RocketLaunch,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { services } from "@/components/site";

type FormData = {
  name: string;
  email: string;
  phone: string;
  business: string;
  website: string;
  budget: string;
  service: string;
  message: string;
};

const steps = [
  { key: "details", label: "Personal Details", icon: User },
  { key: "about", label: "About You", icon: BuildingOffice },
  { key: "project", label: "Your Project", icon: RocketLaunch },
];

const budgets = [
  "Under $1,000",
  "$1,000 - $5,000",
  "$5,000 - $10,000",
  "$10,000+",
];

const inputClass =
  "w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink";

export default function ContactForm() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    business: "",
    website: "",
    budget: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (key: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) {
      setErrors((e) => {
        const copy = { ...e };
        delete copy[key];
        return copy;
      });
    }
  };

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!form.name.trim()) e.name = "Please tell us your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        e.email = "Please enter a valid email address.";
    }
    if (s === 1 && !form.business.trim()) {
      e.business = "Please tell us a bit about your business.";
    }
    if (s === 2) {
      if (!form.service) e.service = "Please choose the service you need.";
      if (!form.message.trim())
        e.message = "Please tell us a little about the project.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validate(step)) setStep((s) => Math.min(s + 1, 2));
  };

  const prev = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate(2)) {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-lg bg-surface px-8 py-20 text-center ring-1 ring-line">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-ember/15 text-ember">
          <Check size={32} weight="bold" />
        </span>
        <h3 className="mt-8 font-display text-3xl font-semibold tracking-tight text-ink">
          Your message was sent. Thanks!
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          We received your details and we will get back to you shortly. In the
          meantime, feel free to call us on +961 81 528 588.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-surface p-6 ring-1 ring-line md:p-10">
      <div className="mx-auto mb-10 flex w-full max-w-md items-center justify-between gap-3">
        {steps.map((s, i) => {
          const Icon = s.icon;
          const active = i <= step;
          return (
            <div key={s.key} className="flex flex-1 items-center justify-center gap-3">
              <div className="flex w-10 flex-col items-center gap-3">
                <span
                  className={cn(
                    "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-medium transition-colors",
                    i < step
                      ? "border-ember bg-ember text-ink"
                      : i === step
                        ? "border-ink bg-ink text-paper"
                        : "border-line text-muted"
                  )}
                >
                  {i < step ? <Check size={16} weight="bold" /> : i + 1}
                </span>
                <span
                  className={cn(
                    "hidden items-center gap-2 whitespace-nowrap text-xs font-medium tracking-wide sm:flex",
                    active ? "text-ink" : "text-muted"
                  )}
                >
                  <Icon size={14} aria-hidden />
                  {s.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={reduce ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -24 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {step === 0 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-red-600">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-ink">
                    Phone number <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="+961 00 000 000"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="business" className="mb-2 block text-sm font-medium text-ink">
                    Business name
                  </label>
                  <input
                    id="business"
                    type="text"
                    value={form.business}
                    onChange={(e) => set("business", e.target.value)}
                    placeholder="Your company or brand name"
                    className={inputClass}
                  />
                  {errors.business && (
                    <p className="mt-2 text-sm text-red-600">{errors.business}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="website" className="mb-2 block text-sm font-medium text-ink">
                    Website <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input
                    id="website"
                    type="url"
                    value={form.website}
                    onChange={(e) => set("website", e.target.value)}
                    placeholder="https://"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="budget" className="mb-2 block text-sm font-medium text-ink">
                    Budget <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <select
                    id="budget"
                    value={form.budget}
                    onChange={(e) => set("budget", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select a range</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="service" className="mb-2 block text-sm font-medium text-ink">
                    Service you need
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => set("service", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-2 text-sm text-red-600">{errors.service}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
                    About the project
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    placeholder="Tell us what you are building, the goals you have, and where your brand is today."
                    className={cn(inputClass, "resize-none")}
                  />
                  {errors.message && (
                    <p className="mt-2 text-sm text-red-600">{errors.message}</p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={prev}
            disabled={step === 0}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-all duration-200 active:scale-[0.98]",
              step === 0
                ? "cursor-not-allowed border-line/50 text-muted/50"
                : "text-ink hover:border-ink"
            )}
          >
            <CaretLeft size={16} weight="bold" />
            Prev
          </button>

          {step < 2 ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-medium text-paper transition-all duration-200 hover:bg-midnight active:scale-[0.98]"
            >
              Next
              <CaretRight size={16} weight="bold" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-ember px-7 py-3 text-sm font-medium text-ink transition-all duration-200 hover:bg-ink hover:text-paper active:scale-[0.98]"
            >
              Send message
              <PaperPlaneTilt size={16} weight="bold" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
