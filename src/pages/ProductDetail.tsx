import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Check,
  AlertCircle,
  ShieldCheck,
  Plug,
  FileDown,
  Play,
  Users,
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { getAvailabilityLabel, getProductCta } from "@/src/data/products";
import { useProduct, useProducts } from "@/src/context/DataContext";
import { ProductIcon } from "@/src/components/ProductIcon";
import SeoHead from "@/src/components/SeoHead";
import { trackEvent } from "@/src/lib/analytics";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const DELIVERY_STEPS = [
  { num: "01", title: "Discovery", desc: "Review workflows, goals, and systems." },
  { num: "02", title: "Configuration", desc: "Set up roles, rules, and integrations." },
  { num: "03", title: "Training", desc: "Prepare admins and end users cleanly." },
  { num: "04", title: "Support", desc: "Ongoing monitoring and refinements." },
];

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { product } = useProduct(slug);
  const { products } = useProducts();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeCapIndex, setActiveCapIndex] = useState<number>(0);

  useEffect(() => {
    setOpenFaqIndex(0);
    setActiveCapIndex(0);
    if (product) {
      trackEvent("product_view", {
        product_slug: product.slug,
        product_name: product.name,
        category: product.category,
      });
    }
  }, [slug, product?.slug]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center">
        <span className="text-xs font-medium text-brand-crimson block mb-3">
          Product Not Found
        </span>
        <h1 className="text-3xl md:text-4xl font-display font-normal text-ink-900 mb-4">
          We couldn&apos;t find that product.
        </h1>
        <p className="text-ink-500 mb-8">
          Browse the full Macklemore product suite to explore available platforms.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white font-medium text-sm transition-colors"
        >
          Browse All Products
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const relatedProducts = product.relatedSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const cta = getProductCta(product);
  const activeCapability =
    product.capabilities[activeCapIndex] || product.capabilities[0];
  const briefHref = product.brochureUrl || `/products/${product.slug}/brief`;
  const isExternalBrief = Boolean(product.brochureUrl);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: product.name,
      applicationCategory: product.category,
      description: product.shortDescription,
      operatingSystem: "Web",
      provider: { "@type": "Organization", name: "Macklemore Solutions" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://macklemoresolutions.com/" },
        { "@type": "ListItem", position: 2, name: "Products", item: "https://macklemoresolutions.com/products" },
        { "@type": "ListItem", position: 3, name: product.name, item: `https://macklemoresolutions.com/products/${product.slug}` },
      ],
    },
    ...(product.faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: product.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="flex flex-col w-full bg-white">
      <SeoHead
        title={`${product.name} — ${product.tagline}`}
        description={product.shortDescription}
        path={`/products/${product.slug}`}
        type="product"
        image={product.image}
        jsonLd={jsonLd}
      />

      {/* 1. Breadcrumb + Split Product Hero */}
      <section className="bg-surface-neutral/70 border-b border-slate-100 py-10 md:py-16">
        <div className="max-w-[1160px] mx-auto px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-ink-500 mb-8"
          >
            <Link to="/" className="hover:text-ink-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/products" className="hover:text-ink-900 transition-colors">
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-ink-900">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, filter: "blur(5px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="lg:col-span-6 space-y-5"
            >
              {/* Borderless Inline Micro-Label (Zero Pill Badges) */}
              <div className="inline-flex flex-wrap items-center gap-2 text-xs font-medium text-brand-crimson">
                <ProductIcon name={product.iconName} className="w-4 h-4" />
                <span>{product.category}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-ink-500">{product.deliveryModel}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-ink-700">
                  {getAvailabilityLabel(product.availabilityStatus)}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-display font-normal text-ink-900 leading-[1.06] tracking-[-0.025em]">
                {product.name}
              </h1>

              <p className="text-xl font-normal text-ink-700 leading-snug">
                {product.tagline}
              </p>

              <p className="text-base text-ink-500 leading-relaxed max-w-xl">
                {product.shortDescription}
              </p>

              {product.targetBuyers.length > 0 && (
                <div className="flex items-start gap-2 text-xs text-ink-500 pt-1">
                  <Users className="w-3.5 h-3.5 text-brand-crimson shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-ink-900 font-medium">
                      Designed for:{" "}
                    </strong>
                    {product.targetBuyers.join(" · ")}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/request-demo?product=${product.slug}&intent=${cta.intent}`}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "product_hero",
                      product_slug: product.slug,
                      cta_label: cta.label,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white font-medium text-sm transition-colors"
                >
                  {cta.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {isExternalBrief ? (
                  <a
                    href={briefHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("brochure_download", {
                        product_slug: product.slug,
                        format: "external_pdf",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-300 hover:border-ink-900 text-ink-900 font-medium text-sm transition-colors"
                  >
                    <FileDown className="w-4 h-4" />
                    Product Brief
                  </a>
                ) : (
                  <Link
                    to={briefHref}
                    onClick={() =>
                      trackEvent("brochure_download", {
                        product_slug: product.slug,
                        format: "brief_page",
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-300 hover:border-ink-900 text-ink-900 font-medium text-sm transition-colors"
                  >
                    <FileDown className="w-4 h-4" />
                    Executive Brief
                  </Link>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <div className="aspect-[16/10] w-full rounded-[28px] overflow-hidden border border-slate-200/80 shadow-[0_20px_50px_-20px_rgba(11,18,32,0.16)] bg-slate-200">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Problem vs. Value Split Bento */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-[32px] bg-surface-neutral p-8 sm:p-10">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-500 mb-3">
                <AlertCircle className="w-4 h-4 text-slate-400" />
                The Challenge
              </div>
              <h2 className="text-2xl font-display font-normal text-ink-900 mb-3">
                {product.businessProblem.title}
              </h2>
              <p className="text-sm text-ink-500 leading-relaxed mb-6">
                {product.businessProblem.summary}
              </p>
              <ul className="border-t border-slate-200/90 divide-y divide-slate-200/90">
                {product.businessProblem.painPoints.map((point) => (
                  <li
                    key={point}
                    className="py-3 flex items-start gap-3 text-sm text-ink-700"
                  >
                    <span aria-hidden="true" className="text-slate-400 shrink-0">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[32px] bg-block-aqua p-8 sm:p-10">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-900 mb-3">
                <Check className="w-4 h-4 text-brand-crimson" />
                How {product.name} Delivers
              </div>
              <h2 className="text-2xl font-display font-normal text-midnight mb-3">
                {product.valueDelivered.title}
              </h2>
              <p className="text-sm text-ink-700 leading-relaxed mb-6">
                {product.valueDelivered.summary}
              </p>
              <ul className="border-t border-ink-900/15 divide-y divide-ink-900/15">
                {product.valueDelivered.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="py-3 flex items-start gap-3 text-sm text-midnight font-medium"
                  >
                    <Check className="w-4 h-4 text-ink-900 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Concept Illustration / Screenshot + Interactive Capabilities Explorer */}
      <section className="py-16 md:py-20 bg-surface-neutral/60 border-y border-slate-100">
        <div className="max-w-[1160px] mx-auto px-6 space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-medium text-brand-crimson block">
                Interactive Overview
              </span>
              <h2 className="text-3xl md:text-[36px] font-display font-normal text-ink-900 tracking-[-0.02em] leading-[1.15]">
                Explore how {product.name} streamlines daily execution
              </h2>
              <p className="text-sm sm:text-base text-ink-500 leading-relaxed">
                Select any capability below to review what your team gets out of the box—and preview the workflow during a live personalized walkthrough.
              </p>
            </div>

            <div className="lg:col-span-7">
              <figure className="rounded-[32px] bg-white border border-slate-200/80 p-6 sm:p-8 flex flex-col items-center">
                <img
                  src={product.screenshotUrl || product.illustration}
                  alt={
                    product.screenshotUrl
                      ? `${product.name} platform screenshot`
                      : product.illustrationAlt
                  }
                  className={cn(
                    "w-full",
                    product.screenshotUrl
                      ? "rounded-2xl max-h-[340px] object-cover"
                      : "max-h-[260px] object-contain"
                  )}
                />
                <figcaption className="mt-4 text-xs text-ink-500 text-center">
                  {product.screenshotUrl
                    ? `${product.name} interface overview`
                    : "Concept illustration — live platform walkthrough available during your demo"}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Interactive Capability Switcher */}
          {product.capabilities.length > 0 && (
            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div
                role="tablist"
                aria-label={`${product.name} capabilities`}
                className="lg:col-span-5 flex flex-col border-l border-slate-200"
              >
                {product.capabilities.map((cap, i) => {
                  const isActive = activeCapIndex === i;
                  return (
                    <button
                      key={cap.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCapIndex(i)}
                      className={cn(
                        "relative flex items-center justify-between gap-3 py-3.5 pl-5 pr-3 text-left transition-colors",
                        isActive
                          ? "text-ink-900 font-medium"
                          : "text-ink-500 hover:text-ink-900"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="capabilityActiveBar"
                          transition={{ duration: 0.22, ease: EASE_OUT }}
                          className="absolute -left-px top-0 bottom-0 w-[2px] bg-brand-crimson"
                        />
                      )}
                      <span className="flex items-center gap-3 text-sm sm:text-[15px]">
                        <span className="text-xs font-medium text-brand-crimson">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{cap.title}</span>
                      </span>
                      {isActive && (
                        <ChevronRight className="w-4 h-4 text-brand-crimson shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  {activeCapability && (
                    <motion.div
                      key={activeCapability.title}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.22, ease: EASE_OUT }}
                      className="h-full rounded-[28px] bg-white border border-slate-200/80 p-8 sm:p-10 flex flex-col justify-between gap-6"
                    >
                      <div>
                        <span className="text-xs font-medium text-brand-crimson tracking-wider block mb-3">
                          Capability {String(activeCapIndex + 1).padStart(2, "0")} of{" "}
                          {String(product.capabilities.length).padStart(2, "0")}
                        </span>
                        <h3 className="text-2xl font-display font-normal text-ink-900 mb-3">
                          {activeCapability.title}
                        </h3>
                        <p className="text-base text-ink-500 leading-relaxed">
                          {activeCapability.desc}
                        </p>
                      </div>

                      <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs text-ink-500">
                          Configured to match your team&apos;s approval rules and roles
                        </span>
                        <Link
                          to={`/request-demo?product=${product.slug}&intent=${cta.intent}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-crimson hover:underline"
                        >
                          See this in a walkthrough
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Conditional Video Walkthrough Block */}
          {product.videoUrl && (
            <div className="rounded-[32px] bg-midnight text-white p-8 sm:p-10">
              <div className="flex items-center gap-2 text-xs font-medium text-red-400 mb-3">
                <Play className="w-3.5 h-3.5" />
                Guided Walkthrough
              </div>
              <h3 className="text-2xl font-display font-normal text-white mb-6">
                Watch {product.name} in action
              </h3>
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-900">
                <iframe
                  src={product.videoUrl}
                  title={`${product.name} walkthrough video`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Industries & Use Cases */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-medium text-brand-crimson block mb-2">
              Use Cases
            </span>
            <h2 className="text-3xl md:text-[36px] font-display font-normal text-ink-900 tracking-[-0.02em]">
              Where teams apply {product.name}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {product.useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="rounded-[24px] bg-surface-neutral p-7"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-brand-crimson block mb-3">
                  {useCase.industry}
                </span>
                <h3 className="text-lg font-display font-medium text-ink-900 mb-2">
                  {useCase.title}
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {useCase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Integrations & Governance Dark Band */}
      <section className="py-4 px-6 bg-white">
        <div className="max-w-[1160px] mx-auto rounded-[32px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-12 lg:p-14">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="rounded-[22px] bg-midnight-card border border-white/[0.08] p-7 sm:p-8">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 mb-3">
                <Plug className="w-4 h-4 text-red-400" />
                Integration Ecosystem
              </div>
              <h2 className="text-2xl font-display font-normal text-white mb-5">
                Connects with your existing stack
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {product.integrations.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-sm text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[22px] bg-midnight-card border border-white/[0.08] p-7 sm:p-8">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 mb-3">
                <ShieldCheck className="w-4 h-4 text-red-400" />
                Deployment &amp; Governance
              </div>
              <h2 className="text-2xl font-display font-normal text-white mb-5">
                Controlled rollout and access
              </h2>
              <ul className="space-y-3">
                {product.deploymentAndSecurity.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-300"
                  >
                    <Check className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-10 border-t border-white/10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERY_STEPS.map((step) => (
              <div key={step.num}>
                <span className="text-xs font-medium text-red-400 tracking-wider">
                  {step.num}
                </span>
                <h3 className="text-base font-display font-medium text-white mt-1.5 mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-medium text-brand-crimson block mb-2">
              FAQs
            </span>
            <h2 className="text-3xl font-display font-normal text-ink-900">
              Common questions
            </h2>
          </div>

          <div className="border-t border-slate-200 divide-y divide-slate-200">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-medium text-ink-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200",
                        isOpen ? "rotate-180 text-brand-crimson" : ""
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm text-ink-500 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Related Products & Product-Specific CTA */}
      <section className="pb-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-normal text-ink-900">
              Related products
            </h2>
            <Link
              to="/products"
              className="text-sm font-medium text-ink-900 hover:text-brand-crimson inline-flex items-center gap-1.5 transition-colors"
            >
              All products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 mb-14">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.slug}
                to={`/products/${rel.slug}`}
                className="group bg-surface-neutral hover:bg-surface-mist rounded-[24px] p-6 transition-colors"
              >
                <ProductIcon
                  name={rel.iconName}
                  className="w-5 h-5 text-brand-crimson mb-4"
                />
                <h3 className="text-lg font-display font-medium text-ink-900 group-hover:text-brand-crimson transition-colors mb-1.5">
                  {rel.name}
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {rel.menuDescription}
                </p>
              </Link>
            ))}
          </div>

          {/* Related Solutions & Industries Cross-Links */}
          {(product.relatedSolutions.length > 0 ||
            product.relatedIndustries.length > 0) && (
            <div className="grid md:grid-cols-2 gap-6 mb-14 pt-8 border-t border-slate-200">
              {product.relatedSolutions.length > 0 && (
                <div>
                  <span className="text-xs font-medium text-ink-500 uppercase tracking-[0.1em] block mb-3">
                    Related Solutions
                  </span>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {product.relatedSolutions.map((sol) => (
                      <Link
                        key={sol.slug}
                        to={`/solutions/${sol.slug}`}
                        className="text-sm font-medium text-ink-900 underline underline-offset-4 decoration-slate-300 hover:text-brand-crimson hover:decoration-brand-crimson transition-colors"
                      >
                        {sol.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {product.relatedIndustries.length > 0 && (
                <div>
                  <span className="text-xs font-medium text-ink-500 uppercase tracking-[0.1em] block mb-3">
                    Applicable Industries
                  </span>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {product.relatedIndustries.map((ind) => (
                      <Link
                        key={ind.slug}
                        to={`/industries/${ind.slug}`}
                        className="text-sm font-medium text-ink-900 underline underline-offset-4 decoration-slate-300 hover:text-brand-crimson hover:decoration-brand-crimson transition-colors"
                      >
                        {ind.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="rounded-[40px] bg-block-apricot px-8 py-12 md:px-14 md:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-[32px] font-display font-normal text-midnight mb-2">
                See {product.name} in action
              </h2>
              <p className="text-ink-700 text-sm sm:text-base">
                Schedule a tailored walkthrough focused on your team&apos;s workflows and requirements.
              </p>
            </div>
            <Link
              to={`/request-demo?product=${product.slug}&intent=${cta.intent}`}
              onClick={() =>
                trackEvent("cta_click", {
                  location: "product_footer",
                  product_slug: product.slug,
                  cta_label: cta.label,
                })
              }
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white font-medium text-sm transition-colors shrink-0"
            >
              {cta.label}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
