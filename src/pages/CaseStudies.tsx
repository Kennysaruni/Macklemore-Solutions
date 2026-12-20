import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, ShieldCheck, BookOpen, Calculator, Activity, Loader2, CheckCircle2 } from "lucide-react";
import { useCaseStudies } from "../context/DataContext";
import { usePageMeta } from "../lib/seo";

export default function CaseStudies() {
  const { caseStudies, loading } = useCaseStudies();

  usePageMeta({
    title: "Client Case Studies",
    description:
      "Verified operational transformations across industries and regions delivered by Macklemore Solutions.",
    canonicalPath: "/case-studies",
  });

  const getIcon = (iconName?: string) => {
    const props = { className: "w-5 h-5 text-brand-blue" };
    switch (iconName) {
      case "shield-check":
        return <ShieldCheck {...props} />;
      case "book-open":
        return <BookOpen {...props} />;
      case "calculator":
        return <Calculator {...props} />;
      case "activity":
        return <Activity {...props} />;
      case "bar-chart":
      default:
        return <BarChart3 {...props} />;
    }
  };

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1500&q=80"
          alt="Enterprise project delivery team"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/resources" className="hover:text-white">Resources</Link>
            <span>/</span>
            <span className="text-white font-semibold">Case Studies</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
                Verified Proof
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">
                Performance Measured. Results Verified.
              </h1>
              <p className="text-base md:text-lg text-slate-300 leading-snug">
                Structured engagements defined by clear problems, disciplined delivery, and verified client outcomes.
              </p>
            </div>
            <Link
              to="/request-demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors shrink-0"
            >
              Request Curated Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 w-full">
        <div className="space-y-10">
          {caseStudies.length > 0 ? (
            caseStudies.map((study, i) => (
              <div
                key={study.id}
                id={`case-${study.id}`}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs grid lg:grid-cols-12 scroll-mt-24"
              >
                <div className="lg:col-span-5 relative min-h-[240px] bg-slate-100">
                  <img
                    src={
                      study.image_url ||
                      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
                    }
                    alt={study.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/75 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/95 flex items-center justify-center shadow-sm">
                    {getIcon(study.icon_name)}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-white/95 text-navy-800 text-xs font-semibold">
                      {study.industry}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-navy-800/90 text-white text-xs font-medium">
                      {study.region}
                    </span>
                    {study.size && (
                      <span className="px-2.5 py-1 rounded-full bg-navy-800/90 text-slate-200 text-xs">
                        {study.size}
                      </span>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 md:p-8 space-y-5">
                  <div>
                    <div className="text-xs font-mono font-bold text-brand-blue mb-1">
                      CASE {String(i + 1).padStart(2, "0")} {study.client ? `• ${study.client}` : ""}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800">
                      {study.title}
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Situation
                      </h3>
                      <p className="text-sm text-slate-700 leading-snug">{study.situation}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                        Solution
                      </h3>
                      <p className="text-sm text-slate-700 leading-snug">{study.solution}</p>
                    </div>
                  </div>

                  {study.impact && study.impact.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800 mb-2.5">
                        Verified Impact
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {study.impact.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-navy-800 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-500 py-14 bg-slate-50 rounded-2xl border border-slate-200">
              {loading ? (
                <Loader2 className="w-8 h-8 animate-spin text-brand-blue mx-auto" />
              ) : (
                "No case studies published yet."
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
