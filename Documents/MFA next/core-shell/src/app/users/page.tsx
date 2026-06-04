import ShellLayout from "@/components/ShellLayout";
import MfeFrame from "@/components/MfeFrame";

export default function UsersPage() {
  return (
    <ShellLayout>
      <div className="fade-in">
        <h1 style={{ marginBottom: '0.5rem', fontSize: '2rem' }}>User Management</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          Manage all registered users — loaded from the Users Micro-Frontend.
        </p>
        <MfeFrame app="users" backPath="/admin" backLabel="Back to Admin Panel" />
      </div>
    </ShellLayout>
  );
}
