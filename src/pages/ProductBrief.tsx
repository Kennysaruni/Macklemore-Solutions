import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Printer, ArrowRight } from "lucide-react";
import macklemoreLogo from "@/src/assets/macklemorelogo.png";
import { useProduct } from "@/src/context/DataContext";
import { getAvailabilityLabel, getProductCta } from "@/src/data/products";
import { trackEvent } from "@/src/lib/analytics";
import SeoHead from "@/src/components/SeoHead";

export default function ProductBrief() {
  const { slug } = useParams<{ slug: string }>();
  const { product } = useProduct(slug);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center">
        <h1 className="text-3xl font-display font-normal text-ink-900 mb-4">
          Product brief not found.
        </h1>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-brand-crimson text-white text-sm font-medium"
        >
          Browse All Products
        </Link>
      </div>
    );
  }

  const cta = getProductCta(product);

  const handlePrint = () => {
    trackEvent("brochure_download", {
      product_slug: product.slug,
      product_name: product.name,
      format: "print_pdf",
    });
    window.print();
  };

  return (
    <div className="bg-surface-neutral/60 print:bg-white py-10 print:py-0 min-h-screen">
      <SeoHead
        title={`${product.name} Executive Product Brief`}
        description={product.shortDescription}
        path={`/products/${product.slug}/brief`}
      />

      {/* Top Action Bar (hidden when printing / saving as PDF) */}
      <div className="max-w-[900px] mx-auto px-6 mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          to={`/products/${product.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-700 hover:text-ink-900"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {product.name}
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-900 hover:bg-brand-crimson text-white text-sm font-medium transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print / Save as PDF
          </button>
          <Link
            to={`/request-demo?product=${product.slug}&intent=${cta.intent}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
          >
            {cta.label}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Print-ready 1-Page Executive Sheet */}
      <article className="max-w-[900px] mx-auto bg-white rounded-[28px] print:rounded-none border border-slate-200 print:border-0 p-8 sm:p-12 shadow-[0_20px_50px_-24px_rgba(10,17,40,0.12)] print:shadow-none space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-3">
            <img
              src={macklemoreLogo}
              alt="Macklemore Solutions"
              className="h-10 w-auto"
            />
            <div className="text-xs font-medium text-brand-crimson uppercase tracking-[0.12em]">
              Executive Product Brief · {product.category}
            </div>
          </div>
          <div className="sm:text-right text-xs text-ink-500 space-y-1">
            <div className="font-medium text-ink-900">
              {product.deliveryModel}
            </div>
            <div>Status: {getAvailabilityLabel(product.availabilityStatus)}</div>
            <div>macklemoresolutions.com/products/{product.slug}</div>
          </div>
        </header>

        {/* Overview + Illustration */}
        <section className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-3">
            <h1 className="text-4xl font-display font-normal text-ink-900 tracking-[-0.025em]">
              {product.name}
            </h1>
            <p className="text-lg text-ink-700 leading-snug">
              {product.tagline}
            </p>
            <p className="text-sm text-ink-500 leading-relaxed">
              {product.shortDescription}
            </p>
            <div className="pt-2 text-xs text-ink-700">
              <span className="font-medium text-ink-900">Designed for: </span>
              {product.targetBuyers.join(" · ")}
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="rounded-2xl bg-surface-neutral p-4 flex flex-col items-center">
              <img
                src={product.screenshotUrl || product.illustration}
                alt={product.screenshotUrl ? product.name : product.illustrationAlt}
                className="w-full h-36 object-contain"
              />
              <span className="text-[11px] text-ink-500 mt-2 text-center">
                {product.screenshotUrl
                  ? "Platform overview"
                  : "Concept illustration"}
              </span>
            </div>
          </div>
        </section>

        {/* Challenge & Value */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-surface-neutral p-6">
            <h2 className="text-sm font-medium uppercase tracking-[0.08em] text-ink-500 mb-2">
              Business Challenge
            </h2>
            <p className="text-base font-medium text-ink-900 mb-2">
              {product.businessProblem.title}
            </p>
            <ul className="space-y-1.5 text-xs text-ink-700">
              {product.businessProblem.painPoints.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="text-brand-crimson">—</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-block-aqua/60 p-6">
            <h2 className="text-sm font-medium uppercase tracking-[0.08em] text-ink-900 mb-2">
              Operational Value
            </h2>
            <p className="text-base font-medium text-midnight mb-2">
              {product.valueDelivered.title}
            </p>
            <ul className="space-y-1.5 text-xs text-midnight">
              {product.valueDelivered.benefits.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-brand-crimson">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Capabilities */}
        <section>
          <h2 className="text-lg font-display font-medium text-ink-900 mb-4 pb-2 border-b border-slate-200">
            Core Capabilities
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.capabilities.map((cap, idx) => (
              <div key={cap.title} className="space-y-1">
                <div className="text-xs font-medium text-brand-crimson">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <div className="text-sm font-medium text-ink-900">
                  {cap.title}
                </div>
                <p className="text-xs text-ink-500 leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Integrations & Security */}
        <section className="grid md:grid-cols-2 gap-6 pt-2">
          <div>
            <h2 className="text-sm font-medium uppercase tracking-[0.08em] text-ink-900 mb-3">
              Common Integrations
            </h2>
            <ul className="text-xs text-ink-700 space-y-1.5">
              {product.integrations.map((intItem) => (
                <li key={intItem}>• {intItem}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-medium uppercase tracking-[0.08em] text-ink-900 mb-3">
              Deployment &amp; Security Controls
            </h2>
            <ul className="text-xs text-ink-700 space-y-1.5">
              {product.deploymentAndSecurity.map((sec) => (
                <li key={sec}>• {sec}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Verified Footer Contact Strip */}
        <footer className="pt-6 border-t border-slate-200 grid sm:grid-cols-3 gap-4 text-[11px] text-ink-500">
          <div>
            <div className="font-medium text-ink-900 mb-0.5">
              Request a Live Walkthrough
            </div>
            <div>info@macklemoresolutions.com</div>
            <div>USA: +1 (901) 608-2508</div>
          </div>
          <div>
            <div className="font-medium text-ink-900 mb-0.5">
              Regional Desks
            </div>
            <div>Canada: +1 (437) 431-6340</div>
            <div>Nigeria: +234 816 269 8778</div>
          </div>
          <div>
            <div className="font-medium text-ink-900 mb-0.5">
              Offices
            </div>
            <div>Wesley Chapel, FL · Scarborough, ON</div>
            <div>Ikate, Lagos (by appointment)</div>
          </div>
        </footer>
      </article>
    </div>
  );
}
