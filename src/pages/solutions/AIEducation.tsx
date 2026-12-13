import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";
import { useProducts } from "../../context/DataContext";
import ProductLogo from "../../components/ProductLogo";
import { usePageMeta } from "../../lib/seo";

export default function AIEducation() {
  const { visibleProducts } = useProducts();
  const connectedProducts = ["boardintel", "flowai", "people360"]
    .map((slug) => visibleProducts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  usePageMeta({
    title: "AI Education & Workforce Enablement",
    description:
      "Executive AI briefings, departmental workshops, and certified institutional training programs.",
    canonicalPath: "/solutions/ai-education",
  });

  const tracks = [
    {
      title: "Executive & Board Briefings",
      desc: "AI strategy, risk governance, and ROI prioritization for leadership teams.",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Departmental Workflow Labs",
      desc: "Hands-on prompt engineering and workflow automation for ops, HR, and sales.",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Academic & Institutional Tracks",
      desc: "Structured AI literacy programs for universities, colleges, and youth talent.",
      image:
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Safe AI Policy & Adoption",
      desc: "Clear acceptable-use frameworks preventing data leakage and shadow AI.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1500&q=80"
          alt="Corporate AI training workshop"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/solutions" className="hover:text-white">Solutions</Link>
            <span>/</span>
            <span className="text-white font-semibold">AI Education</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-blue">
              <GraduationCap className="w-3.5 h-3.5" />
              Workforce Enablement
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-tight">
              Equip Your Workforce to Operate AI Safely &amp; Effectively
            </h1>
            <p className="text-lg text-slate-300 leading-snug">
              Practical corporate seminars, hands-on departmental workshops, and institutional AI training built for real day-to-day adoption.
            </p>
            <div className="pt-2">
              <Link
                to="/request-demo?product=advisory-solutions"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors"
              >
                Schedule AI Readiness Assessment <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-10 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 grid sm:grid-cols-3 gap-5">
          {[
            { title: "Role-Specific Curriculum", desc: "Tailored for executives, operations, finance, and technical teams." },
            { title: "Real Workflow Practice", desc: "Participants work on actual company processes, not abstract slides." },
            { title: "Governance Built-In", desc: "Clear guardrails around confidential data and privacy compliance." },
          ].map((item) => (
            <div key={item.title} className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display font-bold text-navy-800 text-base">{item.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800 mb-6">
            Training Tracks
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tracks.map((item) => (
              <div key={item.title} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                <div className="h-40 bg-slate-100 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-base text-navy-800 mb-1.5">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-snug">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Products */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="text-xl font-display font-bold text-navy-800 mb-4">
            Complementary Products
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {connectedProducts.map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-brand-blue/40 transition-all flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ProductLogo slug={p.slug} customLogoUrl={p.customLogoUrl} size="md" />
                  <div className="min-w-0">
                    <div className="font-display font-bold text-navy-800 group-hover:text-brand-blue">{p.name}</div>
                    <div className="text-xs text-slate-500 truncate">{p.tagline}</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-blue shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
