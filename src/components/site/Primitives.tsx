import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "mx-0 text-left",
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.1] sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export function GlassCard({
  children,
  className,
  tilt = true,
}: {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass group relative overflow-hidden rounded-3xl p-6",
        tilt && "lift",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-0 h-40 w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(120deg, transparent, oklch(1 0 0 / 0.75), transparent)",
        }}
      />
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  tone = "base",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "base" | "white" | "blue" | "lavender" | "cyan";
  id?: string;
}) {
  const tones = {
    base: "bg-background",
    white: "bg-white",
    blue: "bg-surface-blue",
    lavender: "bg-surface-lavender",
    cyan: "bg-surface-cyan",
  };
  return (
    <section id={id} className={cn("relative overflow-hidden py-20 sm:py-28", tones[tone], className)}>
      {children}
    </section>
  );
}
