import ShellLayout from "@/components/ShellLayout";
import MfeFrame from "@/components/MfeFrame";

export default function AdminPage() {
  return (
    <ShellLayout>
      <div className="fade-in">
        <h1 style={{ marginBottom: '0.5rem', fontSize: '2rem' }}>Admin Management</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>This portal is loaded from a separate Micro-Frontend.</p>
        <MfeFrame app="admin" />
      </div>
    </ShellLayout>
  );
}
