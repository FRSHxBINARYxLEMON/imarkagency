import ScrollReveal from "@/components/ScrollReveal";
import CaseCard from "@/components/CaseCard";
import { cases } from "@/components/site";

export default function WorkPage() {
  const [featured, ...rest] = cases;

  return (
    <main>
      <section className="pb-16 pt-40 text-center md:pb-24 md:pt-48">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <ScrollReveal>
            <h1 className="mx-auto max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl">
              Work that brands remember
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Brands we built from scratch, identities we sharpened and markets
              we helped our clients own.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <ScrollReveal>
            <CaseCard
              item={featured}
              imageClassName="aspect-[16/9] md:aspect-[21/9]"
              priority
              className="mb-10 md:mb-16"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 md:gap-10">
            {rest.map((item, i) => (
              <ScrollReveal
                key={item.name}
                delay={(i % 3) * 0.08}
                className="h-full"
              >
                <CaseCard
                  item={item}
                  className={i === rest.length - 1 ? "h-full lg:col-span-3" : "h-full"}
                  imageClassName={
                    i === rest.length - 1
                      ? "aspect-[16/9] lg:aspect-[16/6]"
                      : "aspect-[4/3]"
                  }
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
