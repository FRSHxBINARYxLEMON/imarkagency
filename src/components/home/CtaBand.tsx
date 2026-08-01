import { Phone } from "@phosphor-icons/react/dist/ssr";
import ScrollReveal from "@/components/ScrollReveal";
import LinkButton from "@/components/LinkButton";
import { contact } from "@/components/site";

export default function CtaBand() {
  return (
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
                  Are you ready to make your mark?
                </h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/70 md:text-lg">
                  A very professional team led by creativity and innovative
                  thinking. If you are ready to take your business to the next
                  level, let&apos;s talk now.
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
                  <Phone size={16} weight="bold" className="text-ember" aria-hidden />
                  {contact.phone}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
