import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Brain,
  Globe,
  Smartphone,
  Database,
  FileText,
  BookOpen,
  Award,
  ChevronDown,
  Layers,
  LineChart,
  UserCheck,
  Send,
  Lock,
  XCircle,
  Clock,
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Flame,
  Bookmark,
  ChevronRight,
  ExternalLink,
  Laptop
} from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { MagneticButton } from "@/components/site/MagneticButton";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section, SectionHeading } from "@/components/site/Primitives";

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeN5hzS8WdnbiIVac67m8xUVgPcV53xcQg4xLhIued62doBsQ/viewform?usp=dialog";

export const Route = createFileRoute("/student-consultation")({
  head: () => ({
    meta: [
      { title: "Final Year Project Consulting & Development for Diploma, B.E, B.Tech, MCA, M.Sc | VPTechSolutionService" },
      {
        name: "description",
        content:
          "Looking for Final Year Project guidance? We offer project idea consultation, full development, professional documentation, IEEE paper writing, and viva preparation for engineering and IT students.",
      },
      { property: "og:title", content: "🎓 Premium Final Year Project Consulting — VPTechSolutionService" },
      {
        property: "og:description",
        content: "From project ideas to complete development, documentation, IEEE paper assistance, and viva prep. Book your FREE consultation.",
      },
      { property: "og:url", content: "https://vp-tech-solution-services.vercel.app/student-consultation" },
      { name: "twitter:title", content: "Student Project Consulting — VPTechSolutionService" },
      {
        name: "twitter:description",
        content: "Expert end-to-end guidance for Diploma, B.E., B.Tech., MCA, and M.Sc. final year projects.",
      },
    ],
    links: [{ rel: "canonical", href: "https://vp-tech-solution-services.vercel.app/student-consultation" }],
  }),
  component: StudentConsultation,
});

// Trust Section Cards
const trustCards = [
  { title: "Friendly Expert Guidance", text: "We explain concepts step-by-step in a student-friendly environment." },
  { title: "Modern Technologies", text: "Build with modern stacks like React, Python, ML/AI, Supabase, and Cloud platforms." },
  { title: "Personalized Support", text: "One-to-one mentoring tailored to your learning pace and project requirements." },
  { title: "End-to-End Assistance", text: "Support covering idea selection, coding, database design, testing, and deployment." },
  { title: "Professional Documentation", text: "Complete SRS, design diagrams, reports, and IEEE formatting assistance." },
  { title: "Transparent Communication", text: "Frequent updates, regular review sessions, and absolute project ownership." },
  { title: "Long-Term Technical Support", text: "Technical support even after project delivery to ensure smooth viva execution." },
];

// Services list (23 cards)
const services = [
  { icon: LightbulbIcon, title: "Project Idea Consultation", text: "Stuck at step zero? We help you brainstorm and choose hot, trending project concepts." },
  { icon: Laptop, title: "Complete Final Year Project Development", text: "End-to-end coding, UI design, database integration, and final deployments." },
  { icon: Globe, title: "Website Development", text: "Responsive modern web apps, administrative portals, and secure e-commerce portals." },
  { icon: Smartphone, title: "Android Application Development", text: "Native or cross-platform Flutter/React Native mobile applications for diverse use cases." },
  { icon: Brain, title: "Artificial Intelligence Projects", text: "Implement neural networks, computer vision, natural language processing, or smart bots." },
  { icon: Cpu, title: "Machine Learning Projects", text: "Regression, classification, recommendation systems, and predictive models using Python." },
  { icon: PythonIcon, title: "Python Projects", text: "Data analysis, automation scripting, Django/Flask web apps, and machine learning pipelines." },
  { icon: ReactIcon, title: "React Projects", text: "Highly responsive, single-page applications, dynamic state dashboards, and custom frontends." },
  { icon: CloudIcon, title: "Cloud Projects", text: "Serverless hosting, AWS, Google Cloud integrations, and containerized deployments." },
  { icon: ShieldIcon, title: "Cyber Security Projects", text: "Encryption tools, security protocol implementations, and secure access dashboards." },
  { icon: Database, title: "Database Design", text: "Optimized schemas, tables, relationships, and queries using SQL (PostgreSQL, MySQL) or NoSQL." },
  { icon: FileText, title: "Documentation", text: "Professional, detailed system requirements specification (SRS) and architecture diagrams." },
  { icon: BookOpen, title: "IEEE Paper Writing Assistance", text: "Drafting, proofreading, and structuring your research work to match IEEE publication formats." },
  { icon: ResearchIcon, title: "Research Paper Writing Support", text: "Guidance on literature review, system architecture design, and result analysis formulation." },
  { icon: SubmissionIcon, title: "Journal & Conference Submission Guidance", text: "Navigating journal selection guidelines, formatting files, and handling peer reviewer responses." },
  { icon: ReportIcon, title: "Project Report Writing", text: "Drafting final project thesis books including all introduction, implementation, and test cases." },
  { icon: PptIcon, title: "PPT Preparation", text: "Visually premium slides focusing on architecture, system flowcharts, outputs, and future scope." },
  { icon: VivaIcon, title: "Viva Preparation", text: "Mock vivas, standard Q&A cheat sheets, project explanation walkthroughs, and code dry runs." },
  { icon: DeploymentIcon, title: "Deployment", text: "Deploying web and backend systems live on Vercel, Netlify, Render, AWS, or Heroku." },
  { icon: BugIcon, title: "Bug Fixing", text: "Stuck on a tricky error? We debug your existing project code and optimize runtime flows." },
  { icon: MentorIcon, title: "One-to-One Mentoring", text: "Scheduled virtual meetings to explain how the code works line-by-line so you can present confidently." },
  { icon: ResumeIcon, title: "Resume Building", text: "Highlighting your final year project details, core stack, and credentials to stand out to recruiters." },
  { icon: PortfolioIcon, title: "Portfolio Development", text: "Creating a premium GitHub readmes and hosting a live portfolio highlighting your credentials." },
];

// Domains (19 animated cards)
const domains = [
  { name: "Healthcare", desc: "Predictive models, patient records, and tracking systems." },
  { name: "Education", desc: "E-learning platforms, interactive classrooms, and test portals." },
  { name: "Restaurant", desc: "POS, billing, kitchen display, and QR code ordering systems." },
  { name: "College Management", desc: "Student databases, class rosters, marks cards, and assignments." },
  { name: "Hospital Management", desc: "Doctor slots, diagnostic history, billing, and lab report modules." },
  { name: "AI", desc: "Intelligent agents, neural predictions, and classification models." },
  { name: "Machine Learning", desc: "Regression pipelines, clustering, and decision support algorithms." },
  { name: "IoT", desc: "Hardware-to-cloud telemetry, smart home modules, and sensor dashboards." },
  { name: "Blockchain", desc: "Decentralized consensus, token tracking, and smart ledger contracts." },
  { name: "Cloud", desc: "Microservices architecture, object storage, and scalable hosting." },
  { name: "Cyber Security", desc: "Cryptographic algorithms, secure logins, and network telemetry." },
  { name: "ERP", desc: "Resource allocation, human capital management, and billing software." },
  { name: "CRM", desc: "Customer journey trackers, feedback analysis, and support queues." },
  { name: "Agriculture", desc: "Soil health telemetry, crop yield predictor, and weather analyzers." },
  { name: "Finance", desc: "Expense tracking tools, stock indicators, and digital wallets." },
  { name: "Women Healthcare", desc: "Cycle trackers, PCOS prediction, and NGO listing systems." },
  { name: "Inventory", desc: "Real-time stock alerts, barcode generation, and supplier channels." },
  { name: "E-Commerce", desc: "Storefront systems, secure gateways, item carts, and dashboards." },
];

// How it works steps (12 timeline nodes)
const timelineSteps = [
  { step: "1", title: "Book FREE Consultation", desc: "Click the primary button to request a free sync." },
  { step: "2", title: "Fill Google Registration Form", desc: "Fill basic details, educational domain, and current requirements." },
  { step: "3", title: "Our Team Reviews Your Requirements", desc: "Our tech coordinators look at your requested topic or domain preferences." },
  { step: "4", title: "We Contact You via WhatsApp or Email", desc: "We schedule a short, friendly virtual meeting at your convenience." },
  { step: "5", title: "FREE Consultation", desc: "Discuss topics, technology stacks, scope, and plan of action." },
  { step: "6", title: "Choose the Services You Need", desc: "Opt for code help, documentation support, full build, or research." },
  { step: "7", title: "Project Development", desc: "We develop the codebase using modern frameworks and clean architecture rules." },
  { step: "8", title: "Documentation", desc: "Get comprehensive, step-by-step SRS, flow charts, and report guides." },
  { step: "9", title: "Research Paper Guidance", desc: "We help draft abstracts, structure papers, and guide formatting." },
  { step: "10", title: "Testing", desc: "Full validation checks to ensure zero runtime bugs and complete responsiveness." },
  { step: "11", title: "Deployment", desc: "Hosting your application live so internal or external examiners can verify it." },
  { step: "12", title: "Viva Preparation", desc: "Mock questions and code walkthroughs so you feel 100% confident during submissions." },
];

// Free Consultation Benefits
const consultationBenefits = [
  "Requirement Discussion",
  "Domain Recommendation",
  "Technology Suggestions",
  "Project Planning Advice",
  "Career Guidance",
  "Expert Consultation",
];

// Free Student Resources
const freeResources = [
  { name: "Project Planning Checklist", format: "PDF", size: "1.1 MB", desc: "Weekly tracker to coordinate your final year milestones." },
  { name: "SRS Template", format: "DOCX", size: "850 KB", desc: "Standard template covering user roles, database structure, and module description." },
  { name: "IEEE Paper Format Guide", format: "PDF", size: "1.4 MB", desc: "Standard double-column layout guidelines for IEEE submissions." },
  { name: "Project Report Structure", format: "DOCX", size: "920 KB", desc: "Complete guide on chapter allocation from introduction to references." },
  { name: "PPT Template", format: "PPTX", size: "2.1 MB", desc: "Modern student slides featuring clear structures for system flows." },
  { name: "GitHub Guide", format: "PDF", size: "1.5 MB", desc: "How to structure repo, handle commits, write READMEs, and host pages." },
  { name: "Resume Template", format: "DOCX", size: "680 KB", desc: "Tailored for freshers highlighting academic projects and skills." },
  { name: "Portfolio Guide", format: "PDF", size: "1.2 MB", desc: "A guide on showcasing project screenshots, links, and credentials." },
  { name: "Interview Questions", format: "PDF", size: "1.8 MB", desc: "Top tech questions asked to freshers during campus placements." },
  { name: "Viva Questions", format: "PDF", size: "950 KB", desc: "Standard questions examiners ask on system design, database, and logic." },
];

// FAQs (9 questions)
const faqs = [
  {
    q: "How does FREE consultation work?",
    a: "Booking a free consultation is easy. Click 'Book FREE Consultation' or fill the Google Form. Our team reviews your requirements and contacts you via WhatsApp or Email to schedule a one-to-one online meeting to discuss domain recommendations, project ideas, and technology suggestions."
  },
  {
    q: "Is consultation really free?",
    a: "Yes, our initial consultation is completely free. We will discuss your project expectations, recommend domains, suggest technologies, and outline a project plan without any obligation."
  },
  {
    q: "How will you contact me?",
    a: "We will contact you via WhatsApp or Email based on the details you submit in the registration form. Typically, we reach out within 24 hours of submission."
  },
  {
    q: "Can I only take documentation support?",
    a: "Absolutely. Students who have coded their own project but need professional support for SRS preparation, system design diagrams, report writing, and PPT formatting are welcome to select our documentation-only packages."
  },
  {
    q: "Can I only take project development?",
    a: "Yes. If you already have topics and documentation approved by your college but need expert developers to write clean, bug-free, and deployable code using modern technologies, we can assist you with coding and deployment support."
  },
  {
    q: "Can you help with IEEE papers?",
    a: "Yes, we guide students in structuring and formatting their research work according to IEEE double-column templates, drafting literature surveys, and refining methodology sections."
  },
  {
    q: "Can you help with research papers?",
    a: "Yes, we support students in writing research papers, from organizing literature reviews to structuring findings and citing correctly. Please note that we assist with preparing the content; final publication decisions depend on the target journal or conference."
  },
  {
    q: "Do you guide publication submissions?",
    a: "Yes, we provide journal and conference selection guidance based on your domain and work, along with submission assistance. Final publication is determined by the peer review boards of those organizations."
  },
  {
    q: "Can you help with viva preparation?",
    a: "Yes, viva preparation is an integral part of our end-to-end guidance. We offer mock viva sessions, code explanations line-by-line, and standard question cheat sheets to make sure you present your final year project with confidence."
  }
];

function StudentConsultation() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-24 overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden py-16">
        <Aurora variant="blue" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="size-3.5" aria-hidden="true" />
              For Diploma, B.E., B.Tech., MCA & M.Sc. Students
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-8 text-balance text-4xl font-bold leading-[1.15] sm:text-5xl md:text-6xl tracking-tight">
              🎓 Your Final Year <span className="text-gradient">Project Starts Here</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Need help choosing a project? Looking for complete development? Need documentation, IEEE paper assistance, deployment or viva preparation? Our expert team is here to guide you from idea to final submission.
            </p>
          </Reveal>
          <Reveal delay={270}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <MagneticButton href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">
                🚀 Book FREE Consultation
              </MagneticButton>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-input bg-background/60 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-background/80 hover:-translate-y-0.5"
              >
                View Our Services
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <Section tone="white" id="why-choose-us" className="border-t border-border/40">
        <Aurora variant="cyan" className="opacity-40" />
        <div className="relative mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Why VPTechSolutionService"
            title="Why Students Choose VPTechSolutionService"
            subtitle="We build engineering capabilities, explain architectures, and support students closely till their viva."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trustCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 60}>
                <GlassCard className="h-full border-white/60 p-6 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center justify-center size-9 rounded-xl bg-emerald/10 text-emerald-600 mb-4">
                      <CheckCircle2 className="size-5" />
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-foreground">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. SERVICES SECTION */}
      <Section tone="blue" id="services" className="border-t border-border/40">
        <Aurora variant="blue" className="opacity-55" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Our Services"
            title="Comprehensive Services for Project Success"
            subtitle="Choose a single document checklist or full technical coordination. We align our deliverables to your syllabus rules."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 45}>
                  <GlassCard className="h-full border-white/60 p-5 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
                    <div>
                      <span className="inline-flex items-center justify-center size-10 rounded-2xl bg-primary/10 text-primary mb-4">
                        <Icon className="size-5" />
                      </span>
                      <h3 className="text-sm font-bold tracking-tight text-foreground">{s.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.text}</p>
                    </div>
                  </GlassCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* 4. PROJECT DOMAINS */}
      <Section tone="white" id="domains" className="border-t border-border/40">
        <Aurora variant="lavender" className="opacity-45" />
        <div className="relative mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Domains"
            title="Explore Trending Project Domains"
            subtitle="Build with the category of your choice. We support latest IEEE trends and standard software architectures."
          />
          <div className="mt-14 grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {domains.map((d, i) => (
              <Reveal key={d.name} delay={i * 40}>
                <div
                  className="glass group relative overflow-hidden rounded-2xl p-4 animate-float hover:-translate-y-1 transition-all duration-300 border border-white/70"
                  style={{ animationDelay: `${i * -0.6}s` }}
                >
                  <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{d.name}</h4>
                  <p className="mt-1 text-[11px] leading-normal text-muted-foreground">{d.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 5. HOW IT WORKS */}
      <Section tone="lavender" id="how-it-works" className="border-t border-border/40">
        <Aurora variant="lavender" className="opacity-60" />
        <div className="relative mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Process Workflow"
            title="A Simple Step-by-Step Pathway"
            subtitle="Our detailed structured roadmap ensures you stay aligned, informed, and confident at every review gate."
          />
          
          <div className="relative mt-16 max-w-4xl mx-auto">
            {/* Vertical timeline line for larger screens */}
            <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary/60 via-purple-400/40 to-cyan-400/60 hidden sm:block" />

            <div className="space-y-8">
              {timelineSteps.map((step, i) => {
                const isEven = i % 2 === 0;
                return (
                  <Reveal key={step.step} delay={i * 50}>
                    <div className={`relative flex flex-col sm:flex-row items-start sm:items-center ${isEven ? "sm:flex-row-reverse" : ""}`}>
                      {/* Node circle */}
                      <div className="absolute left-0 sm:left-1/2 -translate-x-[7px] sm:-translate-x-1/2 z-10 flex size-5.5 items-center justify-center rounded-full border-2 border-white bg-primary text-[10px] font-bold text-white shadow-md" />
                      
                      {/* Card Content container */}
                      <div className="w-full sm:w-[46%] pl-8 sm:pl-0">
                        <GlassCard className="border-white/60 p-4 hover:shadow-lg transition-shadow">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-primary/10 text-primary">Step {step.step}</span>
                            <h3 className="text-sm font-bold text-foreground">{step.title}</h3>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{step.desc}</p>
                        </GlassCard>
                      </div>
                      
                      {/* Spacer block */}
                      <div className="hidden sm:block sm:w-[8%]" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      {/* 6. FREE CONSULTATION BENEFITS */}
      <Section tone="white" id="benefits" className="border-t border-border/40">
        <Aurora variant="cyan" className="opacity-55" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal>
            <div className="glass rounded-3xl p-8 sm:p-12 border border-white/80 shadow-glass text-center relative overflow-hidden">
              <div className="absolute -right-16 -top-16 size-48 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
              <div className="absolute -left-16 -bottom-16 size-48 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What Students Receive in the <span className="text-gradient">FREE Consultation</span></h2>
              <p className="mt-3 text-sm text-muted-foreground max-w-xl mx-auto">
                No immediate pressure to buy. We focus entirely on helping you navigate options, validate concepts, and clear syllabus requirements.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2 text-left max-w-lg mx-auto">
                {consultationBenefits.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
                    <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 className="size-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <MagneticButton href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">
                  Book FREE Consultation Now
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 7. GOOGLE FORM SECTION */}
      <Section tone="blue" id="google-form" className="border-t border-border/40">
        <Aurora variant="blue" className="opacity-50" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal>
            <GlassCard className="p-8 sm:p-12 text-center border-white/80" tilt={false}>
              <h2 className="text-2xl font-bold sm:text-3xl text-foreground">Ready to Start Your Final Year Project?</h2>
              <p className="mt-4 text-sm text-muted-foreground max-w-xl mx-auto">
                Click the button below to complete our FREE consultation form. It only takes a few minutes. After submission, our team will contact you personally.
              </p>
              
              <div className="mt-8 flex justify-center">
                <MagneticButton href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">
                  📝 Open Registration Form
                </MagneticButton>
              </div>

              <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <Lock className="size-3 text-emerald" />
                <span>Your information is kept confidential and used only to provide consultation and project-related support.</span>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      {/* 8. WHY TRUST US (Professional Comparison) */}
      <Section tone="white" id="comparison" className="border-t border-border/40">
        <Aurora variant="cyan" className="opacity-45" />
        <div className="relative mx-auto max-w-5xl px-6">
          <SectionHeading
            eyebrow="Comparison"
            title="Why Trust VPTechSolutionService?"
            subtitle="See how we stand apart from regular, uncoordinated service agencies."
          />

          <div className="mt-12 overflow-hidden rounded-3xl border border-border/50 glass">
            <div className="grid grid-cols-2 divide-x divide-border/40 border-b border-border/40 bg-white/40 text-center font-display text-base font-bold">
              <div className="p-4 sm:p-6 text-muted-foreground">Other Services</div>
              <div className="p-4 sm:p-6 text-primary bg-primary/5">VPTechSolutionService</div>
            </div>
            
            <div className="divide-y divide-border/30 text-xs sm:text-sm">
              {[
                { bad: "Random Guidance", good: "Personalized Guidance & Mentorship" },
                { bad: "Limited Support", good: "Professional Full-Stack Team" },
                { bad: "Poor Communication", good: "Transparent Communication & Weekly Syncs" },
                { bad: "No Long-Term Help", good: "Complete Code & Report Documentation" },
                { bad: "No Research Background", good: "Research & IEEE Paper Support" },
                { bad: "Self Hosting struggles", good: "Live Deployment Support" },
                { bad: "Exam stage disconnect", good: "Comprehensive Viva Preparation Mock sessions" },
                { bad: "One-off transaction", good: "Long-Term Technical Assistance till final submission" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-2 divide-x divide-border/30 hover:bg-white/30 transition-colors">
                  <div className="p-4 flex items-center gap-2 text-muted-foreground">
                    <XCircle className="size-4.5 text-red-500 shrink-0" />
                    <span>{row.bad}</span>
                  </div>
                  <div className="p-4 flex items-center gap-2 text-foreground font-semibold bg-primary/3">
                    <CheckCircle2 className="size-4.5 text-emerald-500 shrink-0" />
                    <span>{row.good}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 9. RESEARCH PAPER SUPPORT */}
      <Section tone="blue" id="research-support" className="border-t border-border/40">
        <Aurora variant="lavender" className="opacity-55" />
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
            <Reveal>
              <div>
                <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Academic Research
                </span>
                <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Need Help Preparing a Research Paper?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Our professional developers and writers provide complete roadmap support for academic research writing. We assist students with drafting, proofreading, and submission logistics.
                </p>

                <div className="mt-6 p-4 rounded-2xl bg-amber-500/8 border border-amber-500/20 text-xs text-amber-800 leading-relaxed">
                  <strong>Important Notice:</strong> We assist with preparing and submitting research papers. Final publication decisions are made independently by journals or conferences after their review process.
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <GlassCard className="border-white/60 p-6 sm:p-8">
                <h3 className="text-base font-bold text-foreground mb-4">We Assist Students With</h3>
                <ul className="grid gap-3">
                  {[
                    "Research Paper Writing Support",
                    "IEEE Formatting",
                    "Literature Review Guidance",
                    "Citation & Referencing",
                    "Plagiarism Improvement Guidance",
                    "Journal Selection Guidance",
                    "Conference Selection Guidance",
                    "Submission Assistance",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs font-semibold text-foreground/80">
                      <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <CheckCircle2 className="size-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* 10. FREE STUDENT RESOURCES */}
      <Section tone="white" id="resources" className="border-t border-border/40">
        <Aurora variant="cyan" className="opacity-50" />
        <div className="relative mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Resources"
            title="Free Student Resources"
            subtitle="Get free planning templates, checklists, and viva guides to power your academics."
          />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {freeResources.map((res, i) => (
              <Reveal key={res.name} delay={i * 50}>
                <GlassCard className="h-full border-white/60 p-5 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
                  <div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground uppercase">{res.format} • {res.size}</span>
                    <h3 className="mt-3 text-xs font-bold text-foreground leading-snug">{res.name}</h3>
                    <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">{res.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/20">
                    <a
                      href={GOOGLE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:text-primary-foreground transition-all"
                    >
                      Request Copy <ExternalLink className="size-3" />
                    </a>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <Section tone="blue" id="faqs" className="border-t border-border/40">
        <Aurora variant="blue" className="opacity-60" />
        <div className="relative mx-auto max-w-3xl px-6">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          
          <div className="mt-10 space-y-3">
            {faqs.map((faq, idx) => (
              <Reveal key={faq.q} delay={idx * 60}>
                <div className="glass overflow-hidden rounded-3xl border border-white/60">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-foreground"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`size-4 shrink-0 text-muted-foreground transition-transform duration-300 ${openFaq === idx ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className="grid transition-all duration-500 ease-in-out"
                    style={{ gridTemplateRows: openFaq === idx ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-xs sm:text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 12. CONTACT */}
      <Section tone="white" id="contact" className="border-t border-border/40">
        <Aurora variant="cyan" className="opacity-50" />
        <div className="relative mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Reach Us" title="Contact Technical Advisors" />

          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
            <div className="space-y-4">
              {[
                { icon: MessageCircle, label: "WhatsApp", value: "+91 8446692426", href: "https://wa.me/918446692426" },
                { icon: Phone, label: "Phone Call", value: "+91 8446692426", href: "tel:+918446692426" },
                { icon: Mail, label: "Email ID", value: "nprathamesh519@gmail.com", href: "mailto:nprathamesh519@gmail.com" },
                { icon: Globe, label: "Website", value: "VPTechSolutionService Portal", to: "/" },
                { icon: Clock, label: "Business Hours", value: "Mon – Sat, 10:00 – 19:00 IST" },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.label} delay={idx * 60}>
                    <GlassCard className="flex items-center gap-4 border-white/60">
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm font-semibold hover:text-primary transition-colors">
                            {item.value}
                          </a>
                        ) : item.to ? (
                          <a href={item.to} className="text-xs sm:text-sm font-semibold hover:text-primary transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-xs sm:text-sm font-semibold">{item.value}</p>
                        )}
                      </div>
                    </GlassCard>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={100}>
              <GlassCard className="h-full border-white/60 p-2 flex flex-col justify-between" tilt={false}>
                <div className="relative w-full h-[280px] sm:h-[350px] overflow-hidden rounded-2xl">
                  <iframe
                    title="VPTechSolutionService Pune Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.3890248834927!2d73.8567!3d18.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c06fa5b442b3%3A0x860dacd13197de3e!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                  />
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* 13. FINAL CALL TO ACTION */}
      <Section tone="base" className="border-t border-border/40">
        <Aurora variant="lavender" />
        <div className="relative mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="glass rounded-4xl px-8 py-14 text-center sm:px-14 border border-white/80 shadow-glass relative overflow-hidden">
              <div className="absolute right-[-10%] top-[-20%] size-64 rounded-full bg-brand-purple/10 blur-3xl pointer-events-none" />
              
              <h2 className="text-balance text-3xl font-bold sm:text-4xl md:text-5xl">
                Ready to Build Your <span className="text-gradient">Final Year Project?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Book your FREE consultation today and let our experts help you choose the right project and guide you throughout your academic journey.
              </p>
              
              <div className="mt-8 flex justify-center">
                <MagneticButton href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">
                  🚀 Book FREE Consultation
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}

// Local SVG component placeholders to represent specific logos cleanly without installing heavy image packages
function PythonIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2H9a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h5a1 1 0 0 1 1 1v3a3 3 0 0 1-3 3h-2" />
      <path d="M12 22h3a3 3 0 0 0 3-3v-2a3 3 0 0 0-3-3H9a1 1 0 0 1-1-1v-3a3 3 0 0 1 3-3h2" />
    </svg>
  );
}

// Custom simple outline icons representing services
function ReactIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="12" rx="11" ry="4.5" />
      <ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function LightbulbIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .3 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  );
}

function CloudIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.47 0-.89.09-1.25.26A5 5 0 1 0 5 15.5A3.5 3.5 0 0 0 8.5 19H17.5z" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function ResearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function SubmissionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

function ReportIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

// PPT presentation icon
function PptIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 17V7h4a3 3 0 0 1 0 6H9" />
    </svg>
  );
}

function VivaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="m8 10 2 2 4-4" />
    </svg>
  );
}

function DeploymentIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

function BugIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="8" height="14" x="8" y="5" rx="4" />
      <path d="M19 7h-2.5" />
      <path d="M19 12h-2.5" />
      <path d="M19 17h-2.5" />
      <path d="M5 7h2.5" />
      <path d="M5 12h2.5" />
      <path d="M5 17h2.5" />
      <path d="m6 21 2.2-2.2" />
      <path d="M18 21l-2.2-2.2" />
      <path d="M12 2v3" />
    </svg>
  );
}

function MentorIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function ResumeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="7" y1="8" x2="17" y2="8" />
      <line x1="7" y1="12" x2="17" y2="12" />
      <line x1="7" y1="16" x2="13" y2="16" />
    </svg>
  );
}

function PortfolioIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="12" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M16 14h.01" />
      <path d="M8 18h.01" />
      <path d="M12 18h.01" />
      <path d="M16 18h.01" />
    </svg>
  );
}
