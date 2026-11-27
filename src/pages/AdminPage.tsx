import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { supabase, getProjects, createProject, updateProject, deleteProject, uploadMedia } from '../lib/supabase';
import type { Project, ProjectCategory } from '../types';
import { DURATION, EASE, SPRING } from '../lib/motion';
import {
  LogOut,
  Plus,
  Trash2,
  Edit,
  UploadCloud,
  Loader2,
  FolderKanban,
  LayoutDashboard,
  ExternalLink,
  X,
  CheckCircle,
} from 'lucide-react';

export default function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [authChecking, setAuthChecking] = useState(true);

  // Auth login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Projects & UI state
  const [projects, setProjects] = useState<Project[]>([]);
  const [fetching, setFetching] = useState(false);
  const [activeTab, setActiveTab] = useState<'list' | 'create'>('list');

  // Form state for creating / editing
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('UI/UX');
  const [mediaUrl, setMediaUrl] = useState('');
  const [externalLink, setExternalLink] = useState('');
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Modal editing state
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthChecking(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setAuthChecking(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      loadProjects();
    }
  }, [session]);

  // Allow Escape key to dismiss Edit Project modal cleanly
  useEffect(() => {
    if (!editingProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEditingProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editingProject]);

  async function loadProjects() {
    setFetching(true);
    try {
      const data = await getProjects();
      setProjects(data);
    } catch (error: any) {
      console.error('Error fetching projects:', error.message);
    } finally {
      setFetching(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) return alert('Please fill in email and password');
    setLoginLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (error: any) {
      alert('Login failed: ' + error.message);
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
  }

  async function handleFileUpload(file: File) {
    setUploading(true);
    try {
      const publicUrl = await uploadMedia(file);
      setMediaUrl(publicUrl);
      if (editingProject) {
        setEditingProject({ ...editingProject, media_url: publicUrl });
      }
    } catch (error: any) {
      alert('Upload failed: ' + (error.message || 'Check your Supabase Storage bucket settings'));
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  }

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return alert('Project title is required');

    setActionLoading(true);
    try {
      await createProject({
        title,
        category,
        media_url: mediaUrl || null,
        external_link: externalLink || null,
      });

      setTitle('');
      setCategory('UI/UX');
      setMediaUrl('');
      setExternalLink('');
      setActiveTab('list');
      await loadProjects();
    } catch (error: any) {
      alert('Error creating project: ' + error.message);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleUpdateProject(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProject) return;

    setActionLoading(true);
    try {
      await updateProject(editingProject.id, {
        title: editingProject.title,
        category: editingProject.category,
        media_url: editingProject.media_url,
        external_link: editingProject.external_link,
      });

      setEditingProject(null);
      await loadProjects();
    } catch (error: any) {
      alert('Error updating project: ' + error.message);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDeleteProject(id: string, projectTitle: string) {
    if (!confirm(`Are you sure you want to delete "${projectTitle}"?`)) return;

    try {
      await deleteProject(id);
      await loadProjects();
    } catch (error: any) {
      alert('Error deleting project: ' + error.message);
    }
  }

  // 1. Initial Auth Check loading
  if (authChecking) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-white" />
      </div>
    );
  }

  // 2. Auth Guard Login Screen
  if (!session) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 antialiased">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={SPRING.surface}
          className="w-full max-w-md border border-neutral-800 bg-neutral-950 p-8 shadow-2xl"
        >
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-black uppercase tracking-widest text-white">FLAME VISION</h1>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mt-2">Admin Dashboard Authentication</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-black border border-neutral-800 px-4 py-3 text-sm text-white focus:border-white focus:outline-none transition-colors duration-200"
                placeholder="admin@flamevision.com"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-black border border-neutral-800 px-4 py-3 text-sm text-white focus:border-white focus:outline-none transition-colors duration-200"
                placeholder="••••••••"
              />
            </div>

            <motion.button
              type="submit"
              disabled={loginLoading}
              whileTap={{ scale: 0.98 }}
              transition={SPRING.snappy}
              className="w-full bg-white text-black font-bold uppercase tracking-widest text-xs py-3.5 hover:bg-neutral-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loginLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign In to Dashboard'}
            </motion.button>
          </form>

          <div className="mt-8 pt-6 border-t border-neutral-900 text-center">
            <a href="/" className="text-xs font-mono text-neutral-500 hover:text-white transition-colors">
              ← Return to Portfolio Landing Page
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  // 3. Authenticated Sidebar Layout & Dashboard UI
  return (
    <div className="min-h-screen bg-black text-white antialiased flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 border-r border-neutral-900 bg-neutral-950 p-6 flex flex-col justify-between">
        <div>
          <div className="mb-8">
            <h2 className="text-lg font-black uppercase tracking-widest text-white">FLAME VISION</h2>
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">Admin Control Panel</span>
          </div>

          <nav className="space-y-2">
            <motion.button
              type="button"
              onClick={() => setActiveTab('list')}
              whileTap={{ scale: 0.98 }}
              transition={SPRING.snappy}
              className={`relative w-full flex items-center gap-3 px-4 py-3 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'list'
                  ? 'text-black font-bold'
                  : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
              }`}
            >
              {activeTab === 'list' && (
                <motion.span
                  layoutId="adminTabActive"
                  transition={SPRING.pill}
                  className="absolute inset-0 bg-white"
                />
              )}
              <LayoutDashboard className="relative z-10 h-4 w-4" />
              <span className="relative z-10">Projects ({projects.length})</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => setActiveTab('create')}
              whileTap={{ scale: 0.98 }}
              transition={SPRING.snappy}
              className={`relative w-full flex items-center gap-3 px-4 py-3 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'create'
                  ? 'text-black font-bold'
                  : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
              }`}
            >
              {activeTab === 'create' && (
                <motion.span
                  layoutId="adminTabActive"
                  transition={SPRING.pill}
                  className="absolute inset-0 bg-white"
                />
              )}
              <Plus className="relative z-10 h-4 w-4" />
              <span className="relative z-10">Add New Project</span>
            </motion.button>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-900">
          <div className="mb-4">
            <span className="block text-[10px] font-mono text-neutral-500 uppercase">Logged in as</span>
            <span className="block text-xs font-mono text-neutral-300 truncate">{session.user.email}</span>
          </div>

          <div className="space-y-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View Public Site</span>
            </a>

            <motion.button
              type="button"
              onClick={handleSignOut}
              whileTap={{ scale: 0.97 }}
              transition={SPRING.snappy}
              className="w-full flex items-center gap-2 text-xs font-mono text-red-400 hover:text-red-300 transition-colors pt-2 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </motion.button>
          </div>
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'list' && (
            <motion.div
              key="tab-list"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: DURATION.fast, ease: EASE.apple }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <h1 className="text-3xl font-black uppercase tracking-tight text-white">Project Management</h1>
                  <p className="text-xs font-mono text-neutral-500 uppercase mt-1">Manage, edit, or delete existing portfolio items</p>
                </div>

                <motion.button
                  type="button"
                  onClick={() => setActiveTab('create')}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING.snappy}
                  className="bg-white text-black font-bold uppercase text-xs tracking-wider px-5 py-3 flex items-center gap-2 hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>New Project</span>
                </motion.button>
              </div>

              {fetching ? (
                <div className="py-20 flex justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-neutral-400" />
                </div>
              ) : projects.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={SPRING.surface}
                  className="border border-neutral-900 bg-neutral-950 p-12 text-center"
                >
                  <FolderKanban className="h-12 w-12 text-neutral-600 mx-auto mb-4" />
                  <p className="text-sm font-mono text-neutral-400 uppercase">No projects found in database</p>
                  <motion.button
                    type="button"
                    onClick={() => setActiveTab('create')}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING.snappy}
                    className="mt-4 bg-white text-black font-bold uppercase text-xs px-4 py-2 cursor-pointer"
                  >
                    Create First Project
                  </motion.button>
                </motion.div>
              ) : (
                <div className="border border-neutral-900 bg-neutral-950 overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-neutral-900 text-neutral-400 uppercase border-b border-neutral-800">
                      <tr>
                        <th className="p-4">Media</th>
                        <th className="p-4">Title</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">External Link</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-900">
                      {projects.map((p, idx) => (
                        <motion.tr
                          key={p.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: DURATION.fast,
                            ease: EASE.apple,
                            delay: Math.min(idx * 0.03, 0.2),
                          }}
                          className="hover:bg-neutral-900/50 transition-colors duration-150"
                        >
                          <td className="p-4">
                            <div className="h-12 w-16 bg-neutral-900 overflow-hidden border border-neutral-800 flex items-center justify-center">
                              {p.media_url ? (
                                <img src={p.media_url} alt={p.title} className="h-full w-full object-cover" />
                              ) : (
                                <span className="text-[10px] text-neutral-600">No Media</span>
                              )}
                            </div>
                          </td>
                          <td className="p-4 font-bold text-white">{p.title}</td>
                          <td className="p-4">
                            <span className="inline-block px-2 py-1 border border-neutral-800 text-[10px] uppercase text-neutral-300">
                              {p.category}
                            </span>
                          </td>
                          <td className="p-4 text-neutral-400">
                            {p.external_link ? (
                              <a
                                href={p.external_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-white underline truncate block max-w-xs"
                              >
                                {p.external_link}
                              </a>
                            ) : (
                              <span className="text-neutral-600">—</span>
                            )}
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <motion.button
                                type="button"
                                onClick={() => setEditingProject(p)}
                                whileTap={{ scale: 0.9 }}
                                transition={SPRING.snappy}
                                className="p-2 border border-neutral-800 text-neutral-300 hover:border-white hover:text-white transition-colors cursor-pointer"
                                title="Edit Project"
                              >
                                <Edit className="h-3.5 w-3.5" />
                              </motion.button>
                              <motion.button
                                type="button"
                                onClick={() => handleDeleteProject(p.id, p.title)}
                                whileTap={{ scale: 0.9 }}
                                transition={SPRING.snappy}
                                className="p-2 border border-red-900/50 text-red-400 hover:bg-red-950 hover:text-red-200 transition-colors cursor-pointer"
                                title="Delete Project"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </motion.button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'create' && (
            <motion.div
              key="tab-create"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: DURATION.fast, ease: EASE.apple }}
              className="max-w-2xl"
            >
              <h1 className="text-3xl font-black uppercase tracking-tight text-white mb-2">Create New Project</h1>
              <p className="text-xs font-mono text-neutral-500 uppercase mb-8">Add a new work to your portfolio showcase</p>

              <form onSubmit={handleCreateProject} className="space-y-6 border border-neutral-900 bg-neutral-950 p-8">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">Project Title *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="e.g. Modern E-Commerce Platform"
                    className="w-full bg-black border border-neutral-800 px-4 py-3 text-sm text-white focus:border-white focus:outline-none transition-colors duration-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                    className="w-full bg-black border border-neutral-800 px-4 py-3 text-sm text-white focus:border-white focus:outline-none transition-colors duration-200"
                  >
                    <option value="UI/UX">UI/UX</option>
                    <option value="Dev">Dev</option>
                    <option value="Motion Graphics">Motion Graphics</option>
                  </select>
                </div>

                {/* Drag and Drop Media Upload Zone */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">Media File (Drag &amp; Drop or Upload)</label>
                  <motion.div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    animate={{ scale: dragOver ? 1.01 : 1 }}
                    transition={SPRING.snappy}
                    className={`border-2 border-dashed p-8 text-center transition-colors duration-200 ${
                      dragOver ? 'border-white bg-neutral-900' : 'border-neutral-800 bg-black'
                    }`}
                  >
                    {uploading ? (
                      <div className="flex flex-col items-center gap-2">
                        <Loader2 className="h-6 w-6 animate-spin text-white" />
                        <span className="text-xs font-mono text-neutral-400">Uploading file to Supabase Storage...</span>
                      </div>
                    ) : mediaUrl ? (
                      <div className="flex flex-col items-center gap-3">
                        <CheckCircle className="h-8 w-8 text-emerald-400" />
                        <span className="text-xs font-mono text-emerald-400 font-bold">Media Uploaded Successfully</span>
                        <span className="text-[11px] font-mono text-neutral-500 truncate max-w-md">{mediaUrl}</span>
                        <button
                          type="button"
                          onClick={() => setMediaUrl('')}
                          className="text-xs text-red-400 underline cursor-pointer"
                        >
                          Remove / Replace Media
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-3">
                        <UploadCloud className="h-8 w-8 text-neutral-500" />
                        <p className="text-xs font-mono text-neutral-400 uppercase">Drag &amp; Drop Image/Video here, or click to browse</p>
                        <input
                          type="file"
                          accept="image/*,video/*"
                          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                          className="hidden"
                          id="file-upload-input"
                        />
                        <label
                          htmlFor="file-upload-input"
                          className="cursor-pointer bg-neutral-900 border border-neutral-700 px-4 py-2 text-xs font-mono text-white hover:bg-neutral-800 transition-colors"
                        >
                          Select File
                        </label>
                      </div>
                    )}
                  </motion.div>

                  <div className="mt-3">
                    <label className="block text-[11px] font-mono text-neutral-500 mb-1">Or paste direct media URL:</label>
                    <input
                      type="url"
                      value={mediaUrl}
                      onChange={(e) => setMediaUrl(e.target.value)}
                      placeholder="https://example.com/media.mp4"
                      className="w-full bg-black border border-neutral-800 px-3 py-2 text-xs text-white focus:border-white focus:outline-none transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">External Link (Live Site or GitHub)</label>
                  <input
                    type="url"
                    value={externalLink}
                    onChange={(e) => setExternalLink(e.target.value)}
                    placeholder="https://behance.net/..."
                    className="w-full bg-black border border-neutral-800 px-4 py-3 text-sm text-white focus:border-white focus:outline-none transition-colors duration-200"
                  />
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <motion.button
                    type="submit"
                    disabled={actionLoading}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING.snappy}
                    className="bg-white text-black font-bold uppercase tracking-wider text-xs px-6 py-3.5 hover:bg-neutral-200 transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                  >
                    {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save Project'}
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => setActiveTab('list')}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING.snappy}
                    className="border border-neutral-800 px-6 py-3.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </motion.button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal for Editing Project with Apple Spring Physics */}
        <AnimatePresence>
          {editingProject && (
            <motion.div
              key="edit-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.fast, ease: EASE.smooth }}
              onClick={() => setEditingProject(null)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            >
              <motion.div
                key="edit-modal-card"
                role="dialog"
                aria-modal="true"
                aria-labelledby="edit-project-title"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={SPRING.surface}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-xl border border-neutral-800 bg-neutral-950 p-8 relative"
              >
                <motion.button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  whileTap={{ scale: 0.9 }}
                  transition={SPRING.snappy}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </motion.button>

                <h2 id="edit-project-title" className="text-xl font-black uppercase text-white mb-6">
                  Edit Project
                </h2>

                <form onSubmit={handleUpdateProject} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1">Title</label>
                    <input
                      type="text"
                      value={editingProject.title}
                      onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      required
                      className="w-full bg-black border border-neutral-800 px-3 py-2 text-sm text-white focus:border-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1">Category</label>
                    <select
                      value={editingProject.category}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, category: e.target.value as ProjectCategory })
                      }
                      className="w-full bg-black border border-neutral-800 px-3 py-2 text-sm text-white focus:border-white focus:outline-none transition-colors"
                    >
                      <option value="UI/UX">UI/UX</option>
                      <option value="Dev">Dev</option>
                      <option value="Motion Graphics">Motion Graphics</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1">Media URL</label>
                    <input
                      type="text"
                      value={editingProject.media_url || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, media_url: e.target.value })}
                      className="w-full bg-black border border-neutral-800 px-3 py-2 text-sm text-white focus:border-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-neutral-400 mb-1">External Link</label>
                    <input
                      type="text"
                      value={editingProject.external_link || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, external_link: e.target.value })}
                      className="w-full bg-black border border-neutral-800 px-3 py-2 text-sm text-white focus:border-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <motion.button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING.snappy}
                      className="px-4 py-2 border border-neutral-800 text-xs font-mono text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      type="submit"
                      disabled={actionLoading}
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING.snappy}
                      className="bg-white text-black font-bold uppercase text-xs px-6 py-2 hover:bg-neutral-200 transition-colors cursor-pointer"
                    >
                      Save Changes
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
