import Link from 'next/link';
import type { LegalBlock } from '../../lib/platform/legal';

/** Standalone Terms / Privacy page (also linked from the in-app footer). */
export function LegalDocumentPage({ title, blocks }: { title: string; blocks: LegalBlock[] }) {
  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC', color: '#1F2A44', fontFamily: "'Inter',system-ui,sans-serif" }}>
      <header style={{ position: 'sticky', top: 0, zIndex: 20, background: '#fff', borderBottom: '1px solid #E2E8F0' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link href="/" aria-label="Back to Mineral Bridge" style={{ width: 40, height: 40, borderRadius: 20, border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1F2A44', textDecoration: 'none', background: '#fff', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </Link>
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 800, letterSpacing: '-.3px' }}>{title}</h1>
        </div>
      </header>
      <main style={{ maxWidth: 820, margin: '0 auto', padding: '28px 20px 56px' }}>
        {blocks.map((b, i) => {
          if (b.type === 'h') {
            return <h2 key={i} style={{ margin: i === 0 ? '0 0 10px' : '22px 0 10px', fontSize: 16, fontWeight: 800 }}>{b.text}</h2>;
          }
          if (b.type === 'ul') {
            return (
              <ul key={i} style={{ margin: '0 0 8px', paddingLeft: 20, color: '#334155', fontSize: 14, lineHeight: 1.55 }}>
                {b.items.map((item, j) => <li key={j} style={{ marginBottom: 6 }}>{item}</li>)}
              </ul>
            );
          }
          return <p key={i} style={{ margin: '0 0 10px', fontSize: 14, lineHeight: 1.6, color: '#334155' }}>{b.text}</p>;
        })}
      </main>
    </div>
  );
}
