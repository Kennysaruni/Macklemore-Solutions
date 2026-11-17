import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../../lib/supabase';
import { useTeam, useData, TeamMember } from '../../context/DataContext';
import { Trash2, Plus, Loader2, Pencil, X, Upload, Camera } from 'lucide-react';

export default function ManageTeam() {
  const { team } = useTeam();
  const { refreshData } = useData();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const addFileInputRef = useRef<HTMLInputElement>(null);

  // Edit modal state
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editLinkedin, setEditLinkedin] = useState('');
  const [editFile, setEditFile] = useState<File | null>(null);
  const [editPreviewUrl, setEditPreviewUrl] = useState<string>('');
  const [removeCurrentImage, setRemoveCurrentImage] = useState(false);
  const [editSaving, setEditSaving] = useState(false);

  useEffect(() => {
    if (!editFile) {
      setEditPreviewUrl('');
      return;
    }
    const objectUrl = URL.createObjectURL(editFile);
    setEditPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [editFile]);

  const uploadTeamImage = async (imageFile: File) => {
    const fileExt = imageFile.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `team/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('images')
      .upload(filePath, imageFile);

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage
      .from('images')
      .getPublicUrl(filePath);

    return publicUrl;
  };

  const deleteStorageImage = async (imageUrl: string) => {
    if (imageUrl && imageUrl.includes('supabase.co')) {
      const pathMatch = imageUrl.match(/\/images\/(.+)$/);
      if (pathMatch && pathMatch[1]) {
        await supabase.storage.from('images').remove([pathMatch[1]]);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !role) return;

    setLoading(true);
    let image_url = '';

    try {
      if (file) {
        image_url = await uploadTeamImage(file);
      }

      const { error } = await supabase.from('team').insert([
        { name, role, linkedin, image_url }
      ]);

      if (error) throw error;

      setName('');
      setRole('');
      setLinkedin('');
      setFile(null);
      if (addFileInputRef.current) {
        addFileInputRef.current.value = '';
      }
      await refreshData();
    } catch (error) {
      console.error('Error adding team member:', error);
      alert('Error adding team member. Check console.');
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (member: TeamMember) => {
    setEditingMember(member);
    setEditName(member.name);
    setEditRole(member.role);
    setEditLinkedin(member.linkedin || '');
    setEditFile(null);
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

    setEditSaving(true);
    let newImageUrl = editingMember.image_url || '';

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
        newImageUrl = '';
      }

      const { error } = await supabase
        .from('team')
        .update({
          name: editName.trim(),
          role: editRole.trim(),
          linkedin: editLinkedin.trim(),
          image_url: newImageUrl
        })
        .eq('id', editingMember.id);

      if (error) throw error;

      await refreshData();
      setEditingMember(null);
      setEditFile(null);
      setRemoveCurrentImage(false);
    } catch (error) {
      console.error('Error updating team member:', error);
      alert('Error updating team member. Check console.');
    } finally {
      setEditSaving(false);
    }
  };

  const handleDelete = async (id: string, imageUrl: string) => {
    if (!confirm('Are you sure you want to delete this team member?')) return;

    setLoading(true);
    try {
      const { error: dbError } = await supabase.from('team').delete().eq('id', id);
      if (dbError) throw dbError;

      await deleteStorageImage(imageUrl);
      await refreshData();
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Error deleting item. Check console.');
    } finally {
      setLoading(false);
    }
  };

  const displayedEditImage = editPreviewUrl || (!removeCurrentImage ? editingMember?.image_url : '');

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-display font-semibold text-slate-900 mb-6">Add Team Member</h2>
        <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
            <input
              type="text"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">LinkedIn URL (Optional)</label>
            <input
              type="url"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Profile Image</label>
            <input
              ref={addFileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-blue/10 file:text-brand-blue hover:file:bg-brand-blue/20"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center px-4 py-2 bg-brand-blue text-white rounded-lg hover:bg-brand-blue-hover disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Plus className="w-5 h-5 mr-2" /> Add Member</>}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-xl font-display font-semibold text-slate-900">Current Team</h2>
        </div>
        <ul className="divide-y divide-slate-200">
          {team.map((member) => (
            <li key={member.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => openEditModal(member)}
                  className="relative group rounded-full focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  title="Change picture"
                >
                  {member.image_url ? (
                    <img src={member.image_url} alt={member.name} className="w-12 h-12 rounded-full object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                      {member.name.charAt(0)}
                    </div>
                  )}
                  <div className="absolute inset-0 rounded-full bg-slate-900/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <Camera className="w-4 h-4" />
                  </div>
                </button>
                <div>
                  <h3 className="font-semibold text-slate-900">{member.name}</h3>
                  <p className="text-sm text-slate-500">{member.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(member)}
                  disabled={loading}
                  className="p-2 text-slate-400 hover:text-brand-blue hover:bg-brand-blue/10 rounded-lg transition-colors disabled:opacity-50"
                  title="Edit member & picture"
                >
                  <Pencil className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(member.id, member.image_url)}
                  disabled={loading}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                  title="Delete"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </li>
          ))}
          {team.length === 0 && (
            <li className="p-6 text-center text-slate-500">No team members found.</li>
          )}
        </ul>
      </div>

      {/* Edit Team Member Modal */}
      {editingMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-lg font-display font-semibold text-slate-900">
                Edit Team Member
              </h3>
              <button
                type="button"
                onClick={closeEditModal}
                disabled={editSaving}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-5">
              {/* Profile Picture Section */}
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                  {displayedEditImage ? (
                    <img
                      src={displayedEditImage}
                      alt={editName || editingMember.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-slate-400">
                      {(editName || editingMember.name).charAt(0)}
                    </span>
                  )}
                </div>

                <div className="flex-1 space-y-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Profile Picture
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/20 text-xs font-semibold cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      {displayedEditImage ? 'Change Picture' : 'Upload Picture'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const selected = e.target.files?.[0] || null;
                          if (selected) {
                            setEditFile(selected);
                            setRemoveCurrentImage(false);
                          }
                        }}
                        className="sr-only"
                      />
                    </label>

                    {(displayedEditImage || editFile) && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditFile(null);
                          setRemoveCurrentImage(true);
                        }}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Remove Picture
                      </button>
                    )}
                  </div>
                  {editFile && (
                    <p className="text-xs text-slate-500 truncate">
                      Selected: {editFile.name}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                <input
                  type="text"
                  required
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">LinkedIn URL (Optional)</label>
                <input
                  type="url"
                  value={editLinkedin}
                  onChange={(e) => setEditLinkedin(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue text-sm"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={editSaving}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editSaving}
                  className="inline-flex items-center justify-center px-4 py-2 bg-brand-blue text-white rounded-lg hover:bg-brand-blue-hover disabled:opacity-50 text-sm font-medium"
                >
                  {editSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
