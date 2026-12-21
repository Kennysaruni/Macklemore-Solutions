import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Layers, ShieldCheck, Check } from "lucide-react";
import { CORE_SOLUTIONS, getSolutionBySlug } from "@/src/data/solutions";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.12 } as const;

const DELIVERY_STEPS = [
  {
    num: "01",
    title: "Discovery",
    desc: "Map workflows, constraints, and priority outcomes with stakeholders.",
  },
  {
    num: "02",
    title: "Architecture",
    desc: "Design platform roles, integrations, and phased rollout scope.",
  },
  {
    num: "03",
    title: "Deployment",
    desc: "Configure, migrate, and validate systems with minimal disruption.",
  },
  {
    num: "04",
    title: "Training",
    desc: "Prepare administrators and frontline teams for confident adoption.",
  },
  {
    num: "05",
    title: "Ongoing Support",
    desc: "Monitor performance, maintain controls, and optimize quarterly.",
  },
];

export default function Solutions() {
  const aiEducation = getSolutionBySlug("ai-education");

  return (
    <div className="w-full bg-white">
      <SeoHead
        title="Enterprise Technology Solutions"
        description="Eight core technology practice areas covering AI & automation, cybersecurity, cloud infrastructure, systems integration, digital transformation, managed technology, data intelligence, and advisory."
        path="/solutions"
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
                Technology Delivery &amp; Solutions
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
                End-to-end delivery from strategy through ongoing care
              </h1>
              <p className="text-base sm:text-lg text-ink-500 leading-relaxed max-w-2xl">
                Software alone doesn&apos;t transform operations. Macklemore pairs twelve purpose-built platforms with eight disciplined delivery practices so implementations land cleanly and stay dependable.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-5 flex lg:justify-end gap-3 flex-wrap"
            >
              <Link
                to="/request-demo"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
              >
                Schedule a Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center px-6 py-3.5 rounded-full bg-white border border-slate-300 hover:border-ink-900 text-ink-900 text-sm font-medium transition-colors"
              >
                Explore Products
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8 Core Solutions Grid */}
      <section className="max-w-[1180px] mx-auto px-6 py-16 md:py-20 space-y-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_SOLUTIONS.map((sol, idx) => (
            <motion.div
              key={sol.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT}
              transition={{
                duration: 0.4,
                delay: Math.min(idx * 0.04, 0.2),
                ease: EASE_OUT,
              }}
            >
              <Link
                to={`/solutions/${sol.slug}`}
                className="group h-full flex flex-col rounded-[28px] border border-slate-200/80 hover:border-slate-300 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(10,17,40,0.16)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-surface-neutral">
                  <img
                    src={sol.image}
                    alt={sol.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[11px] font-medium text-brand-crimson tracking-wider block mb-2">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl font-display font-normal text-ink-900 group-hover:text-brand-crimson transition-colors mb-2 leading-snug">
                    {sol.name}
                  </h2>
                  <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-5">
                    {sol.shortDesc}
                  </p>
                  <div className="mt-auto bg-surface-neutral group-hover:bg-surface-mist rounded-full px-4 py-2.5 flex items-center justify-between text-xs font-medium text-ink-900 transition-colors">
                    <span>Explore practice</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Companion Enablement Strip (AI Education) */}
        {aiEducation && (
          <div className="rounded-[36px] bg-block-champagne p-8 sm:p-12 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="text-xs font-medium text-ink-700 block">
                Companion Enablement Program
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-normal text-midnight">
                {aiEducation.name}
              </h2>
              <p className="text-sm sm:text-base text-ink-700 leading-relaxed max-w-2xl">
                {aiEducation.heroSummary}
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <Link
                to="/solutions/ai-education"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-midnight hover:bg-brand-crimson text-white text-sm font-medium transition-colors"
              >
                Explore AI Education
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* Midnight Delivery Framework Band */}
        <section className="rounded-[40px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-12 lg:p-14 space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-300">
              <Layers className="w-4 h-4 text-red-400" />
              How We Deliver
            </div>
            <h2 className="text-3xl md:text-[36px] font-display font-normal leading-tight">
              A consistent five-phase implementation standard
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-4 border-t border-white/10">
            {DELIVERY_STEPS.map((step) => (
              <div key={step.num} className="space-y-2">
                <span className="text-xs font-medium text-red-400 tracking-wider">
                  {step.num}
                </span>
                <h3 className="text-lg font-display font-medium text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Check className="w-4 h-4 text-red-400" />
              Documented architecture &amp; handover
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-red-400" />
              Role-based access &amp; governance reviews
            </span>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-[40px] bg-block-aqua px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-display font-normal text-midnight mb-2">
              Plan your next initiative with us
            </h2>
            <p className="text-sm sm:text-base text-ink-700">
              Start with a focused discovery conversation to map priorities, integrations, and timeline.
            </p>
          </div>
          <Link
            to="/request-demo"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors shrink-0"
          >
            Schedule a Demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </section>
    </div>
  );
}
