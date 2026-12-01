import { useEffect, useRef } from "react";

interface NavWaveCanvasProps {
  /** Primary pigment tuple in [r, g, b] strings so each active tile has a distinct iridescence. */
  accentRgb?: string;
}

/**
 * Active square-tile organic wave background inspired by telemyr.com `nav-waves`.
 * Stays light & translucent beneath sharp black iconography so contrast remains crisp.
 */
export function NavWaveCanvas({ accentRgb = "0, 220, 200" }: NavWaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 128;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = "#EDF9F7";
      ctx.fillRect(0, 0, size, size);

      const blobs = [
        {
          x: size * (0.5 + 0.28 * Math.sin(t * 0.9)),
          y: size * (0.45 + 0.28 * Math.cos(t * 0.7)),
          r: size * 0.68,
          color: `rgba(${accentRgb}, 0.48)`,
        },
        {
          x: size * (0.45 + 0.3 * Math.cos(t * 1.1 + 1.4)),
          y: size * (0.6 + 0.24 * Math.sin(t * 0.8 + 0.8)),
          r: size * 0.62,
          color: "rgba(105, 198, 199, 0.45)",
        },
        {
          x: size * (0.55 + 0.25 * Math.sin(t * 0.6 + 2.6)),
          y: size * (0.35 + 0.3 * Math.cos(t * 1.0 + 2.1)),
          r: size * 0.58,
          color: "rgba(37, 99, 235, 0.24)",
        },
      ];

      for (const blob of blobs) {
        const g = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.r);
        g.addColorStop(0, blob.color);
        g.addColorStop(1, "rgba(248, 247, 242, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
      }
    };

    drawFrame(0.6);

    if (!reducedMotion) {
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = (now - start) / 1000;
        drawFrame(elapsed * 0.85);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [accentRgb]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
