import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useBlogs } from "../context/DataContext";
import { usePageMeta } from "../lib/seo";

export default function Blog() {
  const { blogs, loading } = useBlogs();
  const [activeFilter, setActiveFilter] = useState("All Resources");

  usePageMeta({
    title: "Insights & Blog",
    description:
      "Practical perspectives on AI, automation strategies, and enterprise technology systems.",
    canonicalPath: "/blog",
  });

  const filteredBlogs =
    activeFilter === "All Resources"
      ? blogs
      : blogs.filter((post) => post.category === activeFilter);

  const categories = [
    "AI in Operations",
    "Automation Strategies",
    "Industry Insights",
    "Case Study Breakdowns",
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1500&q=80"
          alt="Enterprise technology insights"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/resources" className="hover:text-white">Resources</Link>
            <span>/</span>
            <span className="text-white font-semibold">Insights</span>
          </nav>

          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              Macklemore Insights
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">
              Practical Insights for Modern Systems
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-snug">
              Perspectives on workflow automation, enterprise AI governance, and operational transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveFilter("All Resources")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors border ${
              activeFilter === "All Resources"
                ? "bg-navy-800 text-white border-navy-800"
                : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
            }`}
          >
            All Insights
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors border ${
                activeFilter === cat
                  ? "bg-navy-800 text-white border-navy-800"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.length > 0 ? (
            filteredBlogs.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-white border border-slate-200 hover:border-navy-800/35 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                    <img
                      src={
                        post.image_url ||
                        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
                      }
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    {post.category && (
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-brand-blue mb-2">
                        {post.category}
                      </span>
                    )}
                    <h2 className="text-lg font-display font-bold text-navy-800 mb-2 group-hover:text-brand-blue transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">
                      {post.content.replace(/^[#*>\-\s]+/gm, "").substring(0, 120)}...
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-slate-100 text-xs font-semibold text-navy-800 group-hover:text-brand-blue inline-flex items-center gap-1">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center text-slate-500 py-14 bg-slate-50 rounded-2xl border border-slate-200 text-sm">
              {loading ? "Loading insights..." : "No articles published in this category yet."}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
