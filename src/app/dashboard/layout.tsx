// src/app/dashboard/layout.tsx
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      {/* Sidebar - Stays fixed and does NOT re-render on navigation */}
      <aside style={{ width: '200px', background: '#1e293b', color: 'white', padding: '20px' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '20px' }}>Admin Menu</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Link href="/dashboard/tasks" style={{ color: 'white', textDecoration: 'none' }}>
  Tasks App
</Link>
        </nav>
      </aside>

      {/* Main Content Area - Renders page.tsx dynamically */}
      <main style={{ flex: 1, padding: '40px', background: '#f8fafc' }}>
        {children}
      </main>
    </div>
  );
}