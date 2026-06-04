"use client";
import { useShellBridge } from '@/lib/useShellBridge';

export default function AdminHome() {
  const { navigateParent } = useShellBridge();

  return (
    <div style={{ padding: '2rem', fontFamily: 'Inter, sans-serif', color: '#111111', background: '#ffffff', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0 }}>Admin Panel</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* User Statistics — clickable */}
        <div
          onClick={() => navigateParent('/users')}
          style={{
            background: '#f5f5f5',
            padding: '2rem',
            borderRadius: '12px',
            border: '1px solid rgba(0,0,0,0.1)',
            cursor: 'pointer',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLDivElement).style.borderColor = '#111111';
            (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 0 2px rgba(0,0,0,0.08)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,0,0,0.1)';
            (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <h2 style={{ margin: 0 }}>User Statistics</h2>
            <span style={{ fontSize: '0.75rem', background: 'rgba(0,0,0,0.07)', color: '#333333', padding: '0.25rem 0.6rem', borderRadius: '99px', fontWeight: 600 }}>
              Click to manage →
            </span>
          </div>
          <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#111111' }}>4,302</div>
          <p style={{ color: '#6b6b6b' }}>Total Registered Users</p>
        </div>

        <div style={{ background: '#f5f5f5', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)' }}>
          <h2 style={{ marginBottom: '1rem' }}>Active Sessions</h2>
          <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#111111' }}>128</div>
          <p style={{ color: '#6b6b6b' }}>Live connections</p>
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            onClick={() => navigateParent('/users')}
            style={{ background: '#111111', color: 'white', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
          >
            Manage Users
          </button>
          <button style={{ background: '#f5f5f5', color: '#111111', border: '1px solid rgba(0,0,0,0.15)', padding: '0.8rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
}
