import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MessageCircle, Clock, MapPin, Check, Send } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { MagneticButton } from "@/components/site/MagneticButton";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section } from "@/components/site/Primitives";
import { FaqSection } from "@/components/site/Sections";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact VPTechSolutionService — Book a Free Consultation" },
      {
        name: "description",
        content:
          "Talk to VPTechSolutionService about your software project. Connect on WhatsApp or email nprathamesh519@gmail.com for instant scope and estimates.",
      },
      { property: "og:title", content: "Contact VPTechSolutionService" },
      {
        property: "og:description",
        content: "Book a free consultation and get a clear scope, timeline and estimate.",
      },
      { property: "og:url", content: "https://vp-tech-solution-services.vercel.app/contact" },
      { name: "twitter:title", content: "Contact VPTechSolutionService" },
      { name: "twitter:description", content: "Book a free software consultation." },
    ],
    links: [{ rel: "canonical", href: "https://vp-tech-solution-services.vercel.app/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [meeting, setMeeting] = useState("Google Meet");
  const [timeline, setTimeline] = useState("ASAP");
  const [message, setMessage] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setLoading(true);

    // 1. Construct WhatsApp Pre-filled message
    const waText =
      `*New Project Consultation Request*\n\n` +
      `*Name:* ${name}\n` +
      `*Email:* ${email}\n` +
      `*Phone:* ${phone || "N/A"}\n` +
      `*Company:* ${company || "N/A"}\n` +
      `*Meeting Type:* ${meeting}\n` +
      `*Timeline:* ${timeline}\n\n` +
      `*Project Description:*\n${message}`;

    const waUrl = `https://wa.me/918446692426?text=${encodeURIComponent(waText)}`;

    // 2. Dispatch Resend Email Notification
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env['VITE_RESEND_API_KEY'] || ""}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "VPTech Contact Form <onboarding@resend.dev>",
          to: ["nprathamesh519@gmail.com"],
          subject: `New Project Inquiry from ${name}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #333;">
              <h2 style="color: #2563eb;">New Project Consultation Request</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || "N/A"}</p>
              <p><strong>Company:</strong> ${company || "N/A"}</p>
              <p><strong>Meeting Type:</strong> ${meeting}</p>
              <p><strong>Timeline:</strong> ${timeline}</p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
              <h3>Project Description:</h3>
              <p style="white-space: pre-wrap; background: #f8fafc; padding: 15px; rounded: 8px;">${message}</p>
            </div>
          `,
        }),
      });
    } catch (err) {
      console.error("Resend API error:", err);
    }

    setLoading(false);
    setSent(true);

    // 3. Open WhatsApp chat in new window
    window.open(waUrl, "_blank");
  };

  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-36">
        <Aurora variant="sunrise" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Contact
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] sm:text-5xl">
              Let's discuss <span className="text-gradient">your idea</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
              Share a few details about your project. Submitting will launch instant WhatsApp chat and send details directly to our technical team.
            </p>
          </Reveal>
        </div>
      </section>

      <Section tone="base" className="pt-8">
        <Aurora variant="blue" className="opacity-50" />
        <div className="relative mx-auto grid max-w-6xl gap-5 px-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <GlassCard className="p-8 sm:p-10" tilt={false}>
              {sent ? (
                <div className="py-14 text-center">
                  <span
                    className="mx-auto grid size-14 place-items-center rounded-full text-primary-foreground"
                    style={{ background: "var(--gradient-brand)" }}
                  >
                    <Check className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 text-2xl font-bold">Inquiry Sent & WhatsApp Launched!</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    We've emailed your enquiry to <strong className="text-foreground">nprathamesh519@gmail.com</strong> and redirected you to WhatsApp (+91 8446692426).
                  </p>
                  <MagneticButton
                    variant="glass"
                    className="mt-7"
                    onClick={() => {
                      setSent(false);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setCompany("");
                      setMessage("");
                    }}
                  >
                    Send another message
                  </MagneticButton>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <h2 className="text-xl font-bold">Book a free consultation</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Name</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</label>
                      <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 8446692426"
                        className="mt-2 w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company</label>
                      <input
                        id="company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="meeting" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Meeting type</label>
                      <select
                        id="meeting"
                        value={meeting}
                        onChange={(e) => setMeeting(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none focus:border-primary/50"
                      >
                        {["Google Meet", "Zoom", "Phone Call", "Office Meeting"].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="timeline" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Timeline</label>
                      <select
                        id="timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none focus:border-primary/50"
                      >
                        {["ASAP", "1–3 months", "3–6 months", "Flexible"].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Project description
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-border bg-white/80 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/50"
                      placeholder="What are you trying to build, and what problem does it solve?"
                    />
                  </div>
                  <MagneticButton type="submit" className="w-full sm:w-auto">
                    {loading ? "Sending..." : "Send Enquiry & Open WhatsApp"}
                  </MagneticButton>
                </form>
              )}
            </GlassCard>
          </Reveal>

          <div className="space-y-4">
            {[
              {
                icon: Mail,
                label: "Email",
                value: "nprathamesh519@gmail.com",
                href: "mailto:nprathamesh519@gmail.com",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+91 8446692426",
                href: "tel:+918446692426",
              },
              {
                icon: MessageCircle,
                label: "WhatsApp",
                value: "Chat on +91 8446692426",
                href: "https://wa.me/918446692426",
              },
              {
                icon: Clock,
                label: "Business hours",
                value: "Mon – Sat, 10:00 – 19:00 IST",
              },
              {
                icon: MapPin,
                label: "Based in",
                value: "India — working with clients worldwide",
              },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 70}>
                <GlassCard className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <c.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {c.label}
                    </p>
                    {c.href ? (
                      <a href={c.href} className="text-sm font-semibold hover:text-primary">
                        {c.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold">{c.value}</p>
                    )}
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <FaqSection />
    </>
  );
}
