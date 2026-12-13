import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Cpu, LineChart, Layers, Workflow, Check, X } from "lucide-react";
import { usePageMeta } from "../lib/seo";

export default function Advantage() {
  usePageMeta({
    title: "The Macklemore Advantage",
    description:
      "Why organizations choose Macklemore Solutions for product-led enterprise transformation.",
    canonicalPath: "/advantage",
  });

  const advantages = [
    {
      title: "Built for Real Operations",
      desc: "Systems aligned with how your teams actually work.",
      icon: Workflow,
    },
    {
      title: "Scalable Architecture",
      desc: "Modular platforms engineered to grow cleanly across offices.",
      icon: Layers,
    },
    {
      title: "Outcome-Driven",
      desc: "Focused on efficiency, governance, and lower manual overhead.",
      icon: LineChart,
    },
    {
      title: "Sector-Specific",
      desc: "Configured for industry regulations and compliance.",
      icon: Cpu,
    },
    {
      title: "End-to-End Delivery",
      desc: "Discovery, deployment, training, and ongoing support.",
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Photographic Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1500&q=80"
          alt="Global connected enterprise infrastructure"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Why Macklemore</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              The Macklemore Advantage
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-tight">
              We Focus on Complete Systems, Not Isolated Tools
            </h1>
            <p className="text-lg text-slate-300 leading-snug">
              Enterprise products backed by disciplined implementation, integration, and regional support.
            </p>
            <div className="pt-2">
              <Link
                to="/request-demo"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors"
              >
                Schedule a Strategy Session <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Core Advantages Strip */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {advantages.map((adv) => {
            const Icon = adv.icon;
            return (
              <div key={adv.title} className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-brand-blue mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display font-bold text-base text-navy-800 mb-1">{adv.title}</h2>
                <p className="text-xs text-slate-600 leading-snug">{adv.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual Split + Comparison Table */}
      <section className="py-14 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80"
                alt="Operations leadership strategy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800 mb-5">
              Traditional Vendors vs. Macklemore
            </h2>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
              <div className="grid grid-cols-2 text-xs sm:text-sm font-bold uppercase tracking-wider border-b border-slate-200">
                <div className="p-4 bg-slate-100 text-slate-500">Traditional Vendors</div>
                <div className="p-4 bg-navy-800 text-white">Macklemore Solutions</div>
              </div>
              {[
                ["Generic one-size-fits-all tools", "Product-led + tailored workflows"],
                ["Manual spreadsheet handoffs", "Automated cross-system pipelines"],
                ["Disconnected point apps", "Unified, integrated architecture"],
                ["Drop-and-leave deployment", "Training + managed ongoing support"],
                ["Backward-looking reports", "Live executive intelligence"],
              ].map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-2 text-xs sm:text-sm border-b border-slate-100 last:border-0"
                >
                  <div className="p-4 text-slate-500 flex items-center gap-2">
                    <X className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>{row[0]}</span>
                  </div>
                  <div className="p-4 font-semibold text-navy-800 flex items-center gap-2 bg-slate-50/70">
                    <Check className="w-4 h-4 text-brand-blue shrink-0" />
                    <span>{row[1]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
