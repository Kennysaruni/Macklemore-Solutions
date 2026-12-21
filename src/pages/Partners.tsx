import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Handshake, ShieldCheck, Layers } from "lucide-react";
import { usePartners } from "../context/DataContext";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Partners() {
  const { partners } = usePartners();

  return (
    <div className="w-full bg-white">
      <SeoHead
        title="Technology & Implementation Partners"
        description="Explore Macklemore Solutions' partner ecosystem and opportunities to collaborate on enterprise deployments."
        path="/partners"
      />

      <section className="bg-surface-neutral/70 border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-[1180px] mx-auto px-6 space-y-5">
          <motion.div
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="max-w-3xl space-y-4"
          >
            <span className="text-xs font-medium text-brand-crimson block">
              Partner Ecosystem
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
              Collaborating with trusted technology and delivery leaders
            </h1>
            <p className="text-base sm:text-lg text-ink-500 leading-relaxed">
              We combine Macklemore&apos;s proprietary platforms with qualified security, cloud, and integration partners to deliver complete enterprise outcomes.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-16">
        {partners.length > 0 && (
          <section className="space-y-6">
            <span className="text-xs font-medium text-ink-500 uppercase tracking-[0.12em] block">
              Approved Ecosystem Partners
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="rounded-[24px] border border-slate-200 bg-white p-8 flex items-center justify-center min-h-[120px]"
                >
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="max-h-10 object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "Security & Infrastructure",
              desc: "Qualified technology vendors supporting endpoint monitoring, identity governance, and cloud continuity.",
            },
            {
              icon: Layers,
              title: "Integration & Systems",
              desc: "Specialized integrators helping align ERP, finance, and regional operational tools cleanly.",
            },
            {
              icon: Handshake,
              title: "Channel & Advisory",
              desc: "Consultancies and regional delivery firms co-marketing and deploying Macklemore solutions.",
            },
          ].map((track) => {
            const Icon = track.icon;
            return (
              <div
                key={track.title}
                className="rounded-[28px] bg-surface-neutral p-8 space-y-4"
              >
                <Icon className="w-6 h-6 text-brand-crimson stroke-[1.75]" />
                <h2 className="text-xl font-display font-medium text-ink-900">
                  {track.title}
                </h2>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {track.desc}
                </p>
              </div>
            );
          })}
        </section>

        <section className="rounded-[40px] bg-block-sky px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-display font-normal text-midnight mb-2">
              Interested in partnering with us?
            </h2>
            <p className="text-sm sm:text-base text-ink-700">
              Visit our Deal Room to explore active collaboration, co-sell, and vendor onboarding paths.
            </p>
          </div>
          <Link
            to="/deal-room"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-midnight hover:bg-brand-crimson text-white text-sm font-medium transition-colors shrink-0"
          >
            Open Deal Room
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
