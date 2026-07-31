import { useState } from "react";
import { ChevronDown, Quote, MessageCircle } from "lucide-react";
import { Aurora } from "./Aurora";
import { Counter } from "./Counter";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./MagneticButton";
import { GlassCard, Section, SectionHeading } from "./Primitives";
import { faqs, processSteps, technologies } from "@/lib/content";
import { cn } from "@/lib/utils";

export function TechMarquee() {
  const row = [...technologies, ...technologies];
  return (
    <div className="relative overflow-hidden border-y border-border/60 bg-white/70 py-6">
      <div className="animate-marquee flex w-max gap-4">
        {row.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="glass-soft rounded-full px-6 py-2.5 text-sm font-semibold text-foreground/70"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function StatsBand() {
  const stats = [
    { label: "Projects Completed", to: 25, suffix: "+" },
    { label: "Technologies", to: 20, suffix: "+" },
    { label: "Support", to: 24, suffix: "/7" },
    { label: "Customer Satisfaction", to: 98, suffix: "%" },
    { label: "Years Learning", to: 5, suffix: "+" },
  ];
  return (
    <Section tone="white">
      <Aurora variant="cyan" className="opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 80}>
              <GlassCard className="text-center">
                <p className="text-gradient font-display text-4xl font-bold">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function ProcessTimeline() {
  return (
    <Section tone="lavender">
      <Aurora variant="lavender" className="opacity-70" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Process"
          title="A clear path from idea to live product"
          subtitle="Weekly demos, written scope and no surprises — you always know exactly where your project stands."
        />
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-9 hidden h-px lg:block"
            style={{ background: "var(--gradient-brand)", opacity: 0.35 }}
          />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 90}>
                <GlassCard className="h-full p-5">
                  <span
                    className="grid size-10 place-items-center rounded-2xl text-sm font-bold text-primary-foreground"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{s.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.detail}</p>
                </GlassCard>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

const testimonials = [
  {
    quote:
      "They understood our restaurant floor better than we expected. Orders now reach the kitchen instantly and our daily numbers are finally reliable.",
    name: "Operations Lead",
    role: "Restaurant group, Pune",
  },
  {
    quote:
      "The health platform they built is genuinely useful for our community — the prediction tools and scheme directory are exactly what we needed.",
    name: "Programme Manager",
    role: "Women's health NGO",
  },
  {
    quote:
      "Clear communication, weekly demos and a product that looks better than anything else in our category.",
    name: "Founder",
    role: "Retail brand",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i]!;
  return (
    <Section tone="white">
      <Aurora variant="sunrise" className="opacity-60" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <SectionHeading eyebrow="Testimonials" title="What partners say" />
        <Reveal className="mt-10">
          <GlassCard className="p-10" tilt={false}>
            <Quote className="mx-auto size-8 text-primary/40" aria-hidden="true" />
            <p key={i} className="mt-6 text-pretty text-lg leading-relaxed animate-in fade-in duration-700 sm:text-xl">
              “{t.quote}”
            </p>
            <p className="mt-6 text-sm font-semibold">{t.name}</p>
            <p className="text-xs text-muted-foreground">{t.role}</p>
            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setI(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    idx === i ? "w-8 bg-primary" : "w-2 bg-primary/25",
                  )}
                />
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
}

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section tone="blue">
      <Aurora variant="blue" className="opacity-60" />
      <div className="relative mx-auto max-w-3xl px-6">
        <SectionHeading eyebrow="FAQ" title="Questions we hear often" />
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <div className="glass overflow-hidden rounded-3xl">
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold"
                >
                  {f.q}
                  <ChevronDown
                    className={cn("size-4 shrink-0 transition-transform", open === i && "rotate-180")}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className="grid transition-all duration-500"
                  style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function ContactCTA({
  title = "Let's build your next digital product",
  subtitle = "Tell us about your idea and we'll come back with a clear scope, timeline and estimate.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <Section tone="base">
      <Aurora variant="lavender" />
      <div className="relative mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="glass rounded-4xl px-8 py-14 text-center sm:px-14">
            <h2 className="text-balance text-3xl font-bold sm:text-4xl md:text-5xl">
              <span className="text-gradient">{title}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-muted-foreground">{subtitle}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <MagneticButton to="/contact">Start Project</MagneticButton>
              <MagneticButton to="/estimate" variant="glass">
                Get a Project Estimate
              </MagneticButton>
              <MagneticButton href="https://wa.me/918446692426" variant="glass">
                <MessageCircle className="size-4 text-emerald" aria-hidden="true" />
                WhatsApp
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
