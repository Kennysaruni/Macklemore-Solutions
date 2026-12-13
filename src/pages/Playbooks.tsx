import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Loader2 } from "lucide-react";
import { usePlaybooks } from "../context/DataContext";
import { usePageMeta } from "../lib/seo";

export default function Playbooks() {
  const { playbooks, loading } = usePlaybooks();

  usePageMeta({
    title: "AI Playbooks",
    description:
      "Step-by-step operational blueprints for implementing AI and automation workflows.",
    canonicalPath: "/playbooks",
  });

  const steps = [
    { num: "01", title: "Identify", desc: "Pinpoint high-friction operational bottlenecks." },
    { num: "02", title: "Select", desc: "Pick the matching workflow blueprint." },
    { num: "03", title: "Configure", desc: "Connect tools and approval thresholds." },
    { num: "04", title: "Deploy", desc: "Launch with human review safeguards." },
    { num: "05", title: "Scale", desc: "Expand across teams with clear KPIs." },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1500&q=80"
          alt="Enterprise AI implementation playbooks"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/resources" className="hover:text-white">Resources</Link>
            <span>/</span>
            <span className="text-white font-semibold">AI Playbooks</span>
          </nav>

          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              Implementation Blueprints
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">
              AI &amp; Automation Playbooks
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-snug">
              Practical step-by-step frameworks built around real enterprise workflows—not abstract theory.
            </p>
          </div>
        </div>
      </section>

      {/* 5-Step Strip */}
      <section className="py-8 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {steps.map((st) => (
            <div key={st.num} className="bg-white border border-slate-200 rounded-xl p-4">
              <span className="text-xs font-mono font-bold text-brand-blue">{st.num}</span>
              <h2 className="font-display font-bold text-sm text-navy-800 mt-1">{st.title}</h2>
              <p className="text-xs text-slate-600 mt-0.5">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Published Playbooks Grid */}
      <section className="py-12 md:py-16 flex-1">
        <div className="max-w-[1440px] mx-auto px-6">
          {playbooks.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {playbooks.map((pb, i) => (
                <Link
                  key={pb.id || i}
                  to={`/playbooks/${pb.id}`}
                  className="group bg-white border border-slate-200 hover:border-navy-800/35 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
                >
                  <div>
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                      <img
                        src={
                          pb.image_url ||
                          "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=700&q=80"
                        }
                        alt={pb.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-blue inline-flex items-center gap-1 mb-1.5">
                        <BookOpen className="w-3 h-3" /> Playbook
                      </span>
                      <h3 className="text-base font-display font-bold text-navy-800 mb-2 group-hover:text-brand-blue leading-snug">
                        {pb.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2">{pb.description}</p>
                    </div>
                  </div>
                  <div className="px-5 py-3.5 border-t border-slate-100 text-xs font-semibold text-navy-800 group-hover:text-brand-blue inline-flex items-center gap-1">
                    Open Playbook <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center text-slate-500 py-14 bg-slate-50 border border-slate-200 rounded-2xl text-sm">
              {loading ? (
                <Loader2 className="w-8 h-8 animate-spin text-brand-blue mx-auto" />
              ) : (
                <div className="space-y-3">
                  <p>Playbook downloads are currently curated during client scoping.</p>
                  <Link to="/request-demo" className="inline-flex items-center gap-1.5 text-brand-blue font-semibold hover:underline">
                    Request Implementation Briefing <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
