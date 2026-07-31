import { Link, useRouter } from "@tanstack/react-router";
import { Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { Aurora } from "./Aurora";
import { services, projects } from "@/lib/content";

export function SiteFooter() {
  const router = useRouter();
  const pathname = router.state.location.pathname;
  const isStudentPage = pathname === "/student-consultation";

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border/60 bg-surface-blue">
      <Aurora variant="lavender" className="opacity-70" />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className="grid size-9 place-items-center rounded-xl text-[13px] font-bold text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                VP
              </span>
              <span className="font-display text-[15px] font-semibold">VPTechSolutionService</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              We design and build modern websites, AI applications, mobile apps and business
              software that help companies grow faster.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: Mail, href: "mailto:nprathamesh519@gmail.com", label: "Email" },
                { icon: Phone, href: "tel:+918446692426", label: "Phone" },
                { icon: MessageCircle, href: "https://wa.me/918446692426", label: "WhatsApp" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Github, href: "https://github.com", label: "GitHub" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-2xl border border-white/70 bg-white/70 text-muted-foreground transition-all hover:-translate-y-1 hover:text-primary"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {isStudentPage ? (
            <>
              <FooterCol
                title="Student Services"
                items={[
                  { label: "Idea Consultation", to: "/student-consultation#services" },
                  { label: "Project Development", to: "/student-consultation#services" },
                  { label: "Website / Mobile Apps", to: "/student-consultation#services" },
                  { label: "AI / ML / Python Projects", to: "/student-consultation#services" },
                  { label: "Viva Prep & Code walkthrough", to: "/student-consultation#services" },
                ]}
              />
              <FooterCol
                title="Documentation & Research"
                items={[
                  { label: "Project Report Writing", to: "/student-consultation#services" },
                  { label: "SRS Requirements Guide", to: "/student-consultation#services" },
                  { label: "IEEE Formatting Assistance", to: "/student-consultation#research-support" },
                  { label: "Research Paper Support", to: "/student-consultation#research-support" },
                  { label: "Submission Support", to: "/student-consultation#research-support" },
                ]}
              />
              <FooterCol
                title="Resources & FAQ"
                items={[
                  { label: "Free Checklists & PPTs", to: "/student-consultation#resources" },
                  { label: "Advisors FAQ Center", to: "/student-consultation#faqs" },
                  { label: "Privacy Policy & Confidentiality", to: "/student-consultation" },
                  { label: "Contact Tech Advisors", to: "/student-consultation#contact" },
                ]}
              />
            </>
          ) : (
            <>
              <FooterCol
                title="Services"
                items={services.slice(0, 6).map((s) => ({ label: s.name, to: "/services" }))}
              />
              <FooterCol
                title="Projects"
                items={projects.map((p) => ({ label: p.name, to: `/projects/${p.slug}` }))}
              />
              <FooterCol
                title="Company"
                items={[
                  { label: "About", to: "/about" },
                  { label: "Portfolio", to: "/portfolio" },
                  { label: "Cost Estimator", to: "/estimate" },
                  { label: "Document Center", to: "/resources" },
                  { label: "Join Careers", to: "/careers" },
                  { label: "Tech Blog", to: "/blog" },
                  { label: "Client Workspace", to: "/dashboard" },
                  { label: "Contact", to: "/contact" },
                ]}
              />
            </>
          )}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} VPTechSolutionService. All rights reserved.</p>
          <p>Built with care in India.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <Link
              to={i.to}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
