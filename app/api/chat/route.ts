import { NextResponse } from 'next/server';
import { streamText, type LanguageModelV1 } from 'ai';
import { google } from '@ai-sdk/google';
import { type Mode } from '@/data/profile';
import { registerHit, offlineReply, systemPrompt, useGeminiApiKey } from '@/lib/chat';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const GEMINI_MODEL = 'gemini-2.5-flash';

function clientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const real = req.headers.get('x-real-ip');
  if (real) return real;
  return 'unknown';
}

function isMode(value: unknown): value is Mode {
  return value === 'ai-ml' || value === 'dev' || value === 'support' || value === 'qa';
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

  // Rate limit: never crash, always return an offline reply.
  if (!registerHit(ip)) {
    return NextResponse.json(
      {
        reply:
          "You're sending messages a bit faster than usual — please pause a moment, then try again.",
        ok: true,
        source: 'offline',
        rateLimited: true,
      },
      { status: 200 },
    );
  }

  // 1) Gemini (gemini-2.5-flash) streamed response.
  const apiKey = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    console.error(
      '[saif-ai] GEMINI_API_KEY is missing — falling back to offline replies. Set GEMINI_API_KEY in .env.local to enable live Gemini.',
    );
  }
  if (apiKey) {
    try {
      useGeminiApiKey();
      const result = await streamText({
        model: google(GEMINI_MODEL) as unknown as LanguageModelV1,
        system: systemPrompt(mode),
        prompt: message,
        temperature: 0.4,
        maxTokens: 500,
      });
      return result.toTextStreamResponse();
    } catch {
      // fall through to offline — never show an error screen
    }
  }

  // 2) Offline fallback (always available, always answers).
  return NextResponse.json(
    { reply: offlineReply(message, mode), ok: true, source: 'offline' },
    { status: 200 },
  );
}
