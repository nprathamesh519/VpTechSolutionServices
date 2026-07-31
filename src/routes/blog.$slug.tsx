import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Share2, Twitter, Linkedin, Copy, Sparkles, BookOpen } from "lucide-react";
import { useState, useEffect } from "react";
import { Aurora } from "@/components/site/Aurora";
import { Reveal } from "@/components/site/Reveal";
import { GlassCard, Section } from "@/components/site/Primitives";
import { blogPosts, type BlogPost } from "@/lib/content";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Article not found" }, { name: "robots", content: "noindex" }] };
    }
    const b = loaderData.post;
    return {
      meta: [
        { title: `${b.title} | VPTech Blog` },
        { name: "description", content: b.excerpt },
        { property: "og:title", content: b.title },
        { property: "og:description", content: b.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://vp-tech-solution-services.vercel.app/blog/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `https://vp-tech-solution-services.vercel.app/blog/${params.slug}` }],
    };
  },
  component: BlogDetail,
});

function BlogDetail() {
  const { post: b } = Route.useLoaderData() as { post: BlogPost };
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  // Monitor scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const related = blogPosts.filter((x) => x.slug !== b.slug).slice(0, 2);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed left-0 top-0 z-[110] h-1 bg-gradient-to-r from-primary to-purple transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <section className="relative overflow-hidden pb-10 pt-36">
        <Aurora variant="lavender" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground flex gap-1.5 mb-6">
              <Link to="/" className="hover:text-primary">Home</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-primary">Blog</Link>
              <span>/</span>
              <span className="text-foreground line-clamp-1">{b.title}</span>
            </nav>

            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary mb-6"
            >
              <ArrowLeft className="size-3.5" /> Back to blog
            </Link>

            <div className="flex items-center gap-2">
              <span className="rounded-full bg-primary/8 px-2.5 py-1 text-[10px] font-bold uppercase text-primary">
                {b.category}
              </span>
              <span className="text-[10px] text-muted-foreground">{b.readTime}</span>
            </div>

            <h1 className="mt-5 text-balance text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">
              {b.title}
            </h1>

            {/* Author details */}
            <div className="mt-6 flex items-center gap-3 border-b border-border/40 pb-6">
              <span className="grid size-10 place-items-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                {b.author.avatar}
              </span>
              <div>
                <p className="text-sm font-semibold">{b.author.name}</p>
                <p className="text-xs text-muted-foreground">
                  {b.author.role} • {b.date}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ARTICLE BODY */}
      <Section tone="white" className="pt-4">
        <div className="relative mx-auto max-w-5xl px-6 grid gap-10 lg:grid-cols-[200px_1fr]">
          {/* Table of Contents / Actions (Sticky Left) */}
          <div className="hidden lg:block">
            <div className="sticky top-28 space-y-8">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Table of Contents
                </h4>
                <ul className="mt-3 space-y-2.5 text-xs text-muted-foreground">
                  <li>
                    <a href="#introduction" className="hover:text-primary transition-colors font-medium">
                      Introduction
                    </a>
                  </li>
                  <li>
                    <a href="#core-architectures" className="hover:text-primary transition-colors font-medium">
                      Core Architectures
                    </a>
                  </li>
                  <li>
                    <a href="#optimization" className="hover:text-primary transition-colors font-medium">
                      Optimization & Deployment
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3">
                  Share Article
                </h4>
                <div className="flex gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="grid size-9 place-items-center rounded-xl bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
                    title="Copy Link"
                  >
                    <Copy className="size-4" />
                  </button>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-9 place-items-center rounded-xl bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
                    title="Twitter"
                  >
                    <Twitter className="size-4" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-9 place-items-center rounded-xl bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
                    title="LinkedIn"
                  >
                    <Linkedin className="size-4" />
                  </a>
                </div>
                {copied && <span className="block mt-2 text-[10px] text-emerald font-semibold">Link copied!</span>}
              </div>
            </div>
          </div>

          {/* Text Content */}
          <GlassCard className="p-8 sm:p-10 leading-relaxed text-muted-foreground space-y-6" tilt={false}>
            <div id="introduction" className="scroll-mt-28 space-y-4">
              <p className="text-base text-foreground font-semibold leading-relaxed">
                {b.content[0]}
              </p>
            </div>

            <div id="core-architectures" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="text-xl font-bold text-foreground">Analyzing the Primitives</h2>
              <p className="text-sm">{b.content[1]}</p>
              <p className="text-sm">{b.content[2]}</p>
            </div>

            <div id="optimization" className="scroll-mt-28 space-y-4 pt-4">
              <h2 className="text-xl font-bold text-foreground">Operational Success</h2>
              <p className="text-sm">{b.content[3]}</p>
            </div>

            <div className="mt-8 border-t border-border/40 pt-6 flex flex-wrap gap-2.5 items-center justify-between text-xs">
              <span>Category: <strong className="text-foreground">{b.category}</strong></span>
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1 font-semibold text-primary"
              >
                <Share2 className="size-3.5" /> Share this study
              </button>
            </div>
          </GlassCard>
        </div>
      </Section>

      {/* RELATED POSTS */}
      {related.length > 0 && (
        <Section tone="lavender">
          <div className="relative mx-auto max-w-5xl px-6">
            <h2 className="font-display text-xl font-bold mb-6">Keep reading</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.slug} to="/blog/$slug" params={{ slug: r.slug }}>
                  <GlassCard className="h-full hover:translate-y-[-2px] transition-all">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                      {r.category}
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-foreground line-clamp-1">
                      {r.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">
                      {r.excerpt}
                    </p>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}
    </>
  );
}
