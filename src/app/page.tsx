// src/app/page.tsx
import Link from 'next/link';
// import Counter from '@/components/Counter';

export default function HomePage() {
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Home Page</h1>
      <p>This page is rendered on the server.</p>

      {/* Navigation Link */}
      <div style={{ marginTop: '20px' }}>
        <Link 
          href="/dashboard" 
          style={{ color: 'blue', textDecoration: 'underline' }}
        >
          Go to Dashboard →
        </Link>
      </div>

      {/* <Counter /> */}
    </div>
  );
}