import Image from "next/image";
import type { CaseItem } from "@/components/site";
import { cn } from "@/lib/cn";

type CaseCardProps = {
  item: CaseItem;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export default function CaseCard({
  item,
  className,
  imageClassName,
  priority = false,
}: CaseCardProps) {
  return (
    <article className={cn("group", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-lg bg-surface ring-1 ring-line",
          imageClassName
        )}
      >
        <Image
          src={`https://picsum.photos/seed/${item.seed}/1200/800`}
          alt={`${item.name} project`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
            {item.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{item.tags.join(" / ")}</p>
        </div>
        <span className="mt-1 shrink-0 font-display text-sm text-muted">
          {item.year}
        </span>
      </div>
    </article>
  );
}
