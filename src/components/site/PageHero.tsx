import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { SubProgramTheme } from "~/data/site-content";

interface Crumb {
  label: string;
  href?: string;
}

interface HeroAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  external?: boolean;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  theme?: SubProgramTheme;
  variant?: "honeycomb" | "photo" | "paper";
  backgroundImage?: string;
  sideImage?: string;
  sideImagePosition?: string;
  breadcrumbs?: Crumb[];
  actions?: HeroAction[];
  badgeText?: string;
}

const ACCENT_PILL: Record<SubProgramTheme, string> = {
  teal: "border border-[#008578]/25 bg-[#00DCC8]/20 text-[#001E64]",
  plutus: "border border-[#001E64]/20 bg-[#001E64]/10 text-[#001E64]",
  dandelion: "border border-[#008578]/25 bg-[#69C6C7]/25 text-[#001E64]",
  csk: "border border-[#001E64]/18 bg-[#EFECE3] text-[#001E64]",
};

export function PageHero({
  title,
  subtitle,
  description,
  theme = "teal",
  variant = "honeycomb",
  backgroundImage,
  sideImage,
  sideImagePosition = "object-center",
  breadcrumbs,
  actions,
  badgeText,
}: PageHeroProps) {
  const hasPhotoBg = variant === "photo" && Boolean(backgroundImage);

  return (
    <section className="relative isolate border-b border-[#001E64]/14 bg-transparent text-[#0F172A]">
      <div
        className={`mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-6 pt-12 pb-16 sm:px-10 sm:pt-16 sm:pb-20 ${
          sideImage || hasPhotoBg
            ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16"
            : ""
        }`}
      >
        <div className="min-w-0">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#3E4C63]">
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <li key={`${crumb.label}-${idx}`} className="flex items-center gap-1.5">
                      {idx > 0 && (
                        <ChevronRight className="h-3.5 w-3.5 text-[#008578]" aria-hidden="true" />
                      )}
                      {crumb.href && !isLast ? (
                        <Link
                          href={crumb.href}
                          className="inline-flex min-h-[28px] items-center hover:text-[#001E64] hover:underline"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span
                          className="font-medium text-[#001E64]"
                          aria-current={isLast ? "page" : undefined}
                        >
                          {crumb.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          {badgeText && (
            <span
              className={`mb-5 inline-block rounded-full px-3.5 py-1 text-xs font-medium ${ACCENT_PILL[theme]}`}
            >
              {badgeText}
            </span>
          )}

          <h1 className="gl-display-lg gl-enter max-w-4xl text-[#001E64]">{title}</h1>

          {subtitle && (
            <p className="gl-enter gl-enter-2 mt-5 max-w-2xl text-xl leading-snug font-normal text-[#0F172A] sm:text-2xl">
              {subtitle}
            </p>
          )}

          {description && (
            <p className="gl-enter gl-enter-2 mt-4 max-w-2xl text-base leading-7 text-[#3E4C63] sm:text-lg">
              {description}
            </p>
          )}

          {actions && actions.length > 0 && (
            <div className="gl-enter gl-enter-3 mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {actions.slice(0, 2).map((action) => {
                const isPrimary = action.variant !== "secondary";
                const cls = isPrimary
                  ? "gl-btn-step inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#001E64] px-6 text-sm font-medium text-white hover:bg-[#032A79]"
                  : "gl-btn-step inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#001E64]/20 bg-white/90 px-6 text-sm font-medium text-[#001E64] hover:border-[#008578]";

                if (action.external) {
                  return (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cls}
                    >
                      {action.label}
                    </a>
                  );
                }
                return (
                  <Link key={action.label} href={action.href} className={cls}>
                    {action.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {(sideImage ?? backgroundImage) && (
          <div className="gl-enter gl-enter-3 min-w-0">
            <div className="gl-photo-frame aspect-[4/3] overflow-hidden rounded-xl border border-[#001E64]/14 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sideImage ?? backgroundImage}
                alt=""
                aria-hidden="true"
                className={`h-full w-full object-cover ${sideImagePosition}`}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
