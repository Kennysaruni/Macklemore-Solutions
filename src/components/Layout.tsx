import { Link, Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ArrowUp,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Search,
  ArrowRight,
  Globe,
} from "lucide-react";
import { useState, useEffect, useRef, ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import macklemoreLogo from "@/src/assets/macklemorelogo.png";
import { PRODUCT_CATEGORIES } from "@/src/data/products";
import { SOLUTIONS_CATALOG } from "@/src/data/solutions";
import { INDUSTRIES_CATALOG } from "@/src/data/industries";
import { useProducts } from "@/src/context/DataContext";
import ProductLogo from "./ProductLogo";
import SearchModal from "./SearchModal";

type ActiveMenu = "products" | "solutions" | "industries" | "resources" | "company" | null;

const MobileNavSection = ({ title, children }: { title: string; children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 py-2 last:border-0">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between text-[16px] text-navy-800 font-semibold py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-lg"
      >
        {title}
        <ChevronDown
          className={cn(
            "w-5 h-5 text-slate-400 transition-transform duration-200",
            isOpen ? "rotate-180" : ""
          )}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-2 pb-4 pl-2 space-y-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const navContainerRef = useRef<HTMLElement>(null);
  const location = useLocation();

  const { visibleProducts } = useProducts();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveMenu(null);

    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 96;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setActiveMenu(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const openMenu = (menu: ActiveMenu) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMenu(menu);
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const toggleMenu = (menu: Exclude<ActiveMenu, null>) => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  const hideFloatingScrollTop =
    location.pathname === "/privacy-policy" || location.pathname === "/request-demo";

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-white focus:text-brand-blue focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg focus:border focus:border-slate-200 focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Slim Desktop Utility Strip */}
      <div className="hidden lg:block bg-navy-800 text-slate-300 border-b border-white/10 text-xs">
        <div className="max-w-[1440px] mx-auto px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>Enterprise Delivery Across USA, Canada &amp; Nigeria</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-white transition-colors">
              Client Support
            </Link>
            <Link to="/partners" className="hover:text-white transition-colors">
              Partners
            </Link>
            <Link to="/deal-room" className="hover:text-white transition-colors">
              Deal Room
            </Link>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded px-1.5 py-0.5"
              aria-label="Search site"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
              <kbd className="ml-1 px-1 py-0.5 text-[10px] rounded bg-white/10 text-slate-300 font-mono">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header
        ref={navContainerRef}
        className={cn(
          "sticky top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-shadow duration-200",
          isScrolled ? "shadow-sm" : ""
        )}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4 relative">
          {/* Approved Macklemore Logo (Unchanged) */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-lg"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <img src={macklemoreLogo} alt="Macklemore Solutions Logo" className="h-9 md:h-10" />
          </Link>

          {/* Compact Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary navigation">
            {/* Products Mega-Menu Trigger */}
            <div
              className="py-5"
              onMouseEnter={() => openMenu("products")}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => toggleMenu("products")}
                aria-expanded={activeMenu === "products"}
                aria-haspopup="true"
                className={cn(
                  "text-[15px] font-medium flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-md px-1.5 py-1",
                  activeMenu === "products" || location.pathname.startsWith("/products")
                    ? "text-brand-blue"
                    : "text-slate-700 hover:text-navy-800"
                )}
              >
                Products
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-slate-400 transition-transform duration-200",
                    activeMenu === "products" ? "rotate-180 text-brand-blue" : ""
                  )}
                />
              </button>
            </div>

            {/* Solutions Mega-Menu Trigger */}
            <div
              className="py-5"
              onMouseEnter={() => openMenu("solutions")}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => toggleMenu("solutions")}
                aria-expanded={activeMenu === "solutions"}
                aria-haspopup="true"
                className={cn(
                  "text-[15px] font-medium flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-md px-1.5 py-1",
                  activeMenu === "solutions" || location.pathname.startsWith("/solutions")
                    ? "text-brand-blue"
                    : "text-slate-700 hover:text-navy-800"
                )}
              >
                Solutions
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-slate-400 transition-transform duration-200",
                    activeMenu === "solutions" ? "rotate-180 text-brand-blue" : ""
                  )}
                />
              </button>
            </div>

            {/* Industries Mega-Menu Trigger */}
            <div
              className="py-5"
              onMouseEnter={() => openMenu("industries")}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => toggleMenu("industries")}
                aria-expanded={activeMenu === "industries"}
                aria-haspopup="true"
                className={cn(
                  "text-[15px] font-medium flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-md px-1.5 py-1",
                  activeMenu === "industries" || location.pathname.startsWith("/industries")
                    ? "text-brand-blue"
                    : "text-slate-700 hover:text-navy-800"
                )}
              >
                Industries
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-slate-400 transition-transform duration-200",
                    activeMenu === "industries" ? "rotate-180 text-brand-blue" : ""
                  )}
                />
              </button>
            </div>

            {/* Resources Dropdown Trigger */}
            <div
              className="relative py-5"
              onMouseEnter={() => openMenu("resources")}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => toggleMenu("resources")}
                aria-expanded={activeMenu === "resources"}
                aria-haspopup="true"
                className={cn(
                  "text-[15px] font-medium flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-md px-1.5 py-1",
                  activeMenu === "resources" ||
                    ["/resources", "/case-studies", "/blog", "/eguides", "/playbooks"].some((p) =>
                      location.pathname.startsWith(p)
                    )
                    ? "text-brand-blue"
                    : "text-slate-700 hover:text-navy-800"
                )}
              >
                Resources
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-slate-400 transition-transform duration-200",
                    activeMenu === "resources" ? "rotate-180 text-brand-blue" : ""
                  )}
                />
              </button>

              {activeMenu === "resources" && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[250px] bg-white rounded-2xl shadow-xl border border-slate-200/80 p-2.5 z-50">
                  <Link
                    to="/resources"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-navy-800 font-semibold hover:text-brand-blue hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    Resources Hub
                  </Link>
                  <Link
                    to="/case-studies"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    Case Studies
                  </Link>
                  <Link
                    to="/blog"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    Insights &amp; Articles
                  </Link>
                  <Link
                    to="/playbooks"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    AI Playbooks
                  </Link>
                  <Link
                    to="/eguides"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    eGuides &amp; Brochures
                  </Link>
                </div>
              )}
            </div>

            {/* Company Dropdown Trigger */}
            <div
              className="relative py-5"
              onMouseEnter={() => openMenu("company")}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => toggleMenu("company")}
                aria-expanded={activeMenu === "company"}
                aria-haspopup="true"
                className={cn(
                  "text-[15px] font-medium flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-md px-1.5 py-1",
                  activeMenu === "company" ||
                    ["/about", "/advantage", "/careers", "/partners", "/contact"].some((p) =>
                      location.pathname.startsWith(p)
                    )
                    ? "text-brand-blue"
                    : "text-slate-700 hover:text-navy-800"
                )}
              >
                Company
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-slate-400 transition-transform duration-200",
                    activeMenu === "company" ? "rotate-180 text-brand-blue" : ""
                  )}
                />
              </button>

              {activeMenu === "company" && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[250px] bg-white rounded-2xl shadow-xl border border-slate-200/80 p-2.5 z-50">
                  <Link
                    to="/about"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    About Macklemore
                  </Link>
                  <Link
                    to="/about#team"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    Leadership Team
                  </Link>
                  <Link
                    to="/advantage"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    Why Macklemore
                  </Link>
                  <Link
                    to="/partners"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    Partnerships
                  </Link>
                  <Link
                    to="/careers"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    Careers
                  </Link>
                  <Link
                    to="/careers/positions"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    Open Positions
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setActiveMenu(null)}
                    className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-blue hover:bg-slate-50 rounded-lg font-medium transition-colors"
                  >
                    Contact &amp; Offices
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-navy-800 hover:bg-slate-100 transition-colors"
              aria-label="Search site"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/request-demo"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-sm font-semibold text-white transition-colors shadow-xs shadow-brand-blue/20 whitespace-nowrap"
            >
              Schedule a Demo
            </Link>

            <button
              type="button"
              className="lg:hidden text-navy-800 hover:text-brand-blue flex items-center p-2 -mr-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? (
                <X strokeWidth={1.75} className="w-6 h-6" />
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="8" x2="21" y2="8" />
                  <line x1="3" y1="16" x2="21" y2="16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Full-Width Desktop Mega-Menus (Products, Solutions, Industries) */}
        <AnimatePresence>
          {activeMenu === "products" && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              onMouseEnter={() => openMenu("products")}
              onMouseLeave={scheduleCloseMenu}
              className="hidden lg:block absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-2xl z-40"
            >
              <div className="max-w-[1440px] mx-auto px-6 py-7">
                <div className="grid grid-cols-3 gap-8">
                  {PRODUCT_CATEGORIES.map((cat) => {
                    const catProducts = visibleProducts.filter((p) => p.category === cat.id);
                    return (
                      <div key={cat.id}>
                        <div className="pb-2.5 mb-3 border-b border-slate-100">
                          <h3 className="text-xs font-display font-bold uppercase tracking-wider text-navy-800">
                            {cat.label}
                          </h3>
                        </div>
                        <div className="space-y-1.5">
                          {catProducts.map((product) => (
                            <Link
                              key={product.slug}
                              to={`/products/${product.slug}`}
                              onClick={() => setActiveMenu(null)}
                              className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                            >
                              <ProductLogo
                                slug={product.slug}
                                name={product.name}
                                customLogoUrl={product.customLogoUrl}
                                size="sm"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-navy-800 group-hover:text-brand-blue transition-colors">
                                    {product.name}
                                  </span>
                                  {product.availability === "partner-delivered" && (
                                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                                      Partner
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                  {product.shortDescription}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <p className="text-xs text-slate-500">
                    Proprietary platforms, partner-delivered capabilities, and configurable enterprise suites.
                  </p>
                  <div className="flex items-center gap-5">
                    <Link
                      to="/products"
                      onClick={() => setActiveMenu(null)}
                      className="text-xs font-semibold text-navy-800 hover:text-brand-blue inline-flex items-center gap-1"
                    >
                      Explore All {visibleProducts.length} Products <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/request-demo"
                      onClick={() => setActiveMenu(null)}
                      className="text-xs font-semibold text-brand-blue hover:underline inline-flex items-center gap-1"
                    >
                      Schedule a Demo <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeMenu === "solutions" && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              onMouseEnter={() => openMenu("solutions")}
              onMouseLeave={scheduleCloseMenu}
              className="hidden lg:block absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-2xl z-40"
            >
              <div className="max-w-[1440px] mx-auto px-6 py-7">
                <div className="grid grid-cols-3 gap-6">
                  <div className="col-span-2 grid grid-cols-2 gap-3">
                    {SOLUTIONS_CATALOG.map((sol) => (
                      <Link
                        key={sol.slug}
                        to={sol.existingRoute || `/solutions/${sol.slug}`}
                        onClick={() => setActiveMenu(null)}
                        className="p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/80 transition-colors group"
                      >
                        <div className="text-sm font-semibold text-navy-800 group-hover:text-brand-blue transition-colors">
                          {sol.title}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                          {sol.shortDescription}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-blue">
                        Delivery Framework
                      </span>
                      <h3 className="text-lg font-display font-bold text-navy-800 mt-1 mb-2">
                        Advisory to Managed Operations
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">
                        We pair structured consulting and systems integration with ongoing managed technology support and workforce AI training.
                      </p>
                      <Link
                        to="/solutions/ai-education"
                        onClick={() => setActiveMenu(null)}
                        className="text-xs font-semibold text-navy-800 hover:text-brand-blue inline-flex items-center gap-1"
                      >
                        AI Education &amp; Workforce Programs <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <Link
                      to="/solutions"
                      onClick={() => setActiveMenu(null)}
                      className="mt-5 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-navy-800 text-white text-xs font-semibold hover:bg-navy-700 transition-colors"
                    >
                      View All Solutions
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeMenu === "industries" && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              onMouseEnter={() => openMenu("industries")}
              onMouseLeave={scheduleCloseMenu}
              className="hidden lg:block absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-2xl z-40"
            >
              <div className="max-w-[1440px] mx-auto px-6 py-7">
                <div className="grid grid-cols-5 gap-3">
                  {INDUSTRIES_CATALOG.map((ind) => (
                    <Link
                      key={ind.slug}
                      to={`/industries/${ind.slug}`}
                      onClick={() => setActiveMenu(null)}
                      className="p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/80 transition-colors group"
                    >
                      <div className="text-sm font-semibold text-navy-800 group-hover:text-brand-blue transition-colors">
                        {ind.name}
                      </div>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {ind.shortDescription}
                      </p>
                    </Link>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Tailored operational systems mapped to sector regulatory and operational constraints.
                  </span>
                  <Link
                    to="/industries"
                    onClick={() => setActiveMenu(null)}
                    className="text-xs font-semibold text-navy-800 hover:text-brand-blue inline-flex items-center gap-1"
                  >
                    Explore Industries Overview <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-white px-5 pt-4 pb-24 lg:hidden overflow-y-auto border-t border-slate-100"
          >
            <div className="mb-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-500"
              >
                <Search className="w-4 h-4" />
                <span>Search products, solutions, industries...</span>
              </button>
            </div>

            <div className="flex flex-col">
              <MobileNavSection title="Products">
                <Link
                  to="/products"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-brand-blue py-1"
                >
                  Explore All {visibleProducts.length} Products →
                </Link>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="pt-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      {cat.label}
                    </div>
                    <div className="space-y-1.5">
                      {visibleProducts
                        .filter((p) => p.category === cat.id)
                        .map((p) => (
                          <Link
                            key={p.slug}
                            to={`/products/${p.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-2.5 py-1 text-sm font-medium text-slate-700 hover:text-brand-blue"
                          >
                            <ProductLogo slug={p.slug} customLogoUrl={p.customLogoUrl} size="sm" />
                            <span>{p.name}</span>
                          </Link>
                        ))}
                    </div>
                  </div>
                ))}
              </MobileNavSection>

              <MobileNavSection title="Solutions">
                <Link
                  to="/solutions"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-brand-blue py-1"
                >
                  All Solutions Overview →
                </Link>
                {SOLUTIONS_CATALOG.map((sol) => (
                  <Link
                    key={sol.slug}
                    to={sol.existingRoute || `/solutions/${sol.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  >
                    {sol.title}
                  </Link>
                ))}
                <Link
                  to="/solutions/ai-education"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                >
                  AI Education
                </Link>
              </MobileNavSection>

              <MobileNavSection title="Industries">
                <Link
                  to="/industries"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-brand-blue py-1"
                >
                  Industries Overview →
                </Link>
                {INDUSTRIES_CATALOG.map((ind) => (
                  <Link
                    key={ind.slug}
                    to={`/industries/${ind.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  >
                    {ind.name}
                  </Link>
                ))}
              </MobileNavSection>

              <MobileNavSection title="Resources">
                <Link
                  to="/resources"
                  className="block text-[15px] font-medium text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Resources Hub
                </Link>
                <Link
                  to="/case-studies"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Case Studies
                </Link>
                <Link
                  to="/blog"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Insights &amp; Blog
                </Link>
                <Link
                  to="/playbooks"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  AI Playbooks
                </Link>
                <Link
                  to="/eguides"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  eGuides &amp; Brochures
                </Link>
              </MobileNavSection>

              <MobileNavSection title="Company">
                <Link
                  to="/about"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  to="/advantage"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Why Macklemore
                </Link>
                <Link
                  to="/partners"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Partnerships
                </Link>
                <Link
                  to="/deal-room"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Deal Room
                </Link>
                <Link
                  to="/careers"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Careers
                </Link>
                <Link
                  to="/careers/positions"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Open Positions
                </Link>
                <Link
                  to="/contact"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
                <Link
                  to="/privacy-policy"
                  className="block text-[15px] font-medium text-slate-600 hover:text-brand-blue py-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Privacy Policy
                </Link>
              </MobileNavSection>
            </div>

            <div className="mt-8 w-full">
              <Link
                to="/request-demo"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-3.5 rounded-xl bg-brand-blue text-white text-center font-semibold shadow-sm hover:bg-brand-blue-hover"
              >
                Schedule a Demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main id="main-content" className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex-1 flex flex-col"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Restrained Enterprise Footer */}
      <footer className="mt-auto bg-slate-50 border-t border-slate-200">
        {!hideFloatingScrollTop && (
          <div className="border-b border-slate-200 bg-white">
            <div className="max-w-[1440px] mx-auto px-6 py-10 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-1.5">
                  Next Step
                </span>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800">
                  Ready to modernize your enterprise operations?
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Speak with our delivery team or book a product demonstration tailored to your workflows.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/request-demo"
                  className="px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-colors shadow-xs shadow-brand-blue/20"
                >
                  Schedule a Demo
                </Link>
                <Link
                  to="/products"
                  className="px-5 py-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-navy-800 font-semibold text-sm transition-colors"
                >
                  Explore Products
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-[1440px] mx-auto px-6 pt-14 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-14">
            {/* Brand & Regional Contacts Column */}
            <div className="col-span-1 md:col-span-2 space-y-4">
              <div className="flex justify-between items-center">
                <Link
                  to="/"
                  className="flex items-start"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                  <img src={macklemoreLogo} alt="Macklemore Solutions Logo" className="h-10" />
                </Link>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed pr-4">
                Enterprise technology products, implementation, and managed intelligent systems designed for institutional scale.
              </p>

              <div className="pt-3 space-y-3 text-xs text-slate-600 border-t border-slate-200/80">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <div className="space-y-1.5 leading-relaxed">
                    <div>
                      <span className="font-semibold text-slate-800">USA:</span> 3912 Claybrook Dr, Wesley Chapel, FL 33544, United States
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800">Canada:</span> 102 Bradstone Square, Scarborough, ON, Canada
                    </div>
                    <div>
                      <span className="font-semibold text-slate-800">Nigeria:</span> Horizon II Estate, Meadow Hallway, Ikate, Lagos, Nigeria{" "}
                      <span className="text-slate-500 font-normal">(Office by appointment only)</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <div className="flex flex-wrap sm:items-center gap-1 sm:gap-2.5">
                    <a
                      href="tel:+19016082508"
                      className="hover:text-brand-blue transition-colors whitespace-nowrap"
                    >
                      +1 (901) 608-2508 <span className="text-slate-400 font-medium">(US)</span>
                    </a>
                    <span className="hidden sm:inline text-slate-300">|</span>
                    <a
                      href="tel:+14374316340"
                      className="hover:text-brand-blue transition-colors whitespace-nowrap"
                    >
                      +1 (437) 431-6340 <span className="text-slate-400 font-medium">(CA)</span>
                    </a>
                    <span className="hidden sm:inline text-slate-300">|</span>
                    <a
                      href="tel:+2348162698778"
                      className="hover:text-brand-blue transition-colors whitespace-nowrap"
                    >
                      +234 816 269 8778 <span className="text-slate-400 font-medium">(NG)</span>
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-brand-blue shrink-0" />
                  <a
                    href="mailto:info@macklemoresolutions.com"
                    className="hover:text-brand-blue transition-colors"
                  >
                    info@macklemoresolutions.com
                  </a>
                </div>
              </div>
            </div>

            {/* Products Column */}
            <div className="col-span-1">
              <h4 className="font-display font-semibold text-navy-800 mb-5 text-[15px]">Products</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/products" className="text-slate-800 font-medium hover:text-brand-blue transition-colors">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link to="/products/boardintel" className="text-slate-600 hover:text-brand-blue transition-colors">
                    BoardIntel
                  </Link>
                </li>
                <li>
                  <Link to="/products/construct360" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Construct360
                  </Link>
                </li>
                <li>
                  <Link to="/products/fleetiq" className="text-slate-600 hover:text-brand-blue transition-colors">
                    FleetIQ
                  </Link>
                </li>
                <li>
                  <Link to="/products/flowai" className="text-slate-600 hover:text-brand-blue transition-colors">
                    FlowAI
                  </Link>
                </li>
                <li>
                  <Link to="/products/web360" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Web360
                  </Link>
                </li>
                <li>
                  <Link to="/products/secure360" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Secure360
                  </Link>
                </li>
              </ul>
            </div>

            {/* Solutions & Industries Column */}
            <div className="col-span-1">
              <h4 className="font-display font-semibold text-navy-800 mb-5 text-[15px]">
                Solutions &amp; Sectors
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/solutions" className="text-slate-800 font-medium hover:text-brand-blue transition-colors">
                    All Solutions
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/automation" className="text-slate-600 hover:text-brand-blue transition-colors">
                    AI &amp; Automation
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/security" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Cybersecurity &amp; Privacy
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/cloud-infrastructure" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Cloud &amp; Infrastructure
                  </Link>
                </li>
                <li>
                  <Link to="/solutions/ai-education" className="text-slate-600 hover:text-brand-blue transition-colors">
                    AI Education
                  </Link>
                </li>
                <li>
                  <Link to="/industries" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Industries Overview
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources Column */}
            <div className="col-span-1">
              <h4 className="font-display font-semibold text-navy-800 mb-5 text-[15px]">Resources</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/resources" className="text-slate-800 font-medium hover:text-brand-blue transition-colors">
                    Resources Hub
                  </Link>
                </li>
                <li>
                  <Link to="/case-studies" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Insights &amp; Blog
                  </Link>
                </li>
                <li>
                  <Link to="/playbooks" className="text-slate-600 hover:text-brand-blue transition-colors">
                    AI Playbooks
                  </Link>
                </li>
                <li>
                  <Link to="/eguides" className="text-slate-600 hover:text-brand-blue transition-colors">
                    eGuides &amp; Brochures
                  </Link>
                </li>
                <li>
                  <Link to="/request-demo" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Schedule a Demo
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="col-span-1">
              <h4 className="font-display font-semibold text-navy-800 mb-5 text-[15px]">Company</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/about" className="text-slate-600 hover:text-brand-blue transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/advantage" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Why Macklemore
                  </Link>
                </li>
                <li>
                  <Link to="/partners" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Partnerships
                  </Link>
                </li>
                <li>
                  <Link to="/deal-room" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Deal Room
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/careers/positions" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Open Positions
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-slate-600 hover:text-brand-blue transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center text-[13px] font-medium text-slate-500 w-full pt-8 border-t border-slate-200 gap-4">
            <div>© {new Date().getFullYear()} Macklemore Solutions. All rights reserved.</div>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="hover:text-navy-800 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/contact" className="hover:text-navy-800 transition-colors">
                Client Support
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to top button (suppressed on Privacy Policy & Request Demo) */}
      <AnimatePresence>
        {isScrolled && !hideFloatingScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 bg-navy-800 text-white p-3 rounded-full shadow-lg hover:bg-brand-blue transition-colors flex items-center justify-center md:hidden"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
