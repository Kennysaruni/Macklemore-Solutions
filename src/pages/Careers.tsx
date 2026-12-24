import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Briefcase, Users, Star, Check } from "lucide-react";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const PATHWAYS = [
  {
    icon: GraduationCap,
    title: "Student Programs",
    desc: "Foundational training, mentorship, and practical AI skill-building for students.",
  },
  {
    icon: Briefcase,
    title: "Internships",
    desc: "Hands-on project experience, coaching, and exposure to enterprise systems.",
  },
  {
    icon: Users,
    title: "Entry-Level Roles",
    desc: "Real work on automation and product deployments alongside experienced mentors.",
  },
  {
    icon: Star,
    title: "Experienced Talent",
    desc: "Lead architecture, guide enterprise rollouts, and shape platform innovation.",
  },
];

export default function Careers() {
  return (
    <div className="w-full bg-white">
      <SeoHead
        title="Careers"
        description="Build your career at Macklemore Solutions across AI, automation, cybersecurity, cloud architecture, and enterprise delivery."
        path="/careers"
      />

      <section className="bg-surface-neutral/70 border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-[1180px] mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="text-xs font-medium text-brand-crimson block">
              Careers at Macklemore
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
              Build your future on real projects and meaningful impact
            </h1>
            <p className="text-base sm:text-lg text-ink-500 leading-relaxed">
              Opportunities for students, interns, and experienced specialists working across AI, automation, cybersecurity, and enterprise systems.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/careers/positions"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
              >
                View Open Positions
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center px-6 py-3.5 rounded-full bg-white border border-slate-300 hover:border-ink-900 text-ink-900 text-sm font-medium transition-colors"
              >
                About Our Team
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <div className="aspect-[4/3] rounded-[32px] overflow-hidden bg-slate-200">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Team collaborating in a modern technology workplace"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-16">
        <section className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7 space-y-6">
            <h2 className="text-3xl font-display font-normal text-ink-900">
              Career pathways
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {PATHWAYS.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="rounded-[24px] bg-surface-neutral p-6 space-y-3"
                  >
                    <Icon className="w-5 h-5 text-brand-crimson stroke-[1.75]" />
                    <h3 className="text-lg font-display font-medium text-ink-900">
                      {p.title}
                    </h3>
                    <p className="text-sm text-ink-500 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-5 rounded-[32px] bg-block-champagne p-8 sm:p-10 space-y-6">
            <h2 className="text-2xl font-display font-normal text-midnight">
              Why join Macklemore
            </h2>
            <ul className="border-t border-ink-900/15 divide-y divide-ink-900/15">
              {[
                "Meaningful enterprise AI and automation deployments",
                "Hybrid and remote work flexibility",
                "Structured mentorship and continuous learning",
                "Collaborative, inclusive global team culture",
                "Clear pathways for professional growth",
              ].map((item) => (
                <li
                  key={item}
                  className="py-3.5 flex items-start gap-3 text-sm font-medium text-midnight"
                >
                  <Check className="w-4 h-4 text-ink-900 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-[40px] bg-midnight livera-crosshair-bg text-white px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-display font-normal text-white mb-2">
              Ready for your next chapter?
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Explore current openings or reach out to our recruitment team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/careers/positions"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
            >
              View Open Positions
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3.5 rounded-full bg-white text-midnight text-sm font-medium hover:bg-surface-mist transition-colors"
            >
              Contact Recruitment
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
