import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Sparkles, BookOpen, ArrowRight, Mail } from "lucide-react";
import { Aurora } from "@/components/site/Aurora";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section, SectionHeading } from "@/components/site/Primitives";
import { blogPosts, type BlogPost } from "@/lib/content";
import { MagneticButton } from "@/components/site/MagneticButton";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "VPTech Blog — Software Trends, AI & Cloud Insights" },
      { name: "description", content: "Stay ahead with technology guides, software architecture insights, and business automation trends written by VPTechSolutionService engineers." },
      { property: "og:title", content: "VPTechSolutionService Tech Blog" },
      { property: "og:description", content: "Software development, AI, Cloud and Business Automation engineering insights." },
      { property: "og:url", content: "https://vp-tech-solution-services.vercel.app/blog" },
    ],
    links: [{ rel: "canonical", href: "https://vp-tech-solution-services.vercel.app/blog" }],
  }),
  component: Blog,
});

const categories = [
  "All",
  "Software Development",
  "Web Development",
  "AI",
  "Restaurant Software",
  "Cloud",
];

function Blog() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCat = selectedCat === "All" || post.category === selectedCat;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <Aurora variant="lavender" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <span className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <BookOpen className="size-3.5 mr-1" /> Resources & Knowledge
            </span>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] sm:text-5xl md:text-[3.5rem]">
              Insights from our <span className="text-gradient">digital headquarters</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              Deep dives into scalable SaaS, AI system configurations, real-time sync architectures, and web performance metrics.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FILTER & SEARCH */}
      <Section tone="white" className="py-6">
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-border/40 pb-6">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`rounded-full px-4.5 py-2.5 text-xs font-semibold transition-all ${
                    selectedCat === cat
                      ? "glass text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-white/60"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full max-w-xs shrink-0">
              <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-border/80 bg-white/60 pl-10 pr-4 py-2.5 text-xs font-medium outline-none focus:border-primary/50 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* BLOG GRID */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {filteredPosts.length === 0 ? (
              <div className="col-span-full py-16 text-center text-muted-foreground">
                No articles matching your filters were found. Try another query!
              </div>
            ) : (
              filteredPosts.map((post, idx) => (
                <Reveal key={post.slug} delay={idx * 60}>
                  <GlassCard className="flex h-full flex-col p-8 hover:-translate-y-1 transition-all" tilt={false}>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-primary/8 px-2.5 py-1 text-[10px] font-bold uppercase text-primary">
                        {post.category}
                      </span>
                      <span className="text-[10px] text-muted-foreground">{post.readTime}</span>
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold leading-snug hover:text-primary transition-colors">
                      <Link to="/blog/$slug" params={{ slug: post.slug }}>
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto pt-6 flex items-center justify-between border-t border-border/30">
                      {/* Author */}
                      <div className="flex items-center gap-2">
                        <span className="grid size-8 place-items-center rounded-full bg-purple-100 text-[10px] font-bold text-purple-700">
                          {post.author.avatar}
                        </span>
                        <div>
                          <p className="text-xs font-semibold">{post.author.name}</p>
                          <p className="text-[9px] text-muted-foreground">{post.date}</p>
                        </div>
                      </div>

                      <Link
                        to="/blog/$slug"
                        params={{ slug: post.slug }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary"
                      >
                        Read Article <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </GlassCard>
                </Reveal>
              ))
            )}
          </div>
        </div>
      </Section>

      {/* NEWSLETTER */}
      <Section tone="lavender">
        <Aurora variant="blue" className="opacity-60" />
        <div className="relative mx-auto max-w-4xl px-6">
          <GlassCard className="p-10 text-center" tilt={false}>
            <span className="grid size-12 place-items-center rounded-2xl bg-primary/8 text-primary mx-auto mb-5">
              <Mail className="size-5" />
            </span>
            <h2 className="text-2xl font-bold">Stay updated with technology</h2>
            <p className="mx-auto mt-3 max-w-md text-xs text-muted-foreground leading-relaxed">
              We send out high-quality guides on SaaS scaling, custom databases, security alerts, and startup guides once a month. No spam, ever.
            </p>

            {subscribed ? (
              <div className="mx-auto mt-6 max-w-sm rounded-xl bg-emerald/10 border border-emerald/20 p-4 text-xs font-semibold text-emerald-800 animate-in fade-in duration-300">
                🎉 Thanks for subscribing! Check your email for our latest brochure.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mx-auto mt-8 flex max-w-md flex-col gap-2.5 sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 rounded-full border border-border bg-white px-5 py-3 text-xs outline-none focus:border-primary/50"
                />
                <button
                  type="submit"
                  className="rounded-full bg-primary px-6 py-3 text-xs font-semibold text-primary-foreground transition-all hover:bg-primary/90"
                >
                  Subscribe
                </button>
              </form>
            )}
          </GlassCard>
        </div>
      </Section>
    </>
  );
}
