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
  ArrowRight,
  Eye,
} from "lucide-react";
import { supabase } from "../../lib/supabase";
import { useProducts } from "../../context/DataContext";
import {
  PRODUCT_CATEGORIES,
  getAvailabilityLabel,
  getProductCta,
  type Product,
  type ProductAvailabilityStatus,
  type ProductCategory,
} from "../../data/products";
import {
  ImageUploadField,
  ImageUrlVerifier,
} from "../../components/admin/ImageUploadField";
import { ProductIcon } from "../../components/ProductIcon";
import { cn } from "../../lib/utils";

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
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState("");
  const [screenshotValid, setScreenshotValid] = useState(true);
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

  const openModal = (product: Product, creating: boolean) => {
    setIsNew(creating);
    setEditing(product);
    setScreenshotFile(null);
    setScreenshotPreview("");
    setScreenshotValid(true);
  };

  const handleOpenNew = () => {
    openModal(
      {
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
      },
      true
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!screenshotValid) {
      setNotice({
        type: "error",
        text: "Please fix or remove the invalid screenshot file before saving.",
      });
      return;
    }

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

    try {
      let nextScreenshotUrl = editing.screenshotUrl;

      if (screenshotFile) {
        const fileExt = screenshotFile.name.split(".").pop();
        const fileName = `${cleanSlug}-${Date.now()}.${fileExt}`;
        const filePath = `products/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("images")
          .upload(filePath, screenshotFile);

        if (uploadError) throw uploadError;

        const {
          data: { publicUrl },
        } = supabase.storage.from("images").getPublicUrl(filePath);
        nextScreenshotUrl = publicUrl;
      }

      const result = await upsertProduct({
        ...editing,
        slug: cleanSlug,
        screenshotUrl: nextScreenshotUrl,
      });

      if (result.success) {
        setNotice({
          type: "success",
          text: `${editing.name} saved to Supabase.`,
        });
        setEditing(null);
        setIsNew(false);
        setScreenshotFile(null);
        setScreenshotPreview("");
      } else {
        setNotice({
          type: "error",
          text: `Save failed: ${result.error}. Confirm supabase/migrations/001_enterprise_cms.sql has been executed.`,
        });
      }
    } catch (err: any) {
      setNotice({
        type: "error",
        text: `Upload or save failed: ${err?.message || "Check console."}`,
      });
    } finally {
      setSaving(false);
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
          <span className="text-xs font-medium text-brand-crimson block mb-1">
            Product Governance
          </span>
          <h2 className="text-2xl font-display font-normal text-ink-900">
            Product Catalogue CMS
          </h2>
          <p className="text-sm text-ink-500">
            Manage product copy, availability CTAs, verified screenshots, brochures, and demo videos.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSeed}
            disabled={seeding}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-300 text-ink-900 hover:border-ink-900 text-xs font-medium transition-colors disabled:opacity-60 cursor-pointer"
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
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* Data source status banner */}
      <div className="rounded-[20px] border border-slate-200/80 bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2.5 text-ink-700">
          <Layers className="w-4 h-4 text-brand-crimson shrink-0" />
          <span>
            Active source:{" "}
            <strong className="text-ink-900">
              {productsSource === "supabase"
                ? "Live Supabase products table"
                : "Built-in fallback catalogue (src/data/products.ts)"}
            </strong>
          </span>
        </div>
        <button
          type="button"
          onClick={() => fetchProducts(true)}
          className="text-brand-crimson text-xs font-medium hover:underline self-start sm:self-auto cursor-pointer"
        >
          Refresh from Supabase
        </button>
      </div>

      {notice && (
        <div
          role={notice.type === "error" ? "alert" : "status"}
          className={cn(
            "rounded-2xl border px-5 py-3.5 text-sm flex items-start gap-2.5",
            notice.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-red-50 border-red-200 text-red-900"
          )}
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
      <div className="bg-white rounded-[28px] border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-brand-crimson" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-surface-neutral/70 text-ink-700 font-medium text-xs uppercase tracking-[0.06em]">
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
                  <tr
                    key={product.slug}
                    className="hover:bg-surface-neutral/40 transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <div className="font-medium text-ink-900">
                        {product.name}
                      </div>
                      <div className="text-xs text-ink-500">
                        /products/{product.slug}
                        {product.isFeatured ? " · Featured" : ""}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-ink-700 whitespace-nowrap text-xs">
                      {product.category}
                    </td>
                    <td className="py-3.5 px-4 text-ink-700 whitespace-nowrap text-xs">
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
                        className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs text-ink-900 focus:border-brand-crimson focus:outline-none"
                      >
                        {AVAILABILITY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <div className="text-[11px] text-ink-500 mt-1">
                        Label: {getAvailabilityLabel(product.availabilityStatus)}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-ink-700 whitespace-nowrap">
                      {product.screenshotUrl ? "Screenshot" : "Illustration"}
                      {product.brochureUrl ? " · PDF" : " · Print Brief"}
                      {product.videoUrl ? " · Video" : ""}
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          to={`/products/${product.slug}`}
                          target="_blank"
                          className="p-2 rounded-full text-ink-500 hover:text-ink-900 hover:bg-surface-neutral transition-colors"
                          title="View live page"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openModal(product, false)}
                          className="p-2 rounded-full text-ink-500 hover:text-brand-crimson hover:bg-brand-crimson-soft transition-colors cursor-pointer"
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
                            className="p-2 rounded-full text-ink-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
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

      {/* Edit / Create Modal with Live Preview */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-midnight/60 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 z-10 bg-white px-6 sm:px-8 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-medium text-brand-crimson block">
                  {isNew ? "New Platform" : "Editing Product"}
                </span>
                <h3 className="text-xl font-display font-normal text-ink-900">
                  {isNew ? "Add Product" : editing.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-2 rounded-full hover:bg-surface-neutral text-ink-500 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 p-6 sm:p-8 items-start">
              <form
                onSubmit={handleSave}
                className="lg:col-span-7 space-y-4 text-sm"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium text-ink-900 mb-1.5">
                      Product Name *
                    </label>
                    <input
                      required
                      value={editing.name}
                      onChange={(e) =>
                        setEditing({ ...editing, name: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-crimson focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-ink-900 mb-1.5">
                      URL Slug *
                    </label>
                    <input
                      required
                      disabled={!isNew}
                      value={editing.slug}
                      onChange={(e) =>
                        setEditing({ ...editing, slug: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 disabled:bg-surface-neutral"
                      placeholder="e.g. boardintel"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium text-ink-900 mb-1.5">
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
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white"
                    >
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium text-ink-900 mb-1.5">
                      Delivery Model
                    </label>
                    <select
                      value={editing.deliveryModel}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          deliveryModel: e.target
                            .value as Product["deliveryModel"],
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white"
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
                    <label className="block font-medium text-ink-900 mb-1.5">
                      Availability &amp; CTA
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
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white"
                    >
                      {AVAILABILITY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 font-medium text-ink-900 text-xs">
                      <input
                        type="checkbox"
                        checked={Boolean(editing.isFeatured)}
                        onChange={(e) =>
                          setEditing({
                            ...editing,
                            isFeatured: e.target.checked,
                          })
                        }
                        className="rounded border-slate-300"
                      />
                      Show in Homepage Featured Products
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block font-medium text-ink-900 mb-1.5">
                    Tagline
                  </label>
                  <input
                    value={editing.tagline}
                    onChange={(e) =>
                      setEditing({ ...editing, tagline: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block font-medium text-ink-900 mb-1.5">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={editing.shortDescription}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        shortDescription: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>

                <ImageUploadField
                  label="Upload Approved Screenshot (optional — overrides illustration)"
                  value={screenshotFile}
                  existingUrl={editing.screenshotUrl}
                  variant="cover"
                  onChange={(nextFile, nextPreview, isValid) => {
                    setScreenshotFile(nextFile);
                    setScreenshotPreview(nextPreview);
                    setScreenshotValid(isValid);
                  }}
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium text-ink-900 mb-1.5">
                      Screenshot URL (optional)
                    </label>
                    <input
                      value={editing.screenshotUrl || ""}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          screenshotUrl: e.target.value || undefined,
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
                      placeholder="https://..."
                    />
                    <ImageUrlVerifier url={editing.screenshotUrl || ""} />
                  </div>
                  <div>
                    <label className="block font-medium text-ink-900 mb-1.5">
                      Concept Illustration Path
                    </label>
                    <input
                      value={editing.illustration}
                      onChange={(e) =>
                        setEditing({ ...editing, illustration: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
                    />
                    <ImageUrlVerifier url={editing.illustration || ""} />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium text-ink-900 mb-1.5">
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
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
                      placeholder="Empty = print-ready brief"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-ink-900 mb-1.5">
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
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
                      placeholder="https://www.youtube.com/embed/..."
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    className="px-5 py-2.5 rounded-full bg-surface-neutral hover:bg-surface-mist text-ink-900 text-sm font-medium cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || !screenshotValid}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium disabled:opacity-60 cursor-pointer"
                  >
                    {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                    Save Product
                  </button>
                </div>
              </form>

              {/* Live Product Card & CTA Preview */}
              <div className="lg:col-span-5 space-y-5 bg-surface-neutral/60 rounded-[24px] p-5 border border-slate-200/70">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-900">
                  <Eye className="w-4 h-4 text-brand-crimson" />
                  Live Product Card Preview
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-white overflow-hidden">
                  <div className="aspect-[16/10] bg-surface-neutral overflow-hidden flex items-center justify-center">
                    <img
                      src={
                        screenshotPreview ||
                        editing.screenshotUrl ||
                        editing.illustration ||
                        editing.image
                      }
                      alt={editing.name || "Product preview"}
                      className={cn(
                        "w-full h-full",
                        screenshotPreview || editing.screenshotUrl
                          ? "object-cover"
                          : "object-contain p-4"
                      )}
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-ink-500">
                        {editing.category}
                      </span>
                      <ProductIcon
                        name={editing.iconName}
                        className="w-4 h-4 text-brand-crimson"
                      />
                    </div>
                    <h4 className="text-xl font-display font-normal text-ink-900">
                      {editing.name || "Product Name"}
                    </h4>
                    <p className="text-xs text-ink-500 leading-relaxed">
                      {editing.shortDescription ||
                        "Short product summary shown in the catalogue."}
                    </p>
                    <div className="text-[11px] text-ink-700 pt-1">
                      {editing.deliveryModel} ·{" "}
                      {getAvailabilityLabel(editing.availabilityStatus)}
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                      <span className="flex-1 text-center px-4 py-2 rounded-full bg-surface-neutral text-ink-900 text-xs font-medium">
                        View Details
                      </span>
                      <span className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-brand-crimson text-white text-xs font-medium whitespace-nowrap">
                        {getProductCta(editing).label}
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-ink-500 leading-relaxed">
                  {screenshotPreview || editing.screenshotUrl
                    ? "Preview shows your approved platform screenshot."
                    : "Preview shows the concept illustration with caption until an approved screenshot is uploaded."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
