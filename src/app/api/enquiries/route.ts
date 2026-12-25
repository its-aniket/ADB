import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import {
  enquiryServices,
  formatMeetingDate,
  meetingDates,
  meetingFormats,
  meetingTimes,
} from '@/constants/enquiry';

export const runtime = 'nodejs';
const services = new Set<string>(enquiryServices);
const formats = new Set<string>(meetingFormats);
const times = new Set<string>(meetingTimes);
// Best-effort rate limit per server instance.
const submissionWindow = 10 * 60 * 1000;
const submissions = new Map<string, number[]>();

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin && new URL(origin).host !== request.headers.get('host')) {
    return Response.json({ error: 'Invalid origin' }, { status: 403 });
  }
  if (!request.headers.get('content-type')?.includes('application/json')) return Response.json({ error: 'Expected JSON' }, { status: 415 });
  let input: Record<string, unknown>;
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error('Missing body');
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24000) { await reader.cancel(); return Response.json({ error: 'Request too large' }, { status: 413 }); }
      chunks.push(value);
    }
    input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid body');
  } catch { return Response.json({ error: 'Invalid request' }, { status: 400 }); }
  const field = (key: string) => typeof input[key] === 'string' ? input[key].trim() : '';
  if (field('website')) return Response.json({ ok: true });
  const type = field('type');
  if (type !== 'message' && type !== 'meeting') {
    return Response.json({ error: 'Please check the required fields' }, { status: 400 });
  }
  const now = Date.now();
  const name = field('name'), email = field('email'), phone = field('phone'), service = field('service'), message = field('message');
  if (!name || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.length > 40 || !services.has(service) || message.length > 5000) {
    return Response.json({ error: 'Please check the required fields' }, { status: 400 });
  }
  const date = field('date'), time = field('time'), format = field('format');
  if (type === 'message') {
    if (message.length < 10) {
      return Response.json({ error: 'Please check the required fields' }, { status: 400 });
    }
  } else {
    const validDates = new Set(meetingDates(new Date(now)));
    if (phone.length < 6 || !validDates.has(date) || !times.has(time) || !formats.has(format)) {
      return Response.json({ error: 'Please check the required fields' }, { status: 400 });
    }
  }
  for (const [ip, timestamps] of submissions) {
    const recent = timestamps.filter(timestamp => now - timestamp < submissionWindow);
    if (recent.length) submissions.set(ip, recent);
    else submissions.delete(ip);
  }
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const recent = submissions.get(ip) ?? [];
  if (recent.length >= 5) return Response.json({ error: 'Too many enquiries. Please try again later.' }, { status: 429 });
  submissions.set(ip, [...recent, now]);

  const id = randomUUID();
  const receivedAt = new Date(now);
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = (process.env.ENQUIRY_TO_EMAIL ?? '').split(',').map(address => address.trim()).filter(Boolean);
  const from = process.env.ENQUIRY_FROM_EMAIL?.trim() || 'SETU Website <enquiries@setudesignconcepts.com>';
  if (apiKey && to.length) {
    const cleanName = name.replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, '');
    const subject = type === 'meeting'
      ? `Meeting request: ${formatMeetingDate(date)}, ${time} from ${cleanName}`
      : `New website enquiry: ${service} from ${cleanName}`;
    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not given'}`,
      `Service: ${service}`,
      ...(type === 'meeting' ? [`Meeting: ${formatMeetingDate(date)}, ${time} (India time)`, `Format: ${format}`] : []),
      `Received: ${receivedAt.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'long', timeZone: 'Asia/Kolkata' })} (Asia/Kolkata)`,
      `Enquiry ID: ${id}`,
      '',
      type === 'meeting' ? (message || 'No message') : message,
    ].join('\n');
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': id,
        },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({ from, to, reply_to: email, subject, text }),
      });
      if (response.ok) return Response.json({ ok: true }, { status: 201 });
      console.error('Resend enquiry failed', response.status);
    } catch { console.error('Resend enquiry request failed'); }
    return Response.json({ error: 'Unable to send enquiry' }, { status: 502 });
  }
  if (process.env.NODE_ENV === 'production') {
    console.error('Enquiry email is not configured');
    return Response.json({ error: 'Enquiry email is unavailable' }, { status: 503 });
  }
  try {
    const directory = path.join(process.cwd(), '.data');
    await mkdir(directory, { recursive: true });
    const record = type === 'meeting'
      ? { id, type, receivedAt: receivedAt.toISOString(), name, email, phone, service, date, time, format, message }
      : { id, type, receivedAt: receivedAt.toISOString(), name, email, phone, service, message };
    await appendFile(path.join(directory, 'enquiries.jsonl'), JSON.stringify(record) + '\n', { mode: 0o600 });
    return Response.json({ ok: true }, { status: 201 });
  } catch { return Response.json({ error: 'Unable to save enquiry' }, { status: 500 }); }
}
