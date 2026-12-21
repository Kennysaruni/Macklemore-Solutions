import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useBlogs } from "../context/DataContext";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const CATEGORIES = [
  "All Resources",
  "AI in Operations",
  "Automation Strategies",
  "Industry Insights",
  "Case Study Breakdowns",
];

export default function Blog() {
  const { blogs, loading } = useBlogs();
  const [activeFilter, setActiveFilter] = useState("All Resources");

  const filteredBlogs =
    activeFilter === "All Resources"
      ? blogs
      : blogs.filter((post) => post.category === activeFilter);

  return (
    <div className="w-full bg-white">
      <SeoHead
        title="Insights & Blog"
        description="Practical perspectives on enterprise AI, workflow automation, cybersecurity, and operational systems."
        path="/blog"
      />

      <section className="bg-surface-neutral/70 border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="max-w-3xl space-y-4"
          >
            <span className="text-xs font-medium text-brand-crimson block">
              Insights &amp; Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
              Practical insights for modern business systems
            </h1>
            <p className="text-base sm:text-lg text-ink-500 leading-relaxed">
              Real-world guidance on AI, automation, governance, and scalable operations.
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter insights by category"
            className="flex flex-wrap gap-x-7 gap-y-2 border-b border-slate-200 mt-10"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(cat)}
                  className={cn(
                    "relative pb-3 text-sm font-medium transition-colors whitespace-nowrap",
                    isActive
                      ? "text-ink-900"
                      : "text-ink-500 hover:text-ink-900"
                  )}
                >
                  {cat}
                  {isActive && (
                    <motion.span
                      layoutId="blogTabUnderline"
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-brand-crimson"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-16">
        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-brand-crimson" />
          </div>
        ) : filteredBlogs.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {filteredBlogs.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group flex flex-col"
              >
                <div className="aspect-[16/10] w-full rounded-[24px] overflow-hidden bg-surface-neutral">
                  {post.image_url && (
                    <img
                      src={post.image_url}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                </div>
                <div className="mt-5 flex flex-col flex-1">
                  {post.category && (
                    <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-brand-crimson mb-2">
                      {post.category}
                    </span>
                  )}
                  <h2 className="text-xl font-display font-normal text-ink-900 group-hover:text-brand-crimson transition-colors mb-2 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-5">
                    {post.content.replace(/^[#*>\-\s]+/gm, "").slice(0, 125)}…
                  </p>
                  <div className="mt-auto bg-surface-neutral group-hover:bg-surface-mist rounded-full px-5 py-2.5 flex items-center justify-between text-xs font-medium text-ink-900 transition-colors">
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-[32px] bg-surface-neutral p-12 text-center space-y-4">
            <h2 className="text-2xl font-display font-normal text-ink-900">
              No articles published in this category yet
            </h2>
            <p className="text-sm text-ink-500">
              Explore our downloadable product briefs and implementation resources in the hub.
            </p>
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink-900 text-white text-sm font-medium"
            >
              Open Resources Hub <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
