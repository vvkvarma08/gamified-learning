'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export function SessionHeartbeat() {
  const pathname = usePathname();
  const lastActiveRef = useRef<number>(Date.now());
  const heartbeatTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Record user activity events to detect non-idle state
    const handleActivity = () => {
      lastActiveRef.current = Date.now();
    };

    window.addEventListener('mousemove', handleActivity, { passive: true });
    window.addEventListener('keydown', handleActivity, { passive: true });
    window.addEventListener('touchstart', handleActivity, { passive: true });
    window.addEventListener('scroll', handleActivity, { passive: true });

    // Send heartbeat every 30 seconds if tab is visible and user is active
    const sendHeartbeat = async (isPageView = false) => {
      if (document.hidden) return;

      const idleDuration = Date.now() - lastActiveRef.current;
      // If user has been inactive for more than 75 seconds, consider idle
      if (!isPageView && idleDuration > 75000) return;

      try {
        await fetch('/api/heartbeat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            activeSeconds: 30,
            eventType: isPageView ? 'page_view' : undefined,
            details: { path: pathname },
          }),
        });

        // Offline storage fallback accumulation
        const stored = parseInt(localStorage.getItem('learnpulse_active_seconds') || '0', 10);
        localStorage.setItem('learnpulse_active_seconds', String(stored + 30));
      } catch {
        // Silently tolerate network glitches
      }
    };

    // Heartbeat interval (every 30 seconds)
    heartbeatTimerRef.current = setInterval(() => {
      sendHeartbeat(false);
    }, 30000);

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      if (heartbeatTimerRef.current) clearInterval(heartbeatTimerRef.current);
    };
  }, [pathname]);

  // Log page view when pathname changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      fetch('/api/heartbeat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activeSeconds: 0,
          eventType: 'page_view',
          details: { path: pathname },
        }),
      }).catch(() => {});
    }
  }, [pathname]);

  return null;
}
