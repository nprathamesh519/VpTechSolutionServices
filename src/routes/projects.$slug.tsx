import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section, SectionHeading } from "@/components/site/Primitives";
import { ContactCTA } from "@/components/site/Sections";
import { projects, type Project } from "@/lib/content";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.project;
    const desc = `${p.tagline}. ${p.overview}`.slice(0, 155);
    return {
      meta: [
        { title: `${p.name} — ${p.tagline} | VPTechSolutionService` },
        { name: "description", content: desc },
        { property: "og:title", content: `${p.name} case study` },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://vp-tech-solution-services.vercel.app/projects/${params.slug}` },
        { name: "twitter:title", content: `${p.name} case study` },
        { name: "twitter:description", content: desc },
      ],
      links: [{ rel: "canonical", href: `https://vp-tech-solution-services.vercel.app/projects/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://vp-tech-solution-services.vercel.app/" },
              { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://vp-tech-solution-services.vercel.app/portfolio" },
              { "@type": "ListItem", position: 3, name: p.name, item: `https://vp-tech-solution-services.vercel.app/projects/${params.slug}` },
            ],
          }),
        },
      ],
    };
  },
  component: ProjectDetail,
});

const architecture = ["User", "Frontend", "Authentication", "Backend", "Database", "AI Models", "Response"];

function ProjectDetail() {
  const { project: p } = Route.useLoaderData() as { project: Project };
  const related = projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <Aurora variant="lavender" />
        <div className="relative mx-auto max-w-5xl px-6">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
              <Link to="/" className="hover:text-primary">
                Home
              </Link>{" "}
              /{" "}
              <Link to="/portfolio" className="hover:text-primary">
                Portfolio
              </Link>{" "}
              / <span className="text-foreground">{p.name}</span>
            </nav>
            <span className="mt-6 inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {p.category}
            </span>
            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.08] sm:text-5xl">
              <span className="text-gradient">{p.name}</span>
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{p.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-primary/8 px-3 py-1.5 text-xs font-medium text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Section tone="white">
        <Aurora variant="blue" className="opacity-40" />
        <div className="relative mx-auto max-w-5xl space-y-5 px-6">
          {[
            ["Overview", p.overview],
            ["Business problem", p.problem],
            ["Research", p.research],
            ["Our solution", p.solution],
          ].map(([title, text], i) => (
            <Reveal key={title} delay={i * 70}>
              <GlassCard className="p-8" tilt={false}>
                <h2 className="text-xl font-bold">{title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="blue">
        <Aurora variant="blue" className="opacity-60" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Key features" title={`Inside ${p.name}`} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f, i) => (
              <Reveal as="li" key={f} delay={i * 50}>
                <GlassCard className="text-sm font-semibold">{f}</GlassCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white">
        <Aurora variant="cyan" className="opacity-50" />
        <div className="relative mx-auto max-w-5xl px-6">
          <SectionHeading eyebrow="Architecture" title="How data flows" />
          <ol className="mt-12 flex flex-wrap items-center justify-center gap-2">
            {architecture.map((a, i) => (
              <Reveal as="li" key={a} delay={i * 70} className="flex items-center gap-2">
                <span className="glass rounded-full px-4 py-2.5 text-xs font-semibold">{a}</span>
                {i < architecture.length - 1 && (
                  <ArrowRight className="size-3.5 text-primary/50" aria-hidden="true" />
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="lavender">
        <Aurora variant="lavender" className="opacity-60" />
        <div className="relative mx-auto grid max-w-5xl gap-5 px-6 md:grid-cols-3">
          {[
            ["Challenges", p.challenges],
            ["Business results", p.results],
            ["Future improvements", p.future],
          ].map(([title, items], i) => (
            <Reveal key={title as string} delay={i * 80}>
              <GlassCard className="h-full">
                <h2 className="text-base font-semibold">{title as string}</h2>
                <ul className="mt-3 space-y-2">
                  {(items as string[]).map((it) => (
                    <li key={it} className="text-sm leading-relaxed text-muted-foreground">
                      {it}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Related work" title="More projects" />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 70}>
                <Link to="/projects/$slug" params={{ slug: r.slug }}>
                  <GlassCard className="h-full">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                      {r.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold">{r.name}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{r.tagline}</p>
                  </GlassCard>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <ContactCTA title={`Want something like ${p.name}?`} />
    </>
  );
}
