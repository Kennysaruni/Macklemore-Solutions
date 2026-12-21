import React, { useState } from "react";
import { supabase } from "../../lib/supabase";
import { usePartners, useData } from "../../context/DataContext";
import {
  Trash2,
  Plus,
  Loader2,
  Eye,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import { cn } from "../../lib/utils";

export default function ManagePartners() {
  const { partners } = usePartners();
  const { refreshData } = useData();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [logoValid, setLogoValid] = useState(false);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !file || !logoValid) {
      setNotice({
        type: "error",
        text: "Please enter the company name and upload a verified logo image.",
      });
      return;
    }

    setLoading(true);
    setNotice(null);

    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
      const filePath = `partners/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("images")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("images").getPublicUrl(filePath);

      const { error } = await supabase
        .from("partners")
        .insert([{ name, logo_url: publicUrl }]);

      if (error) throw error;

      setName("");
      setFile(null);
      setLogoPreview("");
      setLogoValid(false);
      setNotice({ type: "success", text: `${name} added to partners.` });
      await refreshData();
    } catch (error: any) {
      console.error("Error adding partner:", error);
      setNotice({
        type: "error",
        text: `Could not add partner: ${error?.message || "Check console."}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, partnerName: string, logoUrl: string) => {
    if (!window.confirm(`Delete ${partnerName}?`)) return;

    setLoading(true);
    setNotice(null);
    try {
      const { error: dbError } = await supabase
        .from("partners")
        .delete()
        .eq("id", id);
      if (dbError) throw dbError;

      if (logoUrl && logoUrl.includes("supabase.co")) {
        const pathMatch = logoUrl.match(/\/images\/(.+)$/);
        if (pathMatch && pathMatch[1]) {
          await supabase.storage.from("images").remove([pathMatch[1]]);
        }
      }

      setNotice({ type: "success", text: `${partnerName} removed.` });
      await refreshData();
    } catch (error: any) {
      console.error("Error deleting:", error);
      setNotice({
        type: "error",
        text: `Could not delete partner: ${error?.message || "Check console."}`,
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
              Technology Ecosystem
            </span>
            <h2 className="text-2xl font-display font-normal text-ink-900">
              Add Partner Logo
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-ink-900 mb-1.5">
                Company Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Acme Cloud Security"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
              />
            </div>

            <ImageUploadField
              label="Partner Logo"
              value={file}
              variant="logo"
              required
              onChange={(nextFile, nextPreview, isValid) => {
                setFile(nextFile);
                setLogoPreview(nextPreview);
                setLogoValid(Boolean(nextFile) && isValid);
              }}
            />

            <button
              type="submit"
              disabled={loading || !logoValid}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Add Partner
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Logo Tile Preview */}
        <div className="xl:col-span-5 xl:sticky xl:top-[92px] bg-white p-6 rounded-[28px] border border-slate-200/80 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-900 pb-4 border-b border-slate-100 w-full">
            <Eye className="w-4 h-4 text-brand-crimson" />
            Live Partner Tile Preview
          </div>

          <div className="space-y-4">
            <div className="rounded-[24px] border border-slate-200 bg-white p-8 flex flex-col items-center justify-center min-h-[120px] gap-2">
              {logoPreview ? (
                <img
                  src={logoPreview}
                  alt={name || "Logo preview"}
                  className="max-h-10 object-contain grayscale opacity-75"
                />
              ) : (
                <span className="text-xs text-ink-500">
                  Resting monochrome view
                </span>
              )}
            </div>

            <div className="rounded-[24px] border border-slate-200 bg-surface-neutral p-8 flex flex-col items-center justify-center min-h-[120px] gap-2">
              {logoPreview ? (
                <img
                  src={logoPreview}
                  alt={name || "Logo color preview"}
                  className="max-h-10 object-contain"
                />
              ) : (
                <span className="text-xs text-ink-500">
                  Hover full-color view
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[28px] border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100">
          <h2 className="text-lg font-display font-medium text-ink-900">
            Current Partners ({partners.length})
          </h2>
        </div>
        <ul className="divide-y divide-slate-100">
          {partners.map((partner) => (
            <li
              key={partner.id}
              className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-surface-neutral/50 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                {partner.logo_url && (
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="w-24 h-10 object-contain shrink-0"
                  />
                )}
                <h3 className="font-medium text-ink-900 truncate">
                  {partner.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleDelete(partner.id, partner.name, partner.logo_url)
                }
                disabled={loading}
                aria-label={`Delete ${partner.name}`}
                className="p-2.5 text-ink-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
          {partners.length === 0 && (
            <li className="p-10 text-center text-sm text-ink-500">
              No partners found.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
