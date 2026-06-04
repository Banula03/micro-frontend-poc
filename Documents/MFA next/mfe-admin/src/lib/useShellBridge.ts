"use client";
import React, { useState, useEffect } from 'react';

export function useShellBridge() {
  const [context, setContext] = useState<any>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // In production, validate event.origin
      if (event.data?.type === 'MFE_CONTEXT') {
        console.log('[MFE] Received context from shell:', event.data.payload);
        setContext(event.data.payload);
      }
    };

    window.addEventListener('message', handleMessage);
    
    // Request context if we just loaded and parent is already there
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'MFE_READY' }, '*');
    }

    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const navigateParent = (path: string) => {
    try {
      if (window.parent !== window) {
        // Same-origin (iframe served via proxy at localhost:3000) - direct navigation works
        window.parent.location.href = path;
      } else {
        // Standalone mode - navigate self
        window.location.href = path;
      }
    } catch (e) {
      // Fallback to postMessage if cross-origin
      window.parent.postMessage({ type: 'NAVIGATE_PARENT', path }, '*');
    }
  };

  return { context, navigateParent };
}
