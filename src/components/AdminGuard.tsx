import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState('');

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
  const devPassword = import.meta.env.VITE_DEV_ADMIN_PASSWORD;

  useEffect(() => {
    async function check() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          setAuthed(true);
          setChecking(false);
          return;
        }
      } catch (e) {
        // ignore
      }

      const flag = sessionStorage.getItem('devAdminAuthed') === '1';
      if (flag) setAuthed(true);
      setChecking(false);
    }
    check();
  }, []);

  function submitPassword(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (devPassword && password === devPassword) {
      sessionStorage.setItem('devAdminAuthed', '1');
      setAuthed(true);
    } else {
      alert('Incorrect password');
    }
  }

  if (supabaseUrl === 'https://placeholder.supabase.co' || anonKey === 'placeholder-key') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-xl bg-black border border-neutral-800 p-8 text-white">
          <h2 className="text-xl font-bold mb-4">Supabase not configured</h2>
          <p className="mb-4">Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in a <code>.env</code> file to enable admin features.</p>
          <pre className="text-xs bg-neutral-900 p-3 border border-neutral-800">VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_DEV_ADMIN_PASSWORD=localpassword</pre>
          <p className="mt-4 text-sm text-neutral-500">You can still view the admin page locally if you set a dev password.</p>
        </div>
      </div>
    );
  }

  if (checking) return <div className="flex items-center justify-center min-h-screen">Loading…</div>;

  if (authed) return <>{children}</>;

  if (devPassword) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white p-6">
        <div className="max-w-md w-full border border-neutral-800 bg-neutral-950 p-8">
          <h2 className="text-xl font-bold mb-4">Admin (Dev Password)</h2>
          <form onSubmit={submitPassword} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-black border border-neutral-800 text-white"
              placeholder="Enter dev admin password"
            />
            <button onClick={submitPassword} className="w-full bg-white p-3 text-black font-bold">Unlock</button>
          </form>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
