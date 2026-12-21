import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, ChevronDown, Search, Mail, Phone } from "lucide-react";
import { useState, useEffect, useRef, useMemo, ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import macklemoreLogo from "@/src/assets/macklemorelogo.png";
import { ProductIcon } from "./ProductIcon";
import {
  PRODUCT_CATEGORIES,
  getProductsByCategory,
  PRODUCTS,
} from "@/src/data/products";
import { CORE_SOLUTIONS, SOLUTIONS } from "@/src/data/solutions";
import { INDUSTRIES_DATA } from "@/src/data/industries";

export type MenuKey =
  | "products"
  | "solutions"
  | "insights"
  | "company"
  | "search"
  | null;

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const SOLUTIONS_LINKS = CORE_SOLUTIONS.map((sol) => ({
  to: `/solutions/${sol.slug}`,
  label: sol.name,
  desc: sol.shortDesc,
}));

export const INSIGHTS_LINKS = [
  {
    to: "/resources",
    label: "Resources Hub",
    desc: "Brochures, case studies, briefings & FAQs",
  },
  {
    to: "/case-studies",
    label: "Case Studies",
    desc: "Measured operational transformation",
  },
  {
    to: "/resources#brochures",
    label: "Product Brochures",
    desc: "Downloadable executive specification sheets",
  },
  {
    to: "/blog",
    label: "Insights & Blog",
    desc: "Briefings on automation and enterprise tech",
  },
  {
    to: "/eguides",
    label: "eGuides & Whitepapers",
    desc: "Structured executive reference guides",
  },
  {
    to: "/playbooks",
    label: "AI Playbooks",
    desc: "Practical rollout frameworks by team",
  },
];

export const COMPANY_LINKS = [
  {
    to: "/about",
    label: "About Us",
    desc: "Mission, leadership & global presence",
  },
  {
    to: "/advantage",
    label: "Why Macklemore",
    desc: "Our delivery discipline and standards",
  },
  {
    to: "/partners",
    label: "Partners",
    desc: "Technology and implementation alliances",
  },
  {
    to: "/careers",
    label: "Careers",
    desc: "Open roles and engineering culture",
  },
  {
    to: "/deal-room",
    label: "Deal Room",
    desc: "Strategic partnerships & procurement",
  },
  {
    to: "/contact",
    label: "Contact",
    desc: "Regional offices and direct inquiries",
  },
];

interface NavDropdownPanelProps {
  activeMenu: Exclude<MenuKey, null>;
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function NavDropdownPanel({
  activeMenu,
  onClose,
  searchQuery,
  onSearchChange,
}: NavDropdownPanelProps) {
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (activeMenu === "search") {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [activeMenu]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.menuDescription.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const matchedSolutions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return SOLUTIONS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [searchQuery]);

  const matchedIndustries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return INDUSTRIES_DATA.filter((i) =>
      i.name.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [searchQuery]);

  return (
    <div className="relative p-5 sm:p-9">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close panel"
        className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-ink-900 hover:bg-surface-neutral transition-colors rounded-lg"
      >
        <X className="w-5 h-5" />
      </button>

      {activeMenu === "search" && (
        <div className="max-w-3xl">
          <label
            htmlFor="global-product-search"
            className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500 block mb-3"
          >
            Search Enterprise Products
          </label>
          <div className="relative mb-7">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              id="global-product-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchResults[0]) {
                  navigate(`/products/${searchResults[0].slug}`);
                  onClose();
                }
              }}
              placeholder="Search by product name or capability (e.g. BoardIntel, fleet, contracts)..."
              className="w-full pl-12 pr-5 py-3.5 rounded-full bg-surface-neutral border border-slate-200 text-[15px] text-ink-900 placeholder:text-slate-400 focus:border-brand-crimson focus:bg-white transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {searchResults.length > 0 ? (
              searchResults.map((product) => (
                <Link
                  key={product.slug}
                  to={`/products/${product.slug}`}
                  onClick={onClose}
                  className="p-3 rounded-lg hover:bg-surface-neutral transition-colors group"
                >
                  <div className="text-[14px] font-medium text-ink-900 group-hover:text-brand-crimson transition-colors">
                    {product.name}
                  </div>
                  <div className="text-xs text-ink-500 mt-0.5 truncate">
                    {product.menuDescription}
                  </div>
                </Link>
              ))
            ) : (
              <p className="col-span-full text-sm text-ink-500 py-2">
                No products matched &ldquo;{searchQuery}&rdquo;.
              </p>
            )}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/products"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 hover:text-brand-crimson transition-colors"
            >
              Browse all 12 products
              <ArrowRight className="w-4 h-4" />
            </Link>
            {(matchedSolutions.length > 0 || matchedIndustries.length > 0) && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                {matchedSolutions.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/solutions/${s.slug}`}
                    onClick={onClose}
                    className="text-brand-crimson font-medium hover:underline"
                  >
                    Solution: {s.name}
                  </Link>
                ))}
                {matchedIndustries.map((i) => (
                  <Link
                    key={i.slug}
                    to={`/industries/${i.slug}`}
                    onClick={onClose}
                    className="text-ink-700 font-medium hover:text-brand-crimson hover:underline"
                  >
                    Industry: {i.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeMenu === "products" && (
        <div className="grid grid-cols-12 gap-8 pr-8">
          <div className="col-span-9 grid grid-cols-3 gap-7">
            {PRODUCT_CATEGORIES.map((category) => (
              <div key={category}>
                <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500 mb-3.5">
                  {category}
                </div>
                <ul className="space-y-1">
                  {getProductsByCategory(category).map((product) => (
                    <li key={product.slug}>
                      <Link
                        to={`/products/${product.slug}`}
                        onClick={onClose}
                        className="block px-3 py-2 -mx-3 rounded-lg hover:bg-surface-neutral transition-colors group"
                      >
                        <div className="text-[14px] font-medium text-ink-900 group-hover:text-brand-crimson transition-colors">
                          {product.name}
                        </div>
                        <div className="text-xs text-ink-500 mt-0.5 leading-snug">
                          {product.menuDescription}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="col-span-3 rounded-[24px] bg-midnight livera-crosshair-bg text-white p-6 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">
                Product Suite
              </div>
              <h3 className="text-lg font-display font-normal text-white leading-snug mt-2">
                Explore all 12 enterprise platforms
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mt-2 mb-5">
                Deploy a single product or connect multiple modules across operations.
              </p>
            </div>
            <div className="space-y-3">
              <Link
                to="/products"
                onClick={onClose}
                className="w-full px-5 py-2.5 rounded-full bg-white text-midnight hover:bg-surface-mist text-xs font-medium inline-flex items-center justify-between transition-colors"
              >
                <span>View All Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/request-demo"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                Book a walkthrough
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {activeMenu === "solutions" && (
        <div className="grid grid-cols-12 gap-8 pr-8">
          <div className="col-span-8">
            <div className="flex items-center justify-between mb-3.5">
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
                Solutions &amp; Delivery Practices
              </div>
              <Link
                to="/solutions"
                onClick={onClose}
                className="text-xs font-medium text-brand-crimson hover:underline"
              >
                View all solutions →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-1">
              {SOLUTIONS_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className="block px-3 py-2.5 -mx-3 rounded-xl hover:bg-surface-neutral transition-colors group"
                >
                  <div className="text-[14px] font-medium text-ink-900 group-hover:text-brand-crimson transition-colors flex items-center justify-between">
                    <span>{item.label}</span>
                  </div>
                  <div className="text-xs text-ink-500 mt-0.5 leading-snug">
                    {item.desc}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-4 rounded-[24px] bg-block-aqua p-6 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-700">
                Delivery Approach
              </div>
              <h3 className="text-xl font-display font-normal text-midnight leading-snug mt-2">
                Structured implementation from discovery to ongoing support.
              </h3>
              <p className="text-xs text-ink-700 leading-relaxed mt-2">
                Every solution combines software configuration, team enablement, and clear accountability.
              </p>
            </div>
            <div className="pt-5">
              <Link
                to="/advantage"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-sm font-medium text-midnight hover:text-brand-crimson transition-colors"
              >
                Why Macklemore
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {activeMenu === "insights" && (
        <div className="grid grid-cols-12 gap-8 pr-8">
          <div className="col-span-7">
            <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500 mb-3.5">
              Insights &amp; Resources
            </div>
            <div className="grid grid-cols-2 gap-2">
              {INSIGHTS_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className="block p-4 rounded-xl hover:bg-surface-neutral transition-colors group"
                >
                  <div className="text-[15px] font-medium text-ink-900 group-hover:text-brand-crimson transition-colors">
                    {item.label}
                  </div>
                  <div className="text-xs text-ink-500 mt-1 leading-relaxed">
                    {item.desc}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-5 rounded-[24px] bg-block-apricot p-6 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-700">
                Featured
              </div>
              <h3 className="text-xl font-display font-normal text-midnight leading-snug mt-2">
                Recent Impact &amp; Case Studies
              </h3>
              <p className="text-xs text-ink-700 leading-relaxed mt-2">
                Review practical deployments across operations, cybersecurity, and analytics.
              </p>
            </div>
            <div className="pt-5">
              <Link
                to="/case-studies"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-sm font-medium text-midnight hover:text-brand-crimson transition-colors"
              >
                View Case Studies
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {activeMenu === "company" && (
        <div className="grid grid-cols-12 gap-8 pr-8">
          <div className="col-span-7">
            <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500 mb-3.5">
              Company
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {COMPANY_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className="block p-3.5 rounded-xl hover:bg-surface-neutral transition-colors group"
                >
                  <div className="text-[14px] font-medium text-ink-900 group-hover:text-brand-crimson transition-colors">
                    {item.label}
                  </div>
                  <div className="text-xs text-ink-500 mt-0.5 leading-snug">
                    {item.desc}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-5 rounded-[24px] bg-midnight livera-crosshair-bg text-white p-6 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">
                Partnerships &amp; Procurement
              </div>
              <h3 className="text-xl font-display font-normal text-white leading-snug mt-2">
                Macklemore Deal Room
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mt-2">
                Strategic partnerships, procurement, and enterprise collaboration pathways.
              </p>
            </div>
            <div className="pt-5">
              <Link
                to="/deal-room"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-midnight hover:bg-surface-mist text-xs font-medium transition-colors"
              >
                Enter Deal Room
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

type MobileAccordionKey =
  | "products"
  | "solutions"
  | "industries"
  | "insights"
  | "company"
  | null;

const MobileNavSection = ({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}) => {
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={cn(
          "w-full flex items-center justify-between font-display text-[17px] font-normal py-4 transition-colors cursor-pointer",
          isOpen ? "text-brand-crimson" : "text-ink-900 hover:text-brand-crimson"
        )}
      >
        <span>{title}</span>
        <ChevronDown
          className={cn(
            "w-4 h-4 transition-transform duration-200 shrink-0",
            isOpen ? "rotate-180 text-brand-crimson" : "text-slate-400"
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="pt-1 pb-5 space-y-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  topClass?: string;
}

export function MobileNavDrawer({ open, onClose }: MobileNavDrawerProps) {
  const [openSection, setOpenSection] = useState<MobileAccordionKey>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) {
      setQuery("");
      setOpenSection(null);
    }
  }, [open]);

  const toggleSection = (key: Exclude<MobileAccordionKey, null>) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!trimmed) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.menuDescription.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const matchingSolutions = useMemo(() => {
    if (!trimmed) return [];
    return SOLUTIONS.filter(
      (s) =>
        s.name.toLowerCase().includes(trimmed) ||
        s.shortDesc.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const matchingIndustries = useMemo(() => {
    if (!trimmed) return [];
    return INDUSTRIES_DATA.filter((i) =>
      i.name.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const hasMatches =
    matchingProducts.length > 0 ||
    matchingSolutions.length > 0 ||
    matchingIndustries.length > 0;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Dimmed Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-midnight/45 backdrop-blur-[3px] lg:hidden"
          />

          {/* Right-Side Slide-Over Drawer */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="fixed inset-y-0 right-0 z-[70] w-full max-w-[400px] bg-white shadow-[0_24px_80px_-16px_rgba(10,17,40,0.35)] flex flex-col lg:hidden"
          >
            {/* Dark Brand Header echoing Desktop Sculpted Notch */}
            <div className="bg-[#111317] px-5 py-4 flex items-center justify-between shrink-0">
              <Link
                to="/"
                onClick={onClose}
                className="bg-white rounded-xl px-3 py-1.5 inline-flex items-center"
              >
                <img
                  src={macklemoreLogo}
                  alt="Macklemore Solutions"
                  className="h-7 w-auto"
                />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-crimson text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Integrated Search Bar */}
            <div className="px-5 pt-4 pb-3 border-b border-slate-100 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products, solutions, industries..."
                  aria-label="Search site"
                  className="w-full pl-10 pr-9 py-2.5 rounded-full bg-surface-neutral border border-slate-200 text-sm text-ink-900 placeholder:text-slate-400 focus:border-brand-crimson focus:bg-white focus:outline-none transition-colors"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-ink-900 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Navigation Content */}
            <div className="flex-1 overflow-y-auto px-5 py-2">
              {trimmed ? (
                <div className="py-3 space-y-5">
                  {!hasMatches && (
                    <p className="text-sm text-ink-500 text-center py-8">
                      No results matched &ldquo;{query}&rdquo;.
                    </p>
                  )}

                  {matchingProducts.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
                        Products
                      </div>
                      <div className="space-y-1">
                        {matchingProducts.map((p) => (
                          <Link
                            key={p.slug}
                            to={`/products/${p.slug}`}
                            onClick={onClose}
                            className="flex items-start gap-3 p-2.5 -mx-2 rounded-xl hover:bg-surface-neutral transition-colors"
                          >
                            <ProductIcon
                              name={p.iconName}
                              className="w-4 h-4 text-brand-crimson shrink-0 mt-0.5"
                            />
                            <div>
                              <div className="text-sm font-medium text-ink-900">
                                {p.name}
                              </div>
                              <div className="text-xs text-ink-500">
                                {p.menuDescription}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchingSolutions.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
                        Solutions
                      </div>
                      <div className="space-y-1">
                        {matchingSolutions.map((s) => (
                          <Link
                            key={s.slug}
                            to={`/solutions/${s.slug}`}
                            onClick={onClose}
                            className="block p-2.5 -mx-2 rounded-xl hover:bg-surface-neutral transition-colors"
                          >
                            <div className="text-sm font-medium text-ink-900">
                              {s.name}
                            </div>
                            <div className="text-xs text-ink-500">
                              {s.shortDesc}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchingIndustries.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
                        Industries
                      </div>
                      <div className="flex flex-col space-y-1">
                        {matchingIndustries.map((i) => (
                          <Link
                            key={i.slug}
                            to={`/industries/${i.slug}`}
                            onClick={onClose}
                            className="p-2.5 -mx-2 rounded-xl hover:bg-surface-neutral text-sm font-medium text-ink-900 transition-colors"
                          >
                            {i.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <nav aria-label="Mobile menu" className="flex flex-col">
                  <MobileNavSection
                    title="Products"
                    isOpen={openSection === "products"}
                    onToggle={() => toggleSection("products")}
                  >
                    <Link
                      to="/products"
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-crimson hover:underline"
                    >
                      View all 12 products <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    {PRODUCT_CATEGORIES.map((category) => (
                      <div key={category} className="space-y-1.5 pt-2">
                        <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-ink-500">
                          {category}
                        </div>
                        <div className="space-y-0.5">
                          {getProductsByCategory(category).map((product) => (
                            <Link
                              key={product.slug}
                              to={`/products/${product.slug}`}
                              onClick={onClose}
                              className="flex items-start gap-3 px-2.5 py-2 -mx-2 rounded-xl hover:bg-surface-neutral transition-colors"
                            >
                              <ProductIcon
                                name={product.iconName}
                                className="w-4 h-4 text-brand-crimson shrink-0 mt-0.5"
                              />
                              <div>
                                <div className="text-sm font-medium text-ink-900 leading-snug">
                                  {product.name}
                                </div>
                                <div className="text-[11px] text-ink-500 leading-snug">
                                  {product.menuDescription}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </MobileNavSection>

                  <MobileNavSection
                    title="Solutions"
                    isOpen={openSection === "solutions"}
                    onToggle={() => toggleSection("solutions")}
                  >
                    <Link
                      to="/solutions"
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-crimson hover:underline"
                    >
                      View all solutions <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <div className="space-y-0.5">
                      {SOLUTIONS_LINKS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={onClose}
                          className="block px-2.5 py-2 -mx-2 rounded-xl hover:bg-surface-neutral transition-colors"
                        >
                          <div className="text-sm font-medium text-ink-900 leading-snug">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-ink-500 leading-snug">
                            {item.desc}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </MobileNavSection>

                  <MobileNavSection
                    title="Industries"
                    isOpen={openSection === "industries"}
                    onToggle={() => toggleSection("industries")}
                  >
                    <Link
                      to="/industries"
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-crimson hover:underline"
                    >
                      View all 10 industries{" "}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      {INDUSTRIES_DATA.map((ind) => (
                        <Link
                          key={ind.slug}
                          to={`/industries/${ind.slug}`}
                          onClick={onClose}
                          className="px-3 py-2 rounded-xl bg-surface-neutral/70 hover:bg-surface-mist text-xs font-medium text-ink-900 transition-colors"
                        >
                          {ind.name}
                        </Link>
                      ))}
                    </div>
                  </MobileNavSection>

                  <MobileNavSection
                    title="Insights & Resources"
                    isOpen={openSection === "insights"}
                    onToggle={() => toggleSection("insights")}
                  >
                    <div className="space-y-0.5">
                      {INSIGHTS_LINKS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={onClose}
                          className="block px-2.5 py-2 -mx-2 rounded-xl hover:bg-surface-neutral transition-colors"
                        >
                          <div className="text-sm font-medium text-ink-900 leading-snug">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-ink-500 leading-snug">
                            {item.desc}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </MobileNavSection>

                  <MobileNavSection
                    title="Company"
                    isOpen={openSection === "company"}
                    onToggle={() => toggleSection("company")}
                  >
                    <div className="grid grid-cols-2 gap-1.5">
                      {COMPANY_LINKS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={onClose}
                          className="px-3 py-2.5 rounded-xl bg-surface-neutral/70 hover:bg-surface-mist text-xs font-medium text-ink-900 transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </MobileNavSection>
                </nav>
              )}
            </div>

            {/* Pinned Bottom Action & Contact Strip */}
            <div className="px-5 py-4 border-t border-slate-200 bg-surface-neutral/70 space-y-2.5 shrink-0">
              <Link
                to="/request-demo"
                onClick={onClose}
                className="flex w-full py-3 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white items-center justify-center gap-2 font-medium text-sm transition-colors"
              >
                Schedule a Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/deal-room"
                  onClick={onClose}
                  className="block py-2.5 rounded-full bg-[#111317] hover:bg-ink-900 text-white text-center font-medium text-xs transition-colors"
                >
                  Deal Room
                </Link>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="block py-2.5 rounded-full bg-white border border-slate-200 hover:border-ink-900 text-ink-900 text-center font-medium text-xs transition-colors"
                >
                  Contact
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-1 text-[11px] text-ink-500">
                <a
                  href="mailto:info@macklemoresolutions.com"
                  className="inline-flex items-center gap-1 hover:text-brand-crimson transition-colors"
                >
                  <Mail className="w-3 h-3" />
                  Email
                </a>
                <a
                  href="tel:+19016082508"
                  className="inline-flex items-center gap-1 hover:text-brand-crimson transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  +1 (901) 608-2508
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
