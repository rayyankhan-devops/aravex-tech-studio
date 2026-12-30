/**
 * Prepares a payment receipt for upload.
 * The live host rejects requests larger than about 6 MB, so phone photos are
 * shrunk in the browser and PDFs (which cannot be shrunk) are limited to 3 MB.
 */
const MAX_IMAGE_BYTES = 20 * 1024 * 1024;
const MAX_PDF_BYTES = 3 * 1024 * 1024;
const MAX_EDGE_PX = 1800;
const SEND_AS_IS_BYTES = 600 * 1024;
const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('We could not read that file. Please choose it again.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('That image could not be opened. Please upload a PNG or JPG screenshot.'));
    img.src = src;
  });
}

export async function prepareReceipt(file: File): Promise<{ dataUrl: string; name: string }> {
  if (file.type === 'application/pdf') {
    if (file.size > MAX_PDF_BYTES) {
      throw new Error('PDF receipts must be under 3 MB. You can upload a screenshot instead.');
    }
    return { dataUrl: await readAsDataUrl(file), name: file.name };
  }

  if (!IMAGE_TYPES.includes(file.type)) {
    throw new Error('Please upload your receipt as a PNG, JPG, WEBP or PDF file.');
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error('That image is over 20 MB. Please upload a screenshot instead.');
  }

  const original = await readAsDataUrl(file);
  const img = await loadImage(original);
  if (file.size <= SEND_AS_IS_BYTES) return { dataUrl: original, name: file.name };

  const scale = Math.min(1, MAX_EDGE_PX / Math.max(img.naturalWidth, img.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.naturalWidth * scale);
  canvas.height = Math.round(img.naturalHeight * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('We could not process that image. Please upload a smaller screenshot.');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  return {
    dataUrl: canvas.toDataURL('image/jpeg', 0.85),
    name: file.name.replace(/\.[^.]+$/, '') + '.jpg',
  };
}

/** Ref callback: brings an error message into view when it appears. */
export function revealAlert(el: HTMLElement | null) {
  el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
}
