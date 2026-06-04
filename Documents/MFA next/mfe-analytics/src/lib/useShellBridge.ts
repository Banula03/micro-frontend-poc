"use client";
import { useState, useEffect } from 'react';

export function useShellBridge() {
  const [context, setContext] = useState<any>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'MFE_CONTEXT') {
        console.log('[MFE] Received context from shell:', event.data.payload);
        setContext(event.data.payload);
      }
    };

    window.addEventListener('message', handleMessage);

    if (window.parent !== window) {
      window.parent.postMessage({ type: 'MFE_READY' }, '*');
    }

    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const navigateParent = (path: string) => {
    try {
      if (window.parent !== window) {
        // Same-origin proxy (localhost:3000) — direct parent navigation
        window.parent.location.href = path;
      } else {
        window.location.href = path;
      }
    } catch (e) {
      // Fallback for cross-origin
      window.parent.postMessage({ type: 'NAVIGATE_PARENT', path }, '*');
    }
  };

  return { context, navigateParent };
}
