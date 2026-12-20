import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Building2 } from "lucide-react";
import { INDUSTRIES_CATALOG } from "../data/industries";
import { useProducts } from "../context/DataContext";
import ProductLogo from "../components/ProductLogo";
import { usePageMeta } from "../lib/seo";

export default function Industries() {
  const { visibleProducts } = useProducts();

  usePageMeta({
    title: "Industries We Serve",
    description:
      "Sector-tailored products and operational systems across 10 core industries.",
    canonicalPath: "/industries",
  });

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Photographic Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1500&q=80"
          alt="Global enterprise industries"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Industries</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-2">
                10 Core Sectors
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-3">
                Built for Real Industry Environments
              </h1>
              <p className="text-base md:text-lg text-slate-300 leading-snug">
                Purpose-configured products and integrations matched to sector workflows and compliance realities.
              </p>
            </div>
            <Link
              to="/request-demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors shrink-0"
            >
              Schedule a Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10 Industries Photo Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-6 grid md:grid-cols-2 gap-6">
          {INDUSTRIES_CATALOG.map((industry) => {
            const recommended = industry.recommendedProducts
              .map((slug) => visibleProducts.find((p) => p.slug === slug))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));

            return (
              <div
                key={industry.slug}
                className="group bg-white border border-slate-200 hover:border-navy-800/35 rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:shadow-lg"
              >
                <div>
                  <Link to={`/industries/${industry.slug}`} className="block relative h-44 bg-slate-100 overflow-hidden">
                    <img
                      src={industry.image}
                      alt={industry.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/25 to-transparent" />
                    <div className="absolute bottom-3.5 left-5 right-5 flex items-center gap-2 text-white">
                      <Building2 className="w-4 h-4 text-brand-blue shrink-0" />
                      <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
                        {industry.name}
                      </h2>
                    </div>
                  </Link>

                  <div className="p-5 space-y-4">
                    <p className="text-sm text-slate-600 leading-snug">
                      {industry.shortDescription}
                    </p>

                    <ul className="space-y-1.5">
                      {industry.capabilities.slice(0, 3).map((cap, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    {recommended.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {recommended.slice(0, 4).map((p) => (
                          <Link
                            key={p.slug}
                            to={`/products/${p.slug}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 hover:border-brand-blue/40 text-xs font-semibold text-navy-800"
                          >
                            <ProductLogo slug={p.slug} customLogoUrl={p.customLogoUrl} size="sm" />
                            <span>{p.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/industries/${industry.slug}`}
                    className="text-sm font-semibold text-navy-800 group-hover:text-brand-blue inline-flex items-center gap-1.5"
                  >
                    Explore {industry.name} <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={`/request-demo?industry=${industry.slug}`}
                    className="text-xs font-semibold text-brand-blue hover:underline"
                  >
                    Book Sector Demo
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
