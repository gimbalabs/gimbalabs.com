import { useCallback, useEffect, useRef } from "react";

export interface HeroProgramItem {
  id: "pbl" | "plutus" | "dandelion" | "calendar";
  label: string;
}

const HERO_PROGRAMS: HeroProgramItem[] = [
  { id: "pbl", label: "Project-Based Learning" },
  { id: "plutus", label: "Plutus PBL" },
  { id: "dandelion", label: "Dandelion APIs" },
  { id: "calendar", label: "Playground & Calendar" },
];

interface Grain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  r: number;
  color: string;
}

interface ActiveBurst {
  index: number;
  grains: Grain[];
  elapsed: number;
  duration: number;
}

const BRAND_GRAIN_COLORS = ["#001E64", "#001E64", "#008578", "#00C3B4", "#00DCC8"];

function HeroIconsaxGlyph({ id }: { id: HeroProgramItem["id"] }) {
  switch (id) {
    case "pbl":
      // Iconsax Teacher (TwoTone + translucent Brand Kit bulk tint)
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-14 w-14 overflow-visible sm:h-16 sm:w-16"
          fill="none"
          aria-hidden="true"
        >
          <g className="gl-hero-pbl-cap">
            <path
              d="m10.05 2.531-6.02 3.93c-1.93 1.26-1.93 4.08 0 5.34l6.02 3.93c1.08.71 2.86.71 3.94 0l5.99-3.93c1.92-1.26 1.92-4.07 0-5.33l-5.99-3.93c-1.08-.72-2.86-.72-3.94-.01Z"
              fill="#00DCC8"
              fillOpacity="0.16"
              stroke="#001E64"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <path
            d="m5.631 13.078-.01 4.69c0 1.27.98 2.63 2.18 3.03l3.19 1.06c.55.18 1.46.18 2.02 0l3.19-1.06c1.2-.4 2.18-1.76 2.18-3.03v-4.64"
            stroke="#008578"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className="gl-hero-pbl-tassel">
            <path
              d="M21.398 15V9"
              stroke="#008578"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="21.4" cy="15.7" r="1.25" fill="#00C3B4" />
          </g>
        </svg>
      );

    case "plutus":
      // Iconsax CodeCircle (TwoTone + translucent Brand Kit bulk tint)
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-14 w-14 overflow-visible sm:h-16 sm:w-16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
            fill="#001E64"
            fillOpacity="0.08"
            stroke="#001E64"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className="gl-hero-plutus-l">
            <path
              d="m8 10-2 2 2 2"
              stroke="#008578"
              strokeWidth="1.6"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <g className="gl-hero-plutus-r">
            <path
              d="m16 10 2 2-2 2"
              stroke="#008578"
              strokeWidth="1.6"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <g className="gl-hero-plutus-slash">
            <path
              d="m13 9.672-2 4.66"
              stroke="#00C3B4"
              strokeWidth="1.65"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case "dandelion":
      // Iconsax CloudConnection (TwoTone + translucent Brand Kit bulk tint)
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-14 w-14 overflow-visible sm:h-16 sm:w-16"
          fill="none"
          aria-hidden="true"
        >
          <g className="gl-hero-dand-cloud">
            <path
              d="M6.37 9.511c-4.08.29-4.07 6.2 0 6.49h9.66c1.17.01 2.3-.43 3.17-1.22 2.86-2.5 1.33-7.5-2.44-7.98-1.35-8.14-13.14-5.05-10.35 2.71"
              fill="#69C6C7"
              fillOpacity="0.2"
              stroke="#001E64"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <path
            d="M12 16v3"
            stroke="#008578"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 21h-4M10 21H6"
            stroke="#008578"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className="gl-hero-dand-node">
            <path
              d="M12 23a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
              fill="#00DCC8"
              stroke="#001E64"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case "calendar":
      // Iconsax Calendar (TwoTone + translucent Brand Kit bulk tint)
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-14 w-14 overflow-visible sm:h-16 sm:w-16"
          fill="none"
          aria-hidden="true"
        >
          <g className="gl-hero-cal-body">
            <path
              d="M8 2v3M16 2v3"
              stroke="#008578"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 8.5V17c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V8.5c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z"
              fill="#00DCC8"
              fillOpacity="0.12"
              stroke="#001E64"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.5 9.09h17"
              stroke="#008578"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="8.3" cy="13.7" r="1.05" fill="#001E64" className="gl-hero-cal-dot" />
            <circle cx="12" cy="13.7" r="1.15" fill="#00C3B4" className="gl-hero-cal-dot gl-hero-cal-dot-2" />
            <circle cx="15.7" cy="13.7" r="1.05" fill="#001E64" className="gl-hero-cal-dot gl-hero-cal-dot-3" />
            <circle cx="8.3" cy="17.1" r="1.05" fill="#008578" className="gl-hero-cal-dot gl-hero-cal-dot-2" />
            <circle cx="12" cy="17.1" r="1.05" fill="#001E64" className="gl-hero-cal-dot gl-hero-cal-dot-3" />
            <circle cx="15.7" cy="17.1" r="1.15" fill="#00DCC8" className="gl-hero-cal-dot" />
          </g>
        </svg>
      );
  }
}

interface HeroProgramIconsProps {
  onSelectSection: (id: string) => void;
}

const CANVAS_PAD = 72;

export function HeroProgramIcons({ onSelectSection }: HeroProgramIconsProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const iconWrapRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const burstsRef = useRef<Map<number, ActiveBurst>>(new Map());
  const cooldownRef = useRef<number[]>([0, 0, 0, 0]);
  const pointerRef = useRef({ on: false, x: 0, y: 0, vx: 0, vy: 0 });
  const visibleRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const rafRef = useRef(0);
  const startLoopRef = useRef<(() => void) | null>(null);

  const sampleSvgGrains = useCallback((index: number): Grain[] => {
    const stage = stageRef.current;
    const wrap = iconWrapRefs.current[index];
    if (!stage || !wrap) return [];

    const svg = wrap.querySelector("svg");
    if (!svg) return [];

    const stageRect = stage.getBoundingClientRect();
    const svgRect = svg.getBoundingClientRect();
    if (!svgRect.width || !svgRect.height) return [];

    const scaleX = svgRect.width / 24;
    const scaleY = svgRect.height / 24;
    const offsetX = svgRect.left - stageRect.left + CANVAS_PAD;
    const offsetY = svgRect.top - stageRect.top + CANVAS_PAD;

    const paths = Array.from(svg.querySelectorAll<SVGGeometryElement>("path, circle"));
    const targetCount = 58;
    const totalLen = paths.reduce((sum, el) => {
      try {
        return sum + Math.max(el.getTotalLength(), 2);
      } catch {
        return sum + 4;
      }
    }, 0);

    const grains: Grain[] = [];
    const ptr = pointerRef.current;

    paths.forEach((el, elIdx) => {
      let len = 4;
      try {
        len = Math.max(el.getTotalLength(), 2);
      } catch {
        len = 4;
      }
      const strokeAttr = el.getAttribute("stroke");
      const fillAttr = el.getAttribute("fill");
      const color =
        strokeAttr && strokeAttr !== "none"
          ? strokeAttr
          : fillAttr && fillAttr !== "none"
            ? fillAttr
            : BRAND_GRAIN_COLORS[elIdx % BRAND_GRAIN_COLORS.length]!;

      const count = Math.max(3, Math.round((len / Math.max(totalLen, 1)) * targetCount));
      for (let j = 0; j < count; j++) {
        let px = 12;
        let py = 12;
        try {
          const pt = el.getPointAtLength((len * j) / count);
          px = pt.x;
          py = pt.y;
        } catch {
          px = 12;
          py = 12;
        }

        const tx = offsetX + px * scaleX;
        const ty = offsetY + py * scaleY;
        const cx = offsetX + svgRect.width * 0.5;
        const cy = offsetY + svgRect.height * 0.5;
        const angle = Math.atan2(ty - cy, tx - cx) + (Math.random() - 0.5) * 1.1;
        const speed = 125 + Math.random() * 145;

        const pBiasX = ptr.on ? Math.max(-140, Math.min(140, ptr.vx * 0.25)) : 0;
        const pBiasY = ptr.on ? Math.max(-140, Math.min(140, ptr.vy * 0.25)) : 0;

        grains.push({
          x: tx,
          y: ty,
          vx: Math.cos(angle) * speed + pBiasX,
          vy: Math.sin(angle) * speed + pBiasY,
          tx,
          ty,
          r: 1.7 + Math.random() * 1.8,
          color: j % 4 === 0 ? "#00DCC8" : color,
        });
      }
    });

    return grains;
  }, []);

  const triggerGrainBurst = useCallback(
    (index: number) => {
      if (reducedMotionRef.current) return;
      const now = performance.now();
      if (now - (cooldownRef.current[index] ?? 0) < 1050) return;
      cooldownRef.current[index] = now;

      const grains = sampleSvgGrains(index);
      if (grains.length === 0) return;

      burstsRef.current.set(index, {
        index,
        grains,
        elapsed: 0,
        duration: 0.96,
      });
      startLoopRef.current?.();
    },
    [sampleSvgGrains],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onMqChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) {
        burstsRef.current.clear();
        iconWrapRefs.current.forEach((el) => {
          if (el) {
            el.style.opacity = "1";
            el.style.transform = "";
          }
        });
      }
    };
    mq.addEventListener("change", onMqChange);

    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) {
      return () => mq.removeEventListener("change", onMqChange);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return () => mq.removeEventListener("change", onMqChange);
    }

    let cw = 0;
    let ch = 0;
    let dpr = 1;

    const resize = () => {
      const r = stage.getBoundingClientRect();
      cw = Math.max(1, Math.round(r.width + CANVAS_PAD * 2));
      ch = Math.max(1, Math.round(r.height + CANVAS_PAD * 2));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = cw * dpr;
      canvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(() => {
      resize();
      burstsRef.current.clear();
      iconWrapRefs.current.forEach((el) => {
        if (el) {
          el.style.opacity = "1";
          el.style.transform = "";
        }
      });
    });
    ro.observe(stage);

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(stage);

    let lastTime = 0;

    const step = (now: number) => {
      rafRef.current = 0;
      if (document.hidden || !visibleRef.current || burstsRef.current.size === 0) {
        ctx.clearRect(0, 0, cw, ch);
        return;
      }

      const dt = Math.min(0.032, lastTime ? (now - lastTime) / 1000 : 1 / 60);
      lastTime = now;

      ctx.clearRect(0, 0, cw, ch);
      const ptr = pointerRef.current;

      const finished: number[] = [];

      burstsRef.current.forEach((burst, idx) => {
        burst.elapsed += dt;
        const progress = Math.min(1, burst.elapsed / burst.duration);
        const wrap = iconWrapRefs.current[idx];

        const pull = progress < 0.14 ? 8 : 115 + progress * 170;
        const damp = progress < 0.14 ? 3.2 : 11.5;

        const svgAlpha =
          progress < 0.15
            ? 1 - (progress / 0.15) * 0.92
            : progress < 0.68
              ? 0.08
              : 0.08 + ((progress - 0.68) / 0.32) * 0.92;
        const grainAlpha =
          progress < 0.72 ? 0.95 : Math.max(0, 1 - (progress - 0.72) / 0.28);

        if (wrap) {
          wrap.style.opacity = svgAlpha.toFixed(3);
          const settleScale = progress > 0.72 ? 0.96 + ((progress - 0.72) / 0.28) * 0.04 : 0.95;
          wrap.style.transform = `scale(${settleScale.toFixed(3)})`;
        }

        for (const g of burst.grains) {
          let ax = (g.tx - g.x) * pull - g.vx * damp;
          let ay = (g.ty - g.y) * pull - g.vy * damp;

          if (ptr.on && progress < 0.72) {
            const dx = g.x - ptr.x;
            const dy = g.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 52) {
              const push = ((52 - dist) / 52) * 520;
              ax += (dx / dist) * push;
              ay += (dy / dist) * push;
            }
          }

          g.vx += ax * dt;
          g.vy += ay * dt;
          g.x += g.vx * dt;
          g.y += g.vy * dt;

          if (g.x < 6) {
            g.x = 6;
            g.vx *= -0.4;
          } else if (g.x > cw - 6) {
            g.x = cw - 6;
            g.vx *= -0.4;
          }
          if (g.y < 6) {
            g.y = 6;
            g.vy *= -0.4;
          } else if (g.y > ch - 6) {
            g.y = ch - 6;
            g.vy *= -0.4;
          }

          ctx.globalAlpha = grainAlpha;
          ctx.fillStyle = g.color;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 1;

        if (progress >= 1) {
          if (wrap) {
            wrap.style.opacity = "1";
            wrap.style.transform = "";
          }
          finished.push(idx);
        }
      });

      for (const idx of finished) {
        burstsRef.current.delete(idx);
      }

      if (burstsRef.current.size > 0) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, cw, ch);
        lastTime = 0;
      }
    };

    startLoopRef.current = () => {
      if (!rafRef.current) {
        lastTime = 0;
        rafRef.current = window.requestAnimationFrame(step);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const nx = e.clientX - r.left + CANVAS_PAD;
      const ny = e.clientY - r.top + CANVAS_PAD;
      pointerRef.current.vx = (nx - pointerRef.current.x) * 18;
      pointerRef.current.vy = (ny - pointerRef.current.y) * 18;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
      pointerRef.current.on = true;
    };

    const onPointerLeave = () => {
      pointerRef.current.on = false;
      pointerRef.current.vx = 0;
      pointerRef.current.vy = 0;
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      mq.removeEventListener("change", onMqChange);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative mt-16 w-full max-w-[920px] sm:mt-20"
    >
      {/* Unclipped full-stage canvas for Telemyr-inspired grain scatter & magnetic reassembly */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          left: `-${CANVAS_PAD}px`,
          top: `-${CANVAS_PAD}px`,
          width: `calc(100% + ${CANVAS_PAD * 2}px)`,
          height: `calc(100% + ${CANVAS_PAD * 2}px)`,
        }}
        className="pointer-events-none absolute z-20"
      />

      <div className="relative z-10 grid w-full grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-10">
        {HERO_PROGRAMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onPointerEnter={() => triggerGrainBurst(idx)}
            onClick={() => {
              triggerGrainBurst(idx);
              onSelectSection(item.id);
            }}
            style={{ animationDelay: `${140 + idx * 140}ms` }}
            className="gl-hero-birth group flex flex-col items-center gap-3.5 py-2 text-center transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001E64]"
          >
            <span
              ref={(el) => {
                iconWrapRefs.current[idx] = el;
              }}
              className="flex h-16 w-16 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105 sm:h-[72px] sm:w-[72px]"
            >
              <HeroIconsaxGlyph id={item.id} />
            </span>
            <span className="text-xs font-medium text-[#0F172A] transition-colors group-hover:text-[#001E64] sm:text-[13px]">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
