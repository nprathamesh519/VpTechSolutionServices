import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, HelpCircle, CheckCircle, ChevronDown, Sparkles } from "lucide-react";
import { useState } from "react";
import { Aurora } from "@/components/site/Aurora";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section, SectionHeading } from "@/components/site/Primitives";
import { ContactCTA } from "@/components/site/Sections";
import { services, projects, processSteps, faqs, type Service } from "@/lib/content";
import { MagneticButton } from "@/components/site/MagneticButton";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service not found" }, { name: "robots", content: "noindex" }] };
    }
    const s = loaderData.service;
    return {
      meta: [
        { title: `${s.name} — Premium Solutions | VPTechSolutionService` },
        { name: "description", content: `${s.short} Explore business benefits, key features, technologies, and FAQs.` },
        { property: "og:title", content: `${s.name} development services` },
        { property: "og:description", content: s.short },
        { property: "og:url", content: `https://vp-tech-solution-services.vercel.app/services/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `https://vp-tech-solution-services.vercel.app/services/${params.slug}` }],
    };
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service: s } = Route.useLoaderData() as { service: Service };
  const [faqOpen, setFaqOpen] = useState<Record<number, boolean>>({});

  // Filter projects using stack matching or category matching
  const relatedProjects = projects.filter((p) => {
    const matchCat = p.category.toLowerCase() === s.name.replace(" Software", "").replace(" Development", "").toLowerCase();
    const matchStack = p.stack.some((tech) => s.stack.includes(tech));
    return matchCat || matchStack;
  });

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <Aurora variant="blue" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground justify-center flex gap-1.5 mb-6">
              <Link to="/" className="hover:text-primary">Home</Link>
              <span>/</span>
              <Link to="/services" className="hover:text-primary">Services</Link>
              <span>/</span>
              <span className="text-foreground">{s.name}</span>
            </nav>
            <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="size-3.5 mr-1" /> Enterprise Module
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] sm:text-5xl md:text-[3.5rem]">
              <span className="text-gradient">{s.name}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              {s.short}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <MagneticButton to="/estimate">Calculate Timeline</MagneticButton>
              <MagneticButton to="/contact" variant="glass">Discuss Project</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CORE BENEFITS & FEATURES */}
      <Section tone="white">
        <Aurora variant="cyan" className="opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Features Glass Card */}
            <Reveal>
              <GlassCard className="h-full p-8" tilt={false}>
                <h2 className="text-xl font-bold text-gradient mb-6">Key Specifications & Features</h2>
                <ul className="space-y-4">
                  {s.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <CheckCircle className="size-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <span className="text-sm font-semibold text-foreground">{feat}</span>
                        <p className="text-xs text-muted-foreground mt-0.5">Engineered to modern enterprise standards.</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>

            {/* Benefits Glass Card */}
            <Reveal delay={100}>
              <GlassCard className="h-full p-8" tilt={false}>
                <h2 className="text-xl font-bold text-gradient mb-6">Strategic Business Outcomes</h2>
                <ul className="space-y-4">
                  {s.benefits.map((ben) => (
                    <li key={ben} className="flex items-start gap-3">
                      <CheckCircle className="size-5 text-purple shrink-0 mt-0.5" />
                      <div>
                        <span className="text-sm font-semibold text-foreground">{ben}</span>
                        <p className="text-xs text-muted-foreground mt-0.5">Guaranteed improvements in business metrics.</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* STACK LIST */}
      <Section tone="blue">
        <Aurora variant="lavender" className="opacity-60" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <SectionHeading eyebrow="Technology" title="The stack behind this service" subtitle="Vetted libraries and engines selected for ultimate uptime and client handoff." />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {s.stack.map((tech) => (
              <span key={tech} className="glass rounded-full px-5 py-2.5 text-sm font-bold text-primary shadow-sm hover:scale-105 transition-transform duration-300">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* PROCESS TIMELINE */}
      <Section tone="lavender">
        <Aurora variant="blue" className="opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Roadmap" title="Our Development Journey" subtitle="From kick-off to delivery, we align strictly with custom milestones." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <Reveal key={step.name} delay={idx * 60}>
                <GlassCard className="h-full">
                  <div className="flex items-center gap-2">
                    <span className="grid size-7 place-items-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                      {idx + 1}
                    </span>
                    <h3 className="font-semibold text-sm">{step.name}</h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{step.detail}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* RELATED PROJECTS */}
      {relatedProjects.length > 0 && (
        <Section tone="white">
          <div className="relative mx-auto max-w-7xl px-6">
            <SectionHeading eyebrow="Portfolio" title="Related Case Studies" subtitle="See how we deployed these technologies in live markets." />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {relatedProjects.slice(0, 3).map((proj) => (
                <Reveal key={proj.slug}>
                  <Link to="/projects/$slug" params={{ slug: proj.slug }}>
                    <GlassCard className="h-full hover:scale-[1.01] transition-all">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-primary">{proj.category}</p>
                      <h3 className="mt-2 font-display text-lg font-bold">{proj.name}</h3>
                      <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">{proj.tagline}</p>
                    </GlassCard>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* FAQ SECTION */}
      <Section tone="cyan">
        <div className="relative mx-auto max-w-4xl px-6">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="mt-12 space-y-3">
            {faqs.map((faq, index) => {
              const open = !!faqOpen[index];
              return (
                <Reveal key={faq.q} delay={index * 50}>
                  <div className="glass rounded-2xl border border-white/60 bg-white/50 overflow-hidden">
                    <button
                      onClick={() => setFaqOpen((prev) => ({ ...prev, [index]: !open }))}
                      className="flex w-full items-center justify-between px-6 py-4.5 text-left text-sm font-semibold text-foreground outline-none"
                    >
                      <span className="flex items-center gap-2">
                        <HelpCircle className="size-4 text-primary shrink-0" />
                        {faq.q}
                      </span>
                      <ChevronDown className={`size-4 text-muted-foreground transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>
                    {open && (
                      <div className="px-6 pb-5 pt-1 text-xs leading-relaxed text-muted-foreground border-t border-border/20">
                        {faq.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      <ContactCTA title={`Ready to build your custom ${s.name.toLowerCase()}?`} />
    </>
  );
}
