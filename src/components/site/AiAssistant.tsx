import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { MessageSquare, X, Send, Sparkles, User, Bot, HelpCircle, ArrowRight } from "lucide-react";
import { GlassCard } from "./Primitives";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  links?: { label: string; to: string }[];
}

export function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! I am your VPTech Solution Guide. How can I help you transform your business today?",
      links: [
        { label: "Estimate Project Cost ⚡", to: "/estimate" },
        { label: "Explore Our Work 📂", to: "/portfolio" },
        { label: "Book a Consultation 📅", to: "/contact" },
      ],
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input.trim();
    if (!text) return;

    if (!textToSend) setInput("");

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text,
    };

    setMessages((prev) => [...prev, userMsg]);

    // Simulate AI response based on keywords
    setTimeout(() => {
      let botText = "I'm here to help! Could you specify if you are looking for custom software, mobile apps, or AI integration?";
      let botLinks: { label: string; to: string }[] | undefined;

      const lower = text.toLowerCase();
      if (lower.includes("estimate") || lower.includes("cost") || lower.includes("price") || lower.includes("budget")) {
        botText = "You can get an immediate breakdown of timeline, tech stacks, and team recommendations in our interactive estimator.";
        botLinks = [{ label: "Estimate Project Cost ⚡", to: "/estimate" }];
      } else if (lower.includes("portfolio") || lower.includes("project") || lower.includes("work") || lower.includes("case study") || lower.includes("naaricare")) {
        botText = "We build custom solutions for healthcare, restaurants, and business automation. Explore our real projects like NaariCare or DukaanSathi.";
        botLinks = [
          { label: "View Portfolio 📂", to: "/portfolio" },
          { label: "NaariCare Case Study 🏥", to: "/projects/naaricare" },
          { label: "DukaanSathi Case Study 🍽️", to: "/projects/dukaansathi" }
        ];
      } else if (lower.includes("contact") || lower.includes("consultation") || lower.includes("meeting") || lower.includes("book") || lower.includes("call")) {
        botText = "Let's connect and discuss your digital needs! You can book a free 30-minute consultation directly here.";
        botLinks = [{ label: "Book Free Consultation 📅", to: "/contact" }];
      } else if (lower.includes("service") || lower.includes("web") || lower.includes("mobile") || lower.includes("ai") || lower.includes("erp")) {
        botText = "We offer Website Development, Mobile App Development, AI Platform Integration, Custom ERPs, and Cloud Architectures.";
        botLinks = [{ label: "See All Services 🛠️", to: "/services" }];
      } else if (lower.includes("career") || lower.includes("job") || lower.includes("join") || lower.includes("hiring")) {
        botText = "We are always looking for passionate engineers, designers, and innovators. Join our digital headquarters.";
        botLinks = [{ label: "Explore Open Positions 💼", to: "/careers" }];
      } else if (lower.includes("hi") || lower.includes("hello") || lower.includes("hey")) {
        botText = "Hello! I can answer FAQs, guide you to our software portfolio, or help estimate your project. What type of product are you planning?";
        botLinks = [
          { label: "Website Development", to: "/services" },
          { label: "AI & Custom Software", to: "/services" }
        ];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "bot",
          text: botText,
          links: botLinks,
        },
      ]);
    }, 850);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[calc(100vw-2rem)] max-w-[380px] animate-in fade-in slide-in-from-bottom-5 duration-300">
          <GlassCard className="flex h-[480px] flex-col overflow-hidden p-0 shadow-2xl" tilt={false}>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/40 bg-white/45 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span
                  className="grid size-8 place-items-center rounded-lg text-[11px] font-bold text-white"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  VP
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold tracking-tight">AI Assistant</h3>
                  <span className="flex items-center gap-1 text-[10px] text-emerald font-semibold">
                    <span className="size-1.5 rounded-full bg-emerald animate-pulse" />
                    Online Guide
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1 text-muted-foreground hover:bg-white/80 hover:text-foreground"
                aria-label="Close chat"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2.5 ${m.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div
                    className={`flex size-8 shrink-0 select-none items-center justify-center rounded-full text-xs font-semibold ${
                      m.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    {m.sender === "user" ? <User className="size-4" /> : <Bot className="size-4" />}
                  </div>
                  <div className="space-y-2 max-w-[80%]">
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        m.sender === "user"
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "glass-soft text-foreground border border-white/60"
                      }`}
                    >
                      {m.text}
                    </div>

                    {m.links && m.links.length > 0 && (
                      <div className="flex flex-col gap-1.5 pt-1">
                        {m.links.map((link) => (
                          <Link
                            key={link.label}
                            to={link.to}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center justify-between rounded-xl bg-white/70 border border-border/50 px-3 py-2 text-xs font-semibold text-primary transition-all hover:bg-primary/5 hover:translate-x-1"
                          >
                            {link.label}
                            <ArrowRight className="size-3" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="bg-white/30 border-t border-white/40 px-4 py-2 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
              {[
                "Estimate project timeline?",
                "What is NaariCare?",
                "Do you build AI?",
                "Careers",
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="rounded-full bg-white/80 border border-border/50 px-3 py-1.5 text-xs text-muted-foreground transition-all hover:border-primary/30 hover:bg-white hover:text-foreground"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 border-t border-white/40 bg-white/45 px-4 py-3"
            >
              <input
                type="text"
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-xl bg-white/85 border border-border/60 px-3 py-2 text-sm outline-none focus:border-primary/50"
              />
              <button
                type="submit"
                className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground transition-all hover:scale-105"
                aria-label="Send message"
              >
                <Send className="size-4" />
              </button>
            </form>
          </GlassCard>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="group relative flex size-14 items-center justify-center rounded-full shadow-[0_20px_50px_-15px_oklch(0.53_0.24_295_/_0.5)] transition-transform duration-500 hover:scale-105 hover:rotate-[360deg] active:scale-95"
        style={{ background: "var(--gradient-brand)" }}
        aria-label="Toggle assistant"
      >
        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping opacity-75" />
        {isOpen ? (
          <X className="size-6 text-white" />
        ) : (
          <MessageSquare className="size-6 text-white group-hover:hidden" />
        )}
        {!isOpen && <Sparkles className="absolute size-6 text-white hidden group-hover:block" />}
      </button>
    </div>
  );
}
