import { useEffect } from 'react';

export default function AdminNoIndex() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);

    const prevTitle = document.title;
    document.title = 'Admin — Flame Vision';

    return () => {
      document.head.removeChild(meta);
      document.title = prevTitle;
    };
  }, []);

  return null;
}
