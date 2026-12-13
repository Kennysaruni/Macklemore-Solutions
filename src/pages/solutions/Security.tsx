import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { useProducts } from "../../context/DataContext";
import ProductLogo from "../../components/ProductLogo";
import { usePageMeta } from "../../lib/seo";

export default function Security() {
  const { visibleProducts } = useProducts();
  const connectedProducts = ["secure360", "boardintel", "docusecure"]
    .map((slug) => visibleProducts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  usePageMeta({
    title: "Cybersecurity & Privacy Solutions",
    description:
      "Identity hardening, partner-delivered endpoint security, backup recovery, and regulatory privacy governance.",
    canonicalPath: "/solutions/security",
  });

  const pillars = [
    {
      title: "Identity & Access Governance",
      desc: "Enforce SSO, MFA, and least-privilege access across cloud and local systems.",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Partner Endpoint & Monitoring",
      desc: "Deploy vetted EDR/MDR monitoring through qualified security technology partners.",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Backup & Recovery Readiness",
      desc: "Isolated encrypted backups and documented incident recovery playbooks.",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "Privacy & Risk Alignment",
      desc: "Practical technical controls aligned with NDPA 2023 and Canadian PIPEDA.",
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1500&q=80"
          alt="Enterprise cybersecurity operations"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/solutions" className="hover:text-white">Solutions</Link>
            <span>/</span>
            <span className="text-white font-semibold">Cybersecurity &amp; Privacy</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-blue">
              <ShieldCheck className="w-3.5 h-3.5" />
              Security Practice
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-tight">
              Protect Identities, Infrastructure &amp; Confidential Decisions
            </h1>
            <p className="text-lg text-slate-300 leading-snug">
              Practical cybersecurity architecture, partner-delivered endpoint defense, and verifiable data governance.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/request-demo?product=secure360&intent=info"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors"
              >
                Request Security Assessment <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/products/secure360"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold"
              >
                Explore Secure360
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Controls */}
      <section className="py-10 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 grid sm:grid-cols-3 gap-5">
          {[
            { title: "Zero-Trust Access", desc: "SSO, adaptive MFA, and clean employee offboarding." },
            { title: "Verified Backups", desc: "Tested recovery drills protecting critical data." },
            { title: "Transparent Governance", desc: "Delivered via vetted technology partners with clear SLAs." },
          ].map((item) => (
            <div key={item.title} className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display font-bold text-navy-800 text-base">{item.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-800 mb-6">
            Core Security Capabilities
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((item) => (
              <div key={item.title} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                <div className="h-40 bg-slate-100 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-base text-navy-800 mb-1.5">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-snug">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Products */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="text-xl font-display font-bold text-navy-800 mb-4">
            Related Security &amp; Governance Products
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {connectedProducts.map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-brand-blue/40 transition-all flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ProductLogo slug={p.slug} customLogoUrl={p.customLogoUrl} size="md" />
                  <div className="min-w-0">
                    <div className="font-display font-bold text-navy-800 group-hover:text-brand-blue">{p.name}</div>
                    <div className="text-xs text-slate-500 truncate">{p.tagline}</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-blue shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
