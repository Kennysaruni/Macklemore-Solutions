import React, { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useTeam, useData, TeamMember } from "../../context/DataContext";
import {
  Trash2,
  Plus,
  Loader2,
  Pencil,
  X,
  Camera,
  Eye,
  Linkedin,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { ImageUploadField } from "../../components/admin/ImageUploadField";
import { cn } from "../../lib/utils";

export default function ManageTeam() {
  const { team } = useTeam();
  const { refreshData } = useData();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [imageValid, setImageValid] = useState(true);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Edit modal state
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [editName, setEditName] = useState("");
  const [editRole, setEditRole] = useState("");
  const [editLinkedin, setEditLinkedin] = useState("");
  const [editFile, setEditFile] = useState<File | null>(null);
  const [editImageValid, setEditImageValid] = useState(true);
  const [removeCurrentImage, setRemoveCurrentImage] = useState(false);
  const [editSaving, setEditSaving] = useState(false);

  const uploadTeamImage = async (imageFile: File) => {
    const fileExt = imageFile.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
    const filePath = `team/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("images")
      .upload(filePath, imageFile);

    if (uploadError) throw uploadError;

    const {
      data: { publicUrl },
    } = supabase.storage.from("images").getPublicUrl(filePath);

    return publicUrl;
  };

  const deleteStorageImage = async (imageUrl: string) => {
    if (imageUrl && imageUrl.includes("supabase.co")) {
      const pathMatch = imageUrl.match(/\/images\/(.+)$/);
      if (pathMatch && pathMatch[1]) {
        await supabase.storage.from("images").remove([pathMatch[1]]);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !role) return;
    if (!imageValid) {
      setNotice({
        type: "error",
        text: "Please fix or remove the invalid profile image before saving.",
      });
      return;
    }

    setLoading(true);
    setNotice(null);
    let image_url = "";

    try {
      if (file) {
        image_url = await uploadTeamImage(file);
      }

      const { error } = await supabase
        .from("team")
        .insert([{ name, role, linkedin, image_url }]);

      if (error) throw error;

      setName("");
      setRole("");
      setLinkedin("");
      setFile(null);
      setPreviewUrl("");
      setImageValid(true);
      setNotice({ type: "success", text: `${name} added to the team.` });
      await refreshData();
    } catch (error: any) {
      console.error("Error adding team member:", error);
      setNotice({
        type: "error",
        text: `Could not add team member: ${error?.message || "Check console."}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (member: TeamMember) => {
    setEditingMember(member);
    setEditName(member.name);
    setEditRole(member.role);
    setEditLinkedin(member.linkedin || "");
    setEditFile(null);
    setEditImageValid(true);
    setRemoveCurrentImage(false);
  };

  const closeEditModal = () => {
    if (editSaving) return;
    setEditingMember(null);
    setEditFile(null);
    setRemoveCurrentImage(false);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember || !editName.trim() || !editRole.trim()) return;
    if (!editImageValid) {
      setNotice({
        type: "error",
        text: "Please fix or remove the invalid image before saving changes.",
      });
      return;
    }

    setEditSaving(true);
    setNotice(null);
    let newImageUrl = editingMember.image_url || "";

    try {
      if (editFile) {
        newImageUrl = await uploadTeamImage(editFile);
        if (editingMember.image_url) {
          await deleteStorageImage(editingMember.image_url);
        }
      } else if (removeCurrentImage) {
        if (editingMember.image_url) {
          await deleteStorageImage(editingMember.image_url);
        }
        newImageUrl = "";
      }

      const { error } = await supabase
        .from("team")
        .update({
          name: editName.trim(),
          role: editRole.trim(),
          linkedin: editLinkedin.trim(),
          image_url: newImageUrl,
        })
        .eq("id", editingMember.id);

      if (error) throw error;

      setNotice({ type: "success", text: `${editName.trim()} updated.` });
      await refreshData();
      setEditingMember(null);
      setEditFile(null);
      setRemoveCurrentImage(false);
    } catch (error: any) {
      console.error("Error updating team member:", error);
      setNotice({
        type: "error",
        text: `Could not update member: ${error?.message || "Check console."}`,
      });
    } finally {
      setEditSaving(false);
    }
  };

  const handleDelete = async (id: string, memberName: string, imageUrl: string) => {
    if (!window.confirm(`Delete ${memberName} from the team?`)) return;

    setLoading(true);
    setNotice(null);
    try {
      const { error: dbError } = await supabase
        .from("team")
        .delete()
        .eq("id", id);
      if (dbError) throw dbError;

      await deleteStorageImage(imageUrl);
      setNotice({ type: "success", text: `${memberName} deleted.` });
      await refreshData();
    } catch (error: any) {
      console.error("Error deleting:", error);
      setNotice({
        type: "error",
        text: `Could not delete member: ${error?.message || "Check console."}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const initials = (name.trim() || "MS")
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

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
              Leadership Profiles
            </span>
            <h2 className="text-2xl font-display font-normal text-ink-900">
              Add Team Member
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Jordan Ellis"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Role / Title *
                </label>
                <input
                  type="text"
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Managing Partner"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink-900 mb-1.5">
                LinkedIn URL (Optional)
              </label>
              <input
                type="url"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                placeholder="https://www.linkedin.com/in/..."
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
              />
            </div>

            <ImageUploadField
              label="Profile Photo"
              value={file}
              variant="avatar"
              onChange={(nextFile, nextPreview, isValid) => {
                setFile(nextFile);
                setPreviewUrl(nextPreview);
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
                  Add Member
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Team Card Preview */}
        <div className="xl:col-span-5 xl:sticky xl:top-[92px] bg-white p-6 rounded-[28px] border border-slate-200/80 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-900 pb-4 border-b border-slate-100 w-full">
            <Eye className="w-4 h-4 text-brand-crimson" />
            Live About Page Card Preview
          </div>

          <div className="max-w-[280px] mx-auto rounded-[24px] bg-surface-neutral overflow-hidden flex flex-col">
            <div className="aspect-square bg-slate-200 overflow-hidden flex items-center justify-center">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt={name || "Portrait preview"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl font-display text-ink-500">
                  {initials}
                </span>
              )}
            </div>
            <div className="p-5 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-display font-medium text-ink-900">
                  {name || "Team Member Name"}
                </h3>
                <p className="text-xs text-ink-500 mt-0.5">
                  {role || "Role / Title"}
                </p>
              </div>
              {linkedin && (
                <span className="p-2 rounded-full bg-white text-ink-700 shrink-0">
                  <Linkedin className="w-4 h-4" />
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Current Team */}
      <div className="bg-white rounded-[28px] border border-slate-200/80 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100">
          <h2 className="text-lg font-display font-medium text-ink-900">
            Current Team ({team.length})
          </h2>
        </div>
        <ul className="divide-y divide-slate-100">
          {team.map((member) => (
            <li
              key={member.id}
              className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-surface-neutral/50 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <button
                  type="button"
                  onClick={() => openEditModal(member)}
                  className="relative group rounded-full focus:outline-none focus:ring-2 focus:ring-brand-crimson shrink-0 cursor-pointer"
                  title="Change picture"
                >
                  {member.image_url ? (
                    <img
                      src={member.image_url}
                      alt={member.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-surface-neutral flex items-center justify-center text-ink-700 font-medium text-sm">
                      {member.name.charAt(0)}
                    </div>
                  )}
                  <div className="absolute inset-0 rounded-full bg-midnight/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <Camera className="w-4 h-4" />
                  </div>
                </button>
                <div className="min-w-0">
                  <h3 className="font-medium text-ink-900 truncate">
                    {member.name}
                  </h3>
                  <p className="text-xs text-ink-500 truncate">{member.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openEditModal(member)}
                  disabled={loading}
                  className="p-2.5 text-ink-500 hover:text-brand-crimson hover:bg-brand-crimson-soft rounded-full transition-colors disabled:opacity-50 cursor-pointer"
                  title="Edit member & picture"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleDelete(member.id, member.name, member.image_url)
                  }
                  disabled={loading}
                  className="p-2.5 text-ink-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors disabled:opacity-50 cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
          {team.length === 0 && (
            <li className="p-10 text-center text-sm text-ink-500">
              No team members found.
            </li>
          )}
        </ul>
      </div>

      {/* Edit Team Member Modal */}
      {editingMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/60 backdrop-blur-[2px]">
          <div className="bg-white rounded-[28px] max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-display font-medium text-ink-900">
                Edit Team Member
              </h3>
              <button
                type="button"
                onClick={closeEditModal}
                disabled={editSaving}
                className="p-2 text-ink-500 hover:text-ink-900 rounded-full hover:bg-surface-neutral transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-5">
              <ImageUploadField
                label="Profile Photo"
                value={editFile}
                existingUrl={
                  !removeCurrentImage ? editingMember.image_url : undefined
                }
                variant="avatar"
                onChange={(nextFile, _preview, isValid) => {
                  setEditFile(nextFile);
                  setEditImageValid(isValid);
                  if (!nextFile && !_preview) {
                    setRemoveCurrentImage(true);
                  } else {
                    setRemoveCurrentImage(false);
                  }
                }}
              />

              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  Role *
                </label>
                <input
                  type="text"
                  required
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">
                  LinkedIn URL (Optional)
                </label>
                <input
                  type="url"
                  value={editLinkedin}
                  onChange={(e) => setEditLinkedin(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-brand-crimson focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={editSaving}
                  className="px-5 py-2.5 rounded-full bg-surface-neutral hover:bg-surface-mist text-ink-900 text-sm font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editSaving || !editImageValid}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium disabled:opacity-60 cursor-pointer"
                >
                  {editSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
