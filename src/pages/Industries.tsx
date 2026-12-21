import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES_DATA } from "@/src/data/industries";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.12 } as const;

export default function Industries() {
  return (
    <div className="w-full bg-white">
      <SeoHead
        title="Industries We Serve"
        description="Enterprise technology products and implementation solutions tailored for Financial Services, Construction, Logistics, Manufacturing, Healthcare, Education, Government, Energy, Retail, and Professional Services."
        path="/industries"
      />

      {/* Header */}
      <section className="bg-surface-neutral/70 border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, filter: "blur(5px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="lg:col-span-7 space-y-4"
            >
              <span className="text-xs font-medium text-brand-crimson block">
                Industries We Serve
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
                Built for the realities of ten core industries
              </h1>
              <p className="text-base sm:text-lg text-ink-500 leading-relaxed max-w-2xl">
                Every sector operates with distinct governance, field, compliance, and customer workflows. Explore how Macklemore platforms and delivery teams adapt to your environment.
              </p>
            </motion.div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <Link
                to="/request-demo"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
              >
                Schedule a Walkthrough
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 md:py-20 space-y-16">
        {/* 10 Industries Grid */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {INDUSTRIES_DATA.map((ind, idx) => (
            <motion.article
              key={ind.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT}
              transition={{
                duration: 0.4,
                delay: Math.min(idx * 0.03, 0.18),
                ease: EASE_OUT,
              }}
              className="group flex flex-col"
            >
              <Link
                to={`/industries/${ind.slug}`}
                className="aspect-[16/10] w-full rounded-[24px] overflow-hidden bg-surface-neutral block"
              >
                <img
                  src={ind.image}
                  alt={ind.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </Link>
              <div className="mt-5 flex flex-col flex-1">
                <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-brand-crimson mb-1.5">
                  Sector {String(idx + 1).padStart(2, "0")}
                </span>
                <Link to={`/industries/${ind.slug}`}>
                  <h2 className="text-[22px] font-display font-normal text-ink-900 group-hover:text-brand-crimson transition-colors mb-2 leading-snug">
                    {ind.name}
                  </h2>
                </Link>
                <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-5">
                  {ind.headline}
                </p>
                <Link
                  to={`/industries/${ind.slug}`}
                  className="mt-auto bg-surface-neutral group-hover:bg-surface-mist rounded-full px-5 py-3 flex items-center justify-between text-sm font-medium text-ink-900 transition-colors"
                >
                  <span>Explore {ind.name}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </section>

        {/* Bottom CTA */}
        <section className="rounded-[40px] bg-block-sky px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-display font-normal text-midnight mb-2">
              Operating in a specialized sector?
            </h2>
            <p className="text-sm sm:text-base text-ink-700">
              Share your workflows and compliance requirements—our team configures solutions to fit how your organization runs.
            </p>
          </div>
          <Link
            to="/request-demo"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-midnight hover:bg-brand-crimson text-white text-sm font-medium transition-colors shrink-0"
          >
            Talk to Our Team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
