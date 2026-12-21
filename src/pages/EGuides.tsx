import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2 } from "lucide-react";
import { useEGuides } from "../context/DataContext";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function EGuides() {
  const { eguides, loading } = useEGuides();

  return (
    <div className="w-full bg-white">
      <SeoHead
        title="eGuides & Whitepapers"
        description="Structured reference guides and whitepapers for leadership teams modernizing enterprise operations."
        path="/eguides"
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
              eGuides &amp; Whitepapers
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
              Reference guides for enterprise decision-makers
            </h1>
            <p className="text-base sm:text-lg text-ink-500 leading-relaxed">
              Clear, structured guides designed to help organizations evaluate, plan, and implement modern technology systems.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-16">
        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-brand-crimson" />
          </div>
        ) : eguides.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {eguides.map((resource) => (
              <Link
                key={resource.id}
                to={`/eguides/${resource.id}`}
                className="group flex flex-col rounded-[28px] border border-slate-200/80 overflow-hidden bg-white hover:shadow-[0_18px_40px_-20px_rgba(10,17,40,0.14)] transition-all"
              >
                <div className="aspect-[16/10] bg-surface-neutral overflow-hidden">
                  {resource.image_url && (
                    <img
                      src={resource.image_url}
                      alt={resource.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-brand-crimson mb-2">
                    eGuide · Free Resource
                  </span>
                  <h2 className="text-xl font-display font-normal text-ink-900 group-hover:text-brand-crimson transition-colors mb-2 leading-snug">
                    {resource.title}
                  </h2>
                  <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-6">
                    {resource.description}
                  </p>
                  <div className="mt-auto bg-surface-neutral group-hover:bg-surface-mist rounded-full px-5 py-2.5 flex items-center justify-between text-xs font-medium text-ink-900">
                    <span>Read guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-[32px] bg-surface-neutral p-12 text-center space-y-4">
            <h2 className="text-2xl font-display font-normal text-ink-900">
              Browse our 12 executive product briefs
            </h2>
            <p className="text-sm text-ink-500">
              New whitepapers appear here as soon as they are published.
            </p>
            <Link
              to="/resources#brochures"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-crimson text-white text-sm font-medium"
            >
              View Product Brochures <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
