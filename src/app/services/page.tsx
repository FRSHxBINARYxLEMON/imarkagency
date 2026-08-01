import Image from "next/image";
import {
  Check,
  Megaphone,
  Palette,
  VideoCamera,
  Browser,
  Phone,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react/dist/lib/types";
import ScrollReveal from "@/components/ScrollReveal";
import LinkButton from "@/components/LinkButton";
import { services, contact, type Service } from "@/components/site";
import { cn } from "@/lib/cn";

const serviceIcons: Record<string, Icon> = {
  "digital-marketing": Megaphone,
  branding: Palette,
  "content-creation": VideoCamera,
  "web-design": Browser,
};

function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = serviceIcons[slug] ?? Megaphone;
  return (
    <span
      className={cn(
        "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ember/10 text-ember-deep",
        className
      )}
    >
      <Icon size={24} weight="bold" aria-hidden />
    </span>
  );
}

function Includes({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-ink"
        >
          <Check size={14} weight="bold" className="shrink-0 text-ember" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

function EditorialBlock({ s }: { s: Service }) {
  return (
    <section id={s.slug} className="scroll-mt-28 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
          <ServiceIcon slug={s.slug} className="md:col-span-2" />
          <div className="md:col-span-10">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              {s.title}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {s.short}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <p className="max-w-lg text-base leading-relaxed text-muted">{s.intro}</p>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              What&apos;s included
            </h3>
            <div className="mt-5">
              <Includes items={s.includes} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SplitBlock({ s, flip }: { s: Service; flip?: boolean }) {
  return (
    <section id={s.slug} className="scroll-mt-28 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div
          className={cn(
            "grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
          )}
        >
          <div
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-lg bg-surface ring-1 ring-line",
              flip && "lg:order-2"
            )}
          >
            <Image
              src={s.image ?? `https://picsum.photos/seed/${s.seed}/1200/900`}
              alt={s.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className={cn(flip && "lg:order-1")}>
            <ServiceIcon slug={s.slug} />
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              {s.title}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
              {s.intro}
            </p>
            <div className="mt-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                What&apos;s included
              </h3>
              <div className="mt-5">
                <Includes items={s.includes} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <main>
      <section className="pb-16 pt-40 text-center md:pb-24 md:pt-48">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <ScrollReveal>
            <h1 className="mx-auto max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl">
              Services that move your brand forward
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Strategy, creativity and delivery under one roof. Pick a service
              or let us guide the whole journey.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <EditorialBlock s={services[0]} />
      <SplitBlock s={services[1]} />
      <SplitBlock s={services[2]} flip />
      <EditorialBlock s={services[3]} />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-lg bg-ink px-8 py-16 md:px-16 md:py-24">
              <span
                className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-ember/20 blur-3xl"
                aria-hidden
              />
              <span
                className="pointer-events-none absolute -bottom-32 -left-16 h-[28rem] w-[28rem] rounded-full bg-iris/20 blur-3xl"
                aria-hidden
              />
              <div className="relative flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-paper md:text-6xl">
                    Not sure where to start?
                  </h2>
                  <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/70 md:text-lg">
                    Tell us where your brand is today and we will map the right
                    path forward, free of charge.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-4">
                  <LinkButton href="/contact" withArrow variant="invert">
                    Let&apos;s Talk
                  </LinkButton>
                  <a
                    href={contact.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-paper/80 transition-colors hover:text-paper"
                  >
                    <Phone
                      size={16}
                      weight="bold"
                      className="text-ember"
                      aria-hidden
                    />
                    {contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
