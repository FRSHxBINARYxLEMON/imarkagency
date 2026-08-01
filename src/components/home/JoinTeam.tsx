import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import ScrollReveal from "@/components/ScrollReveal";
import { contact } from "@/components/site";

export default function JoinTeam() {
  const mailto = `${contact.emailHref}?subject=${encodeURIComponent("WANT TO JOIN")}`;

  return (
    <section className="pb-16 md:pb-24" id="join">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ScrollReveal>
              <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-5xl">
                Join our team
              </h2>
            </ScrollReveal>
          </div>
          <div className="lg:col-span-6">
            <ScrollReveal delay={0.1}>
              <p className="text-base leading-relaxed text-muted md:text-lg">
                Whether you are a creative person in marketing, graphic design
                or any related field, and you are a hard worker who will go the
                extra mile to reach your goals, or you are searching for an
                internship opportunity, we want to hear from you.
              </p>
              <a
                href={mailto}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ce95f9] px-7 py-3.5 text-sm font-medium text-ink transition-all duration-200 hover:bg-[#b470ec] active:scale-[0.98]"
              >
                <EnvelopeSimple size={18} weight="bold" aria-hidden />
                Send your resume
              </a>
              <p className="mt-4 text-xs text-muted">
                Email us at {contact.email} with the subject &ldquo;WANT TO
                JOIN&rdquo;.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
