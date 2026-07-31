import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/content";

/** Lightweight CSS-3D device workspace with pointer parallax (disabled on small screens). */
export function DeviceShowcase() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % projects.length), 3200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia("(max-width: 1023px), (prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.setProperty("--px", String(x));
      el.style.setProperty("--py", String(y));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-square w-full max-w-[560px] [perspective:1400px]"
      style={{ ["--px" as string]: 0, ["--py" as string]: 0 }}
    >
      {/* glow floor */}
      <div
        aria-hidden="true"
        className="absolute inset-x-8 bottom-10 h-40 rounded-[50%] blur-3xl"
        style={{ background: "radial-gradient(ellipse, oklch(0.546 0.222 263 / 0.28), transparent 70%)" }}
      />

      {/* MacBook */}
      <div
        className="animate-float absolute left-1/2 top-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2"
        style={{
          transform:
            "translate3d(calc(-50% + var(--px) * 26px), calc(-50% + var(--py) * 18px), 0) rotateY(calc(var(--px) * -10deg)) rotateX(calc(var(--py) * 8deg))",
        }}
      >
        <div className="glass overflow-hidden rounded-2xl p-2.5 shadow-[0_50px_90px_-40px_oklch(0.53_0.24_295_/_0.6)]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white">
            {projects.map((p, i) => (
              <div
                key={p.slug}
                className={`absolute inset-0 flex flex-col justify-between p-5 transition-all duration-700 ${
                  i === active ? "scale-100 opacity-100 blur-0" : "scale-105 opacity-0 blur-sm"
                }`}
                style={{ background: "var(--gradient-soft)" }}
              >
                <div className="flex items-center gap-1.5">
                  {["#F97316", "#EC4899", "#10B981"].map((c) => (
                    <span key={c} className="size-2 rounded-full" style={{ background: c }} />
                  ))}
                  <span className="ml-3 truncate rounded-full bg-white/80 px-3 py-1 text-[10px] text-muted-foreground">
                    {p.slug}.app
                  </span>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-widest text-primary">
                    {p.category}
                  </p>
                  <p className="font-display text-2xl font-bold">{p.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{p.tagline}</p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {p.features.slice(0, 3).map((f) => (
                    <div
                      key={f}
                      className="rounded-lg border border-white/80 bg-white/70 px-2 py-2 text-[10px] font-medium text-foreground/70"
                    >
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-2 h-1.5 w-1/4 rounded-full bg-foreground/10" />
        </div>
      </div>

      {/* Phone */}
      <div
        className="animate-float absolute bottom-6 left-0 w-[26%] [animation-delay:-2s]"
        style={{
          transform:
            "translate3d(calc(var(--px) * -40px), calc(var(--py) * -24px), 0) rotate(-6deg)",
        }}
      >
        <div className="glass rounded-[1.6rem] p-2">
          <div
            className="aspect-[9/19] rounded-[1.2rem] p-3"
            style={{ background: "var(--gradient-soft)" }}
          >
            <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-foreground/15" />
            <div className="space-y-2">
              <div className="h-10 rounded-lg bg-white/80" />
              <div className="h-3 w-3/4 rounded bg-primary/25" />
              <div className="h-3 w-1/2 rounded bg-purple/25" />
              <div className="h-14 rounded-lg bg-white/80" />
            </div>
          </div>
        </div>
      </div>

      {/* Tablet */}
      <div
        className="animate-float absolute right-0 top-6 w-[30%] [animation-delay:-4s]"
        style={{
          transform: "translate3d(calc(var(--px) * 44px), calc(var(--py) * 30px), 0) rotate(7deg)",
        }}
      >
        <div className="glass rounded-2xl p-2">
          <div
            className="aspect-[3/4] rounded-xl p-3"
            style={{ background: "var(--gradient-soft)" }}
          >
            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-8 rounded-md bg-white/85" />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Watch */}
      <div
        className="animate-float absolute bottom-2 right-8 w-[13%] [animation-delay:-5.5s]"
        style={{ transform: "translate3d(calc(var(--px) * -20px), calc(var(--py) * 18px), 0)" }}
      >
        <div className="glass grid aspect-square place-items-center rounded-[1.1rem]">
          <span className="text-[10px] font-bold text-primary">VP</span>
        </div>
      </div>
    </div>
  );
}
