import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export const runtime = 'nodejs';
const services = new Set(['Not sure yet', 'Interior design', 'Design review', 'Site quality management', 'Completion & handover']);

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
  const name = field('name'), email = field('email'), phone = field('phone'), service = field('service'), message = field('message');
  if (!name || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.length > 40 || !services.has(service) || message.length < 10 || message.length > 5000) {
    return Response.json({ error: 'Please check the required fields' }, { status: 400 });
  }
  try {
    // Local server storage only. Add a configured mail provider before production deployment.
    const directory = path.join(process.cwd(), '.data');
    await mkdir(directory, { recursive: true });
    await appendFile(path.join(directory, 'enquiries.jsonl'), JSON.stringify({ id: randomUUID(), receivedAt: new Date().toISOString(), name, email, phone, service, message }) + '\n', { mode: 0o600 });
    return Response.json({ ok: true }, { status: 201 });
  } catch { return Response.json({ error: 'Unable to save enquiry' }, { status: 500 }); }
}
