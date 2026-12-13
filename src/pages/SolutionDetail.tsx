import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { getSolutionBySlug } from "../data/solutions";
import { getIndustryBySlug } from "../data/industries";
import { useProducts } from "../context/DataContext";
import ProductLogo from "../components/ProductLogo";
import NotFound from "./NotFound";
import { usePageMeta } from "../lib/seo";

export default function SolutionDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { visibleProducts } = useProducts();

  const solution = getSolutionBySlug(slug || "");

  usePageMeta({
    title: solution ? `${solution.title} — Enterprise Solutions` : "Solution Not Found",
    description: solution?.shortDescription,
    canonicalPath: solution ? `/solutions/${solution.slug}` : undefined,
  });

  if (!solution) {
    return <NotFound />;
  }

  const relatedProducts = solution.relatedProducts
    .map((pSlug) => visibleProducts.find((p) => p.slug === pSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Photographic Hero */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <img
          src={solution.image}
          alt={solution.title}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/92 to-navy-900/65" />

        <div className="max-w-[1440px] mx-auto px-6 py-12 md:py-16 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link to="/solutions" className="hover:text-white">
              Solutions
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">{solution.title}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-blue">
              <Layers className="w-3.5 h-3.5" />
              Enterprise Delivery Practice
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white leading-tight">
              {solution.title}
            </h1>
            <p className="text-lg text-slate-300 leading-snug">{solution.tagline}</p>
            <div className="pt-2">
              <Link
                to="/request-demo"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold transition-colors shadow-sm"
              >
                Schedule a Consultation <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Stage Delivery Cards */}
      <section className="py-12 border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-5">
            {solution.deliveryStages.map((st, idx) => (
              <div
                key={st.stage}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80"
              >
                <div className="text-xs font-mono font-bold text-brand-blue mb-1.5">
                  0{idx + 1} • {st.stage}
                </div>
                <p className="text-sm text-navy-800 font-medium leading-snug">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges / Capabilities / Outcomes */}
      <section className="py-12 border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-slate-200 bg-white">
            <h2 className="text-base font-display font-bold text-navy-800 mb-4">
              Problems Solved
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {solution.challenges.map((c, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 bg-white">
            <h2 className="text-base font-display font-bold text-navy-800 mb-4">
              What We Deliver
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {solution.capabilities.map((c, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50">
            <h2 className="text-base font-display font-bold text-navy-800 mb-4">
              Business Outcomes
            </h2>
            <ul className="space-y-2.5 text-sm text-navy-800 font-medium">
              {solution.outcomes.map((o, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-navy-800 shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Connected Products & Industries */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-[1440px] mx-auto px-6 space-y-8">
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-xl font-display font-bold text-navy-800 mb-4">
                Connected Macklemore Products
              </h2>
              <div className="grid md:grid-cols-3 gap-5">
                {relatedProducts.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/products/${p.slug}`}
                    className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="h-32 relative overflow-hidden bg-slate-100">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/75 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3.5 flex items-center gap-2">
                        <ProductLogo slug={p.slug} customLogoUrl={p.customLogoUrl} size="sm" />
                        <span className="font-display font-bold text-white text-base">{p.name}</span>
                      </div>
                    </div>
                    <div className="p-4 flex items-center justify-between gap-2">
                      <p className="text-xs text-slate-600 line-clamp-1">{p.shortDescription}</p>
                      <ArrowRight className="w-4 h-4 text-navy-800 group-hover:text-brand-blue shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="text-base font-display font-bold text-navy-800 mb-3">
              Key Sectors
            </h3>
            <div className="flex flex-wrap gap-2">
              {solution.relatedIndustries.map((indSlug) => {
                const ind = getIndustryBySlug(indSlug);
                if (!ind) return null;
                return (
                  <Link
                    key={indSlug}
                    to={`/industries/${indSlug}`}
                    className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm font-medium text-navy-800 hover:border-brand-blue hover:text-brand-blue transition-colors"
                  >
                    {ind.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
