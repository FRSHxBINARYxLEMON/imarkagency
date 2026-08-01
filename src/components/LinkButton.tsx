import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "ember" | "dark" | "ghost" | "invert";
  withArrow?: boolean;
  className?: string;
  external?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-200 active:scale-[0.98]";

const variants = {
  ember: "bg-ember text-ink hover:bg-ink hover:text-paper",
  dark: "bg-ink text-paper hover:bg-midnight",
  ghost:
    "rounded-full border border-line text-ink hover:border-ink",
  invert: "bg-ink text-paper hover:bg-ember hover:text-ink",
};

export default function LinkButton({
  href,
  children,
  variant = "ember",
  withArrow = false,
  className,
  external = false,
}: LinkButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
        {withArrow && <ArrowUpRight size={18} weight="bold" aria-hidden />}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {withArrow && <ArrowUpRight size={18} weight="bold" aria-hidden />}
    </Link>
  );
}
