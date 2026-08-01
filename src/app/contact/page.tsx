import {
  Phone,
  EnvelopeSimple,
  MapPin,
  InstagramLogo,
  FacebookLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";
import { contact } from "@/components/site";

const details = [
  {
    icon: Phone,
    label: "Call us",
    value: contact.phone,
    href: contact.phoneHref,
  },
  {
    icon: EnvelopeSimple,
    label: "Email us",
    value: contact.email,
    href: contact.emailHref,
  },
  {
    icon: MapPin,
    label: "Based in",
    value: contact.location,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <main>
      <section className="pb-16 pt-40 text-center md:pb-24 md:pt-48">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <ScrollReveal>
            <h1 className="mx-auto max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl">
              Let&apos;s talk. Today, not tomorrow.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Tell us about you so we can understand how to help in the best
              possible way. This is valuable, so that we can direct you to the
              ideal team.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {details.map((d) => {
                const Icon = d.icon;
                const inner = (
                  <>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ember/15 text-ember-deep">
                      <Icon size={20} weight="bold" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                        {d.label}
                      </span>
                      <span className="mt-1 block font-display text-xl font-semibold tracking-tight text-ink">
                        {d.value}
                      </span>
                    </span>
                  </>
                );
                return d.href ? (
                  <a
                    key={d.label}
                    href={d.href}
                    className="flex items-center gap-5 rounded-lg bg-surface p-6 ring-1 ring-line transition-colors hover:ring-ink"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={d.label}
                    className="flex items-center gap-5 rounded-lg bg-surface p-6 ring-1 ring-line"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ScrollReveal>
              <div className="flex h-full flex-col items-start justify-between gap-6 rounded-lg bg-ink p-8 md:p-10">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-paper md:text-3xl">
                  Follow our work
                </h2>
                <div className="flex items-center gap-3">
                  <a
                    href={contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-ember hover:text-ink"
                  >
                    <InstagramLogo size={19} weight="bold" />
                  </a>
                  <a
                    href={contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-ember hover:text-ink"
                  >
                    <FacebookLogo size={19} weight="bold" />
                  </a>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-ember hover:text-ink"
                  >
                    <LinkedinLogo size={19} weight="bold" />
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
