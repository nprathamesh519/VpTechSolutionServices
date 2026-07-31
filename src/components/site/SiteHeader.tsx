import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, MessageCircle } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { CommandBar } from "./CommandBar";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/student-consultation", label: "Student Projects" },
  { to: "/portfolio", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/careers", label: "Careers" },
  { to: "/resources", label: "Doc Center" },
  { to: "/dashboard", label: "Portal" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 transition-all duration-500 sm:px-6",
          scrolled ? "glass w-[min(100%-1.5rem,85rem)] py-2" : "w-[min(100%-1.5rem,85rem)] py-3",
        )}
      >
        <Link to="/" className="flex items-center gap-2.5" aria-label="VPTechSolutionService home">
          <span
            className="grid size-9 place-items-center rounded-xl text-[13px] font-bold text-primary-foreground"
            style={{ background: "var(--gradient-brand)" }}
          >
            VP
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight">
            VPTech<span className="text-muted-foreground">SolutionService</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-foreground bg-white/70" }}
              className="rounded-full px-2.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-white/60 hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <CommandBar />
          <MagneticButton to="/contact" variant="glass" className="px-4 py-2 text-xs">
            Book Sync
          </MagneticButton>
          <MagneticButton to="/estimate" className="px-4 py-2 text-xs">
            Get Started
          </MagneticButton>
          <MagneticButton
            href="https://wa.me/918446692426"
            variant="glass"
            className="size-9 px-0 py-0"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="size-4 text-emerald" aria-hidden="true" />
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="grid size-9 place-items-center rounded-full border border-border/70 bg-white/70 lg:hidden"
        >
          {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-2 w-[min(100%-1.5rem,85rem)] lg:hidden">
          <div className="glass flex flex-col gap-1 rounded-3xl p-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-2.5 text-xs font-semibold text-foreground/80 hover:bg-white/70"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-border/20 mt-2">
              <div className="flex justify-center"><CommandBar /></div>
              <MagneticButton to="/estimate" className="w-full text-xs">
                Get Started
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
