"use client";
import React from 'react';
import { useUser } from '@/context/UserContext';

export default function Navbar() {
  const { user } = useUser();

  return (
    <div className="navbar glass-panel" style={{ 
      height: 'var(--navbar-height)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      padding: '0 2rem',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <div className="search-bar" style={{ flex: 1, maxWidth: '400px' }}>
        <input type="text" placeholder="Search anything..." style={{
          width: '100%',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          padding: '0.6rem 1rem',
          borderRadius: '8px',
          color: 'var(--foreground)',
          outline: 'none'
        }} />
      </div>

      <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '0.9rem', fontWeight: '600', margin: 0 }}>{user.name}</p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{user.role}</p>
        </div>
        <img src={user.avatar} alt={user.name} style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--surface-alt)' }} />
      </div>
    </div>
  );
}
