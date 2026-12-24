import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Linkedin, MapPin } from "lucide-react";
import { useTeam, usePartners } from "../context/DataContext";
import SeoHead from "@/src/components/SeoHead";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const OFFICES = [
  {
    region: "United States",
    address: "3912 Claybrook Dr, Wesley Chapel, FL 33544, United States",
    phone: "+1 (901) 608-2508",
    hours: "Mon–Fri, 9am–6pm EST",
  },
  {
    region: "Canada",
    address: "102 Bradstone Square, Scarborough, Ontario (ON), Canada",
    phone: "+1 (437) 431-6340",
    hours: "Mon–Fri, 9am–6pm EST",
  },
  {
    region: "Nigeria",
    address: "Horizon II Estate, Meadow Hallway, Ikate, Lagos, Nigeria",
    phone: "+234 816 269 8778",
    hours: "Mon–Fri, 9am–6pm WAT (by appointment)",
  },
];

export default function About() {
  const { team } = useTeam();
  const { partners } = usePartners();

  return (
    <div className="w-full bg-white">
      <SeoHead
        title="About Us"
        description="Learn about Macklemore Solutions — enterprise technology products, implementation discipline, leadership team, and verified presence across the USA, Canada, and Nigeria."
        path="/about"
      />

      {/* Hero */}
      <section className="bg-surface-neutral/70 border-b border-slate-100 py-14 md:py-20">
        <div className="max-w-[1180px] mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="text-xs font-medium text-brand-crimson block">
              About Macklemore Solutions
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-normal text-ink-900 leading-[1.08] tracking-[-0.025em]">
              Smart systems. Secure foundations. Practical execution.
            </h1>
            <p className="text-base sm:text-lg text-ink-500 leading-relaxed">
              We build and implement enterprise technology products spanning governance, AI workflow automation, analytics, and field operations—helping organizations operate securely and at scale.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
              >
                Explore Product Suite
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/advantage"
                className="inline-flex items-center px-6 py-3.5 rounded-full bg-white border border-slate-300 hover:border-ink-900 text-ink-900 text-sm font-medium transition-colors"
              >
                Why Macklemore
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <div className="aspect-[4/3] rounded-[32px] overflow-hidden bg-slate-200 shadow-[0_24px_60px_-24px_rgba(10,17,40,0.16)]">
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80"
                alt="Macklemore Solutions team collaborating on enterprise systems"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1180px] mx-auto px-6 py-16 space-y-16">
        {/* Leadership / Team */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs font-medium text-brand-crimson block mb-2">
              Leadership
            </span>
            <h2 className="text-3xl font-display font-normal text-ink-900">
              Meet the team behind Macklemore Solutions
            </h2>
          </div>

          {team.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="group rounded-[24px] bg-surface-neutral overflow-hidden flex flex-col"
                >
                  <div className="aspect-square bg-slate-200 overflow-hidden">
                    {member.image_url ? (
                      <img
                        src={member.image_url}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl font-display text-ink-500">
                        {member.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-display font-medium text-ink-900">
                        {member.name}
                      </h3>
                      <p className="text-xs text-ink-500 mt-0.5">{member.role}</p>
                    </div>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="p-2 rounded-full bg-white text-ink-700 hover:text-brand-crimson transition-colors shrink-0"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] bg-surface-neutral p-8 text-sm text-ink-700">
              Leadership profiles are managed directly through our admin portal and published here once approved by management.
            </div>
          )}
        </section>

        {/* Verified Geographic Presence */}
        <section className="rounded-[40px] bg-midnight livera-crosshair-bg text-white p-8 sm:p-12 space-y-8">
          <div className="max-w-xl">
            <span className="text-xs font-medium text-red-400 block mb-2">
              Global Presence
            </span>
            <h2 className="text-3xl font-display font-normal text-white">
              Verified offices across three markets
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {OFFICES.map((office) => (
              <div
                key={office.region}
                className="rounded-[22px] bg-midnight-card border border-white/10 p-6 space-y-3"
              >
                <div className="inline-flex items-center gap-2 text-xs font-medium text-red-400">
                  <MapPin className="w-3.5 h-3.5" />
                  {office.region}
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {office.address}
                </p>
                <div className="text-xs text-slate-400 space-y-0.5 pt-2 border-t border-white/10">
                  <div>{office.phone}</div>
                  <div>{office.hours}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Partners (only if live logos exist) */}
        {partners.length > 0 && (
          <section className="space-y-6">
            <span className="text-xs font-medium text-ink-500 uppercase tracking-[0.12em] block">
              Technology Ecosystem
            </span>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
              {partners.map((partner) => (
                <img
                  key={partner.id}
                  src={partner.logo_url}
                  alt={partner.name}
                  className="h-8 object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all"
                />
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="rounded-[40px] bg-block-aqua px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-display font-normal text-midnight mb-2">
              Ready to speak with our team?
            </h2>
            <p className="text-sm sm:text-base text-ink-700">
              Schedule a tailored walkthrough or reach out to our regional offices directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/request-demo"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
            >
              Schedule a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3.5 rounded-full bg-white text-ink-900 text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              Contact us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
