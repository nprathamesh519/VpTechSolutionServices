import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { MagneticButton } from "@/components/site/MagneticButton";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section, SectionHeading } from "@/components/site/Primitives";
import { ContactCTA, StatsBand, Testimonials } from "@/components/site/Sections";
import { Counter } from "@/components/site/Counter";
import { projects } from "@/lib/content";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Healthcare, Restaurant & Business Software Projects" },
      {
        name: "description",
        content:
          "Explore software solutions designed and developed by VPTechSolutionService for healthcare, restaurants, business automation and modern web platforms.",
      },
      { property: "og:title", content: "Real Projects That Solve Real Business Problems" },
      {
        property: "og:description",
        content: "NaariCare, DukaanSathi, Warranty Keeper, Classy Castle and KW11 News.",
      },
      { property: "og:url", content: "https://vp-tech-solution-services.vercel.app/portfolio" },
      { name: "twitter:title", content: "VPTechSolutionService Portfolio" },
      {
        name: "twitter:description",
        content: "Healthcare, restaurant, automation and web platform case studies.",
      },
    ],
    links: [{ rel: "canonical", href: "https://vp-tech-solution-services.vercel.app/portfolio" }],
  }),
  component: Portfolio,
});

const filters = ["All", "Healthcare", "Restaurant", "Business Software", "Website"];

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <Aurora variant="cyan" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <div className="glass rounded-4xl px-8 py-14 sm:px-14">
              <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Portfolio
              </span>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] sm:text-5xl md:text-[3.5rem]">
                Real projects that solve{" "}
                <span className="text-gradient">real business problems</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                Explore software solutions designed and developed by VPTechSolutionService for
                healthcare, restaurants, business automation and modern web platforms.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <MagneticButton href="#work">View Projects</MagneticButton>
                <MagneticButton to="/contact" variant="glass">
                  Contact Us
                </MagneticButton>
                <MagneticButton to="/estimate" variant="glass">
                  Book Consultation
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Section tone="white" id="work">
        <Aurora variant="blue" className="opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  filter === f ? "glass text-foreground" : "text-muted-foreground hover:bg-white/70"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Animated Counters */}
          <div className="mt-10 mx-auto max-w-5xl">
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { label: "Projects Completed", to: 25, suffix: "+" },
                { label: "Happy Clients", to: 18, suffix: "+" },
                { label: "Technologies Used", to: 15, suffix: "+" },
                { label: "Support Available", to: 24, suffix: "/7" },
              ].map((s, i) => (
                <Reveal as="li" key={s.label} delay={i * 80}>
                  <GlassCard className="text-center py-5 border-white/60">
                    <p className="text-gradient font-display text-3xl font-bold">
                      <Counter to={s.to} suffix={s.suffix} />
                    </p>
                    <p className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </p>
                  </GlassCard>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {shown.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <GlassCard className="h-full p-0">
                  <div
                    className="relative overflow-hidden rounded-t-3xl p-7 [perspective:1000px]"
                    style={{ background: "var(--gradient-soft)" }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-[0.13]`} />
                    <div className="relative flex items-end gap-3">
                      <div className="glass w-2/3 rounded-xl p-2 transition-transform duration-700 group-hover:[transform:rotateY(-8deg)]">
                        <div className="aspect-[16/10] rounded-lg bg-white/85 p-3">
                          <p className="text-[11px] font-semibold text-primary">{p.category}</p>
                          <p className="font-display text-lg font-bold">{p.name}</p>
                          <div className="mt-2 space-y-1.5">
                            <div className="h-2 w-3/4 rounded bg-primary/20" />
                            <div className="h-2 w-1/2 rounded bg-purple/20" />
                          </div>
                        </div>
                      </div>
                      <div className="glass w-1/5 rounded-xl p-1.5">
                        <div className="aspect-[9/16] rounded-lg bg-white/85 p-1.5">
                          <div className="h-1.5 w-2/3 rounded bg-cyan/30" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-7">
                    <h2 className="font-display text-xl font-bold">{p.name}</h2>
                    <p className="mt-1.5 text-sm text-muted-foreground">{p.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-primary/8 px-2.5 py-1 text-[11px] font-medium text-primary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      {p.demoUrl && (
                        <a
                          href={p.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
                        >
                          Live Demo <ExternalLink className="ml-1 size-3" />
                        </a>
                      )}
                      <Link
                        to="/projects/$slug"
                        params={{ slug: p.slug }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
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

      <StatsBand />
      <Testimonials />
      <ContactCTA title="Ready to build your next software project?" />
    </>
  );
}
