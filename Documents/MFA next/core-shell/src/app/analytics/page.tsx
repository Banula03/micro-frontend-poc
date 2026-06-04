import ShellLayout from "@/components/ShellLayout";
import MfeFrame from "@/components/MfeFrame";

export default function AnalyticsPage() {
  return (
    <ShellLayout>
      <div className="fade-in">
        <h1 style={{ marginBottom: '0.5rem', fontSize: '2rem' }}>Analytics Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Visualizing data from the Analytics Micro-Frontend.</p>
        <MfeFrame app="analytics" />
      </div>
    </ShellLayout>
  );
}
