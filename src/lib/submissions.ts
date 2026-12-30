import fs from 'fs';
import path from 'path';

export const NOT_DELIVERED_MESSAGE =
  'We could not save your submission just now, so nothing has been sent. Please try again in a minute, or message us on WhatsApp at +92 324 9906944.';

/** Escapes visitor-supplied text before it goes into an email. */
export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeReceipt(dataUrl: unknown): { base64: string; extension: string } | null {
  if (typeof dataUrl !== 'string') return null;
  const match = dataUrl.match(/^data:(image\/png|image\/jpeg|image\/webp|application\/pdf);base64,(.+)$/);
  if (!match) return null;
  const extension = { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp', 'application/pdf': '.pdf' }[
    match[1]
  ] as string;
  return { base64: match[2], extension };
}

/**
 * Keeps a copy of a payment receipt outside /public, so it can never be opened from the website.
 * On hosts with a read-only disk this does nothing; the receipt still reaches the Google Sheet and email.
 */
export function saveReceiptPrivately(referenceId: string, dataUrl: unknown): void {
  const receipt = decodeReceipt(dataUrl);
  if (!receipt) return;
  try {
    const dir = path.join(process.cwd(), 'data', 'receipts');
    fs.mkdirSync(dir, { recursive: true });
    const safeId = referenceId.replace(/[^A-Za-z0-9-]/g, '');
    fs.writeFileSync(path.join(dir, `${safeId}-${Date.now()}${receipt.extension}`), Buffer.from(receipt.base64, 'base64'));
  } catch {
    // Read-only host.
  }
}

export function receiptAttachment(referenceId: string, dataUrl: unknown) {
  const receipt = decodeReceipt(dataUrl);
  return receipt
    ? [{ filename: `${referenceId.replace(/[^A-Za-z0-9-]/g, '')}-receipt${receipt.extension}`, content: receipt.base64 }]
    : undefined;
}

/** Sends one email through Resend. Returns true only when Resend accepted it. */
export async function sendEmail(message: Record<string, unknown>): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(message),
    });
    if (!res.ok) console.error('[Email] Resend rejected the message with status', res.status);
    return res.ok;
  } catch (err) {
    console.error('[Email] Could not reach Resend:', err);
    return false;
  }
}
