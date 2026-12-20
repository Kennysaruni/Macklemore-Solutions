import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Workflow,
  BarChart3,
  BookOpen,
  FileText,
  Layers,
  Globe,
  Check,
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { usePartners, useProducts, useCaseStudies } from "../context/DataContext";
import { PRODUCT_CATEGORIES } from "../data/products";
import { INDUSTRIES_CATALOG } from "../data/industries";
import ProductLogo from "../components/ProductLogo";
import { usePageMeta } from "../lib/seo";
import { trackEvent } from "../lib/analytics";

const BUSINESS_OUTCOMES = [
  {
    id: "growth",
    label: "Accelerate Growth",
    icon: TrendingUp,
    headline: "Capture demand. Close faster.",
    summary: "Unified storefronts, CRM pipelines, and 24/7 omnichannel support.",
    productSlugs: ["salesiq", "web360", "engageai"],
    solutionLink: "/solutions/digital-transformation",
    solutionLabel: "Digital Transformation",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "efficiency",
    label: "Operational Efficiency",
    icon: Workflow,
    headline: "Automate workflows. Cut friction.",
    summary: "Connect approvals, field sites, fleets, inventory, and teams in one rhythm.",
    productSlugs: ["flowai", "businessos", "construct360", "fleetiq", "people360"],
    solutionLink: "/solutions/automation",
    solutionLabel: "AI & Automation",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "security",
    label: "Protect Enterprise Data",
    icon: ShieldCheck,
    headline: "Lock down access & governance.",
    summary: "Hardened endpoints, auditable board rooms, and controlled contract vaults.",
    productSlugs: ["secure360", "boardintel", "docusecure"],
    solutionLink: "/solutions/security",
    solutionLabel: "Cybersecurity & Privacy",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "intelligence",
    label: "Gain Intelligence",
    icon: BarChart3,
    headline: "One view of truth. Zero guesswork.",
    summary: "Live executive KPIs, asset telemetry, and board-ready reporting.",
    productSlugs: ["dataiq", "boardintel", "fleetiq"],
    solutionLink: "/solutions/data-intelligence",
    solutionLabel: "Data Intelligence",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
];

const DELIVERY_STAGES = [
  { step: "01", title: "Discovery", desc: "Workflow & systems audit" },
  { step: "02", title: "Demo", desc: "Tailored product walkthrough" },
  { step: "03", title: "Deployment", desc: "Phased setup & integrations" },
  { step: "04", title: "Training", desc: "Role-based staff enablement" },
  { step: "05", title: "Support", desc: "Ongoing managed operations" },
];

export default function Home() {
  const { partners } = usePartners();
  const { visibleProducts } = useProducts();
  const { caseStudies } = useCaseStudies();
  const [activeOutcomeIndex, setActiveOutcomeIndex] = useState(0);

  usePageMeta({
    title: "Enterprise Products & Intelligent Technology Solutions",
    description:
      "Transform operations. Accelerate growth. Gain intelligence. Intelligent enterprise products and technology solutions built for scale.",
    canonicalPath: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Macklemore Solutions",
      url: "https://www.macklemoresolutions.com",
      email: "info@macklemoresolutions.com",
      areaServed: ["US", "CA", "NG"],
    },
  });

  const featuredProducts = visibleProducts.filter((p) => p.featured).slice(0, 6);
  const activeOutcome = BUSINESS_OUTCOMES[activeOutcomeIndex];
  const outcomeProducts = activeOutcome.productSlugs
    .map((slug) => visibleProducts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const previewStudies = caseStudies.slice(0, 3);

  return (
    <div className="flex flex-col w-full bg-white">
      {/* 1. FULL-BLEED PHOTO HERO */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
          alt="Modern enterprise headquarters architecture"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/55" />

        <div className="max-w-[1440px] mx-auto px-6 py-16 md:py-24 lg:py-28 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Headline & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wide uppercase text-slate-200 backdrop-blur-xs">
                <span className="w-2 h-2 rounded-full bg-brand-blue" />
                Enterprise Software &amp; Delivery
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-display font-bold tracking-tight text-white leading-[1.06]">
                Transform operations. Accelerate growth. Gain intelligence.
              </h1>

              <p className="text-lg md:text-xl text-slate-300 leading-snug max-w-xl">
                Twelve modular enterprise products, systems integration, and managed delivery—built to run securely at scale.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/request-demo"
                  onClick={() =>
                    trackEvent("cta_click", { location: "home_hero", label: "Schedule a Demo" })
                  }
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-base transition-colors shadow-lg shadow-brand-blue/25"
                >
                  Schedule a Demo <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products"
                  onClick={() =>
                    trackEvent("cta_click", { location: "home_hero", label: "Explore Products" })
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base backdrop-blur-xs transition-colors"
                >
                  Explore Products
                </Link>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-brand-blue" /> USA • Canada • Nigeria
                </span>
                <span>12 Products</span>
                <span>10 Industries</span>
                <span>End-to-End Implementation</span>
              </div>
            </div>

            {/* Right Visual 3-Pillar Product Index */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/95 backdrop-blur-md text-slate-900 p-5 sm:p-6 shadow-2xl border border-white/20 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <span className="text-xs font-display font-bold uppercase tracking-wider text-navy-800">
                    The Macklemore Suite
                  </span>
                  <Link
                    to="/products"
                    className="text-xs font-semibold text-brand-blue hover:underline inline-flex items-center gap-1"
                  >
                    All {visibleProducts.length} <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="space-y-3">
                  {PRODUCT_CATEGORIES.map((cat) => {
                    const items = visibleProducts.filter((p) => p.category === cat.id);
                    return (
                      <div key={cat.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                          {cat.label}
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {items.map((p) => (
                            <Link
                              key={p.slug}
                              to={`/products/${p.slug}`}
                              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white transition-colors group"
                            >
                              <ProductLogo slug={p.slug} customLogoUrl={p.customLogoUrl} size="sm" />
                              <span className="text-xs font-semibold text-navy-800 group-hover:text-brand-blue truncate">
                                {p.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY STRIP */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 py-5">
          {partners.length > 0 ? (
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 shrink-0">
                Trusted Ecosystem Partners
              </span>
              <div className="flex flex-wrap items-center justify-center md:justify-end gap-8 md:gap-10 opacity-85 grayscale hover:grayscale-0 transition-all">
                {partners.map((partner) => (
                  <img
                    key={partner.id}
                    src={partner.logo_url}
                    alt={partner.name}
                    className="h-7 md:h-9 object-contain"
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-medium text-navy-800">
              {[
                "Product-Led Platforms",
                "Partner-Backed Security",
                "USA • Canada • Nigeria Delivery",
                "NDPA & PIPEDA Aligned",
              ].map((badge) => (
                <div key={badge} className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS (PHOTO-BACKED GLANCEABLE CARDS) */}
      <section id="featured-products" className="py-16 md:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-1.5">
                Featured Products
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-800">
                Built for Core Enterprise Workflows
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-brand-blue transition-colors shrink-0"
            >
              View All {visibleProducts.length} Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.slug}
                className="group bg-white border border-slate-200 hover:border-navy-800/35 rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:shadow-lg"
              >
                <div>
                  {/* Photo Header with Overlaid Logo & Badge */}
                  <Link to={`/products/${product.slug}`} className="block relative h-44 bg-slate-100 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/75 via-navy-900/20 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-navy-800 shadow-xs">
                        {product.availability === "partner-delivered"
                          ? "Partner-Delivered"
                          : product.categoryLabel}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
                      <ProductLogo
                        slug={product.slug}
                        name={product.name}
                        customLogoUrl={product.customLogoUrl}
                        size="sm"
                      />
                      <span className="text-lg font-display font-bold text-white">
                        {product.name}
                      </span>
                    </div>
                  </Link>

                  <div className="p-5">
                    <p className="text-sm text-slate-600 leading-snug mb-4">
                      {product.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {product.capabilities.slice(0, 3).map((cap, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700"
                        >
                          {cap.title}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <Link
                    to={`/products/${product.slug}`}
                    className="text-sm font-semibold text-navy-800 group-hover:text-brand-blue inline-flex items-center gap-1"
                  >
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to={`/request-demo?product=${product.slug}&intent=${
                      product.ctaLabel === "Schedule a Demo" ? "demo" : "info"
                    }`}
                    className="text-xs font-semibold text-brand-blue hover:underline"
                  >
                    {product.ctaLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUTCOMES & 10 INDUSTRIES BENTO */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-1.5">
                Outcomes at a Glance
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-800">
                What You Achieve With Macklemore
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6" role="tablist" aria-label="Business outcomes">
            {BUSINESS_OUTCOMES.map((outcome, index) => {
              const Icon = outcome.icon;
              const active = index === activeOutcomeIndex;
              return (
                <button
                  key={outcome.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveOutcomeIndex(index)}
                  className={cn(
                    "flex items-center gap-2.5 p-3.5 rounded-xl border text-left transition-all",
                    active
                      ? "bg-navy-800 text-white border-navy-800 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                  )}
                >
                  <Icon className={cn("w-4 h-4 shrink-0", active ? "text-brand-blue" : "text-slate-500")} />
                  <span className="font-display font-semibold text-xs sm:text-sm">{outcome.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Outcome Visual Split */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid lg:grid-cols-12 mb-14 shadow-2xs">
            <div className="lg:col-span-5 relative min-h-[220px]">
              <img
                src={activeOutcome.image}
                alt={activeOutcome.label}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/35 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="text-2xl font-display font-bold text-white mb-1">
                  {activeOutcome.headline}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200">{activeOutcome.summary}</p>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-5">
              <div className="grid sm:grid-cols-2 gap-3">
                {outcomeProducts.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/products/${p.slug}`}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-brand-blue/40 transition-colors flex items-center gap-3 group"
                  >
                    <ProductLogo slug={p.slug} customLogoUrl={p.customLogoUrl} size="sm" />
                    <div className="min-w-0">
                      <div className="font-display font-semibold text-sm text-navy-800 group-hover:text-brand-blue">
                        {p.name}
                      </div>
                      <div className="text-xs text-slate-500 truncate">{p.tagline}</div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <Link
                  to={activeOutcome.solutionLink}
                  className="text-xs font-semibold text-navy-800 hover:text-brand-blue inline-flex items-center gap-1"
                >
                  Practice: {activeOutcome.solutionLabel} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/request-demo"
                  className="text-xs font-semibold text-brand-blue hover:underline inline-flex items-center gap-1"
                >
                  Schedule a Demo <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* 10 Photo-Backed Industry Tiles */}
          <div className="flex items-end justify-between gap-4 mb-5">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-navy-800">
              10 Industries We Serve
            </h3>
            <Link
              to="/industries"
              className="text-sm font-semibold text-navy-800 hover:text-brand-blue inline-flex items-center gap-1"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {INDUSTRIES_CATALOG.map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries/${ind.slug}`}
                className="group relative h-32 rounded-xl overflow-hidden border border-slate-200 shadow-2xs"
              >
                <img
                  src={ind.image}
                  alt={ind.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/35 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <div className="font-display font-bold text-sm leading-tight">{ind.name}</div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    {ind.recommendedProducts.length} products
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 5-STEP DELIVERY RAIL */}
      <section className="py-14 bg-navy-800 text-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-1">
                Delivery Model
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
                From Discovery to Managed Operations
              </h2>
            </div>
            <Link
              to="/solutions"
              className="text-xs font-semibold text-slate-200 hover:text-white inline-flex items-center gap-1"
            >
              All 8 Solutions <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {DELIVERY_STAGES.map((st) => (
              <div
                key={st.step}
                className="bg-navy-700/60 border border-white/10 rounded-xl p-4 flex flex-col"
              >
                <span className="text-xs font-mono font-bold text-brand-blue mb-1.5">
                  {st.step}
                </span>
                <div className="font-display font-semibold text-base text-white">{st.title}</div>
                <div className="text-xs text-slate-300 mt-1">{st.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CASE STUDIES & RESOURCES */}
      <section className="py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-1">
                Proof &amp; Knowledge
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800">
                Case Studies &amp; Resources
              </h2>
            </div>
            <Link
              to="/resources"
              className="text-sm font-semibold text-navy-800 hover:text-brand-blue inline-flex items-center gap-1"
            >
              Resources Hub <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {previewStudies.length > 0 && (
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {previewStudies.map((study) => (
                <Link
                  key={study.id}
                  to={`/case-studies#case-${study.id}`}
                  className="group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-all"
                >
                  <div className="h-40 bg-slate-100 overflow-hidden">
                    <img
                      src={
                        study.image_url ||
                        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
                      }
                      alt={study.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-blue">
                        {study.industry}
                      </span>
                      <h3 className="text-lg font-display font-bold text-navy-800 mt-1 mb-2 group-hover:text-brand-blue">
                        {study.title}
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-navy-800 inline-flex items-center gap-1">
                      Read Case <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                icon: FileText,
                title: "Insights & Blog",
                tag: "Articles",
                to: "/blog",
                image:
                  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=80",
              },
              {
                icon: Layers,
                title: "AI Playbooks",
                tag: "Blueprints",
                to: "/playbooks",
                image:
                  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80",
              },
              {
                icon: BookOpen,
                title: "eGuides & Brochures",
                tag: "Briefings",
                to: "/eguides",
                image:
                  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80",
              },
            ].map((res) => {
              const Icon = res.icon;
              return (
                <Link
                  key={res.to}
                  to={res.to}
                  className="group relative h-40 rounded-2xl overflow-hidden border border-slate-200 flex items-end p-5"
                >
                  <img
                    src={res.image}
                    alt={res.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/45 to-navy-900/15" />
                  <div className="relative z-10 flex items-center justify-between w-full text-white">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1">
                        <Icon className="w-3 h-3 text-brand-blue" />
                        {res.tag}
                      </span>
                      <div className="text-lg font-display font-bold mt-0.5">{res.title}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
