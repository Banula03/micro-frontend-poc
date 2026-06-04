"use client";
import React, { useEffect, useRef, useState } from 'react';
import { useUser } from '@/context/UserContext';
import { useRouter } from 'next/navigation';

interface MfeFrameProps {
  app: 'admin' | 'analytics' | 'users';
  backPath?: string;
  backLabel?: string;
}

const APP_LABELS: Record<string, string> = {
  admin: 'Admin Panel',
  analytics: 'Analytics',
  users: 'User Management',
};

export default function MfeFrame({ app, backPath = '/', backLabel = 'Back to Dashboard' }: MfeFrameProps) {
  const { user } = useUser();
  const router = useRouter();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [loading, setLoading] = useState(true);

  const proxyPath = `/api/proxy/${app}`;

  useEffect(() => {
    const handleLoad = () => {
      setLoading(false);
      // Send user context to MFE
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage({
          type: 'MFE_CONTEXT',
          payload: { user }
        }, '*');
      }
    };

    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'MFE_READY') {
        iframeRef.current?.contentWindow?.postMessage({
          type: 'MFE_CONTEXT',
          payload: { user }
        }, '*');
      }
      // Handle navigation requests from MFE (e.g., "Back to Dashboard", "Go to Users")
      if (event.data?.type === 'NAVIGATE_PARENT' && typeof event.data.path === 'string') {
        console.log(`[Shell] NAVIGATE_PARENT → ${event.data.path}`);
        window.location.href = event.data.path;
      }
    };

    const iframe = iframeRef.current;
    if (iframe) iframe.addEventListener('load', handleLoad);
    window.addEventListener('message', handleMessage);

    return () => {
      if (iframe) iframe.removeEventListener('load', handleLoad);
      window.removeEventListener('message', handleMessage);
    };
  }, [app, user, router]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - var(--navbar-height) - 4rem)' }}>
      {/* Shell-controlled top bar with back button */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '0.75rem 1.25rem',
        background: 'rgba(30,41,59,0.8)',
        backdropFilter: 'blur(12px)',
        borderRadius: '12px 12px 0 0',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        flexShrink: 0,
      }}>
        <button
          onClick={() => router.push(backPath)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#6366f1',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.875rem',
            lineHeight: 1,
          }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {backLabel}
        </button>
        <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
          {APP_LABELS[app] ?? app}
        </span>
      </div>

      {/* Iframe body */}
      <div style={{ position: 'relative', flex: 1 }}>
        {loading && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--background)', zIndex: 5,
          }}>
            <div style={{
              width: '40px', height: '40px',
              border: '3px solid var(--surface-alt)',
              borderTopColor: 'var(--accent)',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
            }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}
        <iframe
          ref={iframeRef}
          src={proxyPath}
          style={{ width: '100%', height: '100%', border: 'none', borderRadius: '0 0 var(--radius) var(--radius)' }}
          title={`${app} micro-frontend`}
        />
      </div>
    </div>
  );
}
