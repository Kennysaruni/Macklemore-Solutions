import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useCaseStudies } from "../context/DataContext";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function CaseStudies() {
  const { caseStudies } = useCaseStudies();

  return (
    <div className="w-full bg-white">
      <SeoHead
        title="Case Studies"
        description="Explore operational transformation case studies published by Macklemore Solutions."
        path="/case-studies"
      />

      <section className="bg-surface-neutral/70 border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-[1180px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="max-w-3xl space-y-4"
          >
            <span className="text-xs font-medium text-brand-crimson block">
              Case Studies
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
              Practical outcomes from real deployments
            </h1>
            <p className="text-base sm:text-lg text-ink-500 leading-relaxed">
              Every case study below is approved and published directly from our editorial team—zero fabricated proof.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-12">
        {caseStudies.length > 0 ? (
          caseStudies.map((study) => (
            <article
              key={study.id}
              id={`case-${study.id}`}
              className="scroll-mt-28 rounded-[36px] border border-slate-200/80 overflow-hidden grid lg:grid-cols-12 bg-white"
            >
              <div className="lg:col-span-5 min-h-[260px] bg-surface-neutral">
                <img
                  src={
                    study.image_url ||
                    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80"
                  }
                  alt={study.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-8 sm:p-10 space-y-6">
                <div className="text-xs font-medium text-brand-crimson">
                  {study.industry} · {study.region}
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-normal text-ink-900">
                  {study.title}
                </h2>
                <div className="grid sm:grid-cols-2 gap-6 text-sm">
                  <div>
                    <div className="font-medium text-ink-900 mb-1.5">
                      Situation
                    </div>
                    <p className="text-ink-500 leading-relaxed">
                      {study.situation}
                    </p>
                  </div>
                  <div>
                    <div className="font-medium text-ink-900 mb-1.5">
                      Solution
                    </div>
                    <p className="text-ink-500 leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                </div>
                {Array.isArray(study.impact) && study.impact.length > 0 && (
                  <div className="pt-4 border-t border-slate-100">
                    <div className="text-xs font-medium uppercase tracking-[0.1em] text-ink-500 mb-3">
                      Measured Impact
                    </div>
                    <ul className="space-y-2">
                      {study.impact.map((imp) => (
                        <li
                          key={imp}
                          className="flex items-start gap-2.5 text-sm text-ink-900"
                        >
                          <Check className="w-4 h-4 text-brand-crimson shrink-0 mt-0.5" />
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-[36px] bg-surface-neutral p-12 text-center space-y-4">
            <h2 className="text-2xl font-display font-normal text-ink-900">
              Approved case studies are published here
            </h2>
            <p className="text-sm text-ink-500 max-w-lg mx-auto">
              Only verified, client-approved stories are shown publicly. Request a tailored walkthrough to see relevant reference workflows live.
            </p>
            <div className="pt-2">
              <Link
                to="/request-demo"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
              >
                Schedule a Walkthrough
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
