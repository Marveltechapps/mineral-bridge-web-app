import { LegalDocumentPage } from '../../../components/platform/LegalDocumentPage';
import { PRIVACY_BLOCKS } from '../../../lib/platform/legal';

export default function PrivacyPage() {
  return <LegalDocumentPage title="Privacy Policy" blocks={PRIVACY_BLOCKS} />;
}
