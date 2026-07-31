import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { FileText, Download, Sparkles, FolderDown, CheckCircle, Database } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section, SectionHeading } from "@/components/site/Primitives";
import { MagneticButton } from "@/components/site/MagneticButton";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Document Center & Resource Hub | VPTechSolutionService" },
      { name: "description", content: "Download company brochures, website checklists, AI readiness frameworks, and software planning templates." },
      { property: "og:title", content: "VPTech Download & Document Center" },
      { property: "og:description", content: "Free software planning checklists, brochures, and technology guides." },
      { property: "og:url", content: "https://vp-tech-solution-services.vercel.app/resources" },
    ],
    links: [{ rel: "canonical", href: "https://vp-tech-solution-services.vercel.app/resources" }],
  }),
  component: Resources,
});

interface Resource {
  title: string;
  category: "Guides" | "Templates" | "Corporate";
  size: string;
  format: "PDF" | "DOCX" | "XLSX";
  description: string;
}

const resourcesList: Resource[] = [
  { title: "Website Planning Checklist", category: "Guides", size: "1.2 MB", format: "PDF", description: "A detailed checklist covering domain, copy, styling frameworks, and asset requirements." },
  { title: "AI Readiness Guide", category: "Guides", size: "2.4 MB", format: "PDF", description: "Evaluate if custom classification models or generic LLMs are best suited for your dataset." },
  { title: "Business Automation Guide", category: "Guides", size: "1.8 MB", format: "PDF", description: "Map employee tasks to determine which processes can be automated with custom ERP/CRMs." },
  { title: "Healthcare Software Blueprint", category: "Guides", size: "3.1 MB", format: "PDF", description: "Architectural blueprint detailing medical records protection and Python ML predictions." },
  { title: "Restaurant Software Planner", category: "Guides", size: "1.5 MB", format: "PDF", description: "POS system checklist covering touch layouts, KDS screens, and offline sync logs." },
  { title: "Software Requirement Template", category: "Templates", size: "850 KB", format: "DOCX", description: "A blank template to write down features, user roles, budgets, and timelines." },
  { title: "Company Profile & Brochure", category: "Corporate", size: "4.5 MB", format: "PDF", description: "An overview of VPTechSolutionService history, methodologies, and case studies." },
  { title: "Capability Statement", category: "Corporate", size: "1.1 MB", format: "PDF", description: "A quick document summary showing core competencies, tech stacks, and team capacity." },
  { title: "Project Proposal Template", category: "Templates", size: "900 KB", format: "DOCX", description: "Standard template to outline client goals, module costs, and milestones." }
];

function Resources() {
  const [downloading, setDownloading] = useState<Record<string, number>>({});
  const [success, setSuccess] = useState<Record<string, boolean>>({});

  const handleDownload = (title: string) => {
    if (downloading[title]) return;

    setSuccess((prev) => ({ ...prev, [title]: false }));
    setDownloading((prev) => ({ ...prev, [title]: 1 }));

    const interval = setInterval(() => {
      setDownloading((prev) => {
        const current = prev[title] || 0;
        if (current >= 100) {
          clearInterval(interval);
          setSuccess((s) => ({ ...s, [title]: true }));
          setTimeout(() => {
            setDownloading((d) => {
              const updated = { ...d };
              delete updated[title];
              return updated;
            });
          }, 1500);
          return { ...prev, [title]: 100 };
        }
        return { ...prev, [title]: current + 20 };
      });
    }, 150);
  };

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <Aurora variant="cyan" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <FolderDown className="size-3.5 mr-1" /> Document Center
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] sm:text-5xl md:text-[3.5rem]">
              Resource & <span className="text-gradient">download library</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              Prepare for your software project with checklist worksheets, AI deployment matrices, and VPTech capabilities briefs.
            </p>
          </Reveal>
        </div>
      </section>

      {/* RESOURCE LIST GRID */}
      <Section tone="white" className="pt-6">
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resourcesList.map((res, idx) => {
              const progress = downloading[res.title];
              const isDone = success[res.title];
              const isActivelyDownloading = progress !== undefined;

              return (
                <Reveal key={res.title} delay={idx * 50}>
                  <GlassCard className="h-full flex flex-col justify-between p-7 hover:scale-[1.01] transition-all" tilt={false}>
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground">
                        <span className="rounded bg-primary/10 px-2 py-0.5 text-primary">{res.category}</span>
                        <span>{res.size} • {res.format}</span>
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-foreground flex items-start gap-2">
                        <FileText className="size-4 text-primary shrink-0 mt-0.5" />
                        {res.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{res.description}</p>
                    </div>

                    <div className="mt-6 border-t border-border/30 pt-5">
                      {isActivelyDownloading ? (
                        <div className="w-full">
                          <div className="flex items-center justify-between text-[10px] font-semibold text-primary mb-1">
                            <span>{isDone ? "Completed" : "Downloading..."}</span>
                            <span>{progress}%</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-primary/10 overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all duration-100"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      ) : isDone ? (
                        <div className="flex items-center justify-center gap-1 text-xs font-semibold text-emerald bg-emerald/10 rounded-xl py-2.5">
                          <CheckCircle className="size-4 animate-bounce" /> Complete
                        </div>
                      ) : (
                        <button
                          onClick={() => handleDownload(res.title)}
                          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-primary/20 bg-primary/5 py-2.5 text-xs font-semibold text-primary hover:bg-primary/10 transition-colors"
                        >
                          <Download className="size-4" /> Download File
                        </button>
                      )}
                    </div>
                  </GlassCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      <Section tone="lavender">
        <Aurora variant="blue" className="opacity-55" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <SectionHeading eyebrow="Templates" title="Request custom scopes" />
          <p className="mx-auto max-w-xl text-xs leading-relaxed text-muted-foreground">
            Looking for a tailored RFP template or NDA agreement draft? Send us a message and our account team will supply customized documentation.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <MagneticButton to="/contact">Contact Accounts</MagneticButton>
          </div>
        </div>
      </Section>
    </>
  );
}
