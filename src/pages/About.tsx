import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Linkedin, Layers, ShieldCheck, Cpu } from "lucide-react";
import { useTeam, usePartners } from "../context/DataContext";
import { usePageMeta } from "../lib/seo";

export default function About() {
  const { team, loading: loadingTeam } = useTeam();
  const { partners, loading: loadingPartners } = usePartners();
  const loading = loadingTeam || loadingPartners;

  usePageMeta({
    title: "About Macklemore Solutions",
    description:
      "Enterprise products, automation infrastructure, and security delivery across North America and West Africa.",
    canonicalPath: "/about",
  });

  const pillars = [
    {
      icon: Cpu,
      title: "Enterprise Products",
      desc: "12 purpose-built platforms across governance, automation, and operations.",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=700&q=80",
    },
    {
      icon: Layers,
      title: "Systems Implementation",
      desc: "Structured integration connecting ERPs, CRMs, and custom workflows.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80",
    },
    {
      icon: ShieldCheck,
      title: "Security & Managed Support",
      desc: "Partner-backed defense, training, and ongoing operational assurance.",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Full-Bleed Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1500&q=80"
          alt="Macklemore Solutions executive workspace"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">About</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              About Macklemore Solutions
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-tight">
              Smart Systems. Secure Infrastructure. Measurable Impact.
            </h1>
            <p className="text-lg text-slate-300 leading-snug">
              We build and implement enterprise technology products, automation, and security infrastructure across the USA, Canada, and Nigeria.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/request-demo"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors"
              >
                Schedule a Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What We Build Strip */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 grid md:grid-cols-3 gap-6">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                <div className="h-36 bg-slate-100 relative overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-navy-900/25" />
                </div>
                <div className="p-5 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-brand-blue shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-base text-navy-800">{item.title}</h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">{item.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-16 bg-white border-b border-slate-100 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-1.5">
                Leadership &amp; Delivery Team
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800">
                Meet the Experts Behind Macklemore
              </h2>
            </div>
            <Link to="/careers" className="text-sm font-semibold text-navy-800 hover:text-brand-blue inline-flex items-center gap-1">
              Join Our Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.length > 0 ? (
              team.map((member, i) => (
                <div
                  key={member.id || i}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-all flex flex-col"
                >
                  <div className="w-full aspect-square bg-slate-100 relative overflow-hidden">
                    {member.image_url ? (
                      <img
                        src={member.image_url}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 font-display font-bold text-3xl">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="text-base font-display font-bold text-navy-800 group-hover:text-brand-blue transition-colors">
                        {member.name}
                      </h3>
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target={member.linkedin !== "#" ? "_blank" : "_self"}
                          rel={member.linkedin !== "#" ? "noopener noreferrer" : ""}
                          className="text-slate-400 hover:text-[#0077b5] transition-colors shrink-0"
                          aria-label={`${member.name}'s LinkedIn profile`}
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs font-medium text-brand-blue mt-1">{member.role}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center text-slate-500 py-10 text-sm">
                {loading ? "Loading team members..." : "Leadership profiles will appear here shortly."}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Macklemore Summary + Partners */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-[1440px] mx-auto px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-display font-bold text-navy-800">
              How We Work With Organizations
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { title: "Strategic Delivery", desc: "Workflows tailored to real enterprise operations." },
                { title: "Verified Execution", desc: "Phased rollouts with clear accountability." },
                { title: "Ongoing Support", desc: "Continuous monitoring and staff enablement." },
              ].map((item) => (
                <div key={item.title} className="p-4 rounded-xl bg-white border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue mb-2" />
                  <div className="font-display font-bold text-sm text-navy-800">{item.title}</div>
                  <div className="text-xs text-slate-600 mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Technology &amp; Delivery Partners
            </div>
            {partners.length > 0 ? (
              <div className="flex flex-wrap items-center gap-6">
                {partners.map((p) => (
                  <img key={p.id} src={p.logo_url} alt={p.name} className="h-8 object-contain" />
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-slate-600">
                  Collaborating with vetted infrastructure, security, and implementation partners.
                </p>
                <Link to="/partners" className="text-xs font-semibold text-brand-blue hover:underline shrink-0">
                  Partner With Us →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
