import { NextResponse } from 'next/server';

// Phase 1 stub. Implemented for real in Phase 5 (Saif-AI chatbot with Groq ->
// Gemini -> offline fallback engine, rate limiting, mode-aware chips).
export const dynamic = 'force-static';

export async function POST() {
  return NextResponse.json(
    { reply: 'Chat backend wired in Phase 5.', ok: true },
    { status: 200 }
  );
}
