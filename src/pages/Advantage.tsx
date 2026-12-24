import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Check, ShieldCheck, Layers, Workflow, Users } from "lucide-react";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const PRINCIPLES = [
  {
    icon: Layers,
    num: "01",
    title: "Product-led, not tool-sprawled",
    desc: "Twelve cohesive platforms designed to work individually or connect cleanly under one governance standard.",
  },
  {
    icon: Workflow,
    num: "02",
    title: "Implementation before hype",
    desc: "We map real workflows, approvals, and bottlenecks first so software fits how teams actually operate.",
  },
  {
    icon: ShieldCheck,
    num: "03",
    title: "Governance & security built in",
    desc: "Role-based access, documented handover, and partner-backed endpoint controls treated as defaults.",
  },
  {
    icon: Users,
    num: "04",
    title: "Long-term adoption focus",
    desc: "Structured training, administrator guides, and responsive post-launch support keep teams confident.",
  },
];

const DELIVERY_STEPS = [
  { num: "01", title: "Discovery", desc: "Stakeholder workshops, workflow audit, and priority scope." },
  { num: "02", title: "Demonstration", desc: "Live tailored walkthrough aligned to your daily scenarios." },
  { num: "03", title: "Deployment", desc: "Phased configuration, integrations, and clean data migration." },
  { num: "04", title: "Training", desc: "Role-specific onboarding for admins and frontline teams." },
  { num: "05", title: "Ongoing Support", desc: "Monitoring, updates, and quarterly optimization reviews." },
];

export default function Advantage() {
  return (
    <div className="w-full bg-white">
      <SeoHead
        title="Why Macklemore"
        description="Discover Macklemore Solutions' product-led approach, five-phase implementation discipline, and commitment to operational governance."
        path="/advantage"
      />

      <section className="bg-surface-neutral/70 border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-[1180px] mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="text-xs font-medium text-brand-crimson block">
              Why Macklemore
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
              Enterprise clarity without the friction of stitching vendors together
            </h1>
            <p className="text-base sm:text-lg text-ink-500 leading-relaxed max-w-2xl">
              Organizations choose Macklemore to unite purpose-built platforms, structured delivery, and accountable ongoing care under one partner.
            </p>
            <Link
              to="/request-demo"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
            >
              Schedule a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="lg:col-span-5">
            <figure className="rounded-[32px] bg-white border border-slate-200/80 p-8 flex flex-col items-center">
              <img
                src="/illustrations/advisory.svg"
                alt="Concept illustration representing collaborative delivery and advisory"
                className="w-full max-h-[240px] object-contain"
              />
            </figure>
          </div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-16">
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="rounded-[28px] bg-surface-neutral p-7 flex flex-col justify-between gap-6"
              >
                <div className="flex items-start justify-between">
                  <Icon className="w-5 h-5 text-brand-crimson stroke-[1.75]" />
                  <span className="text-xs font-medium text-ink-500">
                    {item.num}
                  </span>
                </div>
                <div>
                  <h2 className="text-lg font-display font-medium text-ink-900 mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-ink-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        <section className="rounded-[40px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-12 lg:p-14 space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs font-medium text-red-400 block mb-2">
              Five-Phase Delivery
            </span>
            <h2 className="text-3xl font-display font-normal text-white">
              Predictable execution from discovery to ongoing support
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-4 border-t border-white/10">
            {DELIVERY_STEPS.map((step) => (
              <div key={step.num} className="space-y-2">
                <span className="text-xs font-medium text-red-400">
                  {step.num}
                </span>
                <h3 className="text-lg font-display font-medium text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[40px] bg-block-apricot p-10 sm:p-14 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <h2 className="text-3xl font-display font-normal text-midnight">
              What you can expect on every engagement
            </h2>
            <p className="text-sm sm:text-base text-ink-700 leading-relaxed">
              Clear scoping, realistic schedules, transparent ownership, and zero inflated promises.
            </p>
          </div>
          <ul className="border-t border-ink-900/15 divide-y divide-ink-900/15">
            {[
              "Documented requirements, roles, and integration boundaries",
              "Direct access to implementation leads during rollout",
              "Practical administrator and team training before handover",
              "Ongoing optimization options aligned to your growth",
            ].map((point) => (
              <li
                key={point}
                className="py-3.5 flex items-start gap-3 text-sm font-medium text-midnight"
              >
                <Check className="w-4 h-4 text-ink-900 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
