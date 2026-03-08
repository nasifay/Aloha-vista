'use client';
import { ReactLenis, useLenis } from 'lenis/react';
import { Suspense, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

function HashScroll() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lenis = useLenis();

  useEffect(() => {
    if (lenis && typeof window !== 'undefined' && window.location.hash) {
      const targetId = window.location.hash.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        // Small delay to ensure everything is rendered
        setTimeout(() => {
          lenis.scrollTo(targetElement, { offset: -100, duration: 2 });
        }, 150);
      }
    }
  }, [lenis, pathname, searchParams]);

  return null;
}

export default function SmoothScrolling({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <Suspense fallback={null}>
        <HashScroll />
      </Suspense>
      {children}
    </ReactLenis>
  );
}
