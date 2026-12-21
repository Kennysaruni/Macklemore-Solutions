import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Layers,
  Plus,
  Edit3,
  Trash2,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  Database,
} from "lucide-react";
import { useProducts } from "../../context/DataContext";
import {
  PRODUCT_CATEGORIES,
  getAvailabilityLabel,
  getProductCta,
  type Product,
  type ProductAvailabilityStatus,
  type ProductCategory,
} from "../../data/products";

const DELIVERY_MODELS: Product["deliveryModel"][] = [
  "Proprietary Platform",
  "Partner-Backed Security Suite",
  "Managed Implementation",
];

const AVAILABILITY_OPTIONS: Array<{
  value: ProductAvailabilityStatus;
  label: string;
}> = [
  { value: "live", label: "Live — Schedule a Demo" },
  { value: "partner", label: "Partner-Delivered — Schedule a Demo" },
  { value: "early_access", label: "Early Access — Request Information" },
  { value: "waitlist", label: "Planned — Join Waitlist" },
];

export default function ManageProducts() {
  const {
    products,
    productsSource,
    loading,
    upsertProduct,
    deleteProduct,
    seedDefaultProducts,
    fetchProducts,
  } = useProducts();

  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSeed = async () => {
    setSeeding(true);
    setNotice(null);
    const result = await seedDefaultProducts();
    setSeeding(false);
    if (result.success) {
      setNotice({
        type: "success",
        text: "All 12 default products have been seeded to Supabase.",
      });
    } else {
      setNotice({
        type: "error",
        text: `Could not seed products: ${result.error}. Confirm supabase/migrations/001_enterprise_cms.sql has been executed in Supabase.`,
      });
    }
  };

  const handleOpenNew = () => {
    setIsNew(true);
    setEditing({
      slug: "",
      name: "",
      category: "Enterprise Management",
      tagline: "",
      shortDescription: "",
      menuDescription: "",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "",
      illustration: "/illustrations/performance.svg",
      illustrationAlt: "Concept illustration",
      iconName: "layers",
      deliveryModel: "Proprietary Platform",
      availabilityStatus: "live",
      isFeatured: false,
      sortOrder: products.length + 1,
      targetBuyers: ["Operations Leads", "IT Leadership"],
      businessProblem: { title: "", summary: "", painPoints: [] },
      valueDelivered: { title: "", summary: "", benefits: [] },
      capabilities: [],
      useCases: [],
      integrations: [],
      deploymentAndSecurity: [],
      faqs: [],
      relatedSlugs: [],
      relatedSolutions: [],
      relatedIndustries: [],
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const cleanSlug = editing.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-");
    if (!cleanSlug || !editing.name.trim()) {
      setNotice({
        type: "error",
        text: "Product slug and name are required.",
      });
      return;
    }

    setSaving(true);
    setNotice(null);
    const result = await upsertProduct({ ...editing, slug: cleanSlug });
    setSaving(false);

    if (result.success) {
      setNotice({
        type: "success",
        text: `${editing.name} saved to Supabase.`,
      });
      setEditing(null);
      setIsNew(false);
    } else {
      setNotice({
        type: "error",
        text: `Save failed: ${result.error}. Confirm supabase/migrations/001_enterprise_cms.sql has been executed.`,
      });
    }
  };

  const handleQuickStatus = async (
    product: Product,
    status: ProductAvailabilityStatus
  ) => {
    setNotice(null);
    const res = await upsertProduct({ ...product, availabilityStatus: status });
    if (res.success) {
      setNotice({
        type: "success",
        text: `${product.name} CTA updated to "${getProductCta({ availabilityStatus: status }).label}".`,
      });
    } else {
      setNotice({
        type: "error",
        text: `Could not update status in Supabase: ${res.error}`,
      });
    }
  };

  const handleDelete = async (slug: string, name: string) => {
    if (!window.confirm(`Delete ${name} from the CMS catalogue?`)) return;
    const res = await deleteProduct(slug);
    if (res.success) {
      setNotice({ type: "success", text: `${name} deleted.` });
    } else {
      setNotice({ type: "error", text: `Delete failed: ${res.error}` });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">
            Product Catalogue CMS
          </h2>
          <p className="text-sm text-slate-600">
            Manage product descriptions, governance availability toggles, approved screenshots, brochures, and demo videos.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSeed}
            disabled={seeding}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-300 text-slate-700 hover:border-slate-900 text-sm font-medium transition-colors disabled:opacity-60"
          >
            {seeding ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Database className="w-4 h-4" />
            )}
            Seed 12 Default Products
          </button>
          <button
            type="button"
            onClick={handleOpenNew}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* Data source status banner */}
      <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2.5 text-slate-700">
          <Layers className="w-4 h-4 text-brand-crimson shrink-0" />
          <span>
            Active source:{" "}
            <strong className="text-slate-900">
              {productsSource === "supabase"
                ? "Live Supabase products table"
                : "Built-in fallback catalogue (src/data/products.ts)"}
            </strong>
          </span>
        </div>
        <button
          type="button"
          onClick={() => fetchProducts(true)}
          className="text-brand-crimson font-medium hover:underline self-start sm:self-auto"
        >
          Refresh from Supabase
        </button>
      </div>

      {notice && (
        <div
          className={`rounded-2xl border px-5 py-3.5 text-sm flex items-start gap-2.5 ${
            notice.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          {notice.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <span>{notice.text}</span>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-brand-crimson" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-medium">
                  <th className="py-3.5 px-5">Product</th>
                  <th className="py-3.5 px-4">Pillar</th>
                  <th className="py-3.5 px-4">Delivery Model</th>
                  <th className="py-3.5 px-4">Availability / CTA</th>
                  <th className="py-3.5 px-4">Assets</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((product) => (
                  <tr key={product.slug} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-5">
                      <div className="font-medium text-slate-900">
                        {product.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        /products/{product.slug}
                        {product.isFeatured ? " · Featured" : ""}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {product.category}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      {product.deliveryModel}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        aria-label={`Availability status for ${product.name}`}
                        value={product.availabilityStatus}
                        onChange={(e) =>
                          handleQuickStatus(
                            product,
                            e.target.value as ProductAvailabilityStatus
                          )
                        }
                        className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
                      >
                        {AVAILABILITY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <div className="text-[11px] text-slate-500 mt-1">
                        Label: {getAvailabilityLabel(product.availabilityStatus)}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                      {product.screenshotUrl ? "Screenshot" : "Illustration"}
                      {product.brochureUrl ? " · PDF" : " · Print Brief"}
                      {product.videoUrl ? " · Video" : ""}
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to={`/products/${product.slug}`}
                          target="_blank"
                          className="p-2 text-slate-500 hover:text-slate-900"
                          title="View live page"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setIsNew(false);
                            setEditing(product);
                          }}
                          className="p-2 text-slate-600 hover:text-brand-crimson"
                          title="Edit product"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {productsSource === "supabase" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(product.slug, product.name)
                            }
                            className="p-2 text-slate-400 hover:text-red-600"
                            title="Delete product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit / Create Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-display font-bold text-slate-900">
                {isNew ? "Add Product" : `Edit ${editing.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Product Name
                  </label>
                  <input
                    required
                    value={editing.name}
                    onChange={(e) =>
                      setEditing({ ...editing, name: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    URL Slug
                  </label>
                  <input
                    required
                    disabled={!isNew}
                    value={editing.slug}
                    onChange={(e) =>
                      setEditing({ ...editing, slug: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 disabled:bg-slate-100"
                    placeholder="e.g. boardintel"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Category Pillar
                  </label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        category: e.target.value as ProductCategory,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    {PRODUCT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Delivery Model
                  </label>
                  <select
                    value={editing.deliveryModel}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        deliveryModel: e.target.value as Product["deliveryModel"],
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    {DELIVERY_MODELS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Availability & CTA
                  </label>
                  <select
                    value={editing.availabilityStatus}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        availabilityStatus: e.target
                          .value as ProductAvailabilityStatus,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    {AVAILABILITY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={Boolean(editing.isFeatured)}
                      onChange={(e) =>
                        setEditing({ ...editing, isFeatured: e.target.checked })
                      }
                      className="rounded border-slate-300"
                    />
                    Show in Homepage Featured Products
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Tagline
                </label>
                <input
                  value={editing.tagline}
                  onChange={(e) =>
                    setEditing({ ...editing, tagline: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={editing.shortDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, shortDescription: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Approved Screenshot URL (optional)
                  </label>
                  <input
                    value={editing.screenshotUrl || ""}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        screenshotUrl: e.target.value || undefined,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300"
                    placeholder="https://... (overrides illustration)"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Concept Illustration Path
                  </label>
                  <input
                    value={editing.illustration}
                    onChange={(e) =>
                      setEditing({ ...editing, illustration: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Brochure PDF URL (optional)
                  </label>
                  <input
                    value={editing.brochureUrl || ""}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        brochureUrl: e.target.value || undefined,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300"
                    placeholder="Leave empty to use print-ready brief"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Demo Video URL (optional)
                  </label>
                  <input
                    value={editing.videoUrl || ""}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        videoUrl: e.target.value || undefined,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300"
                    placeholder="https://www.youtube.com/embed/..."
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white font-medium disabled:opacity-60"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
