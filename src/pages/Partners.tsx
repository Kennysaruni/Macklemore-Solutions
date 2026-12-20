import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Handshake, Network, BookOpen } from "lucide-react";
import { usePageMeta } from "../lib/seo";

export default function Partners() {
  usePageMeta({
    title: "Partner With Macklemore Solutions",
    description:
      "Collaborate with Macklemore Solutions across technology, consulting, and institutional training.",
    canonicalPath: "/partners",
  });

  const models = [
    {
      icon: Network,
      title: "Technology & Security Partners",
      desc: "Cloud, endpoint security, and SaaS providers delivering joint enterprise architectures.",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=700&q=80",
    },
    {
      icon: Handshake,
      title: "Consulting & Delivery Partners",
      desc: "Integrators and advisory firms co-delivering implementations across North America & Africa.",
      image:
        "https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=700&q=80",
    },
    {
      icon: BookOpen,
      title: "Academic & Training Institutions",
      desc: "Universities and workforce academies building practical AI talent pipelines.",
      image:
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1500&q=80"
          alt="Enterprise technology partnership collaboration"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Partners</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              Partner Ecosystem
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-tight">
              Co-Deliver Enterprise Products &amp; Infrastructure at Scale
            </h1>
            <p className="text-lg text-slate-300 leading-snug">
              Join our partner network across technology deployment, regional integration, and institutional enablement.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/deal-room"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors"
              >
                Explore Deal Room <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold"
              >
                Contact Partnership Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Strip */}
      <section className="py-8 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            "Global-ready product & security stack",
            "Co-sell & co-delivery commercial models",
            "Dedicated implementation engineering",
            "USA, Canada & Nigeria market access",
          ].map((item) => (
            <div key={item} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-navy-800">
              <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Partner Models */}
      <section className="py-14 bg-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800 mb-6">
            Partnership Models
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {models.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.title} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                  <div className="h-44 bg-slate-100 overflow-hidden">
                    <img src={m.image} alt={m.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 space-y-2.5 flex-1">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-brand-blue">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-display font-bold text-navy-800">{m.title}</h3>
                    <p className="text-sm text-slate-600 leading-snug">{m.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
