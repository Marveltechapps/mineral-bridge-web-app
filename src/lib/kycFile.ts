/** Camera apps and some mobile pickers omit MIME type or send HEIC. Trust the name when type is empty. */
const IMAGE_EXT = /\.(jpe?g|png|webp|heic|heif|gif|jfif|bmp)$/i;

export function isPdfKycFile(file: { type?: string | null; name?: string | null }): boolean {
  return file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');
}

export function isImageKycFile(file: { type?: string | null; name?: string | null }): boolean {
  if (isPdfKycFile(file)) return false;
  const type = (file.type || '').trim().toLowerCase();
  if (/^image\//.test(type)) return true;
  if (!type || type === 'application/octet-stream') {
    const name = file.name || '';
    return !name || IMAGE_EXT.test(name) || !/\.[a-z0-9]+$/i.test(name);
  }
  return false;
}

export function kycImageNeedsJpeg(file: { type?: string | null; name?: string | null }): boolean {
  const type = (file.type || '').trim().toLowerCase();
  return !type || type === 'application/octet-stream' || /heic|heif/i.test(type) || /\.(heic|heif)$/i.test(file.name || '');
}
