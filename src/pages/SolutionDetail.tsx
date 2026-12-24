import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  AlertCircle,
  Check,
  Users,
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import { getSolutionBySlug } from "@/src/data/solutions";
import { getIndustryBySlug } from "@/src/data/industries";
import { useProducts } from "@/src/context/DataContext";
import { ProductIcon } from "@/src/components/ProductIcon";
import SeoHead from "@/src/components/SeoHead";
import { trackEvent } from "@/src/lib/analytics";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface SolutionDetailProps {
  forcedSlug?: string;
}

export default function SolutionDetail({ forcedSlug }: SolutionDetailProps) {
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const slug = forcedSlug || routeSlug;
  const solution = getSolutionBySlug(slug);
  const { products } = useProducts();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setOpenFaq(0);
    if (solution) {
      trackEvent("solution_view", {
        solution_slug: solution.slug,
        solution_name: solution.name,
      });
    }
  }, [slug, solution?.slug]);

  if (!solution) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center">
        <h1 className="text-3xl font-display font-normal text-ink-900 mb-4">
          Solution practice not found.
        </h1>
        <Link
          to="/solutions"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson text-white text-sm font-medium"
        >
          View All Solutions
        </Link>
      </div>
    );
  }

  const relatedProducts = solution.relatedProductSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const relatedIndustries = solution.relatedIndustrySlugs
    .map((s) => getIndustryBySlug(s))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://macklemoresolutions.com/" },
      { "@type": "ListItem", position: 2, name: "Solutions", item: "https://macklemoresolutions.com/solutions" },
      { "@type": "ListItem", position: 3, name: solution.name, item: `https://macklemoresolutions.com/solutions/${solution.slug}` },
    ],
  };

  return (
    <div className="w-full bg-white">
      <SeoHead
        title={`${solution.name} Solutions`}
        description={solution.heroSummary}
        path={`/solutions/${solution.slug}`}
        image={solution.image}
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
            <Link to="/solutions" className="hover:text-ink-900 transition-colors">
              Solutions
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-ink-900">{solution.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, filter: "blur(5px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="text-xs font-medium text-brand-crimson block">
                Solution Practice
              </span>
              <h1 className="text-4xl sm:text-5xl font-display font-normal text-ink-900 leading-[1.06] tracking-[-0.025em]">
                {solution.name}
              </h1>
              <p className="text-xl text-ink-700 leading-snug">
                {solution.tagline}
              </p>
              <p className="text-base text-ink-500 leading-relaxed max-w-xl">
                {solution.heroSummary}
              </p>

              <div className="flex items-start gap-2 text-xs text-ink-500">
                <Users className="w-3.5 h-3.5 text-brand-crimson shrink-0 mt-0.5" />
                <span>
                  <strong className="text-ink-900 font-medium">
                    Key stakeholders:{" "}
                  </strong>
                  {solution.buyerPersonas.join(" · ")}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/request-demo?solution=${solution.slug}`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
                >
                  Schedule a Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/solutions"
                  className="inline-flex items-center px-6 py-3.5 rounded-full bg-white border border-slate-300 hover:border-ink-900 text-ink-900 text-sm font-medium transition-colors"
                >
                  All Solutions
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
                  src={solution.image}
                  alt={solution.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-16">
        {/* Challenge vs Outcomes Bento */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="rounded-[32px] bg-surface-neutral p-8 sm:p-10">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-500 mb-3">
              <AlertCircle className="w-4 h-4 text-slate-400" />
              Operational Challenge
            </div>
            <h2 className="text-2xl font-display font-normal text-ink-900 mb-3">
              {solution.executiveChallenge.title}
            </h2>
            <p className="text-sm text-ink-500 leading-relaxed mb-6">
              {solution.executiveChallenge.summary}
            </p>
            <ul className="border-t border-slate-200 divide-y divide-slate-200">
              {solution.executiveChallenge.painPoints.map((pt) => (
                <li
                  key={pt}
                  className="py-3 flex items-start gap-3 text-sm text-ink-700"
                >
                  <span aria-hidden="true" className="text-slate-400">
                    —
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[32px] bg-block-aqua p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-900 mb-3">
                <Check className="w-4 h-4 text-brand-crimson" />
                Target Outcomes
              </div>
              <h2 className="text-2xl font-display font-normal text-midnight mb-5">
                Practical results your teams can measure
              </h2>
              <ul className="border-t border-ink-900/15 divide-y divide-ink-900/15">
                {solution.outcomes.map((o) => (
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
          </div>
        </section>

        {/* Scope of Delivery + Online Illustration */}
        <section className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <figure className="rounded-[32px] bg-surface-neutral p-8 flex flex-col items-center">
              <img
                src={solution.illustration}
                alt={solution.illustrationAlt}
                className="w-full max-h-[250px] object-contain"
              />
              <figcaption className="mt-4 text-xs text-ink-500 text-center">
                Concept illustration
              </figcaption>
            </figure>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-medium text-brand-crimson block mb-2">
                Scope of Delivery
              </span>
              <h2 className="text-3xl font-display font-normal text-ink-900">
                What is included in this practice
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {solution.deliveryScope.map((item, i) => (
                <div
                  key={item.title}
                  className="rounded-[22px] border border-slate-200/80 p-5"
                >
                  <span className="text-xs font-medium text-brand-crimson block mb-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-display font-medium text-ink-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="rounded-[40px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-medium text-red-400 block mb-2">
                  Connected Platforms
                </span>
                <h2 className="text-2xl md:text-3xl font-display font-normal text-white">
                  Products supporting {solution.name}
                </h2>
              </div>
              <Link
                to="/products"
                className="text-sm font-medium text-white hover:text-red-300 inline-flex items-center gap-1.5"
              >
                All 12 products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProducts.map((p) => (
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
        )}

        {/* Industries + FAQs */}
        {relatedIndustries.length > 0 && (
          <section className="space-y-4">
            <span className="text-xs font-medium text-ink-500 uppercase tracking-[0.1em] block">
              Key Industries
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {relatedIndustries.map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/industries/${ind.slug}`}
                  className="text-base font-display text-ink-900 underline underline-offset-4 decoration-slate-300 hover:text-brand-crimson hover:decoration-brand-crimson transition-colors"
                >
                  {ind.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        {solution.faqs.length > 0 && (
          <section className="max-w-3xl mx-auto w-full">
            <h2 className="text-2xl md:text-3xl font-display font-normal text-ink-900 text-center mb-8">
              Frequently asked questions
            </h2>
            <div className="border-t border-slate-200 divide-y divide-slate-200">
              {solution.faqs.map((faq, idx) => {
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
        <section className="rounded-[40px] bg-block-apricot px-8 py-12 md:px-14 md:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl md:text-[32px] font-display font-normal text-midnight mb-2">
              Discuss {solution.name} for your organization
            </h2>
            <p className="text-sm sm:text-base text-ink-700">
              Align on scope, integrations, and a realistic rollout schedule with our specialists.
            </p>
          </div>
          <Link
            to={`/request-demo?solution=${solution.slug}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors shrink-0"
          >
            Schedule a Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
