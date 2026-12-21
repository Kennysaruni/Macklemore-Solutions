import React, { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useCaseStudies, useData } from "../../context/DataContext";
import {
  Trash2,
  Plus,
  Loader2,
  BarChart3,
  ShieldCheck,
  BookOpen,
  Calculator,
  Activity,
  Eye,
  Check,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import { cn } from "../../lib/utils";

export default function ManageCaseStudies() {
  const { caseStudies } = useCaseStudies();
  const { refreshData } = useData();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [industry, setIndustry] = useState("");
  const [region, setRegion] = useState("");
  const [size, setSize] = useState("");
  const [iconName, setIconName] = useState("bar-chart");
  const [situation, setSituation] = useState("");
  const [solution, setSolution] = useState("");
  const [deliverables, setDeliverables] = useState("");
  const [impact, setImpact] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageValid, setImageValid] = useState(true);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const getIcon = (name: string) => {
    const props = { className: "w-4 h-4 text-brand-crimson" };
    switch (name) {
      case "shield-check":
        return <ShieldCheck {...props} />;
      case "book-open":
        return <BookOpen {...props} />;
      case "calculator":
        return <Calculator {...props} />;
      case "activity":
        return <Activity {...props} />;
      case "bar-chart":
      default:
        return <BarChart3 {...props} />;
    }
  };

  const impactList = impact.split("\n").filter((i) => i.trim() !== "");
  const deliverableList = deliverables
    .split("\n")
    .filter((d) => d.trim() !== "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !industry || !region || !situation || !solution) return;
    if (!imageValid) {
      setNotice({
        type: "error",
        text: "Please fix or remove the invalid cover image before saving.",
      });
      return;
    }

    setLoading(true);
    setNotice(null);
    let image_url = "";

    try {
      if (file) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
        const filePath = `case-studies/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("images")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const {
          data: { publicUrl },
        } = supabase.storage.from("images").getPublicUrl(filePath);

        image_url = publicUrl;
      }

      const { error } = await supabase.from("case_studies").insert([
        {
          title,
          client: client || null,
          industry,
          region,
          size: size || null,
          icon_name: iconName,
          situation,
          solution,
          deliverables: deliverableList,
          impact: impactList,
          image_url,
        },
      ]);

      if (error) throw error;

      setTitle("");
      setClient("");
      setIndustry("");
      setRegion("");
      setSize("");
      setIconName("bar-chart");
      setSituation("");
      setSolution("");
      setDeliverables("");
      setImpact("");
      setFile(null);
      setImagePreview("");
      setImageValid(true);
      setNotice({ type: "success", text: "Case study published successfully." });
      await refreshData();
    } catch (error: any) {
      console.error("Error adding case study:", error);
      setNotice({
        type: "error",
        text: `Could not add case study: ${error?.message || "Check console."}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, imageUrl: string) => {
    if (!window.confirm("Are you sure you want to delete this case study?"))
      return;

    setLoading(true);
    setNotice(null);
    try {
      const { error: dbError } = await supabase
        .from("case_studies")
        .delete()
        .eq("id", id);
      if (dbError) throw dbError;

      if (imageUrl && imageUrl.includes("supabase.co")) {
        const pathMatch = imageUrl.match(/\/images\/(.+)$/);
        if (pathMatch && pathMatch[1]) {
          await supabase.storage.from("images").remove([pathMatch[1]]);
        }
      }

      setNotice({ type: "success", text: "Case study deleted." });
      await refreshData();
    } catch (error: any) {
      console.error("Error deleting:", error);
      setNotice({
        type: "error",
        text: `Could not delete case study: ${error?.message || "Check console."}`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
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

      <div className="grid xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 bg-white p-6 sm:p-8 rounded-[28px] border border-slate-200/80">
          <div className="mb-6 pb-4 border-b border-slate-100">
            <span className="text-xs font-medium text-brand-crimson block mb-1">
              Transformation Showcase
            </span>
            <h2 className="text-2xl font-display font-normal text-ink-900">
              Add Case Study
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Automated Invoice & Approval Workflow"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Client (Optional)
                </label>
                <input
                  type="text"
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  placeholder="Approved name or leave blank"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Industry *
                </label>
                <input
                  type="text"
                  required
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g. Financial Services"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Region *
                </label>
                <input
                  type="text"
                  required
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="e.g. North America"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Company Size (Optional)
                </label>
                <input
                  type="text"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                  placeholder="e.g. 120 Employees"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Icon
                </label>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-surface-neutral flex items-center justify-center shrink-0">
                    {getIcon(iconName)}
                  </div>
                  <select
                    value={iconName}
                    onChange={(e) => setIconName(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:border-brand-crimson focus:outline-none"
                  >
                    <option value="bar-chart">Bar Chart</option>
                    <option value="shield-check">Shield Check</option>
                    <option value="book-open">Book Open</option>
                    <option value="calculator">Calculator</option>
                    <option value="activity">Activity</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Situation *
                </label>
                <textarea
                  required
                  rows={4}
                  value={situation}
                  onChange={(e) => setSituation(e.target.value)}
                  placeholder="Describe the client's challenge..."
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Solution *
                </label>
                <textarea
                  required
                  rows={4}
                  value={solution}
                  onChange={(e) => setSolution(e.target.value)}
                  placeholder="Describe what Macklemore delivered..."
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Deliverables (One per line)
                </label>
                <textarea
                  rows={3}
                  value={deliverables}
                  onChange={(e) => setDeliverables(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                  placeholder={`Workflow mapping\nRole-based portal`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Verified Impact (One per line)
                </label>
                <textarea
                  rows={3}
                  value={impact}
                  onChange={(e) => setImpact(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                  placeholder={`Single approval audit trail\nVerified outcome only`}
                />
              </div>
            </div>

            <ImageUploadField
              label="Cover Image"
              value={file}
              variant="cover"
              onChange={(nextFile, previewUrl, isValid) => {
                setFile(nextFile);
                setImagePreview(previewUrl);
                setImageValid(isValid);
              }}
            />

            <button
              type="submit"
              disabled={loading || !imageValid}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Add Case Study
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Case Study Card Preview */}
        <div className="xl:col-span-5 xl:sticky xl:top-[92px] bg-white p-6 rounded-[28px] border border-slate-200/80 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-900 pb-4 border-b border-slate-100 w-full">
            <Eye className="w-4 h-4 text-brand-crimson" />
            Live Case Study Preview
          </div>

          <article className="rounded-[28px] border border-slate-200/80 overflow-hidden bg-white">
            <div className="aspect-[16/10] bg-surface-neutral flex items-center justify-center overflow-hidden">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt={title || "Case study cover"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs text-ink-500">
                  Cover image preview (16:10)
                </span>
              )}
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-brand-crimson">
                <span>
                  {industry || "Industry"} · {region || "Region"}
                </span>
                {getIcon(iconName)}
              </div>
              <h3 className="text-2xl font-display font-normal text-ink-900 leading-snug">
                {title || "Case study headline appears here"}
              </h3>
              {(client || size) && (
                <p className="text-xs text-ink-500">
                  {[client, size].filter(Boolean).join(" · ")}
                </p>
              )}

              <div className="grid sm:grid-cols-2 gap-4 text-xs pt-2">
                <div>
                  <div className="font-medium text-ink-900 mb-1">Situation</div>
                  <p className="text-ink-500 leading-relaxed">
                    {situation || "Client operational challenge summary."}
                  </p>
                </div>
                <div>
                  <div className="font-medium text-ink-900 mb-1">Solution</div>
                  <p className="text-ink-500 leading-relaxed">
                    {solution || "Delivered platform and implementation scope."}
                  </p>
                </div>
              </div>

              {deliverableList.length > 0 && (
                <div className="pt-3 border-t border-slate-100 text-xs">
                  <div className="font-medium uppercase tracking-[0.1em] text-ink-500 mb-2">
                    Deliverables
                  </div>
                  <ul className="space-y-1 text-ink-700">
                    {deliverableList.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>
                </div>
              )}

              {impactList.length > 0 && (
                <div className="pt-3 border-t border-slate-100 text-xs">
                  <div className="font-medium uppercase tracking-[0.1em] text-ink-500 mb-2">
                    Measured Impact
                  </div>
                  <ul className="space-y-1.5">
                    {impactList.map((imp) => (
                      <li
                        key={imp}
                        className="flex items-start gap-2 text-ink-900"
                      >
                        <Check className="w-3.5 h-3.5 text-brand-crimson shrink-0 mt-0.5" />
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
        </div>
      </div>

      {/* Existing Case Studies */}
      <div className="bg-white rounded-[28px] border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100">
          <h2 className="text-lg font-display font-medium text-ink-900">
            Published Case Studies ({caseStudies.length})
          </h2>
        </div>
        <ul className="divide-y divide-slate-100">
          {caseStudies.map((item) => (
            <li
              key={item.id}
              className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-surface-neutral/50 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-20 h-12 rounded-xl object-cover shrink-0 bg-surface-neutral"
                  />
                ) : (
                  <div className="w-20 h-12 rounded-xl bg-surface-neutral shrink-0" />
                )}
                <div className="min-w-0">
                  <h3 className="font-medium text-ink-900 truncate">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink-500 mt-0.5">
                    {item.industry} · {item.region}
                    {item.client ? ` · ${item.client}` : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id, item.image_url)}
                disabled={loading}
                aria-label={`Delete ${item.title}`}
                className="p-2.5 text-ink-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
          {caseStudies.length === 0 && (
            <li className="p-10 text-center text-sm text-ink-500">
              No case studies found.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
