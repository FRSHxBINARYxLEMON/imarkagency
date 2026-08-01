import { clients } from "@/components/site";

export default function LogoMarquee() {
  const row = [...clients, ...clients];

  return (
    <section className="py-8 md:py-10" aria-label="Our clients">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max items-center">
          {row.map((client, i) => (
            <span key={`${client}-${i}`} className="flex items-center">
              <span className="whitespace-nowrap px-14 font-display text-lg font-semibold tracking-tight text-muted/70 transition-colors hover:text-ink md:px-16 md:text-xl">
                {client}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
