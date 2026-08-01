"use client";

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
} from "motion/react";
import {
  ArrowUpRight,
  Megaphone,
  Palette,
  VideoCamera,
  Browser,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react/dist/lib/types";
import type { Service } from "@/components/site";

const serviceIcons: Record<string, Icon> = {
  "digital-marketing": Megaphone,
  branding: Palette,
  "content-creation": VideoCamera,
  "web-design": Browser,
};

type ServiceCardProps = {
  service: Service;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = serviceIcons[service.slug] ?? Megaphone;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(255, 116, 58, 0.15), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <Link
      href={`/services#${service.slug}`}
      onMouseMove={handleMouseMove}
      className="group relative flex h-full flex-col justify-between rounded-2xl bg-surface p-8 ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:ring-ember/40 hover:shadow-[0_24px_60px_-28px_rgba(19,28,53,0.35)] motion-reduce:transition-none md:p-10"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl motion-reduce:hidden"
        style={{ background: glow }}
      />
      <div className="relative flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ember/10 text-ember-deep transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
          <Icon size={24} weight="bold" aria-hidden />
        </span>
      </div>
      <div className="relative mt-6">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
          {service.short}
        </p>
      </div>
      <div className="relative mt-8 flex items-center gap-2 text-sm font-medium text-ink">
        Learn more
        <ArrowUpRight
          size={16}
          weight="bold"
          aria-hidden
          className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}
