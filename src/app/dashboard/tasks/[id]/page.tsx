// src/app/dashboard/tasks/[id]/page.tsx
import Link from 'next/link';

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '500px' }}>
      <Link href="/dashboard/tasks" style={{ color: '#2563eb', textDecoration: 'none', fontSize: '14px' }}>
        ← Back to Tasks
      </Link>

      <div style={{ marginTop: '20px', padding: '20px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
        <span style={{ fontSize: '12px', color: '#64748b' }}>Task ID: #{id}</span>
        <h2 style={{ marginTop: '5px' }}>Task Details Page</h2>
        <p style={{ color: '#475569', fontSize: '14px' }}>
          This page was loaded dynamically using the bracket parameter folder <code>[id]</code>!
        </p>
      </div>
    </div>
  );
}