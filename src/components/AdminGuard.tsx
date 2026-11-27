import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import LoadingSpinner from './LoadingSpinner';

interface AdminGuardProps {
  children: React.ReactNode;
}

/**
 * AdminGuard – outer security gate for /admin.
 *
 * Renders a loading state while checking the Supabase session.
 * If Supabase is not configured (placeholder URL) the guard passes through
 * so the AdminPage can render its own fallback / placeholder UI.
 * When Supabase IS configured and there is no active session the guard
 * renders the AdminPage anyway — AdminPage itself owns the login form —
 * but it blocks any crawlers or accidental index by sitting behind
 * AdminNoIndex (rendered in App.tsx above this component).
 *
 * This two-layer approach means:
 * 1. AdminNoIndex → robots noindex header (always)
 * 2. AdminGuard   → shows spinner while session resolves, never flashes protected UI
 * 3. AdminPage    → owns login/logout form + full session-gated dashboard
 */
export default function AdminGuard({ children }: AdminGuardProps) {
  const [checking, setChecking] = useState(true);

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const isConfigured =
    supabaseUrl && supabaseUrl !== 'https://placeholder.supabase.co';

  useEffect(() => {
    if (!isConfigured) {
      setChecking(false);
      return;
    }

    // Resolve quickly — just check stored session, don't do a network round-trip
    supabase.auth.getSession().then(() => {
      setChecking(false);
    });
  }, [isConfigured]);

  if (checking) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-3">
        <LoadingSpinner />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
          Authenticating
        </span>
      </div>
    );
  }

  return <>{children}</>;
}
