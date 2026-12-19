import { isImageKycFile, isPdfKycFile, kycImageNeedsJpeg } from '../../src/lib/kycFile';

describe('KYC file type detection', () => {
  it('accepts camera captures that omit MIME type', () => {
    expect(isImageKycFile({ type: '', name: 'image.jpg' })).toBe(true);
    expect(isImageKycFile({ type: '', name: '' })).toBe(true);
    expect(isImageKycFile({ type: 'application/octet-stream', name: 'IMG_1001.JPG' })).toBe(true);
  });

  it('accepts standard image MIME types and PDF documents', () => {
    expect(isImageKycFile({ type: 'image/jpeg', name: 'id.png' })).toBe(true);
    expect(isImageKycFile({ type: 'image/heic', name: 'photo.heic' })).toBe(true);
    expect(isPdfKycFile({ type: 'application/pdf', name: 'bill.pdf' })).toBe(true);
    expect(isPdfKycFile({ type: '', name: 'statement.pdf' })).toBe(true);
  });

  it('rejects non-image files', () => {
    expect(isImageKycFile({ type: 'text/plain', name: 'notes.txt' })).toBe(false);
    expect(isImageKycFile({ type: '', name: 'notes.txt' })).toBe(false);
  });

  it('flags camera files that still need JPEG conversion', () => {
    expect(kycImageNeedsJpeg({ type: '', name: 'image.jpg' })).toBe(true);
    expect(kycImageNeedsJpeg({ type: 'image/heic', name: 'photo.heic' })).toBe(true);
    expect(kycImageNeedsJpeg({ type: 'image/jpeg', name: 'id.jpg' })).toBe(false);
  });
});
