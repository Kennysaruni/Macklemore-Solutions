import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  AlertCircle,
  Check,
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { getIndustryBySlug } from "@/src/data/industries";
import { getSolutionBySlug } from "@/src/data/solutions";
import { useProducts } from "@/src/context/DataContext";
import { ProductIcon } from "@/src/components/ProductIcon";
import SeoHead from "@/src/components/SeoHead";
import { trackEvent } from "@/src/lib/analytics";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function IndustryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const industry = getIndustryBySlug(slug);
  const { products } = useProducts();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaq(0);
    if (industry) {
      trackEvent("industry_view", {
        industry_slug: industry.slug,
        industry_name: industry.name,
      });
    }
  }, [slug, industry?.slug]);

  if (!industry) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center">
        <h1 className="text-3xl font-display font-normal text-ink-900 mb-4">
          Industry page not found.
        </h1>
        <Link
          to="/industries"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson text-white text-sm font-medium"
        >
          View All Industries
        </Link>
      </div>
    );
  }

  const recommendedProducts = industry.recommendedProductSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const recommendedSolutions = industry.recommendedSolutionSlugs
    .map((s) => getSolutionBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://macklemoresolutions.com/" },
      { "@type": "ListItem", position: 2, name: "Industries", item: "https://macklemoresolutions.com/industries" },
      { "@type": "ListItem", position: 3, name: industry.name, item: `https://macklemoresolutions.com/industries/${industry.slug}` },
    ],
  };

  return (
    <div className="w-full bg-white">
      <SeoHead
        title={`${industry.name} Technology Solutions`}
        description={industry.summary}
        path={`/industries/${industry.slug}`}
        image={industry.image}
        jsonLd={jsonLd}
      />

      {/* Split Hero */}
      <section className="bg-surface-neutral/70 border-b border-slate-100 py-10 md:py-16">
        <div className="max-w-[1180px] mx-auto px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-ink-500 mb-8"
          >
            <Link to="/" className="hover:text-ink-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/industries" className="hover:text-ink-900 transition-colors">
              Industries
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-ink-900">{industry.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, filter: "blur(5px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="text-xs font-medium text-brand-crimson block">
                Industry Focus
              </span>
              <h1 className="text-4xl sm:text-5xl font-display font-normal text-ink-900 leading-[1.06] tracking-[-0.025em]">
                {industry.name}
              </h1>
              <p className="text-xl text-ink-700 leading-snug">
                {industry.headline}
              </p>
              <p className="text-base text-ink-500 leading-relaxed max-w-xl">
                {industry.summary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/request-demo?industry=${industry.slug}`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
                >
                  Schedule a Demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/industries"
                  className="inline-flex items-center px-6 py-3.5 rounded-full bg-white border border-slate-300 hover:border-ink-900 text-ink-900 text-sm font-medium transition-colors"
                >
                  All Industries
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <div className="aspect-[16/10] w-full rounded-[28px] overflow-hidden border border-slate-200/80 shadow-[0_20px_50px_-20px_rgba(10,17,40,0.16)] bg-slate-200">
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-16">
        {/* Challenges vs Outcomes Bento */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="rounded-[32px] bg-surface-neutral p-8 sm:p-10">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-500 mb-3">
              <AlertCircle className="w-4 h-4 text-slate-400" />
              Common Sector Challenges
            </div>
            <h2 className="text-2xl font-display font-normal text-ink-900 mb-5">
              Where operations lose momentum
            </h2>
            <ul className="border-t border-slate-200 divide-y divide-slate-200">
              {industry.challenges.map((ch) => (
                <li
                  key={ch}
                  className="py-3.5 flex items-start gap-3 text-sm text-ink-700"
                >
                  <span aria-hidden="true" className="text-slate-400">
                    —
                  </span>
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[32px] bg-block-sky p-8 sm:p-10">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-midnight mb-3">
              <Check className="w-4 h-4 text-brand-crimson" />
              Operational Outcomes
            </div>
            <h2 className="text-2xl font-display font-normal text-midnight mb-5">
              How Macklemore supports {industry.name}
            </h2>
            <ul className="border-t border-ink-900/15 divide-y divide-ink-900/15">
              {industry.outcomes.map((o) => (
                <li
                  key={o}
                  className="py-3.5 flex items-start gap-3 text-sm text-midnight font-medium"
                >
                  <Check className="w-4 h-4 text-ink-900 shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Illustration + Focus Areas */}
        <section className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <figure className="rounded-[32px] bg-surface-neutral p-8 flex flex-col items-center">
              <img
                src={industry.illustration}
                alt={industry.illustrationAlt}
                className="w-full max-h-[250px] object-contain"
              />
              <figcaption className="mt-4 text-xs text-ink-500 text-center">
                Concept illustration
              </figcaption>
            </figure>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-medium text-brand-crimson block">
              Key Workflows
            </span>
            <h2 className="text-3xl font-display font-normal text-ink-900">
              Configured for daily sector operations
            </h2>
            <ul className="border-t border-slate-200 divide-y divide-slate-200">
              {industry.focusPoints.map((pt) => (
                <li
                  key={pt}
                  className="py-4 flex items-start gap-3 text-base text-ink-700"
                >
                  <span aria-hidden="true" className="text-brand-crimson font-medium">
                    →
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Recommended Products */}
        <section className="rounded-[40px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-medium text-red-400 block mb-2">
                Recommended Platforms
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-normal text-white">
                Products built for {industry.name}
              </h2>
            </div>
            <Link
              to="/products"
              className="text-sm font-medium text-white hover:text-red-300 inline-flex items-center gap-1.5"
            >
              View full suite <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommendedProducts.map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                className="group rounded-[22px] bg-midnight-card border border-white/10 hover:bg-[#EEF2F7] hover:text-midnight p-6 transition-colors duration-300"
              >
                <ProductIcon
                  name={p.iconName}
                  className="w-5 h-5 text-red-400 group-hover:text-brand-crimson mb-4 transition-colors"
                />
                <h3 className="text-lg font-display font-medium text-white group-hover:text-midnight transition-colors mb-1.5">
                  {p.name}
                </h3>
                <p className="text-sm text-slate-300 group-hover:text-ink-700 transition-colors">
                  {p.menuDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Recommended Solutions */}
        {recommendedSolutions.length > 0 && (
          <section className="space-y-4">
            <span className="text-xs font-medium text-ink-500 uppercase tracking-[0.1em] block">
              Related Solution Practices
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {recommendedSolutions.map((sol) => (
                <Link
                  key={sol.slug}
                  to={`/solutions/${sol.slug}`}
                  className="text-base font-display text-ink-900 underline underline-offset-4 decoration-slate-300 hover:text-brand-crimson hover:decoration-brand-crimson transition-colors"
                >
                  {sol.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {industry.faqs.length > 0 && (
          <section className="max-w-3xl mx-auto w-full">
            <h2 className="text-2xl md:text-3xl font-display font-normal text-ink-900 text-center mb-8">
              Common questions
            </h2>
            <div className="border-t border-slate-200 divide-y divide-slate-200">
              {industry.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="text-base font-medium text-ink-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-slate-400 shrink-0 transition-transform",
                          isOpen && "rotate-180 text-brand-crimson"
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
          </section>
        )}

        {/* CTA */}
        <section className="rounded-[40px] bg-block-aqua px-8 py-12 md:px-14 md:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-[32px] font-display font-normal text-midnight mb-2">
              Tailor a walkthrough for {industry.name}
            </h2>
            <p className="text-sm sm:text-base text-ink-700">
              See how our products and delivery teams align with your operations.
            </p>
          </div>
          <Link
            to={`/request-demo?industry=${industry.slug}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors shrink-0"
          >
            Schedule a Demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
