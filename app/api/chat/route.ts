import { NextResponse } from 'next/server';
import { chatEngine } from '@/lib/chat';
import { type Mode } from '@/data/profile';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function clientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const real = req.headers.get('x-real-ip');
  if (real) return real;
  return 'unknown';
}

function isMode(value: unknown): value is Mode {
  return value === 'ai-ml' || value === 'dev' || value === 'support';
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  let body: { message?: unknown; mode?: unknown };
  try {
    body = (await req.json()) as { message?: unknown; mode?: unknown };
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON body.', ok: false },
      { status: 400 },
    );
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const mode: Mode = isMode(body.mode) ? body.mode : 'ai-ml';

  if (!message) {
    return NextResponse.json(
      { error: 'Message is required.', ok: false },
      { status: 400 },
    );
  }

  const result = await chatEngine({ message, mode, ip });

  const status = result.rateLimited ? 429 : 200;
  return NextResponse.json(
    {
      reply: result.reply,
      ok: result.ok,
      source: result.source,
      rateLimited: !!result.rateLimited,
    },
    { status },
  );
}
