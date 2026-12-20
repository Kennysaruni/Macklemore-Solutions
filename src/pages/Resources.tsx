import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, FileText, BookOpen, Layers, ChevronDown } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useCaseStudies, useBlogs, useEGuides, usePlaybooks } from "../context/DataContext";
import { usePageMeta } from "../lib/seo";

const GENERAL_FAQS = [
  {
    q: "Which Macklemore products are ready for a live demo?",
    a: "BoardIntel, Construct360, FleetIQ, FlowAI, and Web360 are available for tailored product demos. Secure360 is delivered via qualified security partners, and People360, BusinessOS, DocuSecure, DataIQ, EngageAI, and SalesIQ are configured to project scope upon request.",
  },
  {
    q: "Can Macklemore integrate with our existing ERP, CRM, or Microsoft 365 setup?",
    a: "Yes. Every rollout starts with a systems audit so new platforms integrate cleanly with your existing directory and operational data.",
  },
  {
    q: "How do you support North America and West Africa compliance?",
    a: "Our public policies align with Canadian PIPEDA and Nigeria's NDPA 2023, while client project data is governed by signed MSAs and Data Processing Agreements.",
  },
  {
    q: "Do you provide staff training and ongoing support?",
    a: "Yes. Every implementation includes role-based training, documentation, and optional ongoing managed technology support.",
  },
];

export default function Resources() {
  const { caseStudies } = useCaseStudies();
  const { blogs } = useBlogs();
  const { eguides } = useEGuides();
  const { playbooks } = usePlaybooks();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  usePageMeta({
    title: "Resources Hub — Case Studies, Insights & Playbooks",
    description:
      "Browse Macklemore case studies, executive insights, AI playbooks, eGuides, and FAQs.",
    canonicalPath: "/resources",
  });

  const hubs = [
    {
      icon: Briefcase,
      title: "Case Studies",
      count: caseStudies.length,
      desc: "Verified client deployments and measurable operational results.",
      to: "/case-studies",
      cta: "Explore Case Studies",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80",
    },
    {
      icon: FileText,
      title: "Insights & Blog",
      count: blogs.length,
      desc: "Practical perspectives on AI, automation, and enterprise security.",
      to: "/blog",
      cta: "Read Articles",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=80",
    },
    {
      icon: Layers,
      title: "AI Playbooks",
      count: playbooks.length,
      desc: "Step-by-step operational blueprints for departmental automation.",
      to: "/playbooks",
      cta: "Browse Playbooks",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80",
    },
    {
      icon: BookOpen,
      title: "eGuides & Brochures",
      count: eguides.length,
      desc: "Downloadable whitepapers and technical briefings.",
      to: "/eguides",
      cta: "Download eGuides",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1500&q=80"
          alt="Enterprise research and strategy"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Resources</span>
          </nav>

          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              Knowledge &amp; Proof
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white">
              Enterprise Resources Hub
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-snug">
              Real implementation proof, practical playbooks, and downloadable executive guides.
            </p>
          </div>
        </div>
      </section>

      {/* Photo Hub Cards */}
      <section className="py-12 border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hubs.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-navy-800/35 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="h-36 bg-slate-100 relative overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/75 via-transparent to-transparent" />
                    {card.count > 0 && (
                      <span className="absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/95 text-navy-800">
                        {card.count} published
                      </span>
                    )}
                    <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                      <Icon className="w-4 h-4 text-brand-blue" />
                      <h2 className="font-display font-bold text-lg text-white">{card.title}</h2>
                    </div>
                  </div>
                  <p className="p-5 text-sm text-slate-600 leading-snug">{card.desc}</p>
                </div>
                <div className="px-5 pb-4 text-xs font-semibold text-navy-800 group-hover:text-brand-blue inline-flex items-center gap-1">
                  {card.cta} <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Compact FAQs */}
      <section className="py-14 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {GENERAL_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-semibold text-sm md:text-base text-navy-800 hover:bg-slate-50"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-slate-400 shrink-0 transition-transform",
                        isOpen ? "rotate-180 text-brand-blue" : ""
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
