import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { PpblIntention } from "~/data/site-content";

export interface QuadrantItem {
  code: string;
  title: string;
  description: string;
  linkLabel?: string;
  href?: string;
}

interface Quadrant2x2Props {
  title: string;
  lead?: string;
  centerLabel: string;
  items: QuadrantItem[];
  surface?: "paper" | "white";
}

const ARC_SEGMENTS = [
  { idx: 0, startDeg: 184, endDeg: 266, pointerDeg: -45 },
  { idx: 1, startDeg: 274, endDeg: 356, pointerDeg: 45 },
  { idx: 2, startDeg: 94, endDeg: 176, pointerDeg: -135 },
  { idx: 3, startDeg: 4, endDeg: 86, pointerDeg: 135 },
] as const;

function polarToCartesian(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: Number((cx + r * Math.cos(rad)).toFixed(2)),
    y: Number((cy + r * Math.sin(rad)).toFixed(2)),
  };
}

function describeArc(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const start = polarToCartesian(cx, cy, r, endDeg);
  const end = polarToCartesian(cx, cy, r, startDeg);
  const largeArcFlag = endDeg - startDeg <= 180 ? "0" : "1";
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

export function Quadrant2x2({
  title,
  lead,
  centerLabel,
  items,
}: Quadrant2x2Props) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activePointerDeg =
    ARC_SEGMENTS.find((s) => s.idx === activeIdx)?.pointerDeg ?? -45;

  return (
    <section className="border-b border-[#001E64]/14 bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="gl-display-md text-[#001E64]">{title}</h2>
          {lead && <p className="mt-4 text-base leading-7 text-[#3E4C63]">{lead}</p>}
        </div>

        <div className="relative mt-14 border-y border-[#001E64]/14 bg-white/90 backdrop-blur-[2px] md:border">
          <div className="grid md:grid-cols-2">
            {items.slice(0, 4).map((item, idx) => {
              const isActive = activeIdx === idx;
              const borderClasses = [
                "border-b border-[#001E64]/14 md:border-r lg:pr-24 lg:pb-20",
                "border-b border-[#001E64]/14 lg:pl-24 lg:pb-20",
                "border-b md:border-b-0 border-[#001E64]/14 md:border-r lg:pr-24 lg:pt-20",
                "lg:pl-24 lg:pt-20",
              ][idx];

              return (
                <div
                  key={item.code}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex min-w-0 cursor-pointer flex-col justify-between p-6 transition-colors sm:p-10 lg:p-12 ${borderClasses} ${
                    isActive ? "bg-[#EFECE3]/65" : "bg-transparent hover:bg-[#EFECE3]/40"
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono-tabular inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                        isActive
                          ? "bg-[#001E64] text-[#00DCC8]"
                          : "border border-[#001E64]/18 bg-white text-[#3E4C63]"
                      }`}
                    >
                      {item.code}
                    </span>
                    <h3 className="font-display mt-5 text-xl font-medium tracking-[-0.02em] text-[#001E64] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-[44ch] text-sm leading-6 text-[#3E4C63] sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  {item.href && item.linkLabel && (
                    <div className="mt-6">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#008578] underline-offset-4 hover:text-[#001E64] hover:underline"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Center Rotating 4-Arc Dial (Google Doc image2 motif) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 hidden h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#001E64]/15 bg-white lg:flex"
          >
            <svg viewBox="0 0 160 160" className="h-32 w-32">
              <circle
                cx="80"
                cy="80"
                r="72"
                fill="none"
                stroke="#E2E8F0"
                strokeDasharray="3 3"
              />
              {ARC_SEGMENTS.map((seg) => {
                const isSelected = seg.idx === activeIdx;
                return (
                  <path
                    key={seg.idx}
                    d={describeArc(80, 80, 58, seg.startDeg, seg.endDeg)}
                    fill="none"
                    stroke={isSelected ? "#00DCC8" : "#E2E8F0"}
                    strokeWidth={isSelected ? 10 : 7}
                    strokeLinecap="round"
                  />
                );
              })}
              <g
                style={{
                  transform: `rotate(${activePointerDeg}deg)`,
                  transformOrigin: "80px 80px",
                  transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <line x1="80" y1="38" x2="80" y2="16" stroke="#001E64" strokeWidth="2" />
                <circle cx="80" cy="16" r="3.5" fill="#00DCC8" stroke="#001E64" strokeWidth="1.5" />
              </g>
            </svg>

            <div className="absolute flex h-[72px] w-[72px] flex-col items-center justify-center rounded-full bg-[#070E2B] px-1.5 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/gimbalabs-mark-teal.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4"
              />
              <span className="font-mono-tabular mt-1 text-[8px] font-medium tracking-wider text-white uppercase">
                {centerLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface Selector4x1Props {
  title: string;
  lead?: string;
  intentions: PpblIntention[];
  surface?: "paper" | "white";
}

export function Selector4x1({
  title,
  lead,
  intentions,
}: Selector4x1Props) {
  const [activeKey, setActiveKey] = useState<PpblIntention["key"]>(
    intentions[0]?.key ?? "A",
  );
  const current = intentions.find((i) => i.key === activeKey) ?? intentions[0];

  if (!current) return null;

  return (
    <section className="border-b border-[#001E64]/14 bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        <div className="max-w-2xl">
          <h2 className="gl-display-md text-[#001E64]">{title}</h2>
          {lead && <p className="mt-3 text-base leading-7 text-[#3E4C63]">{lead}</p>}
        </div>

        <div className="mt-10 grid border border-[#001E64]/14 bg-white/92 backdrop-blur-[2px] lg:grid-cols-[310px_minmax(0,1fr)]">
          <div
            role="tablist"
            aria-label={title}
            className="grid grid-cols-2 border-b border-[#001E64]/14 lg:grid-cols-1 lg:border-r lg:border-b-0"
          >
            {intentions.map((item) => {
              const selected = item.key === current.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveKey(item.key)}
                  className={`flex min-h-[68px] min-w-0 items-center gap-3 border-b border-[#001E64]/12 px-4 py-4 text-left transition-colors last:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#001E64] sm:gap-3.5 sm:px-5 ${
                    selected
                      ? "bg-[#070E2B] text-white"
                      : "bg-white text-[#001E64] hover:bg-[#EFECE3]/60"
                  }`}
                >
                  <span
                    className={`font-mono-tabular inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                      selected
                        ? "bg-[#00DCC8] text-[#070E2B]"
                        : "border border-[#001E64]/18 text-[#3E4C63]"
                    }`}
                  >
                    {item.key}
                  </span>
                  <span className="font-display text-sm font-medium sm:text-base">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="flex min-w-0 flex-col justify-between p-6 sm:p-12">
            <div>
              <span className="inline-block rounded-full border border-[#008578]/25 bg-[#00DCC8]/18 px-3 py-0.5 text-xs font-medium text-[#001E64]">
                Intention {current.key}
              </span>
              <h3 className="font-display mt-4 text-2xl font-medium tracking-[-0.02em] text-[#001E64] sm:text-3xl">
                {current.headline}
              </h3>
              <p className="mt-4 max-w-[65ch] text-base leading-7 text-[#3E4C63]">
                {current.summary}
              </p>

              <ul className="mt-6 space-y-2.5">
                {current.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-[#0F172A] sm:text-base"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#008578]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#001E64]/14 pt-6">
              <Link
                href={current.outcomeHref}
                className="gl-btn-step inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#001E64] px-5 text-sm font-medium text-white hover:bg-[#032A79]"
              >
                <span>{current.outcomeLinkLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
