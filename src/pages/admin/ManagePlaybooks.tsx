import React, { useState } from "react";
import { supabase } from "../../lib/supabase";
import { usePlaybooks, useData } from "../../context/DataContext";
import {
  Trash2,
  Plus,
  Loader2,
  Eye,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import { cn } from "../../lib/utils";

export default function ManagePlaybooks() {
  const { playbooks } = usePlaybooks();
  const { refreshData } = useData();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [download_url, setDownloadUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageValid, setImageValid] = useState(true);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !download_url) return;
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
        const filePath = `playbooks/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("images")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const {
          data: { publicUrl },
        } = supabase.storage.from("images").getPublicUrl(filePath);

        image_url = publicUrl;
      }

      const { error } = await supabase
        .from("playbooks")
        .insert([{ title, description, content, download_url, image_url }]);

      if (error) throw error;

      setTitle("");
      setDescription("");
      setContent("");
      setDownloadUrl("");
      setFile(null);
      setImagePreview("");
      setImageValid(true);
      setNotice({ type: "success", text: "Playbook published successfully." });
      await refreshData();
    } catch (error: any) {
      console.error("Error adding playbook:", error);
      setNotice({
        type: "error",
        text: `Could not add playbook: ${error?.message || "Check console."}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, imageUrl: string) => {
    if (!window.confirm("Are you sure you want to delete this playbook?"))
      return;

    setLoading(true);
    setNotice(null);
    try {
      const { error: dbError } = await supabase
        .from("playbooks")
        .delete()
        .eq("id", id);
      if (dbError) throw dbError;

      if (imageUrl && imageUrl.includes("supabase.co")) {
        const pathMatch = imageUrl.match(/\/images\/(.+)$/);
        if (pathMatch && pathMatch[1]) {
          await supabase.storage.from("images").remove([pathMatch[1]]);
        }
      }

      setNotice({ type: "success", text: "Playbook deleted." });
      await refreshData();
    } catch (error: any) {
      console.error("Error deleting:", error);
      setNotice({
        type: "error",
        text: `Could not delete playbook: ${error?.message || "Check console."}`,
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
              Rollout Blueprints
            </span>
            <h2 className="text-2xl font-display font-normal text-ink-900">
              Add AI Playbook
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-ink-900 mb-1.5">
                Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Finance Workflow Automation Playbook"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink-900 mb-1.5">
                Description *
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short overview displayed on the Playbooks card..."
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink-900 mb-1.5">
                Full Content / Framework (Optional)
              </label>
              <textarea
                rows={6}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                placeholder="Outline steps, architecture notes, or executive summary..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink-900 mb-1.5">
                Download Link (PDF URL or Landing Page) *
              </label>
              <input
                type="url"
                required
                value={download_url}
                onChange={(e) => setDownloadUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
              />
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
                  Publish Playbook
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Card Preview */}
        <div className="xl:col-span-5 xl:sticky xl:top-[92px] bg-white p-6 rounded-[28px] border border-slate-200/80 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-900 pb-4 border-b border-slate-100 w-full">
            <Eye className="w-4 h-4 text-brand-crimson" />
            Live Playbook Card Preview
          </div>

          <div className="rounded-[28px] border border-slate-200/80 overflow-hidden bg-white">
            <div className="aspect-[16/10] bg-surface-neutral flex items-center justify-center overflow-hidden">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt={title || "Playbook cover"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs text-ink-500">
                  Cover image preview (16:10)
                </span>
              )}
            </div>
            <div className="p-6 flex flex-col">
              <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-brand-crimson mb-2">
                AI Playbook
              </span>
              <h3 className="text-xl font-display font-normal text-ink-900 mb-2 leading-snug">
                {title || "Your playbook title appears here"}
              </h3>
              <p className="text-sm text-ink-500 leading-relaxed mb-6">
                {description ||
                  "Add a description to preview how teams see this rollout framework."}
              </p>
              <div className="bg-surface-neutral rounded-full px-5 py-2.5 flex items-center justify-between text-xs font-medium text-ink-900">
                <span>Explore playbook</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {content && (
            <div className="rounded-2xl bg-surface-neutral/70 p-4 space-y-1">
              <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-500">
                Content Excerpt
              </div>
              <p className="text-xs text-ink-700 leading-relaxed whitespace-pre-line">
                {content.slice(0, 220)}
                {content.length > 220 ? "…" : ""}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-[28px] border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100">
          <h2 className="text-lg font-display font-medium text-ink-900">
            Published AI Playbooks ({playbooks.length})
          </h2>
        </div>
        <ul className="divide-y divide-slate-100">
          {playbooks.map((item) => (
            <li
              key={item.id}
              className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-surface-neutral/50 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-16 h-12 rounded-xl object-cover shrink-0 bg-surface-neutral"
                  />
                ) : (
                  <div className="w-16 h-12 rounded-xl bg-surface-neutral shrink-0" />
                )}
                <div className="min-w-0">
                  <h3 className="font-medium text-ink-900 truncate">
                    {item.title}
                  </h3>
                  <a
                    href={item.download_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-brand-crimson hover:underline"
                  >
                    Open resource link
                  </a>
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
          {playbooks.length === 0 && (
            <li className="p-10 text-center text-sm text-ink-500">
              No playbooks found.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
