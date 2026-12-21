import React, { useState, useRef } from "react";
import { supabase } from "../../lib/supabase";
import { useBlogs, useData } from "../../context/DataContext";
import {
  Trash2,
  Plus,
  Loader2,
  Eye,
  Heading1,
  Heading2,
  Heading3,
  Bold,
  Italic,
  List,
  Quote,
  Link2,
  Code,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Calendar,
} from "lucide-react";
import MarkdownRenderer from "../../components/MarkdownRenderer";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import { cn } from "../../lib/utils";

const CATEGORIES = [
  "AI in Operations",
  "Automation Strategies",
  "Industry Insights",
  "Case Study Breakdowns",
];

export default function ManageBlog() {
  const { blogs } = useBlogs();
  const { refreshData } = useData();
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [file, setFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageValid, setImageValid] = useState(true);
  const [previewMode, setPreviewMode] = useState<"card" | "article">("card");
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertMarkdown = (prefix: string, suffix = "") => {
    if (!textareaRef.current) {
      setContent((prev) => prev + prefix + suffix);
      return;
    }

    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    const replacement = prefix + (selectedText || "text") + suffix;
    const newContent =
      content.substring(0, start) + replacement + content.substring(end);
    setContent(newContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + prefix.length,
        start + prefix.length + (selectedText.length || 4)
      );
    }, 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !slug || !content || !category) return;
    if (!imageValid) {
      setNotice({
        type: "error",
        text: "Please fix or remove the invalid cover image before publishing.",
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
        const filePath = `blog/${fileName}`;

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
        .from("blog_posts")
        .insert([{ title, slug, content, category, image_url }]);

      if (error) throw error;

      setTitle("");
      setSlug("");
      setContent("");
      setCategory(CATEGORIES[0]);
      setFile(null);
      setImagePreview("");
      setImageValid(true);
      setNotice({ type: "success", text: "Blog post published successfully." });
      await refreshData();
    } catch (error: any) {
      console.error("Error adding blog post:", error);
      setNotice({
        type: "error",
        text: `Could not publish post: ${error?.message || "Check console for details."}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, imageUrl: string) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    setLoading(true);
    setNotice(null);
    try {
      const { error: dbError } = await supabase
        .from("blog_posts")
        .delete()
        .eq("id", id);
      if (dbError) throw dbError;

      if (imageUrl && imageUrl.includes("supabase.co")) {
        const pathMatch = imageUrl.match(/\/images\/(.+)$/);
        if (pathMatch && pathMatch[1]) {
          await supabase.storage.from("images").remove([pathMatch[1]]);
        }
      }

      setNotice({ type: "success", text: "Blog post deleted." });
      await refreshData();
    } catch (error: any) {
      console.error("Error deleting:", error);
      setNotice({
        type: "error",
        text: `Could not delete post: ${error?.message || "Check console."}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const excerpt = content
    .replace(/^[#*>\-\s]+/gm, "")
    .trim()
    .slice(0, 130);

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

      {/* Split Authoring Studio + Live Preview */}
      <div className="grid xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 bg-white p-6 sm:p-8 rounded-[28px] border border-slate-200/80">
          <div className="mb-6 pb-4 border-b border-slate-100">
            <span className="text-xs font-medium text-brand-crimson block mb-1">
              Authoring Studio
            </span>
            <h2 className="text-2xl font-display font-normal text-ink-900">
              Publish a Blog Post
            </h2>
            <p className="text-xs text-ink-500 mt-1">
              Your article card and full reading layout update live on the right as you type.
            </p>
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
                onChange={(e) => {
                  setTitle(e.target.value);
                  setSlug(
                    e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/(^-|-$)+/g, "")
                  );
                }}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                placeholder="e.g. Navigating AI Implementation in Enterprise Operations"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Slug *
                </label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-surface-neutral/60 focus:border-brand-crimson focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Category *
                </label>
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:border-brand-crimson focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink-900 mb-1.5">
                Content <span className="text-xs text-ink-500 font-normal">(Markdown)</span> *
              </label>
              <div className="border border-slate-200 rounded-2xl overflow-hidden focus-within:border-brand-crimson">
                <div className="flex flex-wrap items-center gap-1 p-2 bg-surface-neutral/80 border-b border-slate-200">
                  {[
                    { icon: Heading1, title: "H1", p: "\n# ", s: "" },
                    { icon: Heading2, title: "H2", p: "\n## ", s: "" },
                    { icon: Heading3, title: "H3", p: "\n### ", s: "" },
                    { icon: Bold, title: "Bold", p: "**", s: "**" },
                    { icon: Italic, title: "Italic", p: "*", s: "*" },
                    { icon: List, title: "List", p: "\n- ", s: "" },
                    { icon: Quote, title: "Quote", p: "\n> ", s: "" },
                    { icon: Link2, title: "Link", p: "[", s: "](https://)" },
                    { icon: Code, title: "Code", p: "`", s: "`" },
                  ].map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <button
                        key={tool.title}
                        type="button"
                        onClick={() => insertMarkdown(tool.p, tool.s)}
                        title={tool.title}
                        className="p-2 rounded-lg hover:bg-white text-ink-700 hover:text-brand-crimson transition-colors cursor-pointer"
                      >
                        <Icon className="w-4 h-4" />
                      </button>
                    );
                  })}
                </div>
                <textarea
                  ref={textareaRef}
                  required
                  rows={10}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full p-4 border-0 focus:ring-0 focus:outline-none font-mono text-sm leading-relaxed text-ink-900"
                  placeholder="Write your article using Markdown (## Headings, **bold**, - bullet lists)..."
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
                  Publish Post
                </>
              )}
            </button>
          </form>
        </div>

        {/* Sticky Live Preview */}
        <div className="xl:col-span-5 xl:sticky xl:top-[92px] bg-white p-6 rounded-[28px] border border-slate-200/80 space-y-5">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-900">
              <Eye className="w-4 h-4 text-brand-crimson" />
              Live Website Preview
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <button
                type="button"
                onClick={() => setPreviewMode("card")}
                className={cn(
                  "pb-1 border-b-2 transition-colors cursor-pointer",
                  previewMode === "card"
                    ? "border-brand-crimson text-ink-900"
                    : "border-transparent text-ink-500 hover:text-ink-900"
                )}
              >
                Grid Card
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("article")}
                className={cn(
                  "pb-1 border-b-2 transition-colors cursor-pointer",
                  previewMode === "article"
                    ? "border-brand-crimson text-ink-900"
                    : "border-transparent text-ink-500 hover:text-ink-900"
                )}
              >
                Full Article
              </button>
            </div>
          </div>

          {previewMode === "card" ? (
            <div className="group flex flex-col">
              <div className="aspect-[16/10] w-full rounded-[24px] overflow-hidden bg-surface-neutral border border-slate-100 flex items-center justify-center">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt={title || "Cover preview"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xs text-ink-500">
                    Cover image preview (16:10)
                  </span>
                )}
              </div>
              <div className="mt-5 flex flex-col">
                <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-brand-crimson mb-2">
                  {category}
                </span>
                <h3 className="text-xl font-display font-normal text-ink-900 mb-2 leading-snug">
                  {title || "Your article title appears here"}
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed mb-5">
                  {excerpt
                    ? `${excerpt}${content.length > 130 ? "…" : ""}`
                    : "Start writing content to preview the article excerpt shown on the Insights page."}
                </p>
                <div className="bg-surface-neutral rounded-full px-5 py-2.5 flex items-center justify-between text-xs font-medium text-ink-900">
                  <span>Read article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ) : (
            <div className="max-h-[560px] overflow-y-auto pr-1 space-y-5">
              <div className="space-y-2.5">
                <span className="text-xs font-medium text-brand-crimson block">
                  {category}
                </span>
                <h3 className="text-2xl font-display font-normal text-ink-900 leading-tight">
                  {title || "Untitled Article"}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-ink-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {new Date().toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
              {imagePreview && (
                <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-surface-neutral">
                  <img
                    src={imagePreview}
                    alt={title || "Preview"}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              {content ? (
                <MarkdownRenderer content={content} />
              ) : (
                <p className="text-sm text-ink-500 italic">
                  Markdown content preview will render here.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Current Posts List */}
      <div className="bg-white rounded-[28px] border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-display font-medium text-ink-900">
            Published Posts ({blogs.length})
          </h2>
        </div>
        <ul className="divide-y divide-slate-100">
          {blogs.map((post) => (
            <li
              key={post.id}
              className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-surface-neutral/50 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                {post.image_url ? (
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className="w-20 h-12 rounded-xl object-cover shrink-0 bg-surface-neutral"
                  />
                ) : (
                  <div className="w-20 h-12 rounded-xl bg-surface-neutral shrink-0" />
                )}
                <div className="min-w-0">
                  <h3 className="font-medium text-ink-900 truncate">
                    {post.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-500 mt-0.5">
                    <span>/blog/{post.slug}</span>
                    {post.category && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-brand-crimson font-medium">
                          {post.category}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(post.id, post.image_url)}
                disabled={loading}
                aria-label={`Delete ${post.title}`}
                className="p-2.5 text-ink-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
          {blogs.length === 0 && (
            <li className="p-10 text-center text-sm text-ink-500">
              No blog posts published yet.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
