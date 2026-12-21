import { Link, Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUp, ArrowRight, Search } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/src/lib/utils";
import macklemoreLogo from "@/src/assets/macklemorelogo.png";
import {
  type MenuKey,
  EASE_OUT,
  NavDropdownPanel,
  MobileNavDrawer,
} from "./NavMenus";

export default function Layout() {
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const topHeaderRef = useRef<HTMLElement>(null);
  const stickyHeaderRef = useRef<HTMLElement>(null);
  const location = useLocation();

  const isScrolled = scrollY > 300;
  const showStickyNav = scrollY > 420;

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveMenu(null);
    setSearchQuery("");

    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 110;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    setActiveMenu(null);
  }, [showStickyNav]);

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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const inTop = topHeaderRef.current?.contains(target) ?? false;
      const inSticky = stickyHeaderRef.current?.contains(target) ?? false;
      if (!inTop && !inSticky) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const toggleMenu = (key: MenuKey) => {
    setActiveMenu((prev) => (prev === key ? null : key));
  };

  const isProductsActive =
    activeMenu === "products" || location.pathname.startsWith("/products");
  const isSolutionsActive =
    activeMenu === "solutions" || location.pathname.startsWith("/solutions");
  const isIndustriesActive = location.pathname.startsWith("/industries");
  const isInsightsActive =
    activeMenu === "insights" ||
    location.pathname.startsWith("/resources") ||
    location.pathname.startsWith("/case-studies") ||
    location.pathname.startsWith("/blog") ||
    location.pathname.startsWith("/eguides") ||
    location.pathname.startsWith("/playbooks");
  const isCompanyActive =
    activeMenu === "company" ||
    location.pathname.startsWith("/about") ||
    location.pathname.startsWith("/advantage") ||
    location.pathname.startsWith("/partners") ||
    location.pathname.startsWith("/careers") ||
    location.pathname.startsWith("/deal-room") ||
    location.pathname.startsWith("/contact");

  const activeUnderlineKey =
    activeMenu && activeMenu !== "search"
      ? activeMenu
      : isProductsActive
        ? "products"
        : isSolutionsActive
          ? "solutions"
          : isIndustriesActive
            ? "industries"
            : isInsightsActive
              ? "insights"
              : isCompanyActive
                ? "company"
                : null;

  const stickyNavLinkClass = (isActive: boolean) =>
    cn(
      "relative py-2 text-[14px] font-medium transition-colors whitespace-nowrap cursor-pointer",
      isActive
        ? "text-brand-crimson"
        : "text-[#3C3C3C] hover:text-brand-crimson"
    );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-brand-crimson focus:px-4 focus:py-2 focus:rounded-full focus:border focus:border-slate-200 focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Unified Sculpted Top Border + Dark Center Notch Header (ALL Pages) */}
      <header
        ref={topHeaderRef}
        onMouseLeave={() => {
          if (activeMenu !== "search") setActiveMenu(null);
        }}
        className="relative w-full bg-white z-50 print:hidden"
      >
        {/* Sleek Full-Width Dark Top Border flowing seamlessly into the notch */}
        <div aria-hidden="true" className="w-full h-2.5 bg-[#111317]" />

        {/* Sculpted Dark Center Notch — z-50 & pointer-events-auto so never blocked */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="hidden lg:flex items-start absolute top-[8px] left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
        >
          <svg
            aria-hidden="true"
            shapeRendering="geometricPrecision"
            className="w-[22px] h-[22px] text-[#111317] shrink-0 -mr-[2px]"
            viewBox="0 0 22 22"
            fill="currentColor"
          >
            <path d="M0 0h22v22h-2A20 20 0 0 0 0 2Z" />
          </svg>

          <nav
            aria-label="Primary navigation"
            className="relative z-10 bg-[#111317] h-[56px] pt-[2px] px-8 xl:px-10 rounded-b-[26px] flex items-center gap-6 xl:gap-8"
          >
            {(
              [
                { key: "products", label: "Products" },
                { key: "solutions", label: "Solutions" },
              ] as const
            ).map((item) => {
              const isHighlighted = activeUnderlineKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={activeMenu === item.key}
                  onMouseEnter={() => setActiveMenu(item.key)}
                  onClick={() => toggleMenu(item.key)}
                  className={cn(
                    "relative py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer",
                    isHighlighted
                      ? "text-white"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  {item.label}
                  {isHighlighted && (
                    <motion.span
                      layoutId="notchNavUnderline"
                      transition={{ duration: 0.22, ease: EASE_OUT }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-brand-crimson"
                    />
                  )}
                </button>
              );
            })}

            <Link
              to="/industries"
              onMouseEnter={() => {
                if (activeMenu !== "search") setActiveMenu(null);
              }}
              className={cn(
                "relative py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer",
                activeUnderlineKey === "industries"
                  ? "text-white"
                  : "text-slate-300 hover:text-white"
              )}
            >
              Industries
              {activeUnderlineKey === "industries" && (
                <motion.span
                  layoutId="notchNavUnderline"
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-brand-crimson"
                />
              )}
            </Link>

            {(
              [
                { key: "insights", label: "Insights" },
                { key: "company", label: "Company" },
              ] as const
            ).map((item) => {
              const isHighlighted = activeUnderlineKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={activeMenu === item.key}
                  onMouseEnter={() => setActiveMenu(item.key)}
                  onClick={() => toggleMenu(item.key)}
                  className={cn(
                    "relative py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer",
                    isHighlighted
                      ? "text-white"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  {item.label}
                  {isHighlighted && (
                    <motion.span
                      layoutId="notchNavUnderline"
                      transition={{ duration: 0.22, ease: EASE_OUT }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-brand-crimson"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <svg
            aria-hidden="true"
            shapeRendering="geometricPrecision"
            className="w-[22px] h-[22px] text-[#111317] shrink-0 -ml-[2px]"
            viewBox="0 0 22 22"
            fill="currentColor"
          >
            <path d="M22 0H0v22h2A20 20 0 0 1 22 2Z" />
          </svg>
        </motion.div>

        {/* Wide Top Bar Row — pointer-events-none on row so transparent center never blocks notch */}
        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="relative flex items-center justify-between py-3.5 lg:pt-5 lg:pb-6 min-h-[70px] lg:min-h-[84px] z-40 pointer-events-none">
            {/* Left: Brand Logo */}
            <Link
              to="/"
              className="flex items-center shrink-0 pointer-events-auto"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <img
                src={macklemoreLogo}
                alt="Macklemore Solutions"
                className="h-11 sm:h-12 lg:h-16 w-auto"
              />
            </Link>

            {/* Right: Warm Rounded CTA Buttons (Desktop) */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0 pointer-events-auto">
              <button
                type="button"
                onClick={() => toggleMenu("search")}
                aria-label="Search products"
                aria-expanded={activeMenu === "search"}
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer",
                  activeMenu === "search"
                    ? "bg-ink-900 text-white"
                    : "bg-surface-neutral hover:bg-surface-mist text-ink-900"
                )}
              >
                <Search className="w-4 h-4 stroke-[1.75]" />
              </button>
              <Link
                to="/contact"
                className="hidden xl:inline-flex items-center h-10 px-5 rounded-full bg-surface-neutral hover:bg-surface-mist text-ink-900 text-[13px] font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
              >
                Contact
              </Link>
              <Link
                to="/request-demo"
                className="inline-flex items-center gap-1.5 h-10 px-6 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-[13px] font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
              >
                Schedule a Demo
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2 pointer-events-auto">
              <Link
                to="/request-demo"
                className="inline-flex items-center h-9 px-4 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-xs font-medium transition-colors whitespace-nowrap"
              >
                Demo
              </Link>
              <button
                type="button"
                onClick={() => toggleMenu("search")}
                aria-label="Search products"
                className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer",
                  activeMenu === "search"
                    ? "bg-ink-900 text-white"
                    : "bg-surface-neutral hover:bg-surface-mist text-ink-900"
                )}
              >
                <Search className="w-4 h-4 stroke-[1.75]" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-label={
                  mobileMenuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                className="h-9 px-3.5 rounded-full bg-[#111317] hover:bg-brand-crimson text-white inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <>
                    <X className="w-3.5 h-3.5" />
                    <span>Close</span>
                  </>
                ) : (
                  <>
                    <Menu className="w-3.5 h-3.5" />
                    <span>Menu</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Unclipped Mega-Menu / Search Overlay */}
          <AnimatePresence>
            {activeMenu && !showStickyNav && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  onClick={() => setActiveMenu(null)}
                  className="fixed inset-0 bg-midnight/20 z-30"
                />
                <motion.div
                  key={activeMenu === "search" ? "top-search-panel" : "top-nav-panel"}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="absolute top-[72px] lg:top-[86px] inset-x-3 sm:inset-x-6 lg:inset-x-10 z-50 rounded-[24px] bg-white border border-slate-200 shadow-[0_30px_70px_-20px_rgba(10,17,40,0.22)] overflow-hidden"
                >
                  <NavDropdownPanel
                    activeMenu={activeMenu}
                    onClose={() => setActiveMenu(null)}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                  />
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Scroll-Triggered Compact Sticky Header (Consistent Across ALL Pages) */}
      <AnimatePresence>
        {showStickyNav && (
          <motion.header
            ref={stickyHeaderRef}
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            onMouseLeave={() => {
              if (activeMenu !== "search") setActiveMenu(null);
            }}
            className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_8px_28px_-18px_rgba(10,17,40,0.16)] print:hidden"
          >
            <div className="max-w-[1180px] mx-auto px-5 sm:px-6 h-[68px] flex items-center justify-between gap-6">
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center shrink-0"
              >
                <img
                  src={macklemoreLogo}
                  alt="Macklemore Solutions"
                  className="h-9 w-auto"
                />
              </Link>

              <nav
                aria-label="Sticky navigation"
                className="hidden lg:flex items-center gap-8"
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveMenu("products")}
                  onClick={() => toggleMenu("products")}
                  className={stickyNavLinkClass(activeUnderlineKey === "products")}
                >
                  Products
                </button>
                <button
                  type="button"
                  onMouseEnter={() => setActiveMenu("solutions")}
                  onClick={() => toggleMenu("solutions")}
                  className={stickyNavLinkClass(activeUnderlineKey === "solutions")}
                >
                  Solutions
                </button>
                <Link
                  to="/industries"
                  onMouseEnter={() => setActiveMenu(null)}
                  className={stickyNavLinkClass(activeUnderlineKey === "industries")}
                >
                  Industries
                </Link>
                <button
                  type="button"
                  onMouseEnter={() => setActiveMenu("insights")}
                  onClick={() => toggleMenu("insights")}
                  className={stickyNavLinkClass(activeUnderlineKey === "insights")}
                >
                  Insights
                </button>
                <button
                  type="button"
                  onMouseEnter={() => setActiveMenu("company")}
                  onClick={() => toggleMenu("company")}
                  className={stickyNavLinkClass(activeUnderlineKey === "company")}
                >
                  Company
                </button>
              </nav>

              <div className="hidden lg:flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleMenu("search")}
                  aria-label="Search products"
                  className="w-10 h-10 rounded-full bg-surface-neutral hover:bg-surface-mist text-ink-900 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4 stroke-[1.75]" />
                </button>
                <Link
                  to="/request-demo"
                  className="h-10 px-5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  Schedule a Demo
                </Link>
              </div>

              <div className="flex lg:hidden items-center gap-2 shrink-0">
                <Link
                  to="/request-demo"
                  className="hidden sm:inline-flex items-center h-9 px-4 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-xs font-medium whitespace-nowrap"
                >
                  Demo
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open search and menu"
                  className="w-9 h-9 rounded-full bg-surface-neutral hover:bg-surface-mist text-ink-900 flex items-center justify-center cursor-pointer"
                >
                  <Search className="w-4 h-4 stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  className="h-9 px-3.5 rounded-full bg-[#111317] hover:bg-brand-crimson text-white inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-expanded={mobileMenuOpen}
                  aria-label={
                    mobileMenuOpen
                      ? "Close navigation menu"
                      : "Open navigation menu"
                  }
                >
                  {mobileMenuOpen ? (
                    <>
                      <X className="w-3.5 h-3.5" />
                      <span>Close</span>
                    </>
                  ) : (
                    <>
                      <Menu className="w-3.5 h-3.5" />
                      <span>Menu</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {activeMenu && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    onClick={() => setActiveMenu(null)}
                    className="hidden lg:block absolute top-full left-0 w-full h-screen bg-midnight/25 z-30"
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="hidden lg:block absolute top-full left-0 w-full bg-white border-t border-slate-100 border-b border-b-slate-200 z-40"
                  >
                    <div className="max-w-[1180px] mx-auto px-5 sm:px-6">
                      <NavDropdownPanel
                        activeMenu={activeMenu}
                        onClose={() => setActiveMenu(null)}
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                      />
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Single Unified Mobile Slide-Over Menu Drawer */}
      <MobileNavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Main Content */}
      <main id="main-content" className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 0.992 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.996 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="flex-1 flex flex-col"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Element Fleet-Style Clean Light Corporate Footer with Full Contact Details */}
      <footer className="mt-auto bg-white border-t border-slate-200 print:hidden">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            <div className="lg:col-span-4 space-y-5">
              <Link
                to="/"
                className="inline-block"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <img
                  src={macklemoreLogo}
                  alt="Macklemore Solutions"
                  className="h-9 w-auto"
                />
              </Link>
              <p className="text-sm text-ink-500 leading-relaxed max-w-xs">
                Enterprise technology products and implementation solutions helping organizations operate securely and at scale.
              </p>

              {/* Full Verified Contact Details */}
              <div className="space-y-2.5 text-xs text-ink-700 pt-1">
                <div>
                  <a
                    href="mailto:info@macklemoresolutions.com"
                    className="font-medium text-ink-900 hover:text-brand-crimson transition-colors"
                  >
                    info@macklemoresolutions.com
                  </a>
                </div>
                <div className="space-y-1">
                  <div>
                    <a
                      href="tel:+19016082508"
                      className="hover:text-brand-crimson transition-colors"
                    >
                      +1 (901) 608-2508
                    </a>{" "}
                    <span className="text-ink-500">(USA)</span>
                  </div>
                  <div>
                    <a
                      href="tel:+14374316340"
                      className="hover:text-brand-crimson transition-colors"
                    >
                      +1 (437) 431-6340
                    </a>{" "}
                    <span className="text-ink-500">(Canada)</span>
                  </div>
                  <div>
                    <a
                      href="tel:+2348162698778"
                      className="hover:text-brand-crimson transition-colors"
                    >
                      +234 816 269 8778
                    </a>{" "}
                    <span className="text-ink-500">(Nigeria)</span>
                  </div>
                </div>
                <div className="text-[11px] text-ink-500 leading-relaxed">
                  <div>USA &amp; Canada: Mon–Fri, 9am–6pm EST</div>
                  <div>Nigeria: Mon–Fri, 9am–6pm WAT</div>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-surface-neutral hover:bg-surface-mist text-ink-900 text-sm font-medium transition-colors"
                >
                  Contact us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-sm font-medium text-ink-900 mb-5">
                Products
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  { to: "/products/boardintel", label: "BoardIntel" },
                  { to: "/products/construct360", label: "Construct360" },
                  { to: "/products/fleetiq", label: "FleetIQ" },
                  { to: "/products/flowai", label: "FlowAI" },
                  { to: "/products/web360", label: "Web360" },
                  { to: "/products/secure360", label: "Secure360" },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-ink-500 hover:text-ink-900 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-1">
                  <Link
                    to="/products"
                    className="text-ink-900 hover:text-brand-crimson font-medium inline-flex items-center gap-1.5 transition-colors"
                  >
                    All 12 products <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-sm font-medium text-ink-900 mb-5">
                Solutions &amp; Resources
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  { to: "/solutions", label: "All Solutions" },
                  { to: "/solutions/automation", label: "AI & Automation" },
                  { to: "/solutions/security", label: "Cybersecurity & Privacy" },
                  { to: "/solutions/cloud-infrastructure", label: "Cloud & Infrastructure" },
                  { to: "/industries", label: "Industries (10)" },
                  { to: "/resources", label: "Resources Hub" },
                  { to: "/resources#brochures", label: "Product Brochures" },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-ink-500 hover:text-ink-900 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-sm font-medium text-ink-900 mb-5">
                Company
              </h4>
              <ul className="space-y-2.5 text-sm mb-6">
                {[
                  { to: "/about", label: "About Us" },
                  { to: "/advantage", label: "Why Macklemore" },
                  { to: "/partners", label: "Partners" },
                  { to: "/careers", label: "Careers" },
                  { to: "/deal-room", label: "Deal Room" },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-ink-500 hover:text-ink-900 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/request-demo"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-ink-900 hover:bg-brand-crimson text-white text-sm font-medium transition-colors"
              >
                Schedule a Demo
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Office Locations Strip */}
          <div className="mt-12 pt-8 border-t border-slate-100 grid sm:grid-cols-3 gap-6 text-xs text-ink-500">
            <div>
              <div className="font-medium text-ink-900 mb-1">USA Office</div>
              <div>3912 Claybrook Dr, Wesley Chapel, FL 33544, United States</div>
            </div>
            <div>
              <div className="font-medium text-ink-900 mb-1">Canada Office</div>
              <div>102 Bradstone Square, Scarborough, Ontario (ON), Canada</div>
            </div>
            <div>
              <div className="font-medium text-ink-900 mb-1">Nigeria Office</div>
              <div>
                Horizon II Estate, Meadow Hallway, Ikate, Lagos, Nigeria (by appointment)
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-ink-500">
            <div>
              © {new Date().getFullYear()} Macklemore Solutions. All rights reserved.
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link
                to="/privacy-policy"
                className="hover:text-ink-900 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/resources#faqs"
                className="hover:text-ink-900 transition-colors"
              >
                FAQs
              </Link>
              <Link
                to="/contact"
                className="hover:text-ink-900 transition-colors"
              >
                Contact
              </Link>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Macklemore Solutions on LinkedIn"
                className="hover:text-ink-900 transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Up Arrow (Desktop & Mobile) */}
      <AnimatePresence>
        {isScrolled && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#111317] hover:bg-brand-crimson text-white shadow-[0_14px_32px_-8px_rgba(10,17,40,0.38)] flex items-center justify-center transition-colors cursor-pointer print:hidden"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
