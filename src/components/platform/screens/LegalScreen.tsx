// Terms of Use / Privacy Policy screens — content from Mineral Bridge legal copy.
import type { ViewModel } from '../../../types/platform';
import { PRIVACY_BLOCKS, TERMS_BLOCKS, type LegalBlock } from '../../../lib/platform/legal';

function Blocks({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <div style={{ padding: '0 0 28px', animation: 'fadeUp .4s cubic-bezier(.2,.8,.2,1) both' }}>
      {blocks.map((b, i) => {
        if (b.type === 'h') {
          return (
            <h2 key={i} style={{ margin: i === 0 ? '0 0 10px' : '22px 0 10px', fontSize: '16px', fontWeight: '800', color: '#1F2A44', letterSpacing: '-.2px' }}>
              {b.text}
            </h2>
          );
        }
        if (b.type === 'ul') {
          return (
            <ul key={i} style={{ margin: '0 0 8px', paddingLeft: '20px', color: '#334155', fontSize: '14px', lineHeight: '1.55' }}>
              {b.items.map((item, j) => (
                <li key={j} style={{ marginBottom: '6px' }}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} style={{ margin: '0 0 10px', fontSize: '14px', lineHeight: '1.6', color: '#334155' }}>
            {b.text}
          </p>
        );
      })}
    </div>
  );
}

export function TermsScreen({ vm: _vm }: { vm: ViewModel }) {
  return <Blocks blocks={TERMS_BLOCKS} />;
}

export function PrivacyScreen({ vm: _vm }: { vm: ViewModel }) {
  return <Blocks blocks={PRIVACY_BLOCKS} />;
}
