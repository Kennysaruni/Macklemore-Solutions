import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SOLUTIONS_CATALOG } from "../data/solutions";
import { useProducts } from "../context/DataContext";
import ProductLogo from "../components/ProductLogo";
import { usePageMeta } from "../lib/seo";

export default function Solutions() {
  const { visibleProducts } = useProducts();

  usePageMeta({
    title: "Enterprise Solutions & Delivery Practices",
    description:
      "Advisory, integration, cybersecurity, cloud infrastructure, and managed technology practices from Macklemore Solutions.",
    canonicalPath: "/solutions",
  });

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Hero Banner */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1500&q=80"
          alt="Enterprise technology delivery team"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/70" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-4 flex items-center gap-2">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">Solutions</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue block mb-2">
                8 Delivery Practices
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-3">
                Advisory, Integration &amp; Managed Delivery
              </h1>
              <p className="text-base md:text-lg text-slate-300 leading-snug">
                We connect enterprise software, security hardening, and operational workflows—built around measurable business outcomes.
              </p>
            </div>
            <Link
              to="/request-demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors shrink-0"
            >
              Schedule a Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Photo-Backed Solutions Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-6 grid md:grid-cols-2 gap-6">
          {SOLUTIONS_CATALOG.map((sol) => {
            const related = sol.relatedProducts
              .map((slug) => visibleProducts.find((p) => p.slug === slug))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));

            return (
              <div
                key={sol.slug}
                className="group bg-white border border-slate-200 hover:border-navy-800/35 rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:shadow-lg"
              >
                <div>
                  <Link
                    to={sol.existingRoute || `/solutions/${sol.slug}`}
                    className="block relative h-44 bg-slate-100 overflow-hidden"
                  >
                    <img
                      src={sol.image}
                      alt={sol.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/25 to-transparent" />
                    <div className="absolute bottom-3.5 left-5 right-5 text-white">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue block mb-0.5">
                        Delivery Practice
                      </span>
                      <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
                        {sol.title}
                      </h2>
                    </div>
                  </Link>

                  <div className="p-6 space-y-4">
                    <p className="text-sm text-slate-600 leading-snug">{sol.shortDescription}</p>

                    <ul className="space-y-1.5">
                      {sol.capabilities.map((cap, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    {related.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {related.map((p) => (
                          <Link
                            key={p.slug}
                            to={`/products/${p.slug}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 hover:border-brand-blue/40 text-xs font-semibold text-navy-800"
                          >
                            <ProductLogo slug={p.slug} customLogoUrl={p.customLogoUrl} size="sm" />
                            <span>{p.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={sol.existingRoute || `/solutions/${sol.slug}`}
                    className="text-sm font-semibold text-navy-800 group-hover:text-brand-blue inline-flex items-center gap-1.5"
                  >
                    Explore Practice <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/request-demo"
                    className="text-xs font-semibold text-brand-blue hover:underline"
                  >
                    Book Scoping Call
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
