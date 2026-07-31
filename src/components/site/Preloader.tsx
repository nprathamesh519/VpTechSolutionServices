import { useEffect, useRef, useState } from "react";

const WORDS = ["VP", "VPTech", "VPTechSolutionService"];

/** White-canvas particle intro: glowing blue particles gather into the wordmark. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onDone();
      return;
    }
    const timers = [
      window.setTimeout(() => setStage(1), 900),
      window.setTimeout(() => setStage(2), 1800),
      window.setTimeout(() => setFading(true), 2900),
      window.setTimeout(onDone, 3600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = (canvas.width = window.innerWidth * dpr);
    const h = (canvas.height = window.innerHeight * dpr);
    canvas.style.width = "100%";
    canvas.style.height = "100%";

    const count = window.innerWidth < 768 ? 90 : 220;
    const cx = w / 2;
    const cy = h / 2;
    const parts = Array.from({ length: count }, () => {
      const a = Math.random() * Math.PI * 2;
      const r = (0.3 + Math.random() * 0.7) * Math.min(w, h) * 0.6;
      return {
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r,
        tx: cx + (Math.random() - 0.5) * Math.min(w, h) * 0.5,
        ty: cy + (Math.random() - 0.5) * 90 * dpr,
        s: (1 + Math.random() * 2.2) * dpr,
      };
    });

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += (p.tx - p.x) * 0.035;
        p.y += (p.ty - p.y) * 0.035;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(37, 99, 235, 0.5)";
        ctx.shadowBlur = 12 * dpr;
        ctx.shadowColor = "rgba(99, 102, 241, 0.8)";
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] grid place-items-center bg-white transition-opacity duration-700"
      style={{ opacity: fading ? 0 : 1, pointerEvents: fading ? "none" : "auto" }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      <div
        className="glass relative rounded-4xl px-10 py-7 transition-all duration-700"
        style={{ transform: `scale(${1 + stage * 0.06})` }}
      >
        <span className="text-gradient font-display text-3xl font-bold sm:text-5xl">
          {WORDS[stage]}
        </span>
      </div>
    </div>
  );
}
