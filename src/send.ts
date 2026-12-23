import { INBOX_EMAIL, WHATSAPP_NUMBER } from './siteConfig';

export const whatsappLink = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** Joins the filled-in lines only, so the message stays short. */
export const composeMessage = (lines: [string, string | undefined][], greeting: string) =>
  [greeting, ...lines.filter(([, value]) => value?.trim()).map(([label, value]) => `${label}: ${value!.trim()}`)].join('\n');

export const emailEnabled = INBOX_EMAIL.includes('@');

export async function sendEmail(fields: Record<string, string>) {
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(INBOX_EMAIL)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: 'New message from the Kromo Logic website', _template: 'table', ...fields }),
  });
  const result = await response.json().catch(() => null) as { success?: string | boolean } | null;
  if (!response.ok || String(result?.success) !== 'true') throw new Error('Email was not accepted.');
}
