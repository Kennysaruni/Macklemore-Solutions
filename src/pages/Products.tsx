import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { cn } from "@/src/lib/utils";
import {
  PRODUCT_CATEGORIES,
  getProductCta,
  type ProductCategory,
} from "@/src/data/products";
import { useProducts } from "@/src/context/DataContext";
import { ProductIcon } from "@/src/components/ProductIcon";
import SeoHead from "@/src/components/SeoHead";

type FilterOption = "All" | ProductCategory;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Products() {
  const { products } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="flex flex-col w-full bg-white">
      <SeoHead
        title="Enterprise Product Suite"
        description="Explore twelve purpose-built Macklemore Solutions enterprise platforms across governance, AI automation, intelligence, and infrastructure."
        path="/products"
      />
      {/* Compact Header */}
      <section className="bg-surface-neutral/70 border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-medium text-brand-crimson block mb-3">
                Product Catalogue
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em] mb-4">
                Enterprise Product Suite
              </h1>
              <p className="text-base sm:text-lg text-ink-500 leading-relaxed">
                Twelve focused platforms across governance, automation, intelligence, and industry operations—available individually or integrated together.
              </p>
            </div>

            {/* Rounded Search Input */}
            <div className="w-full lg:w-80 relative">
              <label htmlFor="product-search" className="sr-only">
                Search products
              </label>
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="product-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-slate-200 text-sm text-ink-900 placeholder:text-slate-400 focus:border-brand-crimson transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-ink-900"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Clean Underline Filter Tabs (Zero Pill Badges) */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap gap-x-7 gap-y-2 border-b border-slate-200 mt-10"
          >
            {(["All", ...PRODUCT_CATEGORIES] as FilterOption[]).map((cat) => {
              const isActive = selectedCategory === cat;
              const count =
                cat === "All"
                  ? products.length
                  : products.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "relative pb-3 text-sm font-medium transition-colors whitespace-nowrap",
                    isActive
                      ? "text-ink-900"
                      : "text-ink-500 hover:text-ink-900"
                  )}
                >
                  {cat === "All"
                    ? `All Products (${count})`
                    : `${cat} (${count})`}
                  {isActive && (
                    <motion.span
                      layoutId="catalogueTabUnderline"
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

      {/* Product Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-6">
          {filteredProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
              {filteredProducts.map((product, idx) => {
                const cta = getProductCta(product);
                return (
                <motion.article
                  key={product.slug}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx * 0.03, 0.2),
                    ease: EASE_OUT,
                  }}
                  className="group flex flex-col bg-white rounded-[24px] border border-slate-200/80 hover:border-slate-300 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(11,18,32,0.14)]"
                >
                  <Link
                    to={`/products/${product.slug}`}
                    className="block aspect-[16/10] w-full overflow-hidden bg-surface-neutral"
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Link>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500">
                        {product.category}
                      </span>
                      <ProductIcon
                        name={product.iconName}
                        className="w-4 h-4 text-brand-crimson shrink-0"
                      />
                    </div>

                    <Link to={`/products/${product.slug}`}>
                      <h2 className="text-[22px] font-display font-normal text-ink-900 group-hover:text-brand-crimson transition-colors mb-2 leading-snug">
                        {product.name}
                      </h2>
                    </Link>

                    <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-6">
                      {product.shortDescription}
                    </p>

                    <div className="flex items-center gap-2.5 pt-4 border-t border-slate-100 mt-auto">
                      <Link
                        to={`/products/${product.slug}`}
                        className="flex-1 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-surface-neutral hover:bg-surface-mist text-ink-900 text-sm font-medium transition-colors"
                      >
                        View Details
                      </Link>
                      <Link
                        to={`/request-demo?product=${product.slug}&intent=${cta.intent}`}
                        className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors whitespace-nowrap"
                      >
                        {cta.intent === "demo" ? "Demo" : cta.intent === "info" ? "Info" : "Waitlist"}
                      </Link>
                    </div>
                  </div>
                </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-surface-neutral rounded-[32px]">
              <h2 className="text-2xl font-display font-normal text-ink-900 mb-2">
                No matching products found
              </h2>
              <p className="text-sm text-ink-500 mb-6">
                Try another search term or view the complete suite.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="px-6 py-2.5 rounded-full bg-ink-900 text-white text-sm font-medium hover:bg-brand-crimson transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Guidance CTA */}
      <section className="pb-20 px-6 bg-white">
        <div className="max-w-[1160px] mx-auto">
          <div className="rounded-[32px] bg-midnight livera-crosshair-bg text-white px-8 py-12 md:px-14 md:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-[32px] font-display font-normal text-white leading-tight mb-2">
                Unsure which products fit your workflows?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Share your priorities with our solutions team for a tailored walkthrough and roadmap.
              </p>
            </div>
            <Link
              to="/request-demo"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white font-medium text-sm transition-colors shrink-0"
            >
              Schedule a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
