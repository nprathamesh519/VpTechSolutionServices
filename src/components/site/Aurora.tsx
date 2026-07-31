import { cn } from "@/lib/utils";

export function Aurora({
  className,
  variant = "blue",
}: {
  className?: string;
  variant?: "blue" | "lavender" | "cyan" | "sunrise";
}) {
  const palettes: Record<string, string[]> = {
    blue: ["oklch(0.546 0.222 263 / 0.28)", "oklch(0.7 0.13 213 / 0.26)", "oklch(0.53 0.24 295 / 0.22)"],
    lavender: ["oklch(0.53 0.24 295 / 0.26)", "oklch(0.65 0.22 351 / 0.18)", "oklch(0.546 0.222 263 / 0.22)"],
    cyan: ["oklch(0.7 0.13 213 / 0.3)", "oklch(0.7 0.15 163 / 0.22)", "oklch(0.546 0.222 263 / 0.2)"],
    sunrise: ["oklch(0.7 0.19 47 / 0.22)", "oklch(0.65 0.22 351 / 0.22)", "oklch(0.53 0.24 295 / 0.2)"],
  };
  const [a, b, c] = palettes[variant] ?? palettes['blue']!;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="animate-aurora absolute -top-1/3 left-[-10%] h-[70vh] w-[70vw] rounded-full blur-[110px]"
        style={{ background: `radial-gradient(circle at 30% 30%, ${a}, transparent 65%)` }}
      />
      <div
        className="animate-aurora absolute top-1/4 right-[-15%] h-[60vh] w-[60vw] rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle at 60% 40%, ${b}, transparent 65%)`,
          animationDelay: "-7s",
        }}
      />
      <div
        className="animate-aurora absolute bottom-[-20%] left-1/4 h-[55vh] w-[55vw] rounded-full blur-[130px]"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${c}, transparent 65%)`,
          animationDelay: "-14s",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(0.546 0.222 263 / 0.07) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.546 0.222 263 / 0.07) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at 50% 30%, black, transparent 75%)",
        }}
      />
    </div>
  );
}
