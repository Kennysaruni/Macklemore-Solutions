import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { usePlaybooks } from "../context/DataContext";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const STEPS = [
  { num: "01", title: "Identify", desc: "Pinpoint a high-friction operational workflow." },
  { num: "02", title: "Select", desc: "Choose the playbook aligned to that team." },
  { num: "03", title: "Configure", desc: "Follow the practical rollout sequence." },
  { num: "04", title: "Validate", desc: "Test adoption and approval accuracy." },
  { num: "05", title: "Scale", desc: "Extend proven workflows across units." },
];

export default function Playbooks() {
  const { playbooks, loading } = usePlaybooks();

  return (
    <div className="w-full bg-white">
      <SeoHead
        title="AI Playbooks"
        description="Structured step-by-step frameworks for implementing AI and automation across business operations."
        path="/playbooks"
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
              AI Playbooks
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
              Structured frameworks for practical AI and automation
            </h1>
            <p className="text-base sm:text-lg text-ink-500 leading-relaxed">
              Actionable rollout blueprints centered on real business workflows, system integration, and clear ownership.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-16">
        <section className="grid md:grid-cols-2 gap-6">
          <div className="rounded-[32px] bg-surface-neutral p-8 sm:p-10 space-y-4">
            <h2 className="text-2xl font-display font-normal text-ink-900">
              What each playbook includes
            </h2>
            <ul className="border-t border-slate-200 divide-y divide-slate-200">
              {[
                "Clear problem definition and operational use cases",
                "Step-by-step implementation framework",
                "Recommended platform and integration architecture",
                "Key performance checkpoints to track adoption",
              ].map((item) => (
                <li
                  key={item}
                  className="py-3 flex items-start gap-3 text-sm text-ink-700"
                >
                  <Check className="w-4 h-4 text-brand-crimson shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[32px] bg-block-aqua p-8 sm:p-10 space-y-4">
            <h2 className="text-2xl font-display font-normal text-midnight">
              Built for real environments
            </h2>
            <ul className="border-t border-ink-900/15 divide-y divide-ink-900/15">
              {[
                "Practical execution over abstract theory",
                "Clean integration into existing software",
                "Clear human review and governance checkpoints",
                "Scalable structures that evolve with your team",
              ].map((item) => (
                <li
                  key={item}
                  className="py-3 flex items-start gap-3 text-sm font-medium text-midnight"
                >
                  <Check className="w-4 h-4 text-ink-900 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-3xl font-display font-normal text-ink-900">
            Published playbooks
          </h2>
          {loading ? (
            <div className="py-12 flex justify-center">
              <Loader2 className="w-7 h-7 animate-spin text-brand-crimson" />
            </div>
          ) : playbooks.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {playbooks.map((playbook) => (
                <Link
                  key={playbook.id}
                  to={`/playbooks/${playbook.id}`}
                  className="group flex flex-col rounded-[28px] border border-slate-200/80 overflow-hidden bg-white hover:shadow-[0_18px_40px_-20px_rgba(10,17,40,0.14)] transition-all"
                >
                  <div className="aspect-[16/10] bg-surface-neutral overflow-hidden">
                    {playbook.image_url && (
                      <img
                        src={playbook.image_url}
                        alt={playbook.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-display font-normal text-ink-900 group-hover:text-brand-crimson transition-colors mb-2 leading-snug">
                      {playbook.title}
                    </h3>
                    <p className="text-sm text-ink-500 leading-relaxed flex-1 mb-6">
                      {playbook.description}
                    </p>
                    <div className="mt-auto bg-surface-neutral group-hover:bg-surface-mist rounded-full px-5 py-2.5 flex items-center justify-between text-xs font-medium text-ink-900">
                      <span>Explore playbook</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] bg-surface-neutral p-10 text-center space-y-3">
              <p className="text-sm text-ink-700">
                New playbooks appear here directly from our editorial CMS. Request a tailored session to walk through a rollout framework for your team.
              </p>
              <Link
                to="/request-demo?solution=automation"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-crimson text-white text-sm font-medium"
              >
                Schedule a Walkthrough <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </section>

        <section className="rounded-[40px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-12 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-display font-normal text-white">
            How to apply a playbook
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-4 border-t border-white/10">
            {STEPS.map((s) => (
              <div key={s.num} className="space-y-2">
                <span className="text-xs font-medium text-red-400">{s.num}</span>
                <h3 className="text-lg font-display font-medium text-white">{s.title}</h3>
                <p className="text-sm text-slate-300">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
