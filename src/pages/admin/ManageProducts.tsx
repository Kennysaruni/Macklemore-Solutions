import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Pencil,
  RotateCcw,
  ExternalLink,
  X,
  Loader2,
  CheckCircle2,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Layers,
} from 'lucide-react';
import { useProducts } from '../../context/DataContext';
import { ProductAvailability, ProductDefinition } from '../../data/products';
import ProductLogo from '../../components/ProductLogo';
import { supabase } from '../../lib/supabase';

export default function ManageProducts() {
  const { products, loading, upsertProductOverride, resetProductOverride } = useProducts();

  const [editing, setEditing] = useState<ProductDefinition | null>(null);
  const [editTagline, setEditTagline] = useState('');
  const [editShortDescription, setEditShortDescription] = useState('');
  const [editAvailability, setEditAvailability] = useState<ProductAvailability>('demo-ready');
  const [editCtaLabel, setEditCtaLabel] = useState<'Schedule a Demo' | 'Request Information' | 'Join Waitlist'>('Schedule a Demo');
  const [editCustomLogoUrl, setEditCustomLogoUrl] = useState('');
  const [editScreenshotUrl, setEditScreenshotUrl] = useState('');
  const [editIsHidden, setEditIsHidden] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const [showSql, setShowSql] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const sqlSchema = `-- Optional Supabase table for CMS-managed product overrides
create table if not exists public.products (
  slug text primary key,
  tagline text,
  short_description text,
  availability text,
  cta_label text,
  custom_logo_url text,
  screenshot_url text,
  is_hidden boolean default false,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.products enable row level security;

create policy "Allow public read products" on public.products
  for select using (true);

create policy "Allow authenticated admin manage products" on public.products
  for all using (auth.role() = 'authenticated');`;

  const openEditor = (product: ProductDefinition) => {
    setEditing(product);
    setEditTagline(product.tagline);
    setEditShortDescription(product.shortDescription);
    setEditAvailability(product.availability);
    setEditCtaLabel(product.ctaLabel);
    setEditCustomLogoUrl(product.customLogoUrl || '');
    setEditScreenshotUrl(product.screenshotUrl || '');
    setEditIsHidden(Boolean(product.isHidden));
    setLogoFile(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;

    setSaving(true);
    try {
      let finalLogoUrl = editCustomLogoUrl.trim();
      if (logoFile) {
        const ext = logoFile.name.split('.').pop();
        const path = `products/${editing.slug}-${Date.now()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from('images')
          .upload(path, logoFile);
        if (!uploadError) {
          const { data } = supabase.storage.from('images').getPublicUrl(path);
          finalLogoUrl = data.publicUrl;
        }
      }

      const result = await upsertProductOverride(editing.slug, {
        tagline: editTagline.trim(),
        shortDescription: editShortDescription.trim(),
        availability: editAvailability,
        ctaLabel: editCtaLabel,
        customLogoUrl: finalLogoUrl || undefined,
        screenshotUrl: editScreenshotUrl.trim() || undefined,
        isHidden: editIsHidden,
      });

      setNotice(
        result.usedStorage === 'supabase'
          ? `Saved ${editing.name} updates to Supabase.`
          : `Saved ${editing.name} updates locally.`
      );
      setTimeout(() => setNotice(null), 4000);
      setEditing(null);
    } catch (err) {
      console.error('Error saving product override:', err);
      alert('Failed to update product. Check console for details.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleVisibility = async (product: ProductDefinition) => {
    await upsertProductOverride(product.slug, { isHidden: !product.isHidden });
  };

  const handleReset = async (slug: string, name: string) => {
    if (window.confirm(`Reset ${name} back to default catalog configuration?`)) {
      await resetProductOverride(slug);
      setNotice(`Reset ${name} to default settings.`);
      setTimeout(() => setNotice(null), 3500);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900 mb-1">
            Product Catalogue Management
          </h2>
          <p className="text-sm text-slate-600">
            Configure product readiness labels, CTA actions, visibility, and optional custom logo or screenshot overrides.
          </p>
        </div>
        <Link
          to="/products"
          target="_blank"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-brand-blue text-sm font-medium shadow-xs self-start"
        >
          <span>Live Products Page</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {notice && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>{notice}</span>
          </div>
          <button onClick={() => setNotice(null)} className="text-emerald-700 hover:text-emerald-900">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-display font-semibold text-slate-900 flex items-center gap-2">
            <Package className="w-4 h-4 text-brand-blue" />
            All Products ({products.length})
          </h3>
          {loading && <Loader2 className="w-4 h-4 animate-spin text-brand-blue" />}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-6 py-3">Product</th>
                <th className="px-6 py-3">Pillar</th>
                <th className="px-6 py-3">Availability &amp; CTA</th>
                <th className="px-6 py-3">Visibility</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {products.map((product) => (
                <tr key={product.slug} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <ProductLogo
                        slug={product.slug}
                        name={product.name}
                        customLogoUrl={product.customLogoUrl}
                        size="sm"
                      />
                      <div>
                        <div className="font-semibold text-slate-900 flex items-center gap-2">
                          {product.name}
                          {product.featured && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-navy-800 text-white font-medium">
                              Featured
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500 line-clamp-1 max-w-xs">
                          {product.shortDescription}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-slate-700">
                    {product.categoryLabel}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs font-semibold text-slate-800">
                      {product.availability}
                    </div>
                    <div className="text-[11px] text-slate-500">CTA: {product.ctaLabel}</div>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => handleToggleVisibility(product)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                        !product.isHidden
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                          : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {!product.isHidden ? (
                        <>
                          <Eye className="w-3.5 h-3.5" /> Visible
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" /> Hidden
                        </>
                      )}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/products/${product.slug}`}
                        target="_blank"
                        className="p-1.5 text-slate-400 hover:text-navy-800 hover:bg-slate-100 rounded-lg transition-colors"
                        title="Open live page"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEditor(product)}
                        className="p-1.5 text-slate-400 hover:text-brand-blue hover:bg-brand-blue/10 rounded-lg transition-colors"
                        title="Edit product settings"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReset(product.slug, product.name)}
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                        title="Reset overrides to default"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Supabase Schema Helper */}
      <div className="bg-slate-100/70 border border-slate-200 rounded-2xl p-5">
        <button
          type="button"
          onClick={() => setShowSql(!showSql)}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-brand-blue/10 text-brand-blue">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                Optional Supabase Products Table Schema
              </h4>
              <p className="text-xs text-slate-500">
                Persist product readiness and logo overrides in Supabase (uses local storage fallback automatically).
              </p>
            </div>
          </div>
          {showSql ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {showSql && (
          <div className="mt-4 pt-4 border-t border-slate-200 relative">
            <pre className="p-4 bg-slate-900 text-slate-200 rounded-xl overflow-x-auto text-[11px] font-mono leading-relaxed">
              {sqlSchema}
            </pre>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(sqlSchema);
                setCopiedSql(true);
                setTimeout(() => setCopiedSql(false), 2000);
              }}
              className="absolute top-7 right-3 px-2.5 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center gap-1 border border-slate-700"
            >
              {copiedSql ? <><Check className="w-3 h-3 text-emerald-400" /> Copied</> : <><Copy className="w-3 h-3" /> Copy SQL</>}
            </button>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ProductLogo
                  slug={editing.slug}
                  name={editing.name}
                  customLogoUrl={editCustomLogoUrl || undefined}
                  size="sm"
                />
                <h3 className="text-lg font-display font-bold text-slate-900">
                  Edit {editing.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Hero Tagline
                </label>
                <input
                  type="text"
                  required
                  value={editTagline}
                  onChange={(e) => setEditTagline(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Short Catalogue Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={editShortDescription}
                  onChange={(e) => setEditShortDescription(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                    Availability Status
                  </label>
                  <select
                    value={editAvailability}
                    onChange={(e) => setEditAvailability(e.target.value as ProductAvailability)}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white"
                  >
                    <option value="demo-ready">demo-ready</option>
                    <option value="partner-delivered">partner-delivered</option>
                    <option value="early-access">early-access</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                    Primary CTA Label
                  </label>
                  <select
                    value={editCtaLabel}
                    onChange={(e) =>
                      setEditCtaLabel(
                        e.target.value as 'Schedule a Demo' | 'Request Information' | 'Join Waitlist'
                      )
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white"
                  >
                    <option value="Schedule a Demo">Schedule a Demo</option>
                    <option value="Request Information">Request Information</option>
                    <option value="Join Waitlist">Join Waitlist</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Custom Logo Override (Optional URL or Upload)
                </label>
                <input
                  type="url"
                  value={editCustomLogoUrl}
                  onChange={(e) => setEditCustomLogoUrl(e.target.value)}
                  placeholder="https://... (leave empty to use bespoke vector emblem)"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 mb-2"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                  className="text-xs text-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Approved Product Screenshot URL (Optional)
                </label>
                <input
                  type="url"
                  value={editScreenshotUrl}
                  onChange={(e) => setEditScreenshotUrl(e.target.value)}
                  placeholder="https://... (replaces Concept Architecture diagram when set)"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
              </div>

              <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editIsHidden}
                  onChange={(e) => setEditIsHidden(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-brand-blue"
                />
                <span className="text-sm text-slate-700">Hide product from public catalogue &amp; mega-menu</span>
              </label>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-semibold disabled:opacity-60"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Overrides'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
