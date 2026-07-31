import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, ShieldCheck, Gauge, Layers, Smartphone, Handshake, MessagesSquare, LifeBuoy, Code2, ExternalLink } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { DeviceShowcase } from "@/components/site/DeviceShowcase";
import { MagneticButton } from "@/components/site/MagneticButton";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section, SectionHeading } from "@/components/site/Primitives";
import {
  ContactCTA,
  FaqSection,
  ProcessTimeline,
  StatsBand,
  TechMarquee,
  Testimonials,
} from "@/components/site/Sections";
import { projects, services, technologies } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VPTechSolutionService — Premium Software Development Company" },
      {
        name: "description",
        content:
          "We design and develop modern websites, AI-powered applications, mobile apps, cloud platforms and enterprise software that help businesses grow faster.",
      },
      { property: "og:title", content: "VPTechSolutionService — Premium Software Development" },
      {
        property: "og:description",
        content:
          "Modern websites, AI applications, mobile apps and enterprise software built for growing businesses.",
      },
      { property: "og:url", content: "https://vp-tech-solution-services.vercel.app/" },
      { name: "twitter:title", content: "VPTechSolutionService" },
      {
        name: "twitter:description",
        content: "Premium software development: web, mobile, AI, cloud and enterprise systems.",
      },
    ],
    links: [{ rel: "canonical", href: "https://vp-tech-solution-services.vercel.app/" }],
  }),
  component: Home,
});

const whyCards = [
  { icon: Code2, title: "Modern Development", text: "Current frameworks, clean architecture and code you can hand to any team." },
  { icon: Layers, title: "Scalable Solutions", text: "Modular systems that grow with your users instead of being rewritten." },
  { icon: Smartphone, title: "Responsive Design", text: "Every screen, from a 5-inch phone to a boardroom display." },
  { icon: Gauge, title: "Fast Performance", text: "Optimised assets, lazy loading and Core Web Vitals tuned for speed." },
  { icon: ShieldCheck, title: "Secure Applications", text: "Row-level security, safe auth and hardened APIs by default." },
  { icon: Sparkles, title: "Business Focused", text: "We start from your process and margins, not from a template." },
  { icon: MessagesSquare, title: "Transparent Communication", text: "Weekly demos, written scope and no invisible work." },
  { icon: LifeBuoy, title: "Long-Term Support", text: "Monitoring, patches and improvements long after launch." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-28">
        <Aurora variant="blue" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Software studio
              </span>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
                Transforming ideas into{" "}
                <span className="text-gradient">powerful digital solutions</span>
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                VPTechSolutionService designs and develops modern websites, AI-powered
                applications, mobile apps, cloud platforms and enterprise software that help
                businesses grow faster.
              </p>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-9 flex flex-wrap gap-3">
                <MagneticButton to="/contact">
                  Start Your Project
                  <ArrowRight className="size-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton to="/portfolio" variant="glass">
                  Explore Our Work
                </MagneticButton>
                <MagneticButton to="/estimate" variant="glass">
                  Book Free Consultation
                </MagneticButton>
              </div>
            </Reveal>
            <Reveal delay={340}>
              <ul className="mt-12 flex flex-wrap gap-2.5">
                {technologies.slice(0, 9).map((t, i) => (
                  <li
                    key={t}
                    className="animate-float glass-soft rounded-2xl px-4 py-2 text-xs font-semibold text-foreground/70"
                    style={{ animationDelay: `${i * -0.7}s` }}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={200} className="hidden sm:block">
            <DeviceShowcase />
          </Reveal>
        </div>
      </section>

      <TechMarquee />
      <StatsBand />

      {/* SERVICES */}
      <Section tone="blue">
        <Aurora variant="blue" className="opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Services"
            title="Complete software solutions for every business"
            subtitle="From a first marketing website to an AI platform running your operations — one team, one standard of craft."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s, i) => (
              <Reveal key={s.slug} delay={i * 70}>
                <GlassCard className="h-full">
                  <h3 className="text-lg font-semibold">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.stack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-primary/8 px-2.5 py-1 text-[11px] font-medium text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/services"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                  >
                    Learn more <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </GlassCard>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <MagneticButton to="/services" variant="glass">
              View all 12 services
            </MagneticButton>
          </div>
        </div>
      </Section>

      {/* WHY CHOOSE US */}
      <Section tone="white">
        <Aurora variant="cyan" className="opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Why choose us"
            title="Built to be trusted, not just delivered"
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 60}>
                <GlassCard className="h-full">
                  <span
                    className="grid size-11 place-items-center rounded-2xl text-primary-foreground"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    <c.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <ProcessTimeline />

      {/* FEATURED PROJECTS */}
      <Section tone="cyan">
        <Aurora variant="cyan" className="opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Featured work"
            title="Real projects solving real business problems"
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80} className={i === 0 ? "lg:col-span-2" : ""}>
                <GlassCard className="flex h-full flex-col p-0">
                  <div
                    className="relative aspect-[16/9] overflow-hidden rounded-t-3xl p-6"
                    style={{ background: "var(--gradient-soft)" }}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-[0.14]`}
                    />
                    <p className="relative text-[11px] font-semibold uppercase tracking-widest text-primary">
                      {p.category}
                    </p>
                    <p className="relative font-display text-2xl font-bold">{p.name}</p>
                    <div className="relative mt-4 flex flex-wrap gap-1.5">
                      {p.features.slice(0, 4).map((f) => (
                        <span
                          key={f}
                          className="rounded-full border border-white/70 bg-white/70 px-2.5 py-1 text-[11px] text-foreground/70"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm leading-relaxed text-muted-foreground">{p.tagline}</p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {p.demoUrl && (
                        <a
                          href={p.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
                        >
                          Live Demo <ExternalLink className="size-3" />
                        </a>
                      )}
                      <Link
                        to="/projects/$slug"
                        params={{ slug: p.slug }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary/8 px-4 py-2 text-xs font-semibold text-primary"
                      >
                        View Case Study <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Testimonials />
      <FaqSection />

      <Section tone="white">
        <Aurora variant="lavender" className="opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Partnership"
            title="A long-term technology partner, not a one-off vendor"
            subtitle="We stay involved after launch — measuring, improving and adding what your business needs next."
          />
          <Reveal className="mt-12">
            <GlassCard className="flex flex-col items-center gap-6 p-10 text-center sm:flex-row sm:text-left" tilt={false}>
              <span
                className="grid size-14 shrink-0 place-items-center rounded-3xl text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                <Handshake className="size-6" aria-hidden="true" />
              </span>
              <p className="text-pretty text-muted-foreground">
                Every engagement includes a written scope, weekly demos, a support window after
                launch and full ownership of your code and data. No lock-in, ever.
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      <ContactCTA />
    </>
  );
}
