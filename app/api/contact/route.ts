import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(255),
  phone: z.string().regex(/^[+]?[0-9]{10,15}$/).optional(),
  message: z.string().min(10).max(1000),
});

function sanitize(str: string) {
  return str.replace(/[<>"'&]/g, '').replace(/javascript:/gi, '').trim();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    const data = { name: sanitize(parsed.data.name), email: sanitize(parsed.data.email), message: sanitize(parsed.data.message) };
    console.log('Contact submission:', data);
    return NextResponse.json({ success: true, message: 'Message received! We will contact you within 24 hours.' });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
