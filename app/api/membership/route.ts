import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const PRICES = { monthly: 2000, quarterly: 5000, '6month': 8000, yearly: 14000 } as const;

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().regex(/^[+]?[0-9]{10,15}$/),
  plan: z.enum(['monthly', 'quarterly', '6month', 'yearly']),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
    const price = PRICES[parsed.data.plan];
    return NextResponse.json({ success: true, plan: parsed.data.plan, amount: price, registrationFee: 500, total: price + 500 });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
