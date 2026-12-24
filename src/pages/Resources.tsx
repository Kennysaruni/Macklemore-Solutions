import { useState, useMemo, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  FileDown,
  ChevronDown,
  Search,
  Video,
  BookOpen,
  Briefcase,
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import {
  useProducts,
  useCaseStudies,
  useBlogs,
  useEGuides,
  usePlaybooks,
} from "@/src/context/DataContext";
import { ProductIcon } from "@/src/components/ProductIcon";
import SeoHead from "@/src/components/SeoHead";
import { trackEvent } from "@/src/lib/analytics";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type ResourceTab =
  | "All"
  | "Case Studies"
  | "Brochures"
  | "Insights"
  | "Briefings"
  | "FAQs";

const EXECUTIVE_BRIEFINGS = [
  {
    id: "governance-briefing",
    format: "Executive Session",
    title: "Modernizing Board Governance & Controlled Records",
    desc: "Walkthrough covering BoardIntel agendas, draft minutes, DocuSecure contract trails, and committee access controls.",
  },
  {
    id: "automation-briefing",
    format: "Live Walkthrough",
    title: "Removing Manual Approval Bottlenecks with FlowAI",
    desc: "See practical workflow orchestration across purchasing, finance, and HR with structured human escalation.",
  },
  {
    id: "operations-briefing",
    format: "Sector Briefing",
    title: "Connecting Field Teams, Sites & Fleet Visibility",
    desc: "How Construct360, FleetIQ, and DataIQ align field updates with head-office cost and schedule reporting.",
  },
];

const ENTERPRISE_FAQS = [
  {
    question: "Can we start with one product and expand later?",
    answer:
      "Yes. Every platform can be deployed independently or connected together across Enterprise Management, AI & Intelligence, and Infrastructure pillars as needs evolve.",
  },
  {
    question: "How do you handle implementation and staff training?",
    answer:
      "Our five-phase delivery model covers discovery, live walkthrough, phased deployment, role-based training, and ongoing support with clear handover documentation.",
  },
  {
    question: "Which regions does Macklemore Solutions support?",
    answer:
      "We maintain presence across the United States (Wesley Chapel, FL), Canada (Scarborough, ON), and Nigeria (Ikate, Lagos by appointment), supporting remote engagements globally.",
  },
  {
    question: "Can Macklemore integrate with our existing ERP or CRM?",
    answer:
      "Yes. Integration patterns are scoped during discovery via REST APIs, webhooks, or structured scheduled connectors depending on your existing environment.",
  },
  {
    question: "Are security products proprietary or partner-delivered?",
    answer:
      "Secure360 combines Macklemore advisory, configuration, and monitoring with qualified enterprise security technology partners.",
  },
];

export default function Resources() {
  const location = useLocation();
  const { products } = useProducts();
  const { caseStudies } = useCaseStudies();
  const { blogs } = useBlogs();
  const { eguides } = useEGuides();
  const { playbooks } = usePlaybooks();

  const [activeTab, setActiveTab] = useState<ResourceTab>("All");
  const [faqQuery, setFaqQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const hash = location.hash.replace("#", "").toLowerCase();
    if (hash === "brochures") setActiveTab("Brochures");
    else if (hash === "webinars" || hash === "briefings") setActiveTab("Briefings");
    else if (hash === "faqs") setActiveTab("FAQs");
    else if (hash === "case-studies") setActiveTab("Case Studies");
  }, [location.hash]);

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return ENTERPRISE_FAQS;
    return ENTERPRISE_FAQS.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
    );
  }, [faqQuery]);

  const tabs: ResourceTab[] = [
    "All",
    "Case Studies",
    "Brochures",
    "Insights",
    "Briefings",
    "FAQs",
  ];

  const show = (tab: ResourceTab) => activeTab === "All" || activeTab === tab;

  return (
    <div className="w-full bg-white">
      <SeoHead
        title="Resources Hub — Case Studies, Brochures, Insights & FAQs"
        description="Explore Macklemore Solutions case studies, downloadable product briefs, eGuides, AI playbooks, executive briefings, and FAQs."
        path="/resources"
      />

      {/* Header */}
      <section className="bg-surface-neutral/70 border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <span className="text-xs font-medium text-brand-crimson block mb-3">
            Insights &amp; Resources
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em] mb-4 max-w-3xl">
            Briefs, guides, and practical playbooks for decision-makers
          </h1>
          <p className="text-base sm:text-lg text-ink-500 max-w-2xl leading-relaxed">
            Access downloadable executive product briefs, transformation case studies, implementation playbooks, and session briefings in one hub.
          </p>

          <div
            role="tablist"
            aria-label="Filter resources"
            className="flex flex-wrap gap-x-7 gap-y-2 border-b border-slate-200 mt-10"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "relative pb-3 text-sm font-medium transition-colors whitespace-nowrap",
                    isActive
                      ? "text-ink-900"
                      : "text-ink-500 hover:text-ink-900"
                  )}
                >
                  {tab}
                  {isActive && (
                    <motion.span
                      layoutId="resourcesTabUnderline"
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

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-20">
        {/* Product Brochures (All 12) */}
        {show("Brochures") && (
          <section id="brochures" className="scroll-mt-28 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-brand-crimson mb-2">
                  <FileDown className="w-4 h-4" />
                  Product Brochures &amp; Spec Sheets
                </div>
                <h2 className="text-3xl font-display font-normal text-ink-900">
                  Executive product briefs
                </h2>
              </div>
              <Link
                to="/products"
                className="text-sm font-medium text-ink-900 hover:text-brand-crimson inline-flex items-center gap-1.5"
              >
                Explore product pages <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.map((product) => (
                <div
                  key={product.slug}
                  className="rounded-[24px] border border-slate-200/80 bg-white p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <ProductIcon
                      name={product.iconName}
                      className="w-5 h-5 text-brand-crimson mb-4"
                    />
                    <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-ink-500 block mb-1">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-display font-medium text-ink-900 mb-1.5">
                      {product.name}
                    </h3>
                    <p className="text-xs text-ink-500 leading-relaxed">
                      {product.menuDescription}
                    </p>
                  </div>
                  <Link
                    to={product.brochureUrl || `/products/${product.slug}/brief`}
                    onClick={() =>
                      trackEvent("brochure_download", {
                        product_slug: product.slug,
                        source: "resources_hub",
                      })
                    }
                    className="inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-surface-neutral hover:bg-surface-mist text-xs font-medium text-ink-900 transition-colors"
                  >
                    <span>Open Brief / PDF</span>
                    <FileDown className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Case Studies */}
        {show("Case Studies") && (
          <section id="case-studies" className="scroll-mt-28 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-brand-crimson mb-2">
                  <Briefcase className="w-4 h-4" />
                  Case Studies
                </div>
                <h2 className="text-3xl font-display font-normal text-ink-900">
                  Operational transformation spotlights
                </h2>
              </div>
              <Link
                to="/case-studies"
                className="text-sm font-medium text-ink-900 hover:text-brand-crimson inline-flex items-center gap-1.5"
              >
                View all case studies <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {caseStudies.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-6">
                {caseStudies.slice(0, 6).map((study) => (
                  <Link
                    key={study.id}
                    to={`/case-studies#case-${study.id}`}
                    className="group rounded-[24px] bg-surface-neutral hover:bg-surface-mist overflow-hidden flex flex-col transition-colors"
                  >
                    <div className="aspect-[16/10] bg-slate-200 overflow-hidden">
                      <img
                        src={
                          study.image_url ||
                          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80"
                        }
                        alt={study.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-brand-crimson mb-2">
                        {study.industry}
                      </span>
                      <h3 className="text-lg font-display font-medium text-ink-900 mb-2">
                        {study.title}
                      </h3>
                      <p className="text-sm text-ink-500 leading-relaxed flex-1">
                        {study.situation.slice(0, 120)}
                        {study.situation.length > 120 ? "…" : ""}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-[28px] bg-surface-neutral p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <p className="text-sm text-ink-700 max-w-xl">
                  Published case studies appear here directly from our editorial portal. Explore our full Case Studies archive or request a tailored walkthrough of relevant deployments.
                </p>
                <Link
                  to="/case-studies"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink-900 text-white text-sm font-medium shrink-0"
                >
                  Open Case Studies <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </section>
        )}

        {/* Insights, eGuides & Playbooks */}
        {show("Insights") && (
          <section className="space-y-8">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-brand-crimson">
              <BookOpen className="w-4 h-4" />
              Knowledge Libraries
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  to: "/blog",
                  bg: "bg-block-apricot",
                  label: "Articles",
                  title: "Insights & Blog",
                  count: blogs.length > 0 ? `${blogs.length} published` : "Executive briefings",
                  desc: "Practical essays on workflow automation, cybersecurity hygiene, and enterprise governance.",
                },
                {
                  to: "/eguides",
                  bg: "bg-block-aqua",
                  label: "Whitepapers",
                  title: "eGuides & Reference Guides",
                  count: eguides.length > 0 ? `${eguides.length} guides` : "Structured reads",
                  desc: "Downloadable guides for leadership teams scoping technology modernization initiatives.",
                },
                {
                  to: "/playbooks",
                  bg: "bg-block-champagne",
                  label: "Frameworks",
                  title: "AI Playbooks",
                  count: playbooks.length > 0 ? `${playbooks.length} playbooks` : "Rollout templates",
                  desc: "Step-by-step operational playbooks tailored to finance, operations, HR, and leadership.",
                },
              ].map((card) => (
                <Link
                  key={card.to}
                  to={card.to}
                  className={cn(
                    "group rounded-[32px] p-8 flex flex-col justify-between min-h-[260px] transition-transform duration-300 hover:-translate-y-1",
                    card.bg
                  )}
                >
                  <div>
                    <div className="text-xs font-medium text-ink-700 mb-3">
                      {card.label} · {card.count}
                    </div>
                    <h3 className="text-2xl font-display font-normal text-midnight mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-ink-700 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                  <div className="pt-6 inline-flex items-center gap-2 text-sm font-medium text-midnight">
                    <span>Browse library</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Executive Briefings & Webinars */}
        {show("Briefings") && (
          <section
            id="webinars"
            className="scroll-mt-28 rounded-[40px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-12 space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-red-400 mb-2">
                <Video className="w-4 h-4" />
                Webinars &amp; Executive Briefings
              </div>
              <h2 className="text-3xl font-display font-normal text-white">
                Request a private briefing session
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {EXECUTIVE_BRIEFINGS.map((session) => (
                <div
                  key={session.id}
                  className="rounded-[22px] bg-midnight-card border border-white/10 p-6 flex flex-col justify-between gap-6"
                >
                  <div>
                    <span className="text-xs font-medium text-red-400 block mb-2">
                      {session.format}
                    </span>
                    <h3 className="text-lg font-display font-medium text-white mb-2">
                      {session.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {session.desc}
                    </p>
                  </div>
                  <Link
                    to="/request-demo?intent=info"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-red-300 transition-colors"
                  >
                    Request this briefing <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Searchable FAQs */}
        {show("FAQs") && (
          <section id="faqs" className="scroll-mt-28 max-w-3xl mx-auto w-full space-y-8">
            <div className="text-center space-y-3">
              <span className="text-xs font-medium text-brand-crimson block">
                Enterprise FAQs
              </span>
              <h2 className="text-3xl font-display font-normal text-ink-900">
                Answers to common evaluation questions
              </h2>
              <div className="relative max-w-md mx-auto pt-2">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-[22px]" />
                <input
                  type="text"
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  placeholder="Search FAQs..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface-neutral border border-slate-200 text-sm focus:border-brand-crimson outline-none"
                />
              </div>
            </div>

            <div className="border-t border-slate-200 divide-y divide-slate-200">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="text-base font-medium text-ink-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-slate-400 shrink-0 transition-transform",
                          isOpen && "rotate-180 text-brand-crimson"
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 text-sm text-ink-500 leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
              {filteredFaqs.length === 0 && (
                <p className="py-8 text-center text-sm text-ink-500">
                  No FAQs match your search.
                </p>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
