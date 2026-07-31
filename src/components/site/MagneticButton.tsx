import { useRef, type ReactNode, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

type Variant = "primary" | "glass" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "text-primary-foreground shadow-[0_18px_40px_-16px_oklch(0.546_0.222_263_/_0.7)] [background:var(--gradient-brand)] [background-size:200%_200%] hover:[background-position:100%_50%]",
  glass:
    "glass text-foreground hover:border-primary/30 hover:shadow-[0_20px_50px_-24px_oklch(0.53_0.24_295_/_0.55)]",
  ghost: "text-foreground/80 hover:text-foreground hover:bg-white/60",
};

export function MagneticButton({
  children,
  to,
  href,
  variant = "primary",
  className,
  onClick,
  type,
  ...rest
}: {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);

  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const classes = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-[transform,background-position,box-shadow,border-color] duration-500 will-change-transform",
    variants[variant],
    className,
  );

  const handlers = { onMouseMove: move, onMouseLeave: reset };

  if (to)
    return (
      <Link ref={ref as never} to={to} className={classes} {...handlers} {...rest}>
        {children}
      </Link>
    );
  if (href)
    return (
      <a
        ref={ref as never}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className={classes}
        {...handlers}
        {...rest}
      >
        {children}
      </a>
    );
  return (
    <button
      ref={ref as never}
      type={type ?? "button"}
      onClick={onClick}
      className={classes}
      {...handlers}
      {...rest}
    >
      {children}
    </button>
  );
}
