import ScrollReveal from "@/components/ScrollReveal";
import FoldCta from "@/components/FoldCta";
import LinkButton from "@/components/LinkButton";

export default function Hero() {
  return (
    <section className="flex min-h-[calc(100dvh-5.75rem)] items-center pb-10 pt-32 md:min-h-[calc(100dvh-6.75rem)] md:pt-36">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <ScrollReveal>
            <span className="inline-flex items-center rounded-full border border-ember/30 bg-ember/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ember-deep">
              A different creative agency
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="mt-10 font-display text-6xl font-bold leading-[0.95] tracking-tight text-ink md:text-7xl">
              Unlock Growth With
              <br />
              Our Creative <span className="text-ember">Approach.</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
              <FoldCta href="/contact">Get Started</FoldCta>
              <LinkButton href="/services" variant="ghost">
                Check Services
              </LinkButton>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
