import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Calendar, MessageSquare, ClipboardList, CreditCard, ChevronRight, CheckCircle2, AlertCircle, FileText, Send, User } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section } from "@/components/site/Primitives";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Client Workspace & Portal | VPTechSolutionService" },
      { name: "description", content: "Access your project roadmap, milestones status, weekly logs, statements, invoices, and direct messages." },
      { name: "robots", content: "noindex, nofollow" }
    ],
  }),
  component: Dashboard,
});

interface Milestone {
  name: string;
  status: "completed" | "current" | "pending";
  date: string;
}

interface ProjectStatus {
  name: string;
  completion: number;
  health: "Healthy" | "Attention Needed";
  sprint: string;
  milestones: Milestone[];
}

const activeProject: ProjectStatus = {
  name: "DukaanSathi POS V2 Integration",
  completion: 68,
  health: "Healthy",
  sprint: "Sprint 4: Billing Modules & GST Sync",
  milestones: [
    { name: "Discovery & Planning", status: "completed", date: "June 10, 2026" },
    { name: "UI/UX High Fidelity Prototyping", status: "completed", date: "June 25, 2026" },
    { name: "Core Database & Sync Engines", status: "completed", date: "July 12, 2026" },
    { name: "Billing Modules & Offline POS Mode", status: "current", date: "August 10, 2026" },
    { name: "QA, Vulnerability & Speed Auditing", status: "pending", date: "August 24, 2026" },
    { name: "Beta Release & Play Store Deploy", status: "pending", date: "September 05, 2026" },
  ]
};

const invoices = [
  { id: "INV-2026-44", date: "July 01, 2026", description: "Milestone 2 - UI/UX Design Handoff", amount: "₹85,000", status: "Paid" },
  { id: "INV-2026-51", date: "July 15, 2026", description: "Milestone 3 - Database Architecture Setup", amount: "₹1,20,000", status: "Paid" },
  { id: "INV-2026-60", date: "July 28, 2026", description: "Milestone 4 - POS Sync Engines Deployment", amount: "₹95,000", status: "Pending" }
];

interface ChatMsg {
  id: string;
  sender: "manager" | "client";
  text: string;
  time: string;
}

function Dashboard() {
  const [activeTab, setActiveTab] = useState<"projects" | "invoices" | "chat">("projects");
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: "1", sender: "manager", text: "Hi! We've pushed the local sync engine updates to the staging server. You can review POS syncing offline now.", time: "10:30 AM" },
    { id: "2", sender: "client", text: "Great, thanks! I am testing the local cache load speed now. It feels significantly faster.", time: "11:15 AM" },
    { id: "3", sender: "manager", text: "Perfect. We are tracking well to start the QA phase on August 24.", time: "11:20 AM" }
  ]);
  const [chatInput, setChatInput] = useState("");

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg: ChatMsg = {
      id: Math.random().toString(),
      sender: "client",
      text: chatInput.trim(),
      time: "Just now"
    };

    setMessages((prev) => [...prev, newMsg]);
    setChatInput("");

    // Mock response from Manager
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "manager",
          text: "Got it. Let me review that with the development lead during our daily standup tomorrow.",
          time: "Just now"
        }
      ]);
    }, 1200);
  };

  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-36">
        <Aurora variant="blue" />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  <Sparkles className="size-3.5 mr-1" /> Client Headquarters
                </span>
                <h1 className="mt-4 font-display text-3xl font-bold text-foreground">Welcome back, Client Workspace</h1>
                <p className="text-xs text-muted-foreground mt-1">Review active software sprints, files, invoices, and consult with engineers.</p>
              </div>

              {/* Status Pill */}
              <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/60 p-4">
                <span className="grid size-9 place-items-center rounded-xl bg-emerald/10 text-emerald">
                  <CheckCircle2 className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold">Project Status</p>
                  <p className="text-[10px] text-muted-foreground">{activeProject.name} (Active)</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DASHBOARD TAB WORKSPACE */}
      <Section tone="white" className="pt-6">
        <div className="relative mx-auto max-w-7xl px-6 grid gap-6 lg:grid-cols-[240px_1fr]">
          {/* Tab Sidebar */}
          <div>
            <div className="sticky top-28 flex overflow-x-auto gap-1 border-b border-border/40 pb-2 lg:flex-col lg:border-none lg:pb-0">
              {[
                { id: "projects", label: "Project Tracker", icon: ClipboardList },
                { id: "invoices", label: "Invoices & Documents", icon: CreditCard },
                { id: "chat", label: "Direct Collaboration", icon: MessageSquare }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-2xl px-4 py-3.5 text-left text-xs font-semibold transition-all lg:w-full ${
                    activeTab === tab.id
                      ? "glass text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-white/60"
                  }`}
                >
                  <tab.icon className="size-4 shrink-0" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Workspace content */}
          <div>
            {/* 1. PROJECT TRACKER */}
            {activeTab === "projects" && (
              <div className="space-y-6">
                <GlassCard className="p-8" tilt={false}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/20 pb-5">
                    <div>
                      <h3 className="font-display text-lg font-bold">{activeProject.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{activeProject.sprint}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground">Completion:</span>
                      <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">{activeProject.completion}%</span>
                    </div>
                  </div>

                  {/* Horizontal progress bar */}
                  <div className="mt-6 h-2 w-full rounded-full bg-primary/10 overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${activeProject.completion}%` }} />
                  </div>

                  {/* Milestones timeline */}
                  <div className="mt-8 space-y-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Milestone Roadmap</h4>
                    <ol className="relative border-l border-border/60 pl-6 space-y-6">
                      {activeProject.milestones.map((m, idx) => (
                        <li key={m.name} className="relative">
                          {/* Dot status marker */}
                          <span className={`absolute -left-[30px] mt-1 grid size-4 place-items-center rounded-full border-2 border-white ${
                            m.status === "completed"
                              ? "bg-emerald"
                              : m.status === "current"
                                ? "bg-primary animate-pulse"
                                : "bg-slate-200"
                          }`} />
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                            <div>
                              <p className={`text-xs font-semibold ${m.status === "completed" ? "text-muted-foreground line-through" : "text-foreground"}`}>
                                {m.name}
                              </p>
                              <p className="text-[10px] text-muted-foreground mt-0.5">Target: {m.date}</p>
                            </div>
                            <span className={`self-start sm:self-center rounded px-2 py-0.5 text-[9px] font-bold uppercase ${
                              m.status === "completed"
                                ? "bg-emerald/10 text-emerald"
                                : m.status === "current"
                                  ? "bg-primary/10 text-primary"
                                  : "bg-slate-100 text-slate-400"
                            }`}>
                              {m.status}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </GlassCard>
              </div>
            )}

            {/* 2. INVOICES & DOCUMENTS */}
            {activeTab === "invoices" && (
              <div className="space-y-6">
                <GlassCard className="p-8" tilt={false}>
                  <h3 className="font-display text-lg font-bold border-b border-border/20 pb-4">Accounting & Statements</h3>
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border/30 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          <th className="pb-3 pr-4">Invoice ID</th>
                          <th className="pb-3 pr-4">Date</th>
                          <th className="pb-3 pr-4">Description</th>
                          <th className="pb-3 pr-4">Amount</th>
                          <th className="pb-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/20 text-xs">
                        {invoices.map((inv) => (
                          <tr key={inv.id}>
                            <td className="py-4 pr-4 font-semibold text-primary">{inv.id}</td>
                            <td className="py-4 pr-4 text-muted-foreground">{inv.date}</td>
                            <td className="py-4 pr-4 font-medium text-foreground">{inv.description}</td>
                            <td className="py-4 pr-4 font-bold">{inv.amount}</td>
                            <td className="py-4 text-right">
                              <span className={`inline-block rounded px-2 py-0.5 text-[9px] font-bold uppercase ${
                                inv.status === "Paid" ? "bg-emerald/10 text-emerald" : "bg-amber-100 text-amber-700 animate-pulse"
                              }`}>
                                {inv.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </GlassCard>

                {/* SOW & Agreement Files */}
                <GlassCard className="p-8" tilt={false}>
                  <h3 className="font-display text-base font-bold mb-4">Project Agreement Files</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { name: "Service Agreement & NDA.pdf", size: "2.1 MB" },
                      { name: "Scope of Work - DukaanSathi POS V2.pdf", size: "1.4 MB" }
                    ].map((doc) => (
                      <div key={doc.name} className="flex items-center justify-between border border-border/40 bg-white/50 p-4 rounded-xl">
                        <div className="flex items-center gap-2.5">
                          <FileText className="size-4 text-primary shrink-0" />
                          <div>
                            <p className="text-xs font-semibold truncate max-w-[180px]">{doc.name}</p>
                            <p className="text-[9px] text-muted-foreground">{doc.size}</p>
                          </div>
                        </div>
                        <button className="text-[10px] font-bold text-primary hover:underline">Download</button>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            )}

            {/* 3. DIRECT COLLABORATION */}
            {activeTab === "chat" && (
              <GlassCard className="flex h-[500px] flex-col p-0 overflow-hidden" tilt={false}>
                {/* Chat Header */}
                <div className="flex items-center justify-between border-b border-border/20 bg-white/45 px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-[10px] font-bold text-primary">
                      PM
                    </span>
                    <div>
                      <h4 className="text-xs font-semibold">Pratik Sharma</h4>
                      <p className="text-[9px] text-muted-foreground">Account Director & PM</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 rounded bg-emerald/10 px-2 py-0.5 text-[9px] font-bold uppercase text-emerald">
                    <span className="size-1 rounded-full bg-emerald animate-pulse" /> Active Sync
                  </span>
                </div>

                {/* Messages Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((m) => (
                    <div key={m.id} className={`flex gap-3 ${m.sender === "client" ? "flex-row-reverse" : "flex-row"}`}>
                      <div className={`flex size-8 shrink-0 select-none items-center justify-center rounded-full text-[10px] font-bold ${
                        m.sender === "client" ? "bg-primary text-primary-foreground" : "bg-purple-100 text-purple-700"
                      }`}>
                        {m.sender === "client" ? <User className="size-3.5" /> : "PM"}
                      </div>
                      <div className="space-y-1 max-w-[75%]">
                        <div className={`rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                          m.sender === "client"
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "glass-soft text-foreground border border-white/60"
                        }`}>
                          {m.text}
                        </div>
                        <p className={`text-[8px] text-muted-foreground px-1 ${m.sender === "client" ? "text-right" : ""}`}>
                          {m.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Bar */}
                <form onSubmit={handleSendChat} className="flex items-center gap-2 border-t border-border/20 bg-white/45 px-4 py-3">
                  <input
                    type="text"
                    placeholder="Type message to Project Manager..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    className="flex-1 rounded-xl bg-white/80 border border-border/60 px-4 py-2.5 text-xs outline-none focus:border-primary/50"
                  />
                  <button type="submit" className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground transition-all hover:scale-105">
                    <Send className="size-3.5" />
                  </button>
                </form>
              </GlassCard>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
