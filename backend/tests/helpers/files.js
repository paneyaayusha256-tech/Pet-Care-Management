import fs from 'node:fs';
import path from 'node:path';

// Minimal valid 1x1 PNG buffer for upload tests
const TINY_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

export function createTempPngBuffer() {
  return TINY_PNG;
}

export function removeUploadedFile(relativeUrl) {
  if (!relativeUrl || !relativeUrl.startsWith('/uploads/')) return;
  const filename = relativeUrl.replace('/uploads/', '');
  const fullPath = path.resolve('uploads', filename);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}
