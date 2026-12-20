import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Shield,
  ChevronDown,
  Plug,
  Server,
  Building2,
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useProducts } from "../context/DataContext";
import { getIndustryBySlug } from "../data/industries";
import ProductLogo from "../components/ProductLogo";
import NotFound from "./NotFound";
import { usePageMeta } from "../lib/seo";
import { trackEvent } from "../lib/analytics";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { products } = useProducts();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const product = products.find((p) => p.slug === (slug || "").toLowerCase());

  usePageMeta({
    title: product ? `${product.name} — ${product.categoryLabel}` : "Product Not Found",
    description: product?.shortDescription,
    canonicalPath: product ? `/products/${product.slug}` : undefined,
    jsonLd: product
      ? [
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: product.name,
            applicationCategory: "BusinessApplication",
            description: product.overview,
            provider: {
              "@type": "Organization",
              name: "Macklemore Solutions",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${window.location.origin}/` },
              { "@type": "ListItem", position: 2, name: "Products", item: `${window.location.origin}/products` },
              {
                "@type": "ListItem",
                position: 3,
                name: product.name,
                item: `${window.location.origin}/products/${product.slug}`,
              },
            ],
          },
        ]
      : undefined,
  });

  useEffect(() => {
    if (product) {
      trackEvent("product_view", {
        product: product.slug,
        category: product.category,
        availability: product.availability,
      });
      setOpenFaqIndex(0);
    }
  }, [product]);

  if (!product) {
    return <NotFound />;
  }

  const intentParam =
    product.ctaLabel === "Schedule a Demo"
      ? "demo"
      : product.ctaLabel === "Join Waitlist"
      ? "waitlist"
      : "info";

  const relatedProducts = product.relatedSlugs
    .map((relSlug) => products.find((p) => p.slug === relSlug && !p.isHidden))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="flex flex-col bg-white">
      {/* 1. PHOTOGRAPHIC HERO */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/70" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-6 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-white">
              Products
            </Link>
            <span>/</span>
            <span>{product.categoryLabel}</span>
            <span>/</span>
            <span className="text-white font-semibold">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <ProductLogo
                  slug={product.slug}
                  name={product.name}
                  customLogoUrl={product.customLogoUrl}
                  size="xl"
                  showWordmark
                  variant="dark"
                />
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/15 text-slate-200">
                  {product.deliveryModel}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-display font-bold text-white leading-[1.1]">
                {product.tagline}
              </h1>

              <p className="text-base md:text-lg text-slate-300 leading-snug max-w-2xl">
                {product.shortDescription}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to={`/request-demo?product=${product.slug}&intent=${intentParam}`}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "product_hero",
                      product: product.slug,
                      label: product.ctaLabel,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm md:text-base transition-colors shadow-lg shadow-brand-blue/25"
                >
                  {product.ctaLabel} <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#capabilities"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm md:text-base transition-colors"
                >
                  Capabilities
                </a>
              </div>
            </div>

            {/* Concept Workflow / Screenshot */}
            <div className="lg:col-span-5">
              {product.screenshotUrl ? (
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-white shadow-2xl">
                  <img
                    src={product.screenshotUrl}
                    alt={`${product.name} interface preview`}
                    className="w-full h-auto object-cover"
                  />
                  <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 text-[11px] font-medium text-slate-600">
                    Approved product preview — {product.name}
                  </div>
                </div>
              ) : (
                <div className="bg-white/95 backdrop-blur-md text-slate-900 border border-white/20 rounded-2xl p-5 shadow-2xl">
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-200">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-navy-800">
                      How {product.name} Works
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">Concept Flow</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                    {product.conceptSteps.map((step) => (
                      <div
                        key={step.step}
                        className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70"
                      >
                        <span className="text-xs font-mono font-bold text-brand-blue mt-0.5 shrink-0">
                          {step.step}
                        </span>
                        <div>
                          <div className="text-sm font-display font-semibold text-navy-800">
                            {step.title}
                          </div>
                          <div className="text-xs text-slate-600 leading-snug">{step.detail}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM VS VALUE BENTO */}
      <section className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200/80 rounded-2xl p-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-blue mb-3">
              <AlertTriangle className="w-4 h-4" />
              Challenges Solved
            </div>
            <h2 className="text-xl md:text-2xl font-display font-bold text-navy-800 mb-4">
              Why Teams Replace Manual Workflows
            </h2>
            <ul className="space-y-2.5">
              {product.problemPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700 bg-white border border-slate-200/70 rounded-xl p-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Business Value
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800 mb-5">
              Key Outcomes With {product.name}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {product.benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80"
                >
                  <span className="text-xs font-mono font-bold text-brand-blue block mb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-display font-bold text-navy-800 mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE CAPABILITIES */}
      <section id="capabilities" className="py-14 bg-slate-50 border-b border-slate-200 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-blue mb-1.5">
              <Layers className="w-4 h-4" />
              Core Capabilities
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800">
              Inside {product.name}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {product.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col"
              >
                <h3 className="text-lg font-display font-bold text-navy-800 mb-1.5">
                  {cap.title}
                </h3>
                <p className="text-xs text-slate-500 mb-4">{cap.description}</p>
                <ul className="space-y-2 mt-auto">
                  {cap.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. USE CASES & INDUSTRIES */}
      <section className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-display font-bold text-navy-800 mb-5">
              Role-Based Use Cases
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {product.useCases.map((uc, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    {uc.role}
                  </div>
                  <p className="text-xs text-slate-600">{uc.scenario}</p>
                  <p className="text-sm font-medium text-navy-800">{uc.outcome}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              <Building2 className="w-4 h-4" />
              Sectors Served
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {product.industries.map((indSlug) => {
                const ind = getIndustryBySlug(indSlug);
                if (!ind) return null;
                return (
                  <Link
                    key={indSlug}
                    to={`/industries/${indSlug}`}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-slate-200 hover:border-brand-blue/40 transition-colors group"
                  >
                    <img
                      src={ind.image}
                      alt={ind.name}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-display font-semibold text-sm text-navy-800 group-hover:text-brand-blue">
                        {ind.name}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-blue shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTEGRATIONS, SECURITY & FAQS */}
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 grid lg:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-800 mb-3">
              <Plug className="w-4 h-4 text-brand-blue" />
              Integrations &amp; Deployment
            </div>
            <ul className="space-y-2 mb-5">
              {product.integrations.map((intg, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-navy-800 shrink-0" />
                  <span>{intg}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-slate-100 space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Server className="w-3 h-3" /> Deployment
              </div>
              {product.deploymentOptions.map((opt, idx) => (
                <div key={idx} className="text-xs text-slate-600">
                  • {opt}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-800 mb-3">
                <Shield className="w-4 h-4 text-brand-blue" />
                Security &amp; Governance
              </div>
              <ul className="space-y-2.5 mb-4">
                {product.securityCapabilities.map((sec, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0 mt-0.5" />
                    <span>{sec}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/privacy-policy" className="text-xs text-brand-blue font-semibold hover:underline">
              Privacy &amp; Data Handling Policy →
            </Link>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Quick Answers
            </div>
            <div className="space-y-2.5">
              {product.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left font-display font-semibold text-xs sm:text-sm text-navy-800 hover:bg-slate-50"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 text-slate-400 shrink-0 transition-transform",
                          isOpen ? "rotate-180 text-brand-blue" : ""
                        )}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3.5 pb-3 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. RELATED PRODUCTS & FINAL CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 space-y-12">
          {relatedProducts.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-2xl font-display font-bold text-navy-800">
                  Related Products
                </h2>
                <Link to="/products" className="text-sm font-semibold text-brand-blue hover:underline">
                  All Products →
                </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {relatedProducts.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/products/${rel.slug}`}
                    className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="h-32 relative overflow-hidden bg-slate-100">
                      <img
                        src={rel.image}
                        alt={rel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/75 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3.5 flex items-center gap-2">
                        <ProductLogo slug={rel.slug} customLogoUrl={rel.customLogoUrl} size="sm" />
                        <span className="font-display font-bold text-white text-base">{rel.name}</span>
                      </div>
                    </div>
                    <div className="p-4 flex items-center justify-between gap-2">
                      <p className="text-xs text-slate-600 line-clamp-1">{rel.shortDescription}</p>
                      <ArrowRight className="w-4 h-4 text-navy-800 group-hover:text-brand-blue shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="bg-navy-800 text-white rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-1">
                {product.name}
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
                See {product.name} in your operational workflow.
              </h2>
            </div>
            <Link
              to={`/request-demo?product=${product.slug}&intent=${intentParam}`}
              onClick={() =>
                trackEvent("cta_click", {
                  location: "product_footer",
                  product: product.slug,
                  label: product.ctaLabel,
                })
              }
              className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-colors"
            >
              {product.ctaLabel} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
