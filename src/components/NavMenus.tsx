import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, ChevronDown, Search } from "lucide-react";
import { useState, useEffect, useRef, useMemo, ReactNode } from "react";
import { cn } from "@/src/lib/utils";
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
    <div className="relative p-7 sm:p-9">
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

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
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

const MobileNavSection = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 py-2 last:border-0">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between text-[15px] text-ink-900 font-medium py-2.5"
      >
        {title}
        <ChevronDown
          className={cn(
            "w-4 h-4 text-slate-400 transition-transform duration-200",
            isOpen ? "rotate-180 text-brand-crimson" : ""
          )}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="pt-1 pb-4 pl-2 space-y-2.5">{children}</div>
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

export function MobileNavDrawer({
  open,
  onClose,
  topClass = "top-[68px]",
}: MobileNavDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 bg-white px-6 py-6 pb-20 lg:hidden overflow-y-auto border-t border-slate-100",
            topClass
          )}
        >
          {topClass === "top-0" && (
            <div className="flex items-center justify-between pb-4 mb-2 border-b border-slate-100">
              <span className="text-sm font-medium text-ink-900">Menu</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-full bg-surface-neutral text-ink-900 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          <div className="flex flex-col">
            <MobileNavSection title="Products">
              <Link
                to="/products"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-crimson mb-2"
              >
                View all 12 products <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {PRODUCT_CATEGORIES.map((category) => (
                <div key={category} className="space-y-1.5 pt-2">
                  <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500">
                    {category}
                  </div>
                  <ul className="space-y-2 pl-1">
                    {getProductsByCategory(category).map((product) => (
                      <li key={product.slug}>
                        <Link
                          to={`/products/${product.slug}`}
                          onClick={onClose}
                          className="text-[15px] font-normal text-ink-900 hover:text-brand-crimson block"
                        >
                          {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </MobileNavSection>

            <MobileNavSection title="Solutions">
              <ul className="space-y-2.5">
                {SOLUTIONS_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="text-[15px] font-normal text-ink-900 hover:text-brand-crimson block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </MobileNavSection>

            <div className="border-b border-slate-100 py-4">
              <Link
                to="/industries"
                onClick={onClose}
                className="text-[15px] text-ink-900 font-medium block"
              >
                Industries
              </Link>
            </div>

            <MobileNavSection title="Insights and Resources">
              <ul className="space-y-2.5">
                {INSIGHTS_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="text-[15px] font-normal text-ink-900 hover:text-brand-crimson block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </MobileNavSection>

            <MobileNavSection title="Company">
              <ul className="space-y-2.5">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="text-[15px] font-normal text-ink-900 hover:text-brand-crimson block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </MobileNavSection>
          </div>

          <div className="mt-8 space-y-2.5">
            <Link
              to="/request-demo"
              onClick={onClose}
              className="flex w-full py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white items-center justify-center gap-2 font-medium text-sm"
            >
              Schedule a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/deal-room"
                onClick={onClose}
                className="block py-3 rounded-full bg-[#3C3C3C] text-white text-center font-medium text-sm"
              >
                Deal Room
              </Link>
              <Link
                to="/contact"
                onClick={onClose}
                className="block py-3 rounded-full bg-surface-neutral text-ink-900 text-center font-medium text-sm"
              >
                Contact
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
