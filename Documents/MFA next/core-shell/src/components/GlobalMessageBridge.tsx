"use client";

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function GlobalMessageBridge() {
  const router = useRouter();

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return; // security: only same origin
      const data = event.data;
      if (data?.type === 'NAVIGATE_PARENT' && typeof data.path === 'string') {
        console.log(`[GlobalBridge] navigating to ${data.path}`);
        window.location.href = data.path;
      }
    };
    window.addEventListener('message', handler);
    return () => {
      window.removeEventListener('message', handler);
    };
  }, [router]);

  return null;
}
