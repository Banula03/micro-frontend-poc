"use client";
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useShellBridge } from '@/lib/useShellBridge';

const data = [
  { name: 'Mon', views: 4000, organic: 2400 },
  { name: 'Tue', views: 3000, organic: 1398 },
  { name: 'Wed', views: 2000, organic: 9800 },
  { name: 'Thu', views: 2780, organic: 3908 },
  { name: 'Fri', views: 1890, organic: 4800 },
  { name: 'Sat', views: 2390, organic: 3800 },
  { name: 'Sun', views: 3490, organic: 4300 },
];

export default function AnalyticsHome() {
  const { context, navigateParent } = useShellBridge();

  return (
    <div style={{ padding: '2rem', fontFamily: 'Inter, sans-serif', color: '#111111', background: '#ffffff', minHeight: '100vh' }}>
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0 }}>Analytics Overview</h1>
          <p style={{ color: '#6b6b6b', margin: '0.5rem 0 0' }}>
            {context ? `Personalized for ${context.user.name}` : 'Real-time performance metrics'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button
            onClick={() => navigateParent('/')}
            style={{
              background: '#111111',
              color: 'white',
              border: 'none',
              padding: '0.6rem 1.2rem',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: 600,
            }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Back to Dashboard
          </button>
          <div style={{ padding: '0.5rem 1rem', background: '#f5f5f5', color: '#6b6b6b', borderRadius: '8px', fontSize: '0.9rem', border: '1px solid rgba(0,0,0,0.08)' }}>
            Updated 2m ago
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', height: '400px', marginBottom: '2rem' }}>
        <div style={{ background: '#f5f5f5', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1rem', color: '#6b6b6b' }}>Traffic Source Trend</h3>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.07)" />
              <XAxis dataKey="name" stroke="#6b6b6b" fontSize={12} />
              <YAxis stroke="#6b6b6b" fontSize={12} />
              <Tooltip
                contentStyle={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '8px', color: '#111111' }}
                itemStyle={{ color: '#111111' }}
              />
              <Line type="monotone" dataKey="views" stroke="#111111" strokeWidth={3} dot={{ fill: '#111111', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: '#f5f5f5', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1rem', color: '#6b6b6b' }}>Engagement Score</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.07)" />
              <XAxis dataKey="name" stroke="#6b6b6b" fontSize={12} />
              <YAxis stroke="#6b6b6b" fontSize={12} />
              <Tooltip
                contentStyle={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '8px', color: '#111111' }}
                itemStyle={{ color: '#555555' }}
              />
              <Bar dataKey="organic" fill="#555555" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
