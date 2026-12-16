import { LegalDocumentPage } from '../../../components/platform/LegalDocumentPage';
import { TERMS_BLOCKS } from '../../../lib/platform/legal';

export default function TermsPage() {
  return <LegalDocumentPage title="Terms & Conditions" blocks={TERMS_BLOCKS} />;
}
