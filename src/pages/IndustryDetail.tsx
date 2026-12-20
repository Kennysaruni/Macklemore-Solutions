import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { getIndustryBySlug } from "../data/industries";
import { getSolutionBySlug } from "../data/solutions";
import { useProducts } from "../context/DataContext";
import ProductLogo from "../components/ProductLogo";
import NotFound from "./NotFound";
import { usePageMeta } from "../lib/seo";

export default function IndustryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { visibleProducts } = useProducts();

  const industry = getIndustryBySlug(slug || "");

  usePageMeta({
    title: industry ? `${industry.name} Solutions` : "Industry Not Found",
    description: industry?.shortDescription,
    canonicalPath: industry ? `/industries/${industry.slug}` : undefined,
  });

  if (!industry) {
    return <NotFound />;
  }

  const recommendedProducts = industry.recommendedProducts
    .map((pSlug) => visibleProducts.find((p) => p.slug === pSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Full-Bleed Photographic Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src={industry.image}
          alt={industry.name}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/60" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/industries" className="hover:text-white">Industries</Link>
            <span>/</span>
            <span className="text-white font-semibold">{industry.name}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              Industry Practice
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-tight">
              {industry.name}
            </h1>
            <p className="text-lg text-slate-300 leading-snug">{industry.shortDescription}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to={`/request-demo?industry=${industry.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors shadow-sm"
              >
                Schedule a {industry.name} Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold"
              >
                All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Glanceable Columns */}
      <section className="py-12 border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-blue mb-3">
              <AlertTriangle className="w-3.5 h-3.5" />
              Challenges
            </div>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {industry.challenges.map((ch, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200">
            <div className="text-xs font-semibold uppercase tracking-wider text-navy-800 mb-3">
              Capabilities
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {industry.capabilities.map((cap, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-semibold uppercase tracking-wider text-navy-800 mb-3">
              Target Outcomes
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-navy-800">
              {industry.outcomes.map((out, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-navy-800 shrink-0 mt-0.5" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Recommended Photo Product Cards */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-[1440px] mx-auto px-6 space-y-8">
          <div>
            <h2 className="text-2xl font-display font-bold text-navy-800 mb-5">
              Recommended Products for {industry.name}
            </h2>
            <div className="grid md:grid-cols-3 gap-5">
              {recommendedProducts.map((p) => (
                <div
                  key={p.slug}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all"
                >
                  <div>
                    <Link to={`/products/${p.slug}`} className="block relative h-32 bg-slate-100 overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/75 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3.5 flex items-center gap-2">
                        <ProductLogo slug={p.slug} customLogoUrl={p.customLogoUrl} size="sm" />
                        <span className="font-display font-bold text-white text-base">{p.name}</span>
                      </div>
                    </Link>
                    <p className="p-4 text-xs text-slate-600 leading-snug">
                      {p.shortDescription}
                    </p>
                  </div>
                  <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <Link
                      to={`/products/${p.slug}`}
                      className="text-xs font-semibold text-navy-800 hover:text-brand-blue inline-flex items-center gap-1"
                    >
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to={`/request-demo?product=${p.slug}&industry=${industry.slug}`}
                      className="text-xs font-semibold text-brand-blue hover:underline"
                    >
                      {p.ctaLabel}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-display font-bold text-navy-800 mb-3">
              Supporting Delivery Practices
            </h3>
            <div className="flex flex-wrap gap-2">
              {industry.recommendedSolutions.map((solSlug) => {
                const sol = getSolutionBySlug(solSlug);
                if (!sol) return null;
                return (
                  <Link
                    key={solSlug}
                    to={sol.existingRoute || `/solutions/${sol.slug}`}
                    className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm font-medium text-navy-800 hover:border-brand-blue hover:text-brand-blue transition-colors"
                  >
                    {sol.title}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
