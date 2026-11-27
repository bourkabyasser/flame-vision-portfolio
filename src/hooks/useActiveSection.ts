import { useEffect, useState } from 'react';

/**
 * Tracks whichever section ID is currently focused in the viewport
 * using a single lightweight IntersectionObserver plus top/bottom edge checks.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-24% 0px -36% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleEdgeScroll = () => {
      if (window.scrollY < 48 && sectionIds[0]) {
        setActiveId(sectionIds[0]);
      } else if (
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 &&
        sectionIds.length > 0
      ) {
        setActiveId(sectionIds[sectionIds.length - 1]);
      }
    };

    window.addEventListener('scroll', handleEdgeScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleEdgeScroll);
    };
  }, [sectionIds]);

  return activeId;
}
