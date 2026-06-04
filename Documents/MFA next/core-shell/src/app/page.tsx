import ShellLayout from "@/components/ShellLayout";
import Link from "next/link";

export default function Home() {
  return (
    <ShellLayout>
      <div className="fade-in">
        <h1 style={{ marginBottom: '0.5rem', fontSize: '2rem' }}>Welcome back, Alex!</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Here is what's happening with your projects today.</p>

        {/* MFE NAVIGATION WIDGETS */}
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--foreground)' }}>Quick Access Portals</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          
          <div className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: '40px', height: '40px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.1rem' }}>Admin Portal</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                Manage system users, permissions, and security settings. Access the administrative core of the platform.
              </p>
            </div>
            <Link href="/admin" className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none' }}>
              Enter Admin Panel
            </Link>
          </div>

          <div className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--surface-alt)', color: 'var(--foreground)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.1rem' }}>Analytics Dashboard</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                Visualize real-time data trends, engagement metrics, and financial performance with interactive charts.
              </p>
            </div>
            <Link href="/analytics" className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none' }}>
              View Full Analytics
            </Link>
          </div>

        </div>

        {/* STATS SECTION */}
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--foreground)' }}>Key Performance Indicators</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div className="card">
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Active Users</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>1,284</p>
            <p style={{ color: '#374151', fontSize: '0.85rem', marginTop: '0.5rem' }}>↑ 12% from last week</p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Revenue</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>$42,500</p>
            <p style={{ color: '#374151', fontSize: '0.85rem', marginTop: '0.5rem' }}>↑ 8.2% from last week</p>
          </div>
          <div className="card">
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>API Latency</h3>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>42ms</p>
            <p style={{ color: '#374151', fontSize: '0.85rem', marginTop: '0.5rem' }}>↓ 4ms improvement</p>
          </div>
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Recent Activity</h3>
            <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>View All</button>
          </div>
          <table>
            <thead>
              <tr>
                <th style={{ color: 'var(--text-muted)', fontWeight: '500', padding: '1rem', borderBottom: '1px solid var(--border)', textAlign: 'left' }}>USER</th>
                <th style={{ color: 'var(--text-muted)', fontWeight: '500', padding: '1rem', borderBottom: '1px solid var(--border)', textAlign: 'left' }}>ACTION</th>
                <th style={{ color: 'var(--text-muted)', fontWeight: '500', padding: '1rem', borderBottom: '1px solid var(--border)', textAlign: 'left' }}>DATE</th>
                <th style={{ color: 'var(--text-muted)', fontWeight: '500', padding: '1rem', borderBottom: '1px solid var(--border)', textAlign: 'left' }}>STATUS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>Sarah Miller</td>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>Updated profile settings</td>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>2 mins ago</td>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}><span style={{ padding: '0.2rem 0.6rem', background: 'rgba(0,0,0,0.06)', color: '#111111', borderRadius: '4px', fontSize: '0.75rem' }}>Success</span></td>
              </tr>
              <tr>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>John Doe</td>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>Deployed mfe-admin v2.1</td>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>1 hour ago</td>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}><span style={{ padding: '0.2rem 0.6rem', background: 'rgba(0,0,0,0.06)', color: '#555555', borderRadius: '4px', fontSize: '0.75rem' }}>Processing</span></td>
              </tr>
              <tr>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>Emma Wilson</td>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>Failed login attempt</td>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>3 hours ago</td>
                <td style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}><span style={{ padding: '0.2rem 0.6rem', background: 'rgba(0,0,0,0.06)', color: '#888888', borderRadius: '4px', fontSize: '0.75rem' }}>Error</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </ShellLayout>
  );
}
