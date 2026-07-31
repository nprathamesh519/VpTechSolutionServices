import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Sparkles, TrendingUp, Cpu, Award, Zap, HelpCircle } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { MagneticButton } from "@/components/site/MagneticButton";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section } from "@/components/site/Primitives";
import { ContactCTA } from "@/components/site/Sections";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/estimate")({
  head: () => ({
    meta: [
      { title: "Project Estimator, Planner & ROI Calculator | VPTechSolutionService" },
      {
        name: "description",
        content:
          "Answer a few questions to calculate timeline estimates, generate development roadmaps, and compute automation ROI for your business software.",
      },
      { property: "og:title", content: "Interactive Project Estimator & ROI Calculator" },
      { property: "og:description", content: "Get timeline estimates, development roadmaps, and ROI calculations for your software project." },
      { property: "og:url", content: "https://vp-tech-solution-services.vercel.app/estimate" },
    ],
    links: [{ rel: "canonical", href: "https://vp-tech-solution-services.vercel.app/estimate" }],
  }),
  component: Estimate,
});

const projectTypes = [
  { name: "Website", weeks: 3, stack: ["React", "Next.js", "Tailwind"], team: 2 },
  { name: "Mobile App", weeks: 9, stack: ["Flutter", "Supabase"], team: 3 },
  { name: "AI Platform", weeks: 12, stack: ["React", "Python", "TensorFlow"], team: 4 },
  { name: "ERP", weeks: 14, stack: ["React", "Node.js", "PostgreSQL"], team: 4 },
  { name: "CRM", weeks: 10, stack: ["React", "Supabase", "Automation"], team: 3 },
  { name: "Healthcare", weeks: 12, stack: ["React", "Supabase", "Python ML"], team: 4 },
  { name: "Restaurant", weeks: 8, stack: ["React", "Supabase", "Realtime"], team: 3 },
  { name: "Custom Software", weeks: 11, stack: ["React", "Node.js", "PostgreSQL"], team: 3 },
];

const sizes = [
  { name: "Startup", factor: 0.85 },
  { name: "Small Business", factor: 1 },
  { name: "Medium Business", factor: 1.25 },
  { name: "Enterprise", factor: 1.6 },
];

const featureOptions = [
  "Authentication",
  "Payments",
  "Admin Panel",
  "Dashboard",
  "Notifications",
  "Analytics",
  "Cloud Hosting",
  "AI Features",
];

const timelines = ["ASAP", "1–3 months", "3–6 months", "Flexible"];

function Estimate() {
  const [activeTab, setActiveTab] = useState<"estimator" | "planner" | "roi">("estimator");

  // Tab 1: Estimator State
  const [step, setStep] = useState(0);
  const [type, setType] = useState(projectTypes[0]!.name);
  const [size, setSize] = useState("Small Business");
  const [features, setFeatures] = useState<string[]>(["Authentication", "Dashboard"]);
  const [timeline, setTimeline] = useState("1–3 months");

  const result = useMemo(() => {
    const t = projectTypes.find((p) => p.name === type)!;
    const f = sizes.find((s) => s.name === size)!.factor;
    const weeks = Math.round((t.weeks + features.length * 0.8) * f);
    return {
      weeks,
      stack: Array.from(
        new Set([
          ...t.stack,
          ...(features.includes("AI Features") ? ["Python", "TensorFlow"] : []),
          ...(features.includes("Payments") ? ["Stripe"] : []),
        ])
      ),
      team: t.team + (features.length > 5 ? 1 : 0),
      phases: Math.max(4, Math.round(weeks / 2)),
    };
  }, [type, size, features]);

  const steps = ["Project type", "Business size", "Features", "Timeline", "Your estimate"];

  // Tab 2: Project Planner State
  const [plannerGoal, setPlannerGoal] = useState("Automate manual processes");
  const [plannerUsers, setPlannerUsers] = useState("B2B clients");
  const [plannerIndustry, setPlannerIndustry] = useState("Healthcare");
  const [plannerShowResult, setPlannerShowResult] = useState(false);

  // Tab 3: ROI Calculator State
  const [employees, setEmployees] = useState(15);
  const [hoursWasted, setHoursWasted] = useState(6);
  const [hourlyRate, setHourlyRate] = useState(600); // INR per hour
  const [roiCalculated, setRoiCalculated] = useState(false);

  const roiResult = useMemo(() => {
    const weeklyHoursSaved = employees * hoursWasted * 0.75; // assume 75% efficiency
    const annualHoursSaved = Math.round(weeklyHoursSaved * 52);
    const annualSavings = annualHoursSaved * hourlyRate;
    const projectCostMock = Math.max(300000, employees * 30000);
    const netReturn = annualSavings - projectCostMock;
    const roiPercentage = Math.round((netReturn / projectCostMock) * 100);

    return {
      annualHoursSaved,
      annualSavings,
      roiPercentage,
      projectCostMock,
    };
  }, [employees, hoursWasted, hourlyRate]);

  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-36">
        <Aurora variant="blue" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="size-3.5 mr-1" /> Strategic Planning
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] sm:text-5xl">
              Optimize your next <span className="text-gradient">software journey</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground text-sm">
              Calculate cost budgets, design technical roadmaps, and compute operational ROI matrices directly inside our interactive client workspace.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Tab Switcher */}
      <div className="flex justify-center gap-1 overflow-x-auto pb-4 max-w-7xl mx-auto px-6">
        {[
          { id: "estimator", label: "Cost Estimator", icon: Zap },
          { id: "planner", label: "3D Project Planner", icon: Cpu },
          { id: "roi", label: "ROI Calculator", icon: TrendingUp },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-all shrink-0 ${
              activeTab === tab.id
                ? "glass text-foreground shadow-sm border border-primary/20"
                : "text-muted-foreground hover:bg-white/60"
            }`}
          >
            <tab.icon className="size-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      <Section tone="base" className="pt-4">
        <Aurora variant="lavender" className="opacity-60" />
        <div className="relative mx-auto max-w-4xl px-6">
          {/* TAB 1: ESTIMATOR */}
          {activeTab === "estimator" && (
            <Reveal>
              <GlassCard className="p-8 sm:p-10" tilt={false}>
                <ol className="mb-8 flex flex-wrap gap-2" aria-label="Estimator steps">
                  {steps.map((s, i) => (
                    <li
                      key={s}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors",
                        i === step
                          ? "bg-primary text-primary-foreground"
                          : i < step
                            ? "bg-primary/10 text-primary"
                            : "bg-white/70 text-muted-foreground"
                      )}
                    >
                      {s}
                    </li>
                  ))}
                </ol>

                {step === 0 && (
                  <Choices
                    title="What are you building?"
                    options={projectTypes.map((p) => p.name)}
                    value={type}
                    onSelect={setType}
                  />
                )}
                {step === 1 && (
                  <Choices
                    title="How big is your business?"
                    options={sizes.map((s) => s.name)}
                    value={size}
                    onSelect={setSize}
                  />
                )}
                {step === 2 && (
                  <div>
                    <h2 className="text-lg font-bold">Which features do you need?</h2>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {featureOptions.map((f) => {
                        const on = features.includes(f);
                        return (
                          <button
                            key={f}
                            type="button"
                            aria-pressed={on}
                            onClick={() =>
                              setFeatures((prev) =>
                                on ? prev.filter((x) => x !== f) : [...prev, f]
                              )
                            }
                            className={cn(
                              "flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all",
                              on
                                ? "border-primary/30 bg-primary/10 text-primary"
                                : "border-border bg-white/70 text-muted-foreground hover:border-primary/25"
                            )}
                          >
                            {on && <Check className="size-3.5" aria-hidden="true" />}
                            {f}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
                {step === 3 && (
                  <Choices
                    title="When do you want to launch?"
                    options={timelines}
                    value={timeline}
                    onSelect={setTimeline}
                  />
                )}
                {step === 4 && (
                  <div>
                    <h2 className="text-lg font-bold">Your estimated project plan</h2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-3">
                      <Stat label="Estimated timeline" value={`${result.weeks} weeks`} />
                      <Stat label="Suggested team size" value={`${result.team} people`} />
                      <Stat label="Delivery phases" value={`${result.phases} sprints`} />
                    </div>
                    <div className="mt-6">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        Recommended technology
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {result.stack.map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-primary/8 px-3 py-1.5 text-xs font-semibold text-primary"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6 rounded-3xl border border-white/70 bg-white/60 p-6">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        Project summary
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        A {type.toLowerCase()} for a {size.toLowerCase()}, launching{" "}
                        {timeline.toLowerCase()}, including {features.length} core feature areas:{" "}
                        {features.join(", ") || "to be defined together"}.
                      </p>
                    </div>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <MagneticButton to="/contact">Book Free Consultation</MagneticButton>
                      <MagneticButton variant="glass" onClick={() => setStep(0)}>
                        Start over
                      </MagneticButton>
                    </div>
                  </div>
                )}

                {step < 4 && (
                  <div className="mt-9 flex justify-between">
                    <MagneticButton
                      variant="ghost"
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                      className={step === 0 ? "invisible" : ""}
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" /> Back
                    </MagneticButton>
                    <MagneticButton onClick={() => setStep((s) => s + 1)}>
                      Continue <ArrowRight className="size-4" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                )}
              </GlassCard>
            </Reveal>
          )}

          {/* TAB 2: PROJECT PLANNER */}
          {activeTab === "planner" && (
            <Reveal>
              <GlassCard className="p-8 sm:p-10" tilt={false}>
                {plannerShowResult ? (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold">Suggested Solution & Architecture</h2>
                    <p className="text-xs text-muted-foreground">
                      Generated architecture and sprint checklist mapping to your goals of <strong className="text-foreground">"{plannerGoal}"</strong>.
                    </p>

                    {/* SVG Architecture flowchart */}
                    <div className="rounded-2xl border border-white/60 bg-white/75 p-6 flex flex-col items-center gap-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2">Technical Flow</p>
                      <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                        <span className="glass rounded-full px-3 py-1.5 font-semibold">{plannerUsers}</span>
                        <span className="text-muted-foreground">→</span>
                        <span className="glass rounded-full px-3 py-1.5 font-semibold bg-primary/5 border border-primary/20">Client App (Vite/React)</span>
                        <span className="text-muted-foreground">→</span>
                        <span className="glass rounded-full px-3 py-1.5 font-semibold bg-purple-50 border border-purple-200">Supabase API gateway</span>
                        <span className="text-muted-foreground">→</span>
                        <span className="glass rounded-full px-3 py-1.5 font-semibold bg-emerald-50 border border-emerald-200">PostgreSQL Database</span>
                      </div>
                    </div>

                    {/* Sprints List */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Suggested Roadmap</h4>
                      {[
                        { title: "Sprint 1: Scope, Auth Setup & DB schemas", detail: "Setup user tables and security row policy constraints." },
                        { title: "Sprint 2: UI integration & core screen flows", detail: "Flesh out dashboard tables, interactive filters, and client settings." },
                        { title: "Sprint 3: Offline Sync, Cloud Deploy & testing", detail: "hardened api verification and play store deploy cycles." },
                      ].map((spr, idx) => (
                        <div key={idx} className="flex gap-3 items-start border-l border-primary/20 pl-4 py-1">
                          <span className="grid size-6 shrink-0 place-items-center rounded bg-primary/10 text-[10px] font-bold text-primary">S{idx + 1}</span>
                          <div>
                            <h5 className="text-xs font-semibold text-foreground">{spr.title}</h5>
                            <p className="text-[10px] text-muted-foreground mt-0.5">{spr.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 pt-4">
                      <MagneticButton to="/contact">Submit Roadmap to Account team</MagneticButton>
                      <button
                        onClick={() => setPlannerShowResult(false)}
                        className="rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-muted-foreground hover:bg-white"
                      >
                        Adjust selections
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setPlannerShowResult(true);
                    }}
                    className="space-y-5"
                  >
                    <h2 className="text-lg font-bold">Configure Your Custom Solution</h2>
                    <div>
                      <label className="text-xs font-semibold text-foreground">What is your primary goal?</label>
                      <select
                        value={plannerGoal}
                        onChange={(e) => setPlannerGoal(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-xs outline-none"
                      >
                        <option value="Automate manual processes">Automate manual workflows & spreadsheets</option>
                        <option value="Launch SaaS MVP">Launch a new client-facing SaaS platform</option>
                        <option value="Migrate Legacy software">Migrate legacy software into mobile apps</option>
                        <option value="Scale Cloud architecture">hardened Cloud configurations & security</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground">Who are the target users?</label>
                      <input
                        type="text"
                        placeholder="Internal employees, patients, retail shoppers, etc."
                        value={plannerUsers}
                        onChange={(e) => setPlannerUsers(e.target.value)}
                        required
                        className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-xs outline-none focus:border-primary/50"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground">Select Industry Domain</label>
                      <select
                        value={plannerIndustry}
                        onChange={(e) => setPlannerIndustry(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-xs outline-none"
                      >
                        <option value="Healthcare">Healthcare & Biotech</option>
                        <option value="Restaurant">Restaurant & POS</option>
                        <option value="SaaS">Startups & SaaS</option>
                        <option value="Logistics">Logistics & Supply Chain</option>
                      </select>
                    </div>

                    <div className="pt-2">
                      <MagneticButton type="submit">Generate Custom Roadmap</MagneticButton>
                    </div>
                  </form>
                )}
              </GlassCard>
            </Reveal>
          )}

          {/* TAB 3: ROI CALCULATOR */}
          {activeTab === "roi" && (
            <Reveal>
              <GlassCard className="p-8 sm:p-10" tilt={false}>
                {roiCalculated ? (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold">Estimated Operational Impact</h2>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/60 bg-white/70 p-5 text-center">
                        <p className="text-gradient text-3xl font-extrabold">{roiResult.annualHoursSaved} hrs</p>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">Manual Hours Saved / Year</p>
                      </div>
                      <div className="rounded-2xl border border-white/60 bg-white/70 p-5 text-center">
                        <p className="text-gradient text-3xl font-extrabold">₹{roiResult.annualSavings.toLocaleString()}</p>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">Total Cost Savings / Year</p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-primary/5 border border-primary/10 p-5 flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-semibold text-primary">First-Year ROI Percentage</h4>
                        <p className="text-[10px] text-muted-foreground mt-0.5">Based on estimated build cost of ₹{roiResult.projectCostMock.toLocaleString()}</p>
                      </div>
                      <span className="rounded bg-primary px-3.5 py-1.5 text-sm font-bold text-white tracking-wide">+{roiResult.roiPercentage}%</span>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Before vs After Automation</h4>
                      <div className="grid gap-3 sm:grid-cols-2 text-xs">
                        <div className="rounded-xl border border-red-100 bg-red-50/20 p-4">
                          <h5 className="font-semibold text-red-800">Current Flow</h5>
                          <ul className="mt-2 space-y-1.5 text-muted-foreground list-disc list-inside">
                            <li>Manual spreadsheets transcription</li>
                            <li>Slow inventory count processes</li>
                            <li>Frequent communication sync gaps</li>
                          </ul>
                        </div>
                        <div className="rounded-xl border border-emerald-100 bg-emerald-50/20 p-4">
                          <h5 className="font-semibold text-emerald-800">With VPTech Custom Code</h5>
                          <ul className="mt-2 space-y-1.5 text-muted-foreground list-disc list-inside">
                            <li>Automatic sync & reporting pipelines</li>
                            <li>Interactive POS, KDS screens</li>
                            <li>Integrated secure auth APIs</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <MagneticButton to="/contact">Request Detailed ROI Audit</MagneticButton>
                      <button
                        onClick={() => setRoiCalculated(false)}
                        className="rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-muted-foreground hover:bg-white"
                      >
                        Adjust figures
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setRoiCalculated(true);
                    }}
                    className="space-y-5"
                  >
                    <h2 className="text-lg font-bold">Calculate Your Technology ROI</h2>

                    <div>
                      <label htmlFor="employees-input" className="text-xs font-semibold text-foreground">Number of employees handling manual entry</label>
                      <input
                        id="employees-input"
                        type="number"
                        min="1"
                        max="1000"
                        value={employees}
                        onChange={(e) => setEmployees(parseInt(e.target.value) || 0)}
                        required
                        className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-xs outline-none focus:border-primary/50"
                      />
                    </div>

                    <div>
                      <label htmlFor="hours-input" className="text-xs font-semibold text-foreground">Average manual hours wasted per employee weekly</label>
                      <input
                        id="hours-input"
                        type="number"
                        min="1"
                        max="40"
                        value={hoursWasted}
                        onChange={(e) => setHoursWasted(parseInt(e.target.value) || 0)}
                        required
                        className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-xs outline-none focus:border-primary/50"
                      />
                    </div>

                    <div>
                      <label htmlFor="rate-input" className="text-xs font-semibold text-foreground">Average hourly wage (₹/hour)</label>
                      <input
                        id="rate-input"
                        type="number"
                        min="100"
                        max="10000"
                        value={hourlyRate}
                        onChange={(e) => setHourlyRate(parseInt(e.target.value) || 0)}
                        required
                        className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-xs outline-none focus:border-primary/50"
                      />
                    </div>

                    <div className="pt-2">
                      <MagneticButton type="submit">Calculate Savings</MagneticButton>
                    </div>
                  </form>
                )}
              </GlassCard>
            </Reveal>
          )}
        </div>
      </Section>

      <ContactCTA title="Prefer to talk it through?" subtitle="Book a free 30-minute consultation and we'll map your project together." />
    </>
  );
}

function Choices({
  title,
  options,
  value,
  onSelect,
}: {
  title: string;
  options: string[];
  value: string;
  onSelect: (v: string) => void;
}) {
  return (
    <div>
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={o === value}
            onClick={() => onSelect(o)}
            className={cn(
              "rounded-2xl border px-4 py-4 text-xs font-semibold transition-all",
              o === value
                ? "border-primary/30 bg-primary/10 text-primary"
                : "border-border bg-white/70 text-muted-foreground hover:-translate-y-1 hover:border-primary/25"
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-white/70 bg-white/60 p-6 text-center">
      <p className="text-gradient font-display text-2xl font-bold">{value}</p>
      <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
