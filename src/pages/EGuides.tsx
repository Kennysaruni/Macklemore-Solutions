import { Link } from "react-router-dom";
import { ArrowRight, Loader2, BookOpen } from "lucide-react";
import { useEGuides } from "../context/DataContext";
import { usePageMeta } from "../lib/seo";

export default function EGuides() {
  const { eguides, loading } = useEGuides();

  usePageMeta({
    title: "eGuides & Whitepapers",
    description:
      "Downloadable strategic briefings and technical whitepapers from Macklemore Solutions.",
    canonicalPath: "/eguides",
  });

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1500&q=80"
          alt="Technical whitepapers and guides"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/resources" className="hover:text-white">Resources</Link>
            <span>/</span>
            <span className="text-white font-semibold">eGuides</span>
          </nav>

          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              Downloadable Briefings
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">
              eGuides &amp; Whitepapers
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-snug">
              Concise executive guides for planning AI, automation, and security infrastructure.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 flex-1">
        <div className="max-w-[1440px] mx-auto px-6">
          {eguides.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {eguides.map((resource, i) => (
                <Link
                  key={resource.id || i}
                  to={`/eguides/${resource.id}`}
                  className="group bg-white border border-slate-200 hover:border-navy-800/35 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
                >
                  <div>
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                      <img
                        src={
                          resource.image_url ||
                          "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80"
                        }
                        alt={resource.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/95 text-navy-800">
                        Free PDF
                      </span>
                    </div>
                    <div className="p-5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-blue inline-flex items-center gap-1 mb-1.5">
                        <BookOpen className="w-3 h-3" /> eGuide
                      </span>
                      <h2 className="text-base font-display font-bold text-navy-800 mb-2 group-hover:text-brand-blue leading-snug">
                        {resource.title}
                      </h2>
                      <p className="text-xs text-slate-600 line-clamp-2">{resource.description}</p>
                    </div>
                  </div>
                  <div className="px-5 py-3.5 border-t border-slate-100 text-xs font-semibold text-navy-800 group-hover:text-brand-blue inline-flex items-center gap-1">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center text-slate-500 py-14 bg-slate-50 border border-slate-200 rounded-2xl text-sm">
              {loading ? (
                <Loader2 className="w-8 h-8 animate-spin text-brand-blue mx-auto" />
              ) : (
                "No eGuides published yet."
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
