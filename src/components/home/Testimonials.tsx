"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Star, Quotes } from "@phosphor-icons/react/dist/ssr";
import ScrollReveal from "@/components/ScrollReveal";
import { testimonials } from "@/components/site";

function Stars() {
  return (
    <div className="flex items-center gap-1 text-ember" aria-label="5 star rating">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={15} weight="fill" aria-hidden />
      ))}
      <span className="text-sm font-medium text-ink">5.0</span>
    </div>
  );
}

export default function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      3000
    );
    return () => clearInterval(id);
  }, [reduce]);

  const active = testimonials[index];
  const others = [
    testimonials[(index + 1) % testimonials.length],
    testimonials[(index + 2) % testimonials.length],
  ];

  return (
    <section className="py-16 md:py-24" id="testimonials">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <ScrollReveal>
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
            Our clients say
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.figure
              key={active.name}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full flex-col justify-between rounded-lg bg-surface p-8 ring-1 ring-line md:p-14"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <Quotes
                    size={56}
                    weight="fill"
                    className="text-[#ce95f9]/60"
                    aria-hidden
                  />
                  <Stars />
                </div>
                <blockquote
                  className="mt-6 max-w-3xl font-display text-2xl font-medium leading-snug tracking-tight text-ink md:text-4xl"
                  aria-live="polite"
                >
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-line">
                  <Image
                    src={active.avatar}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
                <span>
                  <span className="block font-medium text-ink">{active.name}</span>
                  <span className="block text-sm text-muted">
                    {active.role} · {active.company}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {others.map((t) => (
              <ScrollReveal key={t.name} className="h-full">
                <figure className="flex h-full flex-col justify-between gap-6 rounded-lg bg-surface p-6 opacity-40 ring-1 ring-line md:p-8">
                  <blockquote className="text-sm leading-relaxed text-ink md:text-base">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <span className="relative h-9 w-9 overflow-hidden rounded-full ring-1 ring-line">
                      <Image
                        src={t.avatar}
                        alt=""
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-ink">
                        {t.name}
                      </span>
                      <span className="block text-xs text-muted">
                        {t.role} · {t.company}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
