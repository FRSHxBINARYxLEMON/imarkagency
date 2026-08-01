import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import ScrollReveal from "@/components/ScrollReveal";
import ServiceCard from "@/components/home/ServiceCard";
import { services } from "@/components/site";

export default function ServicesList() {
  return (
    <section className="py-16 md:py-24" id="services">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <ScrollReveal>
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
            What we do
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-2">
          {services.map((s, i) => (
            <ScrollReveal key={s.slug} delay={i * 0.05} className="h-full">
              <ServiceCard service={s} />
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-ember"
          >
            See all services
            <ArrowUpRight size={16} weight="bold" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
