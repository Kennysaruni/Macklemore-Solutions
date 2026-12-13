import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Layers, Building2, BookOpen, Package } from 'lucide-react';
import { useProducts, useBlogs, useCaseStudies } from '../context/DataContext';
import { SOLUTIONS_CATALOG } from '../data/solutions';
import { INDUSTRIES_CATALOG } from '../data/industries';
import ProductLogo from './ProductLogo';
import { trackEvent } from '../lib/analytics';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const { visibleProducts } = useProducts();
  const { blogs } = useBlogs();
  const { caseStudies } = useCaseStudies();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matchedProducts = visibleProducts
      .filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      )
      .slice(0, q ? 6 : 6);

    const matchedSolutions = SOLUTIONS_CATALOG.filter(
      (s) =>
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q)
    ).slice(0, q ? 4 : 3);

    const matchedIndustries = INDUSTRIES_CATALOG.filter(
      (ind) =>
        !q ||
        ind.name.toLowerCase().includes(q) ||
        ind.shortDescription.toLowerCase().includes(q)
    ).slice(0, q ? 4 : 3);

    const matchedCaseStudies = q
      ? caseStudies
          .filter(
            (cs) =>
              cs.title.toLowerCase().includes(q) ||
              cs.industry.toLowerCase().includes(q)
          )
          .slice(0, 3)
      : [];

    const matchedBlogs = q
      ? blogs
          .filter((b) => b.title.toLowerCase().includes(q))
          .slice(0, 3)
      : [];

    return {
      products: matchedProducts,
      solutions: matchedSolutions,
      industries: matchedIndustries,
      caseStudies: matchedCaseStudies,
      blogs: matchedBlogs,
    };
  }, [query, visibleProducts, caseStudies, blogs]);

  if (!isOpen) return null;

  const handleSelect = (path: string, type: string, label: string) => {
    trackEvent('search_select', { type, label, path });
    onClose();
    navigate(path);
  };

  const hasAnyResults =
    results.products.length > 0 ||
    results.solutions.length > 0 ||
    results.industries.length > 0 ||
    results.caseStudies.length > 0 ||
    results.blogs.length > 0;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-navy-900/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Site search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products (e.g. BoardIntel, FleetIQ), solutions, or industries..."
            className="w-full text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-6">
          {!hasAnyResults ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No matching products, solutions, or industries found for "{query}".
            </div>
          ) : (
            <>
              {results.products.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">
                    <Package className="w-3.5 h-3.5" />
                    {query ? 'Matching Products' : 'Featured Products'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {results.products.map((p) => (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => handleSelect(`/products/${p.slug}`, 'product', p.name)}
                        className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 text-left transition-colors group border border-transparent hover:border-slate-200"
                      >
                        <ProductLogo slug={p.slug} customLogoUrl={p.customLogoUrl} size="sm" />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold text-navy-800 group-hover:text-brand-blue truncate">
                            {p.name}
                          </div>
                          <div className="text-xs text-slate-500 truncate">{p.categoryLabel}</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-blue shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.solutions.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">
                    <Layers className="w-3.5 h-3.5" />
                    Solutions
                  </div>
                  <div className="space-y-1">
                    {results.solutions.map((s) => (
                      <button
                        key={s.slug}
                        type="button"
                        onClick={() =>
                          handleSelect(s.existingRoute || `/solutions/${s.slug}`, 'solution', s.title)
                        }
                        className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 text-left transition-colors group"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-navy-800 group-hover:text-brand-blue">
                            {s.title}
                          </div>
                          <div className="text-xs text-slate-500 truncate">{s.shortDescription}</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-blue shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.industries.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">
                    <Building2 className="w-3.5 h-3.5" />
                    Industries
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {results.industries.map((ind) => (
                      <button
                        key={ind.slug}
                        type="button"
                        onClick={() =>
                          handleSelect(`/industries/${ind.slug}`, 'industry', ind.name)
                        }
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-slate-50 text-left transition-colors group"
                      >
                        <span className="text-sm font-medium text-navy-800 group-hover:text-brand-blue">
                          {ind.name}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-blue shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {(results.caseStudies.length > 0 || results.blogs.length > 0) && (
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">
                    <BookOpen className="w-3.5 h-3.5" />
                    Resources &amp; Case Studies
                  </div>
                  <div className="space-y-1">
                    {results.caseStudies.map((cs) => (
                      <button
                        key={cs.id}
                        type="button"
                        onClick={() =>
                          handleSelect(`/case-studies#case-${cs.id}`, 'case_study', cs.title)
                        }
                        className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 text-left transition-colors group"
                      >
                        <span className="text-sm font-medium text-navy-800 group-hover:text-brand-blue truncate">
                          Case Study: {cs.title}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-blue shrink-0" />
                      </button>
                    ))}
                    {results.blogs.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => handleSelect(`/blog/${b.slug}`, 'blog', b.title)}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 text-left transition-colors group"
                      >
                        <span className="text-sm font-medium text-navy-800 group-hover:text-brand-blue truncate">
                          Insight: {b.title}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-blue shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Press Esc to close</span>
          <button
            type="button"
            onClick={() => handleSelect('/request-demo', 'cta', 'Schedule a Demo')}
            className="font-semibold text-brand-blue hover:underline inline-flex items-center gap-1"
          >
            Schedule a Demo <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
