// src/app/dashboard/page.tsx
import { Suspense } from 'react';

// 1. Slow Server Component (Simulates a 3-second DB call)
async function SlowRevenueCard() {
  // Wait 3 seconds
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return (
    <div style={{ padding: '20px', background: '#e6fffa', border: '1px solid #319795', borderRadius: '8px' }}>
      <p style={{ margin: 0, color: '#234e52', fontSize: '14px' }}>Monthly Revenue</p>
      <h2 style={{ margin: '5px 0 0', color: '#1a202c', fontSize: '28px' }}>$148,290.00</h2>
    </div>
  );
}

// 2. Fast Component (Instant)
function QuickStatsCard() {
  return (
    <div style={{ padding: '20px', background: '#ebf8ff', border: '1px solid #3182ce', borderRadius: '8px' }}>
      <p style={{ margin: 0, color: '#2c5282', fontSize: '14px' }}>Active Users</p>
      <h2 style={{ margin: '5px 0 0', color: '#1a202c', fontSize: '28px' }}>1,420</h2>
    </div>
  );
}

// 3. Main Page
export default function DashboardPage() {
  return (
    <div style={{ fontFamily: 'sans-serif' }}>
      <h1 style={{ marginTop: 0 }}>Dashboard Overview</h1>
      <p>Observe how instant parts load immediately while slow parts stream in!</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
        {/* Renders instantly */}
        <QuickStatsCard />

        {/* Wrapped in Suspense: Shows fallback first, then streams in after 3 seconds */}
        <Suspense fallback={
            <div style={{ padding: '20px', background: '#edf2f7', border: '1px dashed #cbd5e0', borderRadius: '8px' }}>
            <p style={{ margin: 0, color: '#718096' }}>⏳ Loading revenue data from server...</p>
          </div>
        }>
          <SlowRevenueCard />
        </Suspense>
      </div>
    </div>
  );
}