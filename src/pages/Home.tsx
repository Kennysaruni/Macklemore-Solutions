import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Layers,
  Globe,
  ShieldCheck,
  TrendingUp,
  Workflow,
  BarChart3,
  LayoutGrid,
  Target,
  ChevronRight,
  Plus,
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { usePartners, useCaseStudies, useProducts } from "../context/DataContext";
import {
  FEATURED_PRODUCT_SLUGS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/src/data/products";
import SeoHead, { ORGANIZATION_SCHEMA } from "@/src/components/SeoHead";

const HERO_TEAM_IMAGE =
  "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=85";

const HERO_ARCH_IMAGE =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80";

const HERO_ARCH_THUMB =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.12 } as const;
const SECTION_INITIAL = { opacity: 0, scale: 0.975, filter: "blur(4px)" };
const SECTION_IN_VIEW = { opacity: 1, scale: 1, filter: "blur(0px)" };
const SECTION_TRANSITION = { duration: 0.65, ease: EASE_OUT };

const SPOTLIGHT_IMAGE =
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80";

const DELIVERY_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85";

const BUSINESS_OUTCOMES = [
  {
    num: "01",
    title: "Accelerate growth",
    desc: "Turn website visitors into qualified pipeline, close deals faster, and keep customers coming back with instant support.",
    icon: TrendingUp,
    products: [
      { slug: "salesiq", label: "SalesIQ" },
      { slug: "web360", label: "Web360" },
      { slug: "engageai", label: "EngageAI" },
    ],
  },
  {
    num: "02",
    title: "Cut operational drag",
    desc: "Take manual approvals, paper site logs, and spreadsheet handoffs off your team's plate so they focus on high-value work.",
    icon: Workflow,
    products: [
      { slug: "flowai", label: "FlowAI" },
      { slug: "fleetiq", label: "FleetIQ" },
      { slug: "construct360", label: "Construct360" },
      { slug: "businessos", label: "BusinessOS" },
    ],
  },
  {
    num: "03",
    title: "Protect what matters",
    desc: "Lock down board packs, contracts, staff logins, and company devices before an incident disrupts your business.",
    icon: ShieldCheck,
    products: [
      { slug: "secure360", label: "Secure360" },
      { slug: "boardintel", label: "BoardIntel" },
      { slug: "docusecure", label: "DocuSecure" },
    ],
  },
  {
    num: "04",
    title: "Decide with confidence",
    desc: "Replace conflicting weekly spreadsheets with live dashboards every manager and director can trust.",
    icon: BarChart3,
    products: [
      { slug: "dataiq", label: "DataIQ" },
      { slug: "boardintel", label: "BoardIntel" },
      { slug: "people360", label: "People360" },
    ],
  },
];

interface IndustryTab {
  id: string;
  label: string;
  headline: string;
  summary: string;
  focusPoints: string[];
  products: Array<{ slug: string; label: string }>;
  image: string;
  imageAlt: string;
}

const INDUSTRY_TABS: IndustryTab[] = [
  {
    id: "construction",
    label: "Construction",
    headline: "Keep sites, budgets, and contractors aligned.",
    summary:
      "Replace fragmented spreadsheets and delayed field logs with live schedule and cost visibility.",
    focusPoints: [
      "Daily site reports and milestone tracking from field to office",
      "Material requisitions tied directly to project budgets",
      "Controlled subcontractor scopes, contracts, and approvals",
    ],
    products: [
      { slug: "construct360", label: "Construct360" },
      { slug: "fleetiq", label: "FleetIQ" },
      { slug: "docusecure", label: "DocuSecure" },
    ],
    image:
      "https://images.unsplash.com/photo-1587582423116-ec07293f0395?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Construction engineer reviewing operations on an active building site",
  },
  {
    id: "logistics",
    label: "Logistics & Fleet",
    headline: "Safer fleets and predictable dispatch operations.",
    summary:
      "Monitor vehicle routes, driver safety events, and preventive servicing across regional depots.",
    focusPoints: [
      "Live vehicle tracking and route utilization visibility",
      "AI dashcam integration for structured safety coaching",
      "Automated maintenance schedules and fuel cost tracking",
    ],
    products: [
      { slug: "fleetiq", label: "FleetIQ" },
      { slug: "businessos", label: "BusinessOS" },
      { slug: "dataiq", label: "DataIQ" },
    ],
    image:
      "https://images.unsplash.com/photo-1591419478162-a4dd21b7ec0a?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Commercial freight trucks operating along a highway",
  },
  {
    id: "finance",
    label: "Financial Services",
    headline: "Stronger governance with tighter operational control.",
    summary:
      "Support boardroom oversight, controlled contracts, and endpoint defense in regulated environments.",
    focusPoints: [
      "Structured board packs, resolutions, and committee access controls",
      "Versioned contract workflows with full approval trails",
      "Identity governance, monitoring, and recovery readiness",
    ],
    products: [
      { slug: "boardintel", label: "BoardIntel" },
      { slug: "secure360", label: "Secure360" },
      { slug: "docusecure", label: "DocuSecure" },
    ],
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Financial leadership team meeting inside a boardroom",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    headline: "Less administrative friction for care teams.",
    summary:
      "Streamline staff records, patient inquiries, and data stewardship without disrupting clinical focus.",
    focusPoints: [
      "Organized staff onboarding, credentials, and leave workflows",
      "Responsive inquiry routing across chat, WhatsApp, and phone",
      "Structured endpoint security and backup recovery routines",
    ],
    products: [
      { slug: "people360", label: "People360" },
      { slug: "engageai", label: "EngageAI" },
      { slug: "secure360", label: "Secure360" },
    ],
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern healthcare facility corridor and operations setting",
  },
  {
    id: "retail",
    label: "Retail & Commerce",
    headline: "Connect digital storefronts straight to fulfillment.",
    summary:
      "Turn website traffic into qualified orders and repeat customers backed by connected support.",
    focusPoints: [
      "Integrated web CMS, booking, checkout, and lead capture",
      "Omnichannel customer support with smooth human escalation",
      "Inventory, purchasing, and sales reporting aligned daily",
    ],
    products: [
      { slug: "web360", label: "Web360" },
      { slug: "engageai", label: "EngageAI" },
      { slug: "salesiq", label: "SalesIQ" },
    ],
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern retail environment showcasing commercial operations",
  },
  {
    id: "enterprise",
    label: "Enterprise & Gov",
    headline: "Unified platforms for multi-department execution.",
    summary:
      "Replace siloed legacy routines with integrated automation, analytics, and executive governance.",
    focusPoints: [
      "Cross-department approval workflows and system integrations",
      "Standardized executive dashboards across business units",
      "Controlled document repositories and board decision tracking",
    ],
    products: [
      { slug: "flowai", label: "FlowAI" },
      { slug: "dataiq", label: "DataIQ" },
      { slug: "boardintel", label: "BoardIntel" },
    ],
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Enterprise technology professionals collaborating in an office",
  },
];

const DELIVERY_STEPS = [
  {
    num: "01",
    title: "Discovery",
    desc: "Map workflows, systems, and priority outcomes with your stakeholders.",
  },
  {
    num: "02",
    title: "Demonstration",
    desc: "Review a tailored live product walkthrough aligned to your operations.",
  },
  {
    num: "03",
    title: "Deployment",
    desc: "Configure integrations, permissions, and data migration in phases.",
  },
  {
    num: "04",
    title: "Training",
    desc: "Prepare administrators and frontline teams for confident adoption.",
  },
  {
    num: "05",
    title: "Ongoing Support",
    desc: "Sustain performance with regular reviews and responsive care.",
  },
];

const FALLBACK_CASE_PREVIEWS = [
  {
    id: "automation-workflows",
    category: "Operations",
    title: "Unified Workflow Automation",
    summary:
      "Connecting purchasing, approvals, and reporting to remove repetitive manual handoffs across departments.",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80",
    to: "/case-studies",
  },
  {
    id: "security-baseline",
    category: "Cybersecurity",
    title: "Enterprise Security Hardening",
    summary:
      "Standardizing identity governance, endpoint visibility, and recovery readiness across distributed teams.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    to: "/case-studies",
  },
  {
    id: "analytics-visibility",
    category: "Intelligence",
    title: "Executive Reporting & Analytics",
    summary:
      "Bringing siloed operational feeds together into consistent scorecards for leadership reviews.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    to: "/case-studies",
  },
];

type ProductTabFilter = "Featured" | ProductCategory;

export default function Home() {
  const { partners } = usePartners();
  const { caseStudies } = useCaseStudies();
  const { products } = useProducts();
  const [productFilter, setProductFilter] =
    useState<ProductTabFilter>("Featured");
  const [activeOutcomeIndex, setActiveOutcomeIndex] = useState<number>(0);
  const [activeIndustryId, setActiveIndustryId] = useState<string>(
    INDUSTRY_TABS[0].id
  );
  const heroSectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end start"],
  });
  const heroImageScale = useTransform(heroScrollProgress, [0, 1], [1.06, 1.0]);

  const visibleProducts =
    productFilter === "Featured"
      ? FEATURED_PRODUCT_SLUGS.map((slug) =>
          products.find((p) => p.slug === slug)
        ).filter((p): p is NonNullable<typeof p> => Boolean(p))
      : products.filter((p) => p.category === productFilter);

  const activeIndustry =
    INDUSTRY_TABS.find((t) => t.id === activeIndustryId) || INDUSTRY_TABS[0];

  const liveCasePreviews =
    caseStudies.length > 0
      ? caseStudies.slice(0, 3).map((study) => ({
          id: study.id,
          category: study.industry || "Case Study",
          title: study.title,
          summary:
            study.situation.length > 130
              ? `${study.situation.slice(0, 127).trim()}…`
              : study.situation,
          image:
            study.image_url ||
            "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
          to: `/case-studies#case-${study.id}`,
        }))
      : FALLBACK_CASE_PREVIEWS;

  return (
    <div className="w-full bg-white">
      <SeoHead
        title="Macklemore Solutions | Enterprise Products & Technology Solutions"
        description="Intelligent enterprise products and technology solutions engineered to help organizations operate securely, efficiently, and at scale."
        path="/"
        jsonLd={ORGANIZATION_SCHEMA}
      />
      {/* Scroll-linked 2px executive crimson reading progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 h-[2px] bg-brand-crimson origin-left z-[60] pointer-events-none"
      />

      {/* 1. Asymmetric Hero Grid (Unified Notch Header lives in Layout.tsx) */}
      <section
        ref={heroSectionRef}
        className="relative w-full bg-white pt-6 lg:pt-10 pb-16 lg:pb-24"
      >
        <div className="relative max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-12">
          {/* Spacious Asymmetric 3-Column Hero Content */}
          <div className="grid lg:grid-cols-[1.18fr_0.92fr_0.95fr] gap-10 lg:gap-12 xl:gap-14 items-end pt-2 lg:pt-6">
            {/* Left Column: Enlarged 3-Line Crimson-Shine Headline + CTA */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12 } },
              }}
              className="flex flex-col justify-between self-stretch pb-2 space-y-8"
            >
              <div className="space-y-6">
                <motion.h1
                  variants={{
                    hidden: { opacity: 0, filter: "blur(6px)" },
                    visible: {
                      opacity: 1,
                      filter: "blur(0px)",
                      transition: { duration: 0.58, ease: EASE_OUT },
                    },
                  }}
                  className="text-[44px] sm:text-[52px] lg:text-[56px] xl:text-[62px] font-display font-normal text-[#111317] leading-[1.2] tracking-[-0.035em] space-y-2"
                >
                  <span className="block sm:whitespace-nowrap">
                    <span className="crimson-shine font-medium">Transform</span>{" "}
                    operations.
                  </span>
                  <span className="block sm:whitespace-nowrap">
                    <span className="relative inline-block pb-2">
                      <span className="crimson-shine crimson-shine-delay-1 font-medium">
                        Elevate
                      </span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 200 16"
                        fill="none"
                        preserveAspectRatio="none"
                        className="absolute left-0 right-0 -bottom-0.5 w-full h-3.5 text-brand-crimson overflow-visible pointer-events-none"
                      >
                        <motion.path
                          d="M2 13 Q 102 2 198 10"
                          stroke="currentColor"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{
                            pathLength: {
                              duration: 0.85,
                              delay: 0.45,
                              ease: EASE_OUT,
                            },
                            opacity: { duration: 0.15, delay: 0.45 },
                          }}
                        />
                      </svg>
                    </span>{" "}
                    growth.
                  </span>
                  <span className="block sm:whitespace-nowrap">
                    <span className="crimson-shine crimson-shine-delay-2 font-medium">
                      Gain
                    </span>{" "}
                    intelligence.
                  </span>
                </motion.h1>

                <motion.p
                  variants={{
                    hidden: { opacity: 0, filter: "blur(6px)" },
                    visible: {
                      opacity: 1,
                      filter: "blur(0px)",
                      transition: { duration: 0.5, ease: EASE_OUT },
                    },
                  }}
                  className="text-[15px] sm:text-base text-ink-500 leading-relaxed max-w-[400px]"
                >
                  Stop running your business on scattered spreadsheets, stalled email approvals, and disconnected tools. Macklemore gives your team ready-to-deploy platforms—and the specialists who make them work.
                </motion.p>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, filter: "blur(6px)" },
                    visible: {
                      opacity: 1,
                      filter: "blur(0px)",
                      transition: { duration: 0.45, ease: EASE_OUT },
                    },
                  }}
                  className="pt-1"
                >
                  <Link
                    to="/request-demo"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-[15px] font-medium w-fit transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    Schedule a Demo
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>

              <motion.div
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { duration: 0.55, ease: EASE_OUT },
                  },
                }}
                className="pt-8 lg:pt-12 space-y-2"
              >
                <Plus
                  aria-hidden="true"
                  className="w-4 h-4 text-brand-crimson stroke-[2]"
                />
                <p className="text-xs text-ink-700 font-medium max-w-[260px] leading-relaxed">
                  Start with one bottleneck today—or connect all twelve platforms
                </p>
              </motion.div>
            </motion.div>

            {/* Center Column: Architectural Shutter Unveil + Zoom-Only Parallax */}
            <motion.div
              initial={{
                opacity: 0,
                clipPath: "inset(6% 6% 6% 6% round 30px)",
              }}
              animate={{
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0% round 30px)",
              }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT }}
              className="self-end"
            >
              <div className="w-full h-[400px] sm:h-[460px] lg:h-[500px] xl:h-[520px] rounded-[30px] overflow-hidden bg-surface-neutral shadow-[0_28px_70px_-24px_rgba(11,18,32,0.18)]">
                <motion.img
                  src={HERO_TEAM_IMAGE}
                  alt="Enterprise leadership team collaborating on business operations"
                  style={{ scale: heroImageScale }}
                  className="w-full h-full object-cover object-center will-change-transform"
                />
              </div>
            </motion.div>

            {/* Right Column: Monochrome Architecture Block + Glacier Aqua Feature Card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT }}
              className="flex flex-col justify-between self-stretch gap-8 lg:gap-10"
            >
              <div className="flex items-center justify-between gap-5 pt-3">
                <div className="space-y-3">
                  <p className="text-[13px] font-medium text-ink-900 leading-snug max-w-[215px]">
                    See which platform solves your biggest operational bottleneck first.
                  </p>
                  <Plus
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-brand-crimson stroke-[2]"
                  />
                  <div>
                    <Link
                      to="/products"
                      className="text-xs text-ink-500 hover:text-brand-crimson underline underline-offset-4 transition-colors"
                    >
                      Explore Products
                    </Link>
                  </div>
                </div>
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-200 shrink-0">
                  <img
                    src={HERO_ARCH_THUMB}
                    alt="Modern monochrome glass corporate architecture"
                    className="w-full h-full object-cover grayscale contrast-125"
                  />
                </div>
              </div>

              <div className="rounded-[30px] bg-block-aqua p-8 sm:p-9 flex flex-col justify-between gap-6">
                <div className="flex items-center gap-6 text-[11px] font-medium text-ink-700">
                  <span>Scale</span>
                  <span>Clarity</span>
                </div>

                <h2 className="text-2xl sm:text-[26px] font-display font-normal text-[#111317] leading-[1.16] tracking-[-0.02em]">
                  One partner from day one to daily operations
                </h2>

                <div className="flex items-end justify-between gap-4 pt-2">
                  <p className="text-xs text-ink-700 leading-relaxed max-w-[205px]">
                    You don&apos;t just buy software—we tailor it to your workflows, train your staff, and stay on call as you grow.
                  </p>
                  <Link
                    to="/products"
                    className="px-6 py-2.5 rounded-full bg-[#111317] hover:bg-brand-crimson text-white text-xs font-medium shrink-0 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    Discover
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Flow Below Hero */}
      <div className="max-w-[1180px] mx-auto px-5 sm:px-6 space-y-16 pt-4 pb-16">
        {/* Standalone Smoked-Slate Editorial Band (no outer black bezel) */}
        <motion.section
          initial={SECTION_INITIAL}
          whileInView={SECTION_IN_VIEW}
          viewport={VIEWPORT}
          transition={SECTION_TRANSITION}
          className="rounded-[36px] bg-gradient-to-r from-[#232936] via-[#3A4352] to-[#1E2430] px-7 py-9 sm:px-10 sm:py-10 lg:px-12 grid md:grid-cols-12 gap-6 items-center"
        >
          <div className="md:col-span-3 space-y-2">
            <div className="text-sm font-display font-normal tracking-wide text-white/90 leading-snug uppercase">
              What you actually get
            </div>
            <Link
              to="/advantage"
              className="text-xs font-medium text-block-aqua hover:text-white underline underline-offset-4 inline-flex items-center gap-1 transition-colors uppercase tracking-wider"
            >
              Why Macklemore
            </Link>
          </div>

          <div className="md:col-span-6">
            <p className="text-lg sm:text-xl lg:text-[22px] font-display font-normal leading-[1.38] text-white/75">
              When you work with Macklemore, you stop{" "}
              <span className="text-white font-medium">
                juggling disconnected vendors
              </span>
              . You get ready-built software tailored to how your team works—{" "}
              <span className="text-white font-medium">
                deployed, integrated, and supported
              </span>{" "}
              by one accountable partner.
            </p>
          </div>

          <div className="md:col-span-3 hidden md:block">
            <div className="h-24 w-full rounded-2xl overflow-hidden bg-slate-800/60">
              <img
                src={HERO_ARCH_IMAGE}
                alt="Enterprise glass headquarters facade"
                className="w-full h-full object-cover grayscale contrast-125 opacity-85"
              />
            </div>
          </div>
        </motion.section>

        {/* 2. Intro Statement + Unified 3-Column Capability Strip (Element Fleet exact geometry) */}
        <motion.section
          id="overview"
          initial={SECTION_INITIAL}
          whileInView={SECTION_IN_VIEW}
          viewport={VIEWPORT}
          transition={SECTION_TRANSITION}
          className="scroll-mt-32"
        >
          <h2 className="text-2xl sm:text-[28px] font-display font-normal text-ink-900 leading-[1.3] tracking-[-0.02em] max-w-4xl mb-7">
            Built for leadership teams tired of paying for software nobody adopts—or waiting days for answers buried in spreadsheets.
          </h2>

          <div className="grid md:grid-cols-3 gap-[2px] bg-white rounded-[36px] overflow-hidden border border-slate-100">
            {[
              {
                num: "12",
                icon: Layers,
                caption:
                  "Ready-to-deploy platforms you can launch individually to fix one bottleneck today—or connect together across your entire business.",
              },
              {
                num: "03",
                icon: Globe,
                caption:
                  "Core areas covered under one roof: your back-office management, your AI & customer growth, and your field & IT operations.",
              },
              {
                num: "05",
                icon: ShieldCheck,
                caption:
                  "Clear delivery steps—so you always know what gets built, when your team goes live, and who picks up the phone afterward.",
              },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.num}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={VIEWPORT}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.07,
                    ease: EASE_OUT,
                  }}
                  className="bg-surface-neutral p-8 lg:p-9 flex flex-col justify-between min-h-[192px]"
                >
                  <div className="flex items-start justify-between gap-4 mb-8">
                    <span className="font-display text-[42px] leading-none font-normal text-ink-900 tracking-[-0.03em]">
                      {stat.num}
                    </span>
                    <Icon className="w-7 h-7 text-ink-500 stroke-[1.5] shrink-0" />
                  </div>
                  <p className="text-sm text-ink-500 leading-relaxed">
                    {stat.caption}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {partners.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500 shrink-0">
                Technology Ecosystem
              </span>
              <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
                {partners.map((partner) => (
                  <img
                    key={partner.id}
                    src={partner.logo_url}
                    alt={partner.name}
                    className="h-7 md:h-8 object-contain grayscale opacity-65 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  />
                ))}
              </div>
            </div>
          )}
        </motion.section>

        {/* 3. Full-Width Editorial Statement Block — Warm Apricot Blush (zero repeat after hero Aqua) */}
        <motion.section
          initial={SECTION_INITIAL}
          whileInView={SECTION_IN_VIEW}
          viewport={VIEWPORT}
          transition={SECTION_TRANSITION}
          className="rounded-[40px] bg-block-apricot p-10 sm:p-14 lg:p-16"
        >
          <p className="text-xl sm:text-2xl font-display font-normal text-ink-900 mb-5">
            Why leadership teams switch to Macklemore:
          </p>
          <h2 className="text-2xl sm:text-[32px] lg:text-[36px] font-display font-normal text-ink-900 leading-[1.3] tracking-[-0.02em] max-w-4xl mb-8">
            Your teams shouldn&apos;t spend half their week chasing approvals in email, re-typing numbers between tools, or arguing over which spreadsheet is right. We configure working platforms around your exact rules, train the people who use them every day, and stay accountable after go-live—so technology actually pays off in faster execution and clearer control.
          </h2>
          <div className="text-xs sm:text-[13px] text-ink-700 mb-9 space-y-0.5">
            <div className="font-medium text-ink-900">
              Built for COOs, CFOs, CIOs &amp; Operations Leaders
            </div>
            <div>Fix one bottleneck first. Expand at your own pace.</div>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2C313A] hover:bg-ink-900 text-white text-sm font-medium transition-colors"
          >
            Explore our product suite
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.section>

        {/* 4. 50/50 Split Governance Spotlight — Luminous Glacier Aqua */}
        <motion.section
          initial={SECTION_INITIAL}
          whileInView={SECTION_IN_VIEW}
          viewport={VIEWPORT}
          transition={SECTION_TRANSITION}
          className="rounded-[40px] overflow-hidden grid md:grid-cols-2 min-h-[420px] bg-block-aqua"
        >
          <div className="min-h-[280px] md:min-h-full overflow-hidden bg-slate-200">
            <img
              src={SPOTLIGHT_IMAGE}
              alt="Executive leadership team reviewing boardroom strategy and governance"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="p-10 sm:p-12 lg:p-14 flex flex-col justify-center items-start">
            <h2 className="text-2xl sm:text-[30px] lg:text-[34px] font-display font-normal text-ink-900 leading-[1.26] tracking-[-0.02em] mb-8">
              Walk into every board and leadership meeting prepared—not chasing last-minute attachments. BoardIntel, DocuSecure, and DataIQ keep your board packs, contracts, and live numbers accurate, permissioned, and ready when you need them.
            </h2>
            <Link
              to="/products/boardintel"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2C313A] hover:bg-ink-900 text-white text-sm font-medium transition-colors"
            >
              Explore BoardIntel
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.section>

        {/* 5. Product Suite Showcase (Pure white breathing space) */}
        <motion.section
          initial={SECTION_INITIAL}
          whileInView={SECTION_IN_VIEW}
          viewport={VIEWPORT}
          transition={SECTION_TRANSITION}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-brand-crimson mb-2.5">
                <LayoutGrid className="w-3.5 h-3.5 stroke-[1.75]" />
                Product Suite
              </div>
              <h2 className="text-3xl lg:text-[36px] font-display font-normal text-ink-900 leading-[1.15] tracking-[-0.02em]">
                Pick the bottleneck slowing your team down—we have a platform built for it
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter products by category"
              className="flex flex-wrap gap-x-6 gap-y-2 border-b border-slate-200"
            >
              {(["Featured", ...PRODUCT_CATEGORIES] as ProductTabFilter[]).map(
                (tab) => {
                  const isActive = productFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setProductFilter(tab)}
                      className={cn(
                        "relative pb-2.5 text-sm font-medium transition-colors whitespace-nowrap",
                        isActive
                          ? "text-ink-900"
                          : "text-ink-500 hover:text-ink-900"
                      )}
                    >
                      {tab}
                      {isActive && (
                        <motion.span
                          layoutId="productTabUnderline"
                          transition={{ duration: 0.25, ease: EASE_OUT }}
                          className="absolute inset-x-0 -bottom-px h-[2px] bg-brand-crimson"
                        />
                      )}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={productFilter}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10"
            >
              {visibleProducts.map((product) => (
                <Link
                  key={product.slug}
                  to={`/products/${product.slug}`}
                  className="group flex flex-col transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div className="aspect-[16/10] w-full rounded-[24px] overflow-hidden bg-surface-neutral">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-5 flex flex-col flex-1">
                    <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500 mb-2">
                      {product.category}
                    </span>
                    <h3 className="text-[22px] font-display font-normal text-ink-900 group-hover:text-brand-crimson transition-colors mb-2 leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-5">
                      {product.shortDescription}
                    </p>
                    <div className="mt-auto bg-surface-neutral group-hover:bg-surface-mist rounded-full px-5 py-3 flex items-center justify-between text-sm font-medium text-ink-900 transition-colors">
                      <span>Explore product</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-end">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 hover:text-brand-crimson transition-colors"
            >
              View all 12 products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.section>

        {/* 6. Business Outcomes Dark Band (Signature Livera #0A1128 + '+' grid + inverting cards) */}
        <motion.section
          initial={SECTION_INITIAL}
          whileInView={SECTION_IN_VIEW}
          viewport={VIEWPORT}
          transition={SECTION_TRANSITION}
          className="rounded-[40px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-12 lg:p-14"
        >
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Anchor Column */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-8">
              <div className="flex items-center gap-2 text-xs font-medium text-white/70">
                <Target className="w-3.5 h-3.5 stroke-[1.75]" />
                Business Outcomes
              </div>

              <div className="space-y-6">
                <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                  You don&apos;t invest in software for its own sake—you invest to close deals faster, cut wasted hours, protect your business, and make sharper decisions.
                </p>
                <Link
                  to="/request-demo"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-surface-mist text-midnight text-sm font-medium transition-colors"
                >
                  Schedule a Demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <p className="text-xs text-slate-400 pt-4 border-t border-white/10">
                Deploy a single product or connect multiple platforms across your organization.
              </p>
            </div>

            {/* Right 2×2 Inverting Outcome Grid */}
            <div className="lg:col-span-8">
              <h2 className="text-3xl lg:text-[38px] font-display font-normal text-white leading-[1.15] tracking-[-0.025em] mb-8">
                Four real shifts you feel across your organization.
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                {BUSINESS_OUTCOMES.map((outcome, idx) => {
                  const Icon = outcome.icon;
                  const isInverted = activeOutcomeIndex === idx;
                  return (
                    <motion.div
                      key={outcome.num}
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={VIEWPORT}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.07,
                        ease: EASE_OUT,
                      }}
                      onMouseEnter={() => setActiveOutcomeIndex(idx)}
                      onFocus={() => setActiveOutcomeIndex(idx)}
                      className={cn(
                        "rounded-[22px] p-6 flex flex-col justify-between transition-colors duration-300 border",
                        isInverted
                          ? "bg-[#EEF2F7] text-midnight border-transparent"
                          : "bg-midnight-card text-white border-white/[0.08]"
                      )}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <Icon
                          className={cn(
                            "w-5 h-5 stroke-[1.6] transition-colors",
                            isInverted ? "text-brand-crimson" : "text-slate-300"
                          )}
                        />
                        <span
                          className={cn(
                            "text-xs font-medium tracking-wider",
                            isInverted ? "text-slate-500" : "text-slate-400"
                          )}
                        >
                          {outcome.num}
                        </span>
                      </div>

                      <div
                        className={cn(
                          "my-5 border-t",
                          isInverted ? "border-slate-300" : "border-white/10"
                        )}
                      />

                      <div>
                        <h3
                          className={cn(
                            "text-lg font-display font-medium mb-1.5",
                            isInverted ? "text-midnight" : "text-white"
                          )}
                        >
                          {outcome.title}
                        </h3>
                        <p
                          className={cn(
                            "text-sm leading-relaxed mb-4",
                            isInverted ? "text-ink-700" : "text-slate-300"
                          )}
                        >
                          {outcome.desc}
                        </p>
                        <div
                          className={cn(
                            "flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium",
                            isInverted ? "text-ink-500" : "text-slate-400"
                          )}
                        >
                          {outcome.products.map((prod, pIdx) => (
                            <span
                              key={prod.slug}
                              className="inline-flex items-center gap-2"
                            >
                              {pIdx > 0 && <span aria-hidden="true">·</span>}
                              <Link
                                to={`/products/${prod.slug}`}
                                className={cn(
                                  "hover:underline underline-offset-4 transition-colors",
                                  isInverted
                                    ? "text-midnight hover:text-brand-crimson"
                                    : "text-white/90 hover:text-white"
                                )}
                              >
                                {prod.label}
                              </Link>
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.section>

        {/* 6. Industries We Serve (Livera vertical anchor list + hairline outcome rows) */}
        <motion.section
          initial={SECTION_INITIAL}
          whileInView={SECTION_IN_VIEW}
          viewport={VIEWPORT}
          transition={SECTION_TRANSITION}
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4">
              <span className="text-xs font-medium text-brand-crimson block mb-2.5">
                Industries
              </span>
              <h2 className="text-3xl font-display font-normal text-ink-900 leading-[1.18] tracking-[-0.02em] mb-7">
                Configured for real sector realities
              </h2>

              <div
                role="tablist"
                aria-label="Select industry sector"
                className="flex flex-col border-l border-slate-200"
              >
                {INDUSTRY_TABS.map((tab) => {
                  const isActive = tab.id === activeIndustryId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndustryId(tab.id)}
                      className={cn(
                        "relative flex items-center justify-between text-left py-2.5 pl-4 text-sm transition-colors",
                        isActive
                          ? "text-ink-900 font-medium"
                          : "text-ink-500 hover:text-ink-900"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="industryAnchorBar"
                          transition={{ duration: 0.25, ease: EASE_OUT }}
                          className="absolute -left-px top-0 bottom-0 w-[2px] bg-brand-crimson"
                        />
                      )}
                      <span>{tab.label}</span>
                      {isActive && (
                        <ChevronRight className="w-4 h-4 text-brand-crimson shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 pl-4">
                <Link
                  to="/industries"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-900 hover:text-brand-crimson transition-colors"
                >
                  View all industries
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndustry.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.26, ease: EASE_OUT }}
                  className="rounded-[40px] bg-block-sky overflow-hidden grid md:grid-cols-12"
                >
                  <div className="md:col-span-5 min-h-[260px] bg-slate-200">
                    <img
                      src={activeIndustry.image}
                      alt={activeIndustry.imageAlt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-display font-normal text-midnight leading-snug mb-2.5">
                        {activeIndustry.headline}
                      </h3>
                      <p className="text-sm text-ink-700 leading-relaxed mb-6">
                        {activeIndustry.summary}
                      </p>

                      <ul className="border-t border-slate-900/15 divide-y divide-slate-900/15">
                        {activeIndustry.focusPoints.map((point) => (
                          <li
                            key={point}
                            className="py-3 flex items-start gap-3 text-sm text-midnight"
                          >
                            <span
                              aria-hidden="true"
                              className="text-brand-crimson font-medium shrink-0"
                            >
                              →
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 mt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-700">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span>Relevant platforms:</span>
                        {activeIndustry.products.map((prod, idx) => (
                          <span
                            key={prod.slug}
                            className="inline-flex items-center gap-2"
                          >
                            {idx > 0 && <span aria-hidden="true">·</span>}
                            <Link
                              to={`/products/${prod.slug}`}
                              className="font-medium text-midnight underline underline-offset-4 decoration-slate-900/30 hover:text-brand-crimson hover:decoration-brand-crimson transition-colors"
                            >
                              {prod.label}
                            </Link>
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/industries/${
                          activeIndustry.id === "finance"
                            ? "financial-services"
                            : activeIndustry.id === "enterprise"
                              ? "government"
                              : activeIndustry.id
                        }`}
                        className="inline-flex items-center gap-1 font-medium text-midnight hover:text-brand-crimson transition-colors whitespace-nowrap"
                      >
                        Explore {activeIndustry.label}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.section>

        {/* 8. Reversed 50/50 Delivery Spotlight — Warm Sunlit Champagne (Element Fleet Section 6 flow) */}
        <motion.section
          initial={SECTION_INITIAL}
          whileInView={SECTION_IN_VIEW}
          viewport={VIEWPORT}
          transition={SECTION_TRANSITION}
          className="rounded-[40px] overflow-hidden grid md:grid-cols-2 min-h-[420px] bg-block-champagne"
        >
          <div className="p-10 sm:p-12 lg:p-14 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <span className="text-xs font-medium text-ink-700 block">
                Implementation Approach
              </span>
              <h2 className="text-2xl sm:text-[30px] lg:text-[32px] font-display font-normal text-ink-900 leading-[1.26] tracking-[-0.02em]">
                Most software projects stall after launch because nobody trains the team or supports the transition. We stay with you from discovery through live rollout, staff training, and everyday support.
              </h2>
            </div>

            <div className="space-y-6">
              <div className="border-t border-ink-900/15 pt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-medium text-ink-700">
                {DELIVERY_STEPS.map((step, idx) => (
                  <span key={step.num} className="inline-flex items-center gap-2.5">
                    {idx > 0 && <span aria-hidden="true" className="text-ink-900/30">·</span>}
                    <span>
                      <span className="text-ink-900">{step.num}</span> {step.title}
                    </span>
                  </span>
                ))}
              </div>

              <Link
                to="/advantage"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2C313A] hover:bg-ink-900 text-white text-sm font-medium transition-colors w-fit"
              >
                Why Macklemore stands out
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="min-h-[280px] md:min-h-full overflow-hidden bg-slate-200">
            <img
              src={DELIVERY_IMAGE}
              alt="Operations and implementation specialists coordinating structured deployment"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.section>

        {/* 8. Insights & Recent Impact (Element Fleet 3-column borderless cards) */}
        <motion.section
          initial={SECTION_INITIAL}
          whileInView={SECTION_IN_VIEW}
          viewport={VIEWPORT}
          transition={SECTION_TRANSITION}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <h2 className="text-3xl font-display font-normal text-ink-900 leading-tight tracking-[-0.02em]">
              Insights and recent impact
            </h2>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-900 hover:text-brand-crimson transition-colors shrink-0"
            >
              View all case studies
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {liveCasePreviews.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: EASE_OUT,
                }}
              >
                <Link
                  to={item.to}
                  className="group flex flex-col h-full transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div className="aspect-[4/3] w-full rounded-[24px] overflow-hidden bg-surface-neutral">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-5 flex flex-col flex-1">
                    <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500 mb-2">
                      {item.category}
                    </span>
                    <h3 className="text-[20px] font-display font-normal text-ink-900 group-hover:text-brand-crimson transition-colors mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-5">
                      {item.summary}
                    </p>
                    <div className="mt-auto bg-surface-neutral group-hover:bg-surface-mist rounded-full px-5 py-3 flex items-center justify-between text-sm font-medium text-ink-900 transition-colors">
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 10. Pre-Footer Conversion Banner — Luminous Glacier Aqua (Element Fleet Section 8) */}
        <motion.section
          initial={SECTION_INITIAL}
          whileInView={SECTION_IN_VIEW}
          viewport={VIEWPORT}
          transition={SECTION_TRANSITION}
          className="rounded-[40px] bg-block-aqua px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-8"
        >
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-[36px] font-display font-normal text-midnight leading-tight tracking-[-0.02em] mb-2">
              Tell us what&apos;s slowing your team down.
            </h2>
            <p className="text-sm sm:text-[15px] text-ink-700 leading-relaxed">
              Book a 30-minute walkthrough tailored to your workflows—no generic sales deck, just the platforms that fit your priorities.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/request-demo"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
            >
              Schedule a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-ink-900 text-sm font-medium transition-colors"
            >
              Contact our team
            </Link>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
