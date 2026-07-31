import { useState, useEffect, useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, X, Mic, MicOff, ArrowRight, CornerDownLeft, Sparkles, Folder, Settings, FileText } from "lucide-react";
import { projects, services, blogPosts, type Project, type Service, type BlogPost } from "@/lib/content";

interface SearchResult {
  title: string;
  category: "Project" | "Service" | "Blog" | "Page";
  url: string;
  snippet?: string;
}

export function CommandBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Command palette hotkeys (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Autofocus input when opening
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      window.addEventListener("mousedown", handleClickOutside);
    }
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // Web Speech API Voice Search
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onstart = () => setIsListening(true);
      rec.onend = () => setIsListening(false);
      rec.onerror = () => setIsListening(false);
      rec.onresult = (e: any) => {
        const text = e.results[0]?.[0]?.transcript;
        if (text) {
          setQuery(text);
        }
      };

      recognitionRef.current = rec;
    }
  }, []);

  const toggleVoice = () => {
    if (!recognitionRef.current) {
      alert("Voice search is not supported in this browser. Please try Chrome or Safari.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  // Compile search database
  const searchDatabase = (() => {
    const list: SearchResult[] = [];

    // Main Routes
    const mainPages = [
      { title: "Home Page", url: "/", snippet: "Brand digital headquarters and solutions catalog." },
      { title: "About Company", url: "/about", snippet: "Our engineering story, core values, and mission." },
      { title: "Services Directory", url: "/services", snippet: "Explore our 12 premium software solutions." },
      { title: "Portfolio Showroom", url: "/portfolio", snippet: "Case studies of NaariCare, DukaanSathi, and others." },
      { title: "Cost Estimator & Project Planner", url: "/estimate", snippet: "Estimate cost, generate software architectures and roadmaps." },
      { title: "Contact Experience", url: "/contact", snippet: "Book a meeting, start a project, or find our office." },
      { title: "Document Center", url: "/resources", snippet: "Download brochure, capability template, planning checklist." },
      { title: "Careers Page", url: "/careers", snippet: "Explore software engineer, designer, and AI roles." },
      { title: "Client Portal Dashboard", url: "/dashboard", snippet: "Track project milestones, invoices, and messaging." },
    ];
    mainPages.forEach((p) => {
      list.push({ title: p.title, category: "Page", url: p.url, snippet: p.snippet });
    });

    // Services
    services.forEach((s) => {
      list.push({
        title: s.name,
        category: "Service",
        url: `/services/${s.slug}`,
        snippet: s.short,
      });
    });

    // Projects
    projects.forEach((p) => {
      list.push({
        title: p.name,
        category: "Project",
        url: `/projects/${p.slug}`,
        snippet: p.tagline,
      });
    });

    // Blogs
    blogPosts.forEach((b) => {
      list.push({
        title: b.title,
        category: "Blog",
        url: `/blog/${b.slug}`,
        snippet: b.excerpt,
      });
    });

    return list;
  })();

  // Filter items
  const filtered = query
    ? searchDatabase.filter((item) => {
        const text = `${item.title} ${item.snippet || ""} ${item.category}`.toLowerCase();
        return text.includes(query.toLowerCase());
      })
    : searchDatabase.slice(0, 7); // Default suggestions when query is empty

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[activeIndex]) {
        navigate({ to: filtered[activeIndex].url });
        setOpen(false);
      }
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-full border border-border/80 bg-white/60 px-3.5 py-2 text-xs font-semibold text-muted-foreground transition-all hover:bg-white hover:text-foreground hover:shadow-[0_4px_12px_-4px_rgba(0,0,0,0.06)]"
        aria-label="Search site (Ctrl+K)"
      >
        <Search className="size-3.5" />
        <span>Search</span>
        <kbd className="hidden rounded bg-muted px-1.5 py-0.5 text-[9px] font-bold tracking-widest text-muted-foreground sm:inline-block">
          ⌘K
        </kbd>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/10 p-4 pt-[12vh] backdrop-blur-md animate-in fade-in duration-200">
      <div
        ref={dialogRef}
        onKeyDown={handleKeyDown}
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-2xl backdrop-blur-2xl"
      >
        {/* Search Input bar */}
        <div className="flex items-center gap-3 border-b border-border/60 px-4 py-4">
          <Search className="size-5 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search projects, services, documentation..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            className="flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            onClick={toggleVoice}
            className={`grid size-9 place-items-center rounded-xl transition-all ${
              isListening
                ? "bg-red-500 text-white animate-pulse"
                : "bg-primary/8 text-primary hover:bg-primary/15"
            }`}
            title="Search with voice"
          >
            {isListening ? <MicOff className="size-4" /> : <Mic className="size-4" />}
          </button>
          <button
            onClick={() => setOpen(false)}
            className="grid size-9 place-items-center rounded-xl bg-muted/70 text-muted-foreground hover:bg-muted"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Listen Indicator overlay */}
        {isListening && (
          <div className="flex items-center justify-center gap-2 bg-primary/5 py-3 text-center text-xs font-semibold text-primary animate-pulse border-b border-primary/10">
            <span className="size-2 rounded-full bg-primary" />
            Listening... Speak now (e.g. "NaariCare", "Estimate", "Healthcare")
          </div>
        )}

        {/* Results List */}
        <div className="max-h-[360px] overflow-y-auto px-2 py-3 space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            {query ? `Search results (${filtered.length})` : "Suggestions"}
          </div>

          {filtered.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-muted-foreground">
              No results found for "<span className="font-semibold">{query}</span>"
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.url + idx}
                  onClick={() => {
                    navigate({ to: item.url });
                    setOpen(false);
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`flex w-full items-center gap-3.5 rounded-2xl px-4 py-3 text-left transition-all ${
                    active ? "bg-primary text-primary-foreground shadow-sm" : "hover:bg-muted/50"
                  }`}
                >
                  <span className="shrink-0">
                    {item.category === "Project" && <Folder className="size-4" />}
                    {item.category === "Service" && <Settings className="size-4" />}
                    {item.category === "Blog" && <FileText className="size-4" />}
                    {item.category === "Page" && <Sparkles className="size-4" />}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold truncate">{item.title}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-primary/8 text-primary"
                        }`}
                      >
                        {item.category}
                      </span>
                    </div>
                    {item.snippet && (
                      <p
                        className={`mt-0.5 text-xs truncate ${
                          active ? "text-primary-foreground/80" : "text-muted-foreground"
                        }`}
                      >
                        {item.snippet}
                      </p>
                    )}
                  </div>
                  {active && (
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-primary-foreground/90 bg-white/10 rounded px-2 py-0.5">
                      <span>Open</span>
                      <CornerDownLeft className="size-3" />
                    </div>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="flex items-center justify-between border-t border-border/60 bg-muted/30 px-5 py-3 text-[10px] font-medium text-muted-foreground">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Enter to select</span>
            <span>esc Close</span>
          </div>
          <div>VPTech Command Center</div>
        </div>
      </div>
    </div>
  );
}
