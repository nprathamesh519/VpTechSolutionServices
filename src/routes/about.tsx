import { createFileRoute } from "@tanstack/react-router";
import { Rocket, Target, Eye, Shield, Lightbulb, GraduationCap, Handshake, BadgeCheck, Gauge } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { MagneticButton } from "@/components/site/MagneticButton";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section, SectionHeading } from "@/components/site/Primitives";
import { ContactCTA, StatsBand } from "@/components/site/Sections";
import { WorldMap } from "@/components/site/WorldMap";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About VPTechSolutionService — Our Story, Mission & Values" },
      {
        name: "description",
        content:
          "VPTechSolutionService creates modern websites, AI applications, business software, mobile apps and cloud solutions that solve real-world business problems.",
      },
      { property: "og:title", content: "About VPTechSolutionService" },
      {
        property: "og:description",
        content: "Our story, mission, vision and the values behind the software we build.",
      },
      { property: "og:url", content: "https://vp-tech-solution-services.vercel.app/about" },
      { name: "twitter:title", content: "About VPTechSolutionService" },
      { name: "twitter:description", content: "Our story, mission, vision and core values." },
    ],
    links: [{ rel: "canonical", href: "https://vp-tech-solution-services.vercel.app/about" }],
  }),
  component: About,
});

const story = [
  { title: "Learning", text: "Deep study of engineering fundamentals, product thinking and design." },
  { title: "Building Skills", text: "React, Flutter, Python and cloud infrastructure applied end to end." },
  { title: "Creating Real Projects", text: "NaariCare, DukaanSathi and Warranty Keeper shipped as real products." },
  { title: "Helping Businesses", text: "Restaurants, clinics and retail brands running on software we built." },
  { title: "Growing Company", text: "A small team with a strict standard for craft and communication." },
  { title: "Future Vision", text: "AI-first products serving businesses across India and beyond." },
];

const values = [
  { icon: Lightbulb, name: "Innovation" },
  { icon: BadgeCheck, name: "Quality" },
  { icon: Eye, name: "Transparency" },
  { icon: Handshake, name: "Trust" },
  { icon: Shield, name: "Security" },
  { icon: GraduationCap, name: "Continuous Learning" },
  { icon: Rocket, name: "Long-Term Partnership" },
];

function About() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <Aurora variant="lavender" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <div className="glass rounded-4xl px-8 py-14 sm:px-14">
              <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                About us
              </span>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] sm:text-5xl md:text-[3.5rem]">
                Building technology that helps{" "}
                <span className="text-gradient">businesses grow</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                VPTechSolutionService creates modern websites, AI applications, business software,
                mobile apps and cloud solutions that solve real-world business problems.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <MagneticButton to="/contact">Start Your Project</MagneticButton>
                <MagneticButton to="/contact" variant="glass">
                  Contact Us
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsBand />

      {/* STORY TIMELINE */}
      <Section tone="blue">
        <Aurora variant="blue" className="opacity-70" />
        <div className="relative mx-auto max-w-4xl px-6">
          <SectionHeading eyebrow="Our story" title="How we got here" />
          <ol className="relative mt-14 space-y-4 border-l border-primary/20 pl-6">
            {story.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80}>
                <span
                  className="absolute -left-[9px] mt-6 size-4 rounded-full border-2 border-white"
                  style={{ background: "var(--gradient-brand)" }}
                  aria-hidden="true"
                />
                <GlassCard>
                  <h3 className="text-base font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </GlassCard>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* MISSION / VISION */}
      <Section tone="white">
        <Aurora variant="cyan" className="opacity-50" />
        <div className="relative mx-auto grid max-w-5xl gap-5 px-6 md:grid-cols-2">
          {[
            {
              icon: Target,
              title: "Mission",
              text: "Build secure, scalable and innovative software that helps businesses grow.",
            },
            {
              icon: Eye,
              title: "Vision",
              text: "Become one of India's most trusted software companies delivering world-class digital experiences.",
            },
          ].map((m, i) => (
            <Reveal key={m.title} delay={i * 100}>
              <GlassCard className="h-full p-9">
                <span
                  className="animate-float grid size-14 place-items-center rounded-3xl text-primary-foreground"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  <m.icon className="size-6" aria-hidden="true" />
                </span>
                <h2 className="mt-6 text-2xl font-bold">{m.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{m.text}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* VALUES */}
      <Section tone="lavender">
        <Aurora variant="lavender" className="opacity-70" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Core values" title="What we hold ourselves to" />
          <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {values.map((v, i) => (
              <Reveal as="li" key={v.name} delay={i * 70}>
                <GlassCard className="grid h-full place-items-center p-6 text-center transition-transform duration-500 hover:rotate-2">
                  <v.icon className="size-6 text-primary" aria-hidden="true" />
                  <p className="mt-3 text-xs font-semibold">{v.name}</p>
                </GlassCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* WHY CHOOSE US */}
      <Section tone="white">
        <Aurora variant="blue" className="opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Why choose us" title="Eight reasons clients stay" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Modern Technologies", "Current, well-supported stacks — never legacy shortcuts."],
              ["Business Understanding", "We learn your process before writing a line of code."],
              ["Scalable Architecture", "Modular systems ready for your next 10x."],
              ["High Security", "Row-level security, safe auth, audited APIs."],
              ["Responsive Design", "Premium on every device size."],
              ["Fast Performance", "Optimised loads and Core Web Vitals."],
              ["Transparent Process", "Weekly demos and written scope."],
              ["Long-Term Support", "We stay after launch."],
            ].map(([title, text], i) => (
              <Reveal key={title} delay={i * 60}>
                <GlassCard className="h-full">
                  <Gauge className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* WORLD MAP */}
      <Section tone="lavender">
        <Aurora variant="cyan" className="opacity-55" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Global Presence"
            title="Delivering premium solutions worldwide"
            subtitle="Connecting enterprises and high-growth startups with modern, secure, and scalable architectures."
          />
          <div className="mt-12">
            <WorldMap />
          </div>
        </div>
      </Section>

      <ContactCTA title="Let's build something worth trusting" />
    </>
  );
}
