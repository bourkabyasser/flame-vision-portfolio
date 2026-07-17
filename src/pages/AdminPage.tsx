import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Project } from '../types';
import { LogOut, Plus, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';

export default function AdminPage() {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [fetching, setFetching] = useState(false);

  // Form state for new project
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'UI/UX' | 'Dev' | 'Motion Graphics'>('UI/UX');
  const [mediaUrl, setMediaUrl] = useState('');
  const [externalLink, setExternalLink] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchProjects();
    }
  }, [session]);

  async function fetchProjects() {
    setFetching(true);
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setProjects(data || []);
    } catch (error: any) {
      alert('Error fetching projects: ' + error.message);
    } finally {
      setFetching(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (error: any) {
      alert('Login failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
  }

  async function handleAddProject(e: React.FormEvent) {
    e.preventDefault();
    if (!title) return alert('Please enter a title');
    setLoading(true);

    try {
      const { error } = await supabase.from('projects').insert([
        {
          title,
          category,
          media_url: mediaUrl || null,
          external_link: externalLink || null,
        },
      ]);

      if (error) throw error;

      setTitle('');
      setMediaUrl('');
      setExternalLink('');
      fetchProjects();
      alert('Project added successfully!');
    } catch (error: any) {
      alert('Error adding project: ' + error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteProject(id: string) {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      fetchProjects();
    } catch (error: any) {
      alert('Error deleting project: ' + error.message);
    }
  }

  // Upload image to Supabase Storage
  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    setUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('portfolio-media')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('portfolio-media').getPublicUrl(filePath);
      setMediaUrl(data.publicUrl);
      alert('Image uploaded successfully!');
    } catch (error: any) {
      alert('Error uploading image: ' + error.message);
    } finally {
      setUploading(false);
    }
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <div className="w-full max-w-md border border-neutral-800 bg-neutral-950 p-8">
          <h2 className="mb-6 text-2xl font-bold uppercase tracking-widest text-center">Admin Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-neutral-800 bg-black p-3 text-sm text-white focus:border-white focus:outline-none"
                placeholder="admin@flamevision.com"
                required
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-neutral-800 bg-black p-3 text-sm text-white focus:border-white focus:outline-none"
                placeholder="••••••••"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white p-3 text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-neutral-200 disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-neutral-800 pb-6 mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-wider">Flame Vision Admin</h1>
            <p className="text-sm text-neutral-500 mt-1">Manage your design portfolio projects</p>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 border border-neutral-800 px-4 py-2 text-xs uppercase tracking-widest hover:bg-neutral-900 transition-colors"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="border border-neutral-800 bg-neutral-950 p-6 h-fit">
            <h2 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
              <Plus size={18} /> Add New Project
            </h2>
            <form onSubmit={handleAddProject} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">Project Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border border-neutral-800 bg-black p-3 text-sm text-white focus:border-white focus:outline-none"
                  placeholder="Minimalist Branding"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full border border-neutral-800 bg-black p-3 text-sm text-white focus:border-white focus:outline-none"
                >
                  <option value="UI/UX">UI/UX Design</option>
                  <option value="Dev">Development</option>
                  <option value="Motion Graphics">Motion Graphics</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">Project Media (Image)</label>
                <div className="space-y-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="text-xs text-neutral-400 file:mr-4 file:py-2 file:px-4 file:border file:border-neutral-800 file:bg-black file:text-white file:text-xs file:uppercase file:tracking-widest hover:file:bg-neutral-900 file:cursor-pointer cursor-pointer"
                  />
                  <div className="text-xs text-neutral-500 text-center">or paste direct image URL below:</div>
                  <input
                    type="text"
                    value={mediaUrl}
                    onChange={(e) => setMediaUrl(e.target.value)}
                    className="w-full border border-neutral-800 bg-black p-3 text-sm text-white focus:border-white focus:outline-none"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">External Link (Optional)</label>
                <input
                  type="text"
                  value={externalLink}
                  onChange={(e) => setExternalLink(e.target.value)}
                  className="w-full border border-neutral-800 bg-black p-3 text-sm text-white focus:border-white focus:outline-none"
                  placeholder="https://behance.net/..."
                />
              </div>

              <button
                type="submit"
                disabled={loading || uploading}
                className="w-full bg-white p-3 text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-neutral-200 disabled:opacity-50"
              >
                {loading ? 'Adding...' : 'Add Project'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 border border-neutral-800 bg-neutral-950 p-6">
            <h2 className="text-lg font-bold uppercase tracking-wider mb-6">Current Projects</h2>
            {fetching ? (
              <div className="flex justify-center py-12">
                <Loader2 className="animate-spin text-neutral-500" size={32} />
              </div>
            ) : projects.length === 0 ? (
              <div className="text-center py-12 text-neutral-500 text-sm">
                No projects found. Add your first project using the form.
              </div>
            ) : (
              <div className="space-y-4">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between border border-neutral-800 p-4 bg-black"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 bg-neutral-900 border border-neutral-800 flex items-center justify-center overflow-hidden">
                        {project.media_url ? (
                          <img src={project.media_url} alt="" className="h-full w-full object-cover" />
                        ) : (
                          <ImageIcon size={20} className="text-neutral-700" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm">{project.title}</h3>
                        <span className="text-[10px] uppercase tracking-wider text-neutral-500 bg-neutral-900 px-2 py-1 border border-neutral-800 inline-block mt-1">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="text-neutral-500 hover:text-red-500 p-2 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}