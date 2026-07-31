import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { MagneticButton } from "@/components/site/MagneticButton";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section, SectionHeading } from "@/components/site/Primitives";
import { ContactCTA, FaqSection, ProcessTimeline } from "@/components/site/Sections";
import { services, technologies } from "@/lib/content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Software Services — Web, Mobile, AI, ERP & Cloud | VPTechSolutionService" },
      {
        name: "description",
        content:
          "We build software that helps businesses save time, increase productivity and grow faster: websites, mobile apps, AI solutions, ERP, CRM and cloud platforms.",
      },
      { property: "og:title", content: "Complete Software Solutions For Every Business" },
      {
        property: "og:description",
        content: "Websites, custom software, mobile apps, AI, ERP, CRM, cloud and long-term support.",
      },
      { property: "og:url", content: "https://vp-tech-solution-services.vercel.app/services" },
      { name: "twitter:title", content: "Software Services — VPTechSolutionService" },
      {
        name: "twitter:description",
        content: "Web, mobile, AI, ERP, CRM and cloud software built for growing businesses.",
      },
    ],
    links: [{ rel: "canonical", href: "https://vp-tech-solution-services.vercel.app/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "Service", name: s.name, description: s.short },
          })),
        }),
      },
    ],
  }),
  component: Services,
});

function Services() {
  const [openSlug, setOpenSlug] = useState(services[0]!.slug);
  const open = services.find((s) => s.slug === openSlug)!;

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <Aurora variant="blue" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Services
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] sm:text-5xl md:text-[3.5rem]">
              Complete software solutions for{" "}
              <span className="text-gradient">every business</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              We build software that helps businesses save time, increase productivity and grow
              faster.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <MagneticButton to="/estimate">Get a Project Estimate</MagneticButton>
              <MagneticButton to="/contact" variant="glass">
                Talk to Us
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <Section tone="white">
        <Aurora variant="cyan" className="opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="What we build" title="Twelve services, one standard of craft" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 50}>
                <GlassCard className="flex h-full flex-col">
                  <h2 className="text-lg font-semibold">{s.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-primary/8 px-2.5 py-1 text-[11px] font-medium text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenSlug(s.slug);
                      document.getElementById("explorer")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary"
                  >
                    Explore details <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* SERVICE EXPLORER */}
      <Section tone="lavender" id="explorer">
        <Aurora variant="lavender" className="opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Service explorer"
            title="Pick a service, see exactly what you get"
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-[300px_1fr]">
            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
              {services.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => setOpenSlug(s.slug)}
                  aria-pressed={s.slug === openSlug}
                  className={`shrink-0 rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all lg:w-full ${
                    s.slug === openSlug
                      ? "glass text-foreground shadow-[0_18px_40px_-22px_oklch(0.53_0.24_295_/_0.6)]"
                      : "text-muted-foreground hover:bg-white/60"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <GlassCard className="p-9" tilt={false}>
              <h3 className="text-2xl font-bold">{open.name}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{open.short}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-3">
                <Detail title="Key features" items={open.features} />
                <Detail title="Business benefits" items={open.benefits} />
                <Detail title="Technology stack" items={open.stack} />
              </div>
              <div className="mt-9">
                <MagneticButton to="/contact">Discuss this service</MagneticButton>
              </div>
            </GlassCard>
          </div>
        </div>
      </Section>

      <ProcessTimeline />

      {/* TECHNOLOGY */}
      <Section tone="white">
        <Aurora variant="cyan" className="opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Technology"
            title="The stack behind everything we ship"
            subtitle="Chosen for longevity, hiring pool and performance — not novelty."
          />
          <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {technologies.map((t, i) => (
              <Reveal as="li" key={t} delay={i * 50}>
                <GlassCard className="grid aspect-square place-items-center text-center">
                  <span
                    className="animate-float grid size-12 place-items-center rounded-full text-xs font-bold text-primary-foreground"
                    style={{ background: "var(--gradient-brand)", animationDelay: `${i * -0.5}s` }}
                  >
                    {t.slice(0, 2)}
                  </span>
                  <p className="text-xs font-semibold">{t}</p>
                </GlassCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* QA */}
      <Section tone="cyan">
        <Aurora variant="cyan" className="opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Quality assurance" title="Tested before you ever see it" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Manual Testing",
              "Responsive Testing",
              "Performance Testing",
              "Security Testing",
              "API Testing",
              "Browser Compatibility",
              "Automation Testing",
              "Bug Tracking",
            ].map((q, i) => (
              <Reveal key={q} delay={i * 60}>
                <GlassCard className="h-full text-sm font-semibold">{q}</GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <FaqSection />
      <ContactCTA title="Not sure which service you need?" subtitle="Tell us the problem — we'll recommend the smallest solution that actually fixes it." />
    </>
  );
}

function Detail({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i} className="text-sm text-muted-foreground">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
