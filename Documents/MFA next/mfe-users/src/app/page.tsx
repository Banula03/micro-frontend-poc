"use client";
import { useState } from 'react';
import { useShellBridge } from '@/lib/useShellBridge';

const USERS = [
  { id: 1, name: 'Alice Johnson', email: 'alice@company.com', role: 'Admin', status: 'Active', joined: '2024-01-15' },
  { id: 2, name: 'Bob Smith', email: 'bob@company.com', role: 'Editor', status: 'Active', joined: '2024-02-20' },
  { id: 3, name: 'Carol White', email: 'carol@company.com', role: 'Viewer', status: 'Inactive', joined: '2024-03-10' },
  { id: 4, name: 'David Lee', email: 'david@company.com', role: 'Editor', status: 'Active', joined: '2024-04-05' },
  { id: 5, name: 'Eva Müller', email: 'eva@company.com', role: 'Admin', status: 'Active', joined: '2024-05-22' },
  { id: 6, name: 'Frank Chen', email: 'frank@company.com', role: 'Viewer', status: 'Pending', joined: '2024-06-01' },
];

// Neutral greyscale badges
const STATUS_BG: Record<string, string> = {
  Active: 'rgba(0,0,0,0.07)',
  Inactive: 'rgba(0,0,0,0.07)',
  Pending: 'rgba(0,0,0,0.07)',
};
const STATUS_COLOR: Record<string, string> = {
  Active: '#111111',
  Inactive: '#6b6b6b',
  Pending: '#555555',
};
const ROLE_COLOR: Record<string, string> = {
  Admin: '#111111',
  Editor: '#444444',
  Viewer: '#777777',
};

export default function UsersHome() {
  const { context } = useShellBridge();
  const [search, setSearch] = useState('');
  const filteredUsers = USERS.filter(
    u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '2rem', fontFamily: 'Inter, sans-serif', color: '#111111', background: '#ffffff', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>User Management</h1>
          <p style={{ color: '#6b6b6b', margin: '0.4rem 0 0', fontSize: '0.9rem' }}>
            {context ? `Logged in as ${context.user?.name}` : 'Manage all registered users'}
          </p>
        </div>
        <button
          style={{
            background: '#111111',
            color: '#ffffff',
            border: 'none',
            padding: '0.6rem 1.2rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.875rem',
          }}
        >
          + Add User
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
        {[
          { label: 'Total Users', value: USERS.length },
          { label: 'Active', value: USERS.filter(u => u.status === 'Active').length },
          { label: 'Inactive / Pending', value: USERS.filter(u => u.status !== 'Active').length },
        ].map(card => (
          <div
            key={card.label}
            style={{
              background: '#f5f5f5',
              padding: '1.25rem 1.5rem',
              borderRadius: '12px',
              border: '1px solid rgba(0,0,0,0.08)',
            }}
          >
            <div style={{ fontSize: '2rem', fontWeight: 700, color: '#111111' }}>{card.value}</div>
            <div style={{ color: '#6b6b6b', fontSize: '0.85rem', marginTop: '0.25rem' }}>{card.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ marginBottom: '1.25rem' }}>
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '0.65rem 1rem',
            background: '#f5f5f5',
            border: '1px solid rgba(0,0,0,0.1)',
            borderRadius: '8px',
            color: '#111111',
            fontSize: '0.9rem',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Table */}
      <div style={{ background: '#f5f5f5', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ background: 'rgba(0,0,0,0.04)' }}>
              {['Name', 'Email', 'Role', 'Status', 'Joined', 'Actions'].map(h => (
                <th key={h} style={{ padding: '0.85rem 1rem', textAlign: 'left', color: '#6b6b6b', fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, i) => (
              <tr
                key={user.id}
                style={{
                  borderTop: '1px solid rgba(0,0,0,0.06)',
                  background: i % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.015)',
                }}
              >
                <td style={{ padding: '0.85rem 1rem', fontWeight: 500, color: '#111111' }}>{user.name}</td>
                <td style={{ padding: '0.85rem 1rem', color: '#6b6b6b' }}>{user.email}</td>
                <td style={{ padding: '0.85rem 1rem' }}>
                  <span style={{
                    background: 'rgba(0,0,0,0.07)',
                    color: ROLE_COLOR[user.role],
                    padding: '0.2rem 0.6rem',
                    borderRadius: '99px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}>{user.role}</span>
                </td>
                <td style={{ padding: '0.85rem 1rem' }}>
                  <span style={{
                    background: STATUS_BG[user.status],
                    color: STATUS_COLOR[user.status],
                    padding: '0.2rem 0.6rem',
                    borderRadius: '99px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}>{user.status}</span>
                </td>
                <td style={{ padding: '0.85rem 1rem', color: '#6b6b6b' }}>{user.joined}</td>
                <td style={{ padding: '0.85rem 1rem' }}>
                  <button style={{
                    background: 'rgba(0,0,0,0.07)',
                    color: '#111111',
                    border: 'none',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.8rem',
                  }}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#6b6b6b' }}>No users found.</div>
        )}
      </div>
    </div>
  );
}
