import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Briefcase, Users, Star, CheckCircle2 } from "lucide-react";
import { usePageMeta } from "../lib/seo";

export default function Careers() {
  usePageMeta({
    title: "Careers at Macklemore Solutions",
    description:
      "Build your career on real enterprise AI, software, and cybersecurity projects across North America and West Africa.",
    canonicalPath: "/careers",
  });

  const pathways = [
    {
      icon: GraduationCap,
      title: "Student Programs",
      desc: "Foundational mentorship and practical AI skill-building.",
      image:
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=80",
    },
    {
      icon: Briefcase,
      title: "Internships",
      desc: "Live enterprise projects, engineering coaching, and real delivery.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80",
    },
    {
      icon: Users,
      title: "Entry-Level Roles",
      desc: "Ship production workflows with peer mentoring and growth paths.",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=700&q=80",
    },
    {
      icon: Star,
      title: "Experienced Talent",
      desc: "Lead architecture, AI delivery, and multi-region client programs.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1500&q=80"
          alt="Macklemore team collaborating"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/60" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Careers</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block">
              Careers at Macklemore
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-tight">
              Real Projects. Real Mentorship. Real Impact.
            </h1>
            <p className="text-lg text-slate-300 leading-snug">
              Join a multidisciplinary team shipping enterprise AI, automation, and cybersecurity across the USA, Canada, and Nigeria.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/careers/positions"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors"
              >
                View Open Positions <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold"
              >
                Meet Leadership
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Chips */}
      <section className="py-8 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          {[
            "Global AI & automation projects",
            "Hybrid & remote flexibility",
            "Structured training & certifications",
            "Inclusive engineering culture",
          ].map((perk) => (
            <div key={perk} className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-800">
              <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
              <span>{perk}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Pathways Grid */}
      <section className="py-14 bg-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800">
              Career Pathways
            </h2>
            <Link to="/careers/positions" className="text-sm font-semibold text-brand-blue hover:underline inline-flex items-center gap-1">
              Open Roles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pathways.map((path) => {
              const Icon = path.icon;
              return (
                <div key={path.title} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                  <div className="h-40 bg-slate-100 overflow-hidden">
                    <img src={path.image} alt={path.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 flex-1">
                    <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-brand-blue mb-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-bold text-base text-navy-800 mb-1">{path.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-snug">{path.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
