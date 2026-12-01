import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";
import type { SubProgramTheme } from "~/data/site-content";

interface StorySectionProps {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  scheduleLabel?: string;
  theme?: SubProgramTheme;
  imageSrc?: string;
  reverse?: boolean;
  showVideoBadge?: boolean;
}

const HIGHLIGHT_PILLS: Record<SubProgramTheme, string> = {
  teal: "border border-[#008578]/25 bg-[#00DCC8]/20 text-[#001E64]",
  dandelion: "border border-[#008578]/25 bg-[#69C6C7]/25 text-[#001E64]",
  plutus: "border border-[#001E64]/20 bg-[#001E64]/10 text-[#001E64]",
  csk: "border border-[#001E64]/18 bg-[#EFECE3] text-[#001E64]",
};

export function StorySection({
  title,
  subtitle,
  description,
  highlights,
  ctaLabel,
  ctaHref,
  scheduleLabel,
  theme = "teal",
  imageSrc,
  reverse = false,
  showVideoBadge = false,
}: StorySectionProps) {
  return (
    <article className="border-t border-[#001E64]/14 bg-white/85 backdrop-blur-[2px] last:border-b">
      <div className="mx-auto grid max-w-[1320px] lg:grid-cols-2">
        <div
          className={`group relative flex min-h-[320px] flex-col justify-between overflow-hidden p-8 sm:min-h-[420px] sm:p-12 ${
            reverse ? "lg:order-2 lg:border-l lg:border-[#001E64]/14" : "lg:order-1 lg:border-r lg:border-[#001E64]/14"
          } bg-[#EFECE3]`}
        >
          {imageSrc ? (
            <>
              <div className="gl-photo-frame absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageSrc}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070E2B]/85 via-[#070E2B]/30 to-transparent"
              />
            </>
          ) : null}

          <div className="relative z-10 flex items-center justify-between gap-3">
            {scheduleLabel ? (
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                  imageSrc ? "border border-[#69C6C7]/35 bg-[#070E2B]/85 text-[#00DCC8]" : HIGHLIGHT_PILLS[theme]
                }`}
              >
                {scheduleLabel}
              </span>
            ) : (
              <span />
            )}
            {showVideoBadge && (
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#00DCC8] text-[#070E2B]">
                <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
              </span>
            )}
          </div>

          <div className="relative z-10 mt-10">
            <p
              className={`font-display text-2xl font-medium leading-tight sm:text-3xl ${
                imageSrc ? "text-white" : "text-[#001E64]"
              }`}
            >
              {subtitle}
            </p>
          </div>
        </div>

        <div
          className={`flex min-w-0 flex-col justify-center p-6 sm:p-12 lg:p-16 ${
            reverse ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <h3 className="gl-display-md text-[#001E64]">{title}</h3>
          <p className="mt-4 max-w-[54ch] text-base leading-7 text-[#3E4C63]">
            {description}
          </p>

          <ul className="mt-6 space-y-2.5">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#008578]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href={ctaHref}
              className="gl-btn-step inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#001E64] px-5 text-sm font-medium text-white hover:bg-[#032A79]"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
