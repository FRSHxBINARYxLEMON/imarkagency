import Link from "next/link";
import type { ReactNode } from "react";

type FoldCtaProps = {
  href: string;
  children: ReactNode;
};

const POINTS = Array.from({ length: 10 });

export default function FoldCta({ href, children }: FoldCtaProps) {
  return (
    <Link href={href} className="fold-cta">
      <span className="fold-cta__fold" aria-hidden />
      <span className="fold-cta__points" aria-hidden>
        {POINTS.map((_, i) => (
          <i key={i} />
        ))}
      </span>
      <span className="fold-cta__inner">
        <svg
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
          aria-hidden
        >
          <polyline points="13.18 1.37 13.18 9.64 21.45 9.64 10.82 22.63 10.82 14.36 2.55 14.36 13.18 1.37" />
        </svg>
        {children}
      </span>
    </Link>
  );
}
