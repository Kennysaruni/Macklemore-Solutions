import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, X, Shield } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useProducts } from "../context/DataContext";
import { PRODUCT_CATEGORIES, ProductCategory } from "../data/products";
import { getIndustryBySlug } from "../data/industries";
import ProductLogo from "../components/ProductLogo";
import { usePageMeta } from "../lib/seo";
import { trackEvent } from "../lib/analytics";

export default function Products() {
  const { visibleProducts } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProductCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  usePageMeta({
    title: "Enterprise Product Catalogue",
    description:
      "Explore 12 Macklemore enterprise products across management, AI automation, and industry operations.",
    canonicalPath: "/products",
  });

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleProducts.filter((p) => {
      const matchesCat = selectedCategory === "all" || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [visibleProducts, selectedCategory, searchQuery]);

  const getIntentParam = (ctaLabel: string) => {
    if (ctaLabel === "Schedule a Demo") return "demo";
    if (ctaLabel === "Join Waitlist") return "waitlist";
    return "info";
  };

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Photographic Hero Banner */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1500&q=80"
          alt="Enterprise product engineering workspace"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/70" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">Products</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-2">
                12-Product Ecosystem
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-3">
                Enterprise Product Catalogue
              </h1>
              <p className="text-base md:text-lg text-slate-300 leading-snug">
                Modular software for governance, AI workflow automation, and connected operations—paired with end-to-end delivery.
              </p>
            </div>

            <Link
              to="/request-demo"
              onClick={() => trackEvent("cta_click", { location: "products_hero", label: "Schedule a Demo" })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors shadow-sm shrink-0"
            >
              Schedule a Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <section className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors border",
                selectedCategory === "all"
                  ? "bg-navy-800 text-white border-navy-800"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
              )}
            >
              All ({visibleProducts.length})
            </button>
            {PRODUCT_CATEGORIES.map((cat) => {
              const count = visibleProducts.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors border",
                    selectedCategory === cat.id
                      ? "bg-navy-800 text-white border-navy-800"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                  )}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter products..."
              className="w-full pl-10 pr-9 py-2 rounded-lg bg-white border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Photo-Backed Product Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-6">
          {filteredProducts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.slug}
                  className="group bg-white border border-slate-200 hover:border-navy-800/35 rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:shadow-lg"
                >
                  <div>
                    <Link to={`/products/${product.slug}`} className="block relative h-40 bg-slate-100 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent" />
                      <div className="absolute top-3 right-3">
                        <span
                          className={cn(
                            "text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs",
                            product.availability === "demo-ready"
                              ? "bg-emerald-50 text-emerald-800"
                              : product.availability === "partner-delivered"
                              ? "bg-white/95 text-navy-800"
                              : "bg-slate-100 text-slate-700"
                          )}
                        >
                          {product.availability === "demo-ready"
                            ? "Demo Ready"
                            : product.availability === "partner-delivered"
                            ? "Partner-Delivered"
                            : "Request Info"}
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

                    <div className="p-5 space-y-4">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        {product.categoryLabel} • {product.deliveryModel}
                      </div>

                      <p className="text-sm text-slate-600 leading-snug">
                        {product.shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {product.capabilities.slice(0, 3).map((cap, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700 font-medium"
                          >
                            {cap.title}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {product.industries.slice(0, 3).map((indSlug) => {
                          const ind = getIndustryBySlug(indSlug);
                          if (!ind) return null;
                          return (
                            <Link
                              key={indSlug}
                              to={`/industries/${indSlug}`}
                              className="text-[11px] text-slate-500 hover:text-brand-blue underline-offset-2 hover:underline"
                            >
                              #{ind.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
                    <Link
                      to={`/products/${product.slug}`}
                      className="text-sm font-semibold text-navy-800 group-hover:text-brand-blue inline-flex items-center gap-1"
                    >
                      View Details <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to={`/request-demo?product=${product.slug}&intent=${getIntentParam(
                        product.ctaLabel
                      )}`}
                      onClick={() =>
                        trackEvent("cta_click", {
                          location: "products_card",
                          product: product.slug,
                          label: product.ctaLabel,
                        })
                      }
                      className="px-3.5 py-1.5 rounded-lg bg-navy-800 hover:bg-brand-blue text-white text-xs font-semibold transition-colors"
                    >
                      {product.ctaLabel}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-14 text-center bg-slate-50 border border-slate-200 rounded-2xl">
              <p className="text-slate-600 text-sm mb-4">No products matched your filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="px-4 py-2 rounded-lg bg-navy-800 text-white text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Compact Delivery Model Note */}
          <div className="mt-12 p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4 text-xs sm:text-sm text-slate-600">
            <Shield className="w-5 h-5 text-navy-800 shrink-0" />
            <span>
              <strong className="text-navy-800">Transparent Delivery:</strong> Proprietary platforms, partner-delivered security stacks (Secure360), and configurable suites are clearly labeled.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
