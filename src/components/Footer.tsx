import Link from "next/link";
import {
  Phone,
  EnvelopeSimple,
  InstagramLogo,
  FacebookLogo,
  LinkedinLogo,
  MapPin,
} from "@phosphor-icons/react/dist/ssr";
import Logo from "@/components/Logo";
import { services, contact } from "@/components/site";

export default function Footer() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              A different creative agency. We work with a focus on creativity,
              uniqueness and professional branding, combining amazing designs
              with real results.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-transparent text-ink transition-colors duration-200 hover:bg-ember/10"
              >
                <InstagramLogo size={18} weight="bold" />
              </a>
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-transparent text-ink transition-colors duration-200 hover:bg-ember/10"
              >
                <FacebookLogo size={18} weight="bold" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-transparent text-ink transition-colors duration-200 hover:bg-ember/10"
              >
                <LinkedinLogo size={18} weight="bold" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Services
            </h3>
            <ul className="mt-6 space-y-3.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-sm text-ink transition-colors hover:text-ember"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Get in touch
            </h3>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-3 text-sm text-ink transition-colors hover:text-ember"
                >
                  <Phone size={18} weight="bold" className="text-ember" />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="inline-flex items-center gap-3 text-sm text-ink transition-colors hover:text-ember"
                >
                  <EnvelopeSimple size={18} weight="bold" className="text-ember" />
                  {contact.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-3 text-sm text-muted">
                <MapPin size={18} weight="bold" className="text-ember" />
                {contact.location}
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-all duration-200 hover:bg-ember hover:text-ink active:scale-[0.98]"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 py-8 text-xs text-muted md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} iMark Agency. All rights reserved.</span>
          <span className="font-display text-sm font-semibold tracking-tight text-ink">
            Make Your Mark
          </span>
        </div>
      </div>
    </footer>
  );
}
