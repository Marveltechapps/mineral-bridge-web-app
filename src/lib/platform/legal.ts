/** Public Terms of Use and Privacy Policy copy shown on the dedicated legal screens. */
export const LEGAL_UPDATED = '16 December 2026';

export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'ul'; items: string[] };

export const TERMS_BLOCKS: LegalBlock[] = [
  { type: 'p', text: `Last Updated: ${LEGAL_UPDATED}` },
  { type: 'h', text: '1. Introduction' },
  { type: 'p', text: 'Welcome to Mineral Bridge. These Terms & Conditions govern your use of the Mineral Bridge mobile and web applications (the "App") and the services we provide. Mineral Bridge is a platform that connects local sellers and buyers of minerals such as gold, silver and other traded commodities.' },
  { type: 'h', text: '2. Acceptance of Terms' },
  { type: 'p', text: 'By creating an account or using the App, you confirm that you have read, understood and agree to these Terms & Conditions. If you do not agree, you must not use the App.' },
  { type: 'h', text: '3. Definitions' },
  { type: 'ul', items: [
    '"App" means the Mineral Bridge mobile application, website and related services.',
    '"User" means any person who registers for or uses the App.',
    '"Seller" means a User who lists minerals or related materials for sale.',
    '"Buyer" means a User who browses, requests quotations for or purchases minerals through the App.',
  ] },
  { type: 'h', text: '4. User Conduct' },
  { type: 'p', text: 'You agree to use the App lawfully and in good faith. You must not:' },
  { type: 'ul', items: [
    'Provide false, misleading or incomplete information in listings, KYC or communications.',
    'Attempt to circumvent escrow, verification, inspection or payment processes.',
    'Harass other Users or Mineral Bridge staff, or misuse support channels.',
    'Upload unlawful, infringing or harmful content.',
  ] },
  { type: 'p', text: 'Sellers must ensure listings are honest and accurate. Buyers and sellers must communicate respectfully and honour agreed quotations and e-contracts.' },
  { type: 'h', text: '5. Marketplace Role' },
  { type: 'p', text: 'Mineral Bridge acts as a facilitator of verified mineral trading. Unless expressly stated otherwise, Mineral Bridge is not a party to the purchase contract between Buyer and Seller. Inspection, quotation, e-contract, escrow and logistics services are provided as described in the App for each order.' },
  { type: 'h', text: '6. Fees and Payments' },
  { type: 'p', text: 'Transaction fees, verification fees and other charges may apply and will be shown before you confirm an order or sell request. Payments may be processed through third-party payment providers. You are responsible for ensuring payment details are correct.' },
  { type: 'h', text: '7. Limitation of Liability' },
  { type: 'p', text: 'To the fullest extent permitted by law, Mineral Bridge is not liable for indirect, incidental or consequential damages arising from your use of the App, including disputes between Buyers and Sellers, delayed logistics, or third-party service failures. Our total liability for any claim relating to the App is limited to the fees you paid to Mineral Bridge for the relevant transaction in the three months before the claim.' },
  { type: 'h', text: '8. Governing Law' },
  { type: 'p', text: 'These Terms are governed by the laws of India. Courts in Chennai, Tamil Nadu shall have exclusive jurisdiction, unless mandatory consumer protections in your country require otherwise.' },
  { type: 'h', text: '9. Changes to Terms' },
  { type: 'p', text: 'We may update these Terms from time to time. The "Last Updated" date will change when we do. Continued use of the App after changes take effect constitutes acceptance of the updated Terms.' },
  { type: 'h', text: '10. Contact Us' },
  { type: 'p', text: 'Questions about these Terms: support@mineralbridge.com · Phone / WhatsApp: +91 94443 03498.' },
];

export const PRIVACY_BLOCKS: LegalBlock[] = [
  { type: 'p', text: `Last Updated: ${LEGAL_UPDATED}` },
  { type: 'h', text: '1. Introduction' },
  { type: 'p', text: 'This Privacy Policy explains how Mineral Bridge collects, uses, shares and protects personal information when you use our App and related services.' },
  { type: 'h', text: '2. Information We Collect' },
  { type: 'p', text: 'Personal information may include your name, email address, phone number, business details, delivery address, payment-related details and government identity documents for KYC.' },
  { type: 'p', text: 'Transaction details may include purchase and sell history, quotations, contracts, payments, shipments and communications with Mineral Bridge or other Users.' },
  { type: 'p', text: 'Device and usage information may include IP address, device type, operating system, app version and how you use the App.' },
  { type: 'h', text: '3. How We Use Your Information' },
  { type: 'ul', items: [
    'Provide, operate and improve the App and trading workflows.',
    'Process registrations, KYC, orders, payments, escrow and logistics.',
    'Communicate with you about your account, orders and support requests.',
    'Prevent fraud, abuse and security incidents, and meet legal obligations.',
  ] },
  { type: 'h', text: '4. Sharing Your Information' },
  { type: 'p', text: 'We may share information with Buyers or Sellers as needed to complete a transaction; with service providers who process payments, host data, send messages or perform analytics on our behalf; and when required by law, regulation or lawful request.' },
  { type: 'h', text: '5. Data Security' },
  { type: 'p', text: 'We use industry-standard technical and organisational measures to protect personal information. No method of transmission or storage is completely secure; please keep your account credentials confidential.' },
  { type: 'h', text: '6. Your Rights' },
  { type: 'p', text: 'Subject to applicable law, you may request access to, correction of, or deletion of your personal information, and you may update many details in your profile. Contact us if you need help with a request.' },
  { type: 'h', text: '7. Cookies and Tracking' },
  { type: 'p', text: 'We and our providers may use cookies or similar technologies to keep you signed in, remember preferences, enhance the experience and analyse usage.' },
  { type: 'h', text: '8. Changes to this Policy' },
  { type: 'p', text: 'We may update this Privacy Policy from time to time. Continued use of the App after changes take effect constitutes acceptance of the updated Policy.' },
  { type: 'h', text: '9. Contact Us' },
  { type: 'p', text: 'Privacy questions: support@mineralbridge.com · Phone / WhatsApp: +91 94443 03498.' },
];
