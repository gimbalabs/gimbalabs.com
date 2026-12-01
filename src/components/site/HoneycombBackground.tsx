import { useId } from "react";

interface HoneycombBackgroundProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Fine-scale regular flat-top hexagonal lattice (R = 14 -> pattern 42 x 24.2487).
 * Kept intentionally low-visibility so typography and navigation remain effortless to read.
 */
export function HoneycombBackground({
  variant = "light",
  className,
}: HoneycombBackgroundProps) {
  const uid = useId().replace(/:/g, "");
  const patternId = `gl-honeycomb-${variant}-${uid}`;
  const isDark = variant === "dark";

  const strokeColor = isDark ? "#69C6C7" : "#008578";
  const strokeOpacity = isDark ? 0.085 : 0.07;

  return (
    <div
      aria-hidden="true"
      className={
        className ??
        "pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      }
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={patternId}
            width="42"
            height="24.2487"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 14 0 L 28 0 L 35 12.1244 L 28 24.2487 L 14 24.2487 L 7 12.1244 Z M 0 12.1244 L 7 12.1244 M 35 12.1244 L 42 12.1244"
              fill="none"
              stroke={strokeColor}
              strokeOpacity={strokeOpacity}
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {!isDark && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(248,247,242,0.22) 0%, rgba(248,247,242,0) 100%)",
          }}
        />
      )}
    </div>
  );
}
