import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SubProgramTheme } from "~/data/site-content";

export interface ContentCardData {
  id: string;
  title: string;
  description: string;
  href: string;
  meta?: string;
  badge?: string;
  theme?: SubProgramTheme;
  preview?: string;
}

const BADGE_TINT: Record<SubProgramTheme, string> = {
  teal: "border border-[#008578]/25 bg-[#00DCC8]/20 text-[#001E64]",
  dandelion: "border border-[#008578]/25 bg-[#69C6C7]/25 text-[#001E64]",
  plutus: "border border-[#001E64]/20 bg-[#001E64]/10 text-[#001E64]",
  csk: "border border-[#001E64]/18 bg-[#EFECE3] text-[#001E64]",
};

export function ContentCard({
  title,
  description,
  href,
  meta,
  badge,
  theme = "teal",
  preview,
}: ContentCardData) {
  return (
    <Link
      href={href}
      className="gl-card-link group flex h-full flex-col justify-between border-t border-[#001E64]/14 bg-white/90 pt-6 pb-4 backdrop-blur-[2px] sm:border sm:p-6"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          {badge ? (
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${BADGE_TINT[theme]}`}>
              {badge}
            </span>
          ) : (
            <span />
          )}
          {meta && (
            <span className="font-mono-tabular text-xs text-[#3E4C63]">{meta}</span>
          )}
        </div>

        <h3 className="font-display mt-5 text-xl font-medium leading-snug text-[#001E64] group-hover:underline">
          {title}
        </h3>
        <p className="mt-2.5 text-sm leading-6 text-[#3E4C63]">{description}</p>

        {preview && (
          <code className="font-mono-tabular mt-4 block truncate rounded-md border border-[#001E64]/14 bg-[#EFECE3]/60 px-3 py-2 text-[12px] text-[#001E64]">
            <span className="text-[#008578]">$ </span>
            {preview}
          </code>
        )}
      </div>

      <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#008578] group-hover:text-[#001E64]">
        <span>Explore</span>
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

interface ContentCardSectionProps {
  title: string;
  seeAllLabel?: string;
  seeAllHref?: string;
  items: ContentCardData[];
  surface?: "paper" | "white";
}

export function ContentCardSection({
  title,
  seeAllLabel = "See All",
  seeAllHref,
  items,
}: ContentCardSectionProps) {
  return (
    <section className="border-b border-[#001E64]/14 bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="gl-display-md text-[#001E64]">{title}</h2>
          {seeAllHref && (
            <Link
              href={seeAllHref}
              className="gl-btn-step inline-flex items-center gap-2 rounded-full border border-[#001E64]/20 bg-white/90 px-4 py-2 text-xs font-medium text-[#001E64] hover:border-[#008578]"
            >
              <span>{seeAllLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ContentCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
