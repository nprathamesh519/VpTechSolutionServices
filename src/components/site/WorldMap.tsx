import { useState } from "react";
import { GlassCard } from "./Primitives";
import { MapPin, Globe } from "lucide-react";

interface LocationHub {
  name: string;
  x: number; // percentage from left
  y: number; // percentage from top
  projects: string;
  industry: string;
  tech: string;
  clients: number;
}

const hubs: LocationHub[] = [
  { name: "Bengaluru, India", x: 67, y: 58, projects: "NaariCare, DukaanSathi", industry: "Healthcare & Retail POS", tech: "React, Python ML, Supabase", clients: 12 },
  { name: "San Francisco, USA", x: 18, y: 38, projects: "Cloud AutoSync", industry: "SaaS & AI Dev", tech: "Next.js, FastAPI, AWS", clients: 8 },
  { name: "London, UK", x: 47, y: 32, projects: "Warranty Reminder Hub", industry: "Fintech & Security", tech: "React, Docker, Node.js", clients: 5 },
  { name: "Dubai, UAE", x: 59, y: 47, projects: "LogiFlow ERP", industry: "Real Estate & Logistics", tech: "React, Postgres, Node.js", clients: 6 },
  { name: "Tokyo, Japan", x: 84, y: 40, projects: "RoboCare AI", industry: "Robotics & Healthcare", tech: "Python ML, TensorFlow", clients: 3 },
  { name: "Sydney, Australia", x: 88, y: 80, projects: "Classy Castle Brand", industry: "Hospitality Web", tech: "Vite, Tailwind, Supabase", clients: 4 }
];

export function WorldMap() {
  const [hovered, setHovered] = useState<LocationHub | null>(null);

  return (
    <div className="relative w-full rounded-4xl border border-white/60 bg-white/40 p-6 shadow-xl backdrop-blur-2xl">
      {/* Header info */}
      <div className="flex flex-col items-center justify-between gap-4 border-b border-white/40 pb-5 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-primary/8 text-primary">
            <Globe className="size-5 animate-spin-slow" />
          </span>
          <div>
            <h3 className="font-display text-base font-semibold">Interactive Technology Galaxy</h3>
            <p className="text-xs text-muted-foreground">Hover over any coordinate to view client hubs and technologies.</p>
          </div>
        </div>
        <div className="flex gap-6">
          <div className="text-center sm:text-right">
            <p className="text-gradient text-xl font-bold">6+</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Global Hubs</p>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-gradient text-xl font-bold">38+</p>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Clients Served</p>
          </div>
        </div>
      </div>

      {/* SVG Map representation */}
      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-50/50">
        {/* Simple visual background grid grid-lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:4%_8%]" />

        <svg viewBox="0 0 1000 500" className="absolute inset-0 size-full select-none opacity-20">
          {/* Mock continents outline */}
          {/* North America */}
          <path d="M50 150 Q 150 120 280 180 T 220 320 T 150 250 Z" fill="currentColor" className="text-primary" />
          {/* South America */}
          <path d="M180 300 Q 230 350 220 450 T 160 480 Z" fill="currentColor" className="text-primary" />
          {/* Eurasia / Africa */}
          <path d="M420 180 Q 550 80 800 120 T 880 280 T 600 350 Z" fill="currentColor" className="text-primary" />
          <path d="M430 250 Q 550 250 580 400 T 500 450 Z" fill="currentColor" className="text-primary" />
          {/* Australia */}
          <path d="M800 380 Q 880 400 880 450 T 780 430 Z" fill="currentColor" className="text-primary" />
        </svg>

        {/* Location Markers */}
        {hubs.map((hub) => (
          <button
            key={hub.name}
            style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
            onMouseEnter={() => setHovered(hub)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setHovered(hub)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            aria-label={`View info for ${hub.name}`}
          >
            {/* Ping effect ring */}
            <span className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 animate-ping" />
            <span className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/40 group-hover:bg-purple/40 scale-100 group-hover:scale-150 transition-all duration-300" />
            <span className="relative block size-2.5 rounded-full bg-primary group-hover:bg-purple border border-white transition-colors duration-300" />
          </button>
        ))}

        {/* Hover Tooltip Overlay */}
        {hovered && (
          <div
            className="absolute z-10 w-64 -translate-x-1/2 -translate-y-[105%] pointer-events-none transition-all duration-300"
            style={{
              left: `${hovered.x}%`,
              top: `${hovered.y}%`,
            }}
          >
            <GlassCard className="p-4 shadow-xl border border-primary/20 animate-in fade-in zoom-in-95 duration-200" tilt={false}>
              <div className="flex items-center gap-1.5 font-semibold text-primary">
                <MapPin className="size-3.5 shrink-0" />
                <span className="text-xs truncate">{hovered.name}</span>
              </div>
              <div className="mt-2 space-y-1.5 text-[11px]">
                <div>
                  <span className="font-bold text-muted-foreground">Delivered:</span>{" "}
                  <span className="text-foreground font-medium">{hovered.projects}</span>
                </div>
                <div>
                  <span className="font-bold text-muted-foreground">Vertical:</span>{" "}
                  <span className="text-foreground font-medium">{hovered.industry}</span>
                </div>
                <div>
                  <span className="font-bold text-muted-foreground">Tech Stack:</span>{" "}
                  <span className="text-foreground font-medium">{hovered.tech}</span>
                </div>
                <div className="flex items-center justify-between border-t border-border/40 pt-1.5 mt-1">
                  <span className="font-bold text-muted-foreground">Enterprise Clients:</span>
                  <span className="rounded bg-primary/10 px-1.5 py-0.5 font-bold text-primary">{hovered.clients}</span>
                </div>
              </div>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
