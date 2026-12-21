// Generated from the Claude Design page "Mineral Bridge Web v6" — keep markup and styles in sync with the design.
import type { ViewModel } from '../../../types/platform';
import { str } from '../../../lib/platform/view';
import { ReqMark } from '../ui/ReqMark';

export function RegistrationDetailsScreen({ vm }: { vm: ViewModel }) {
  return (
    <div style={{ padding: '0', animation: 'fadeUp .45s cubic-bezier(.2,.8,.2,1) both' }}>
      <div style={{ fontFamily: "'Inter',system-ui,sans-serif", fontWeight: '800', letterSpacing: '-.3px', fontSize: '26.2px', lineHeight: '1.05' }}>
        {vm.regHeading}
      </div>
      <div style={{ marginTop: '14px', padding: '12px 14px', borderRadius: '14px', background: '#E2F2E9', color: '#17704C', fontSize: '13px', fontWeight: '500' }}>
        {vm.regContact}
      </div>
      <label style={{ display: 'block', fontFamily: "'Inter',system-ui,sans-serif", fontWeight: '700', fontVariantNumeric: 'tabular-nums', fontSize: '10.5px', letterSpacing: '.8px', color: '#5B6B82', margin: '18px 2px 8px' }}>
        {vm.regBizLabel}{vm.regBizRequired ? <ReqMark /> : null}
      </label>
      <input aria-label="Business name" aria-required={vm.regBizRequired ? true : undefined} value={vm.regBusiness ?? ''} onChange={vm.setRegBusiness} placeholder={vm.regBizPh} style={{ width: '100%', height: '52px', borderRadius: '14px', background: '#fff', border: '1px solid #E2E8F0', padding: '0 15px', fontSize: '15px' }} />
      <label style={{ display: 'block', fontFamily: "'Inter',system-ui,sans-serif", fontWeight: '700', fontVariantNumeric: 'tabular-nums', fontSize: '10.5px', letterSpacing: '.8px', color: '#5B6B82', margin: '18px 2px 8px' }}>
        COUNTRY<ReqMark />
      </label>
      <input aria-label="Country" aria-required="true" value={vm.regCountry ?? ''} onChange={vm.setRegCountry} style={{ width: '100%', height: '52px', borderRadius: '14px', background: '#fff', border: '1px solid #E2E8F0', padding: '0 15px', fontSize: '15px' }} />
      <div style={{ marginTop: '16px' }}>
        <div onClick={vm.toggleTerms} role="checkbox" style={{ cursor: 'pointer', display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '14px 15px', borderRadius: '20px', background: '#fff', border: '1px solid #E2E8F0' }}>
          <span style={{ width: '22px', height: '22px', flex: 'none', borderRadius: '7px', border: '1.5px solid #1F2A44', display: 'flex', alignItems: 'center', justifyContent: 'center', background: str(vm.regTermsBg) }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </span>
          <span style={{ fontSize: '13.5px', lineHeight: '1.45' }}>
            I accept the Mineral Bridge{' '}
            <a href="/terms" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} style={{ color: '#8A6508', fontWeight: '700' }}>
              terms of use
            </a>
            {' '}and{' '}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} style={{ color: '#8A6508', fontWeight: '700' }}>
              privacy policy
            </a>
            .<ReqMark />
          </span>
        </div>
      </div>
      {vm.regErr ? (
        <div role="alert" style={{ marginTop: '12px', padding: '11px 14px', borderRadius: '14px', background: '#FDECEA', color: '#B42318', fontSize: '13px', fontWeight: '500' }}>
          {vm.regErr}
        </div>
      ) : null}
    </div>
  );
}
