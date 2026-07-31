import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Heart, GraduationCap, Laptop, ShieldAlert, Award, FileText, CheckCircle, Upload, ArrowRight } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section, SectionHeading } from "@/components/site/Primitives";
import { MagneticButton } from "@/components/site/MagneticButton";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Join VPTechSolutionService Software Team" },
      { name: "description", content: "Work with modern tech stacks like React, Next.js, Flutter, and TensorFlow. Explore open roles and apply to join our digital headquarters." },
      { property: "og:title", content: "Careers at VPTechSolutionService" },
      { property: "og:description", content: "Join our team of developers, designers, and AI specialists." },
      { property: "og:url", content: "https://vp-tech-solution-services.vercel.app/careers" },
    ],
    links: [{ rel: "canonical", href: "https://vp-tech-solution-services.vercel.app/careers" }],
  }),
  component: Careers,
});

const jobs = [
  {
    title: "Senior Full Stack Developer",
    department: "Engineering",
    location: "Bengaluru, India / Hybrid",
    stack: ["React", "Node.js", "Supabase", "PostgreSQL"],
    snippet: "Design and implement offline-first sync databases and robust API integrations.",
  },
  {
    title: "React Three.js / Motion Designer",
    department: "Design & Frontend",
    location: "Remote / India",
    stack: ["React", "Three.js", "Framer Motion", "Vite"],
    snippet: "Build award-winning web platforms with smooth micro-animations and interactive CSS 3D layouts.",
  },
  {
    title: "AI Integration Specialist",
    department: "AI & ML",
    location: "Bengaluru, India",
    stack: ["Python", "TensorFlow", "FastAPI", "LLM APIs"],
    snippet: "Train, wrap, and deploy lightweight classification and predictive models inside medical and restaurant suites.",
  },
  {
    title: "Mobile App Engineer",
    department: "Engineering",
    location: "Hybrid / Bengaluru",
    stack: ["Flutter", "Dart", "Supabase", "REST APIs"],
    snippet: "Craft fluid cross-platform retail, restaurant, and clinic apps with native performance integrations.",
  },
];

const perks = [
  { icon: Laptop, title: "Modern Setup", text: "Latest hardware, flexible workstations, and tools of your choice." },
  { icon: GraduationCap, title: "Continuous Learning", text: "Sponsored courses, research stipends, and dedicated dev weeks." },
  { icon: Heart, title: "Wellness Cover", text: "Comprehensive family health cover and mental wellness programs." },
  { icon: Award, title: "Innovation Friday", text: "10% time dedicated to side projects, prototyping, and community contributions." },
];

function Careers() {
  const [selectedJob, setSelectedJob] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !selectedJob) return;
    setSubmitted(true);
  };

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <Aurora variant="blue" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="size-3.5 mr-1" /> We are hiring
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] sm:text-5xl md:text-[3.5rem]">
              Build software that <span className="text-gradient">shapes industries</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              Work from our digital office on healthcare models, offline-first restaurant management stacks, and high-frequency cloud pipelines.
            </p>
            <div className="mt-9 flex justify-center">
              <MagneticButton href="#positions">Explore Positions</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PERKS */}
      <Section tone="white">
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Benefits" title="Why you'll love working with us" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, idx) => (
              <Reveal key={p.title} delay={idx * 60}>
                <GlassCard className="h-full">
                  <span className="grid size-11 place-items-center rounded-2xl bg-primary/8 text-primary">
                    <p.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{p.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.text}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* POSITIONS */}
      <Section tone="blue" id="positions">
        <Aurora variant="lavender" className="opacity-60" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Opportunities" title="Open Positions" subtitle="Join one of India's most trusted software engineering companies." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {jobs.map((job, idx) => (
              <Reveal key={job.title} delay={idx * 80}>
                <GlassCard className="h-full flex flex-col justify-between p-8" tilt={false}>
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{job.department}</span>
                      <span>{job.location}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-foreground">{job.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{job.snippet}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.stack.map((tech) => (
                        <span key={tech} className="rounded-full bg-primary/8 px-2.5 py-1 text-[10px] font-medium text-primary">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6">
                    <button
                      onClick={() => {
                        setSelectedJob(job.title);
                        document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary"
                    >
                      Apply Now <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* APPLICATION FORM */}
      <Section tone="white" id="apply">
        <Aurora variant="cyan" className="opacity-55" />
        <div className="relative mx-auto max-w-2xl px-6">
          <SectionHeading eyebrow="Application" title="Join the Team" />
          <div className="mt-10">
            {submitted ? (
              <GlassCard className="p-10 text-center border border-emerald/20 bg-emerald/5" tilt={false}>
                <span className="grid size-12 place-items-center rounded-2xl bg-emerald/10 text-emerald mx-auto mb-5">
                  <CheckCircle className="size-6 animate-bounce" />
                </span>
                <h3 className="text-xl font-bold text-emerald-800">Application Received!</h3>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Thank you for applying for the position of <strong className="text-foreground">{selectedJob}</strong>. Our recruiting team will review your CV and contact you within 3 business days.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setFileName("");
                    setSelectedJob("");
                  }}
                  className="mt-6 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-all hover:bg-primary/90"
                >
                  Apply to another role
                </button>
              </GlassCard>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                <GlassCard className="p-8 space-y-4" tilt={false}>
                  <div>
                    <label htmlFor="role-select" className="text-xs font-semibold text-foreground">Select Position</label>
                    <select
                      id="role-select"
                      value={selectedJob}
                      onChange={(e) => setSelectedJob(e.target.value)}
                      required
                      className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-xs text-foreground outline-none focus:border-primary/50 focus:bg-white"
                    >
                      <option value="">-- Choose an open role --</option>
                      {jobs.map((job) => (
                        <option key={job.title} value={job.title}>
                          {job.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="name-input" className="text-xs font-semibold text-foreground">Full Name</label>
                    <input
                      id="name-input"
                      type="text"
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-xs outline-none focus:border-primary/50"
                    />
                  </div>

                  <div>
                    <label htmlFor="email-input" className="text-xs font-semibold text-foreground">Email Address</label>
                    <input
                      id="email-input"
                      type="email"
                      placeholder="jane@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-xs outline-none focus:border-primary/50"
                    />
                  </div>

                  {/* Drag drop Resume Upload */}
                  <div>
                    <label className="text-xs font-semibold text-foreground">Upload Resume (PDF, DOCX)</label>
                    <div className="relative mt-1.5 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border/80 bg-white/70 px-6 py-8 text-center transition-all hover:border-primary/30">
                      <input
                        type="file"
                        accept=".pdf,.docx,.doc"
                        onChange={handleFileUpload}
                        required={!fileName}
                        className="absolute inset-0 size-full cursor-pointer opacity-0"
                      />
                      <Upload className="size-6 text-muted-foreground mb-2" />
                      {fileName ? (
                        <div>
                          <p className="text-xs font-semibold text-primary flex items-center gap-1">
                            <FileText className="size-3.5" /> {fileName}
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">Click or drag to replace</p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs font-semibold text-foreground">Click to upload or drag resume file</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">Max file size 5MB (PDF/DOCX)</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3">
                    <MagneticButton type="submit" className="w-full">
                      Submit Application
                    </MagneticButton>
                  </div>
                </GlassCard>
              </form>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
