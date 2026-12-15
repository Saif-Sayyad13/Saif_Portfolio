import { NextResponse } from 'next/server';

// Phase 1 stub. Implemented for real in Phase 4 (live GitHub API, revalidate 1800s,
// contribution heatmap via GraphQL, fallback-github.json fallback).
export const revalidate = 1800;
export const dynamic = 'auto';

export async function GET() {
  return NextResponse.json({
    repos: [],
    activity: [],
    synced: null,
    source: 'stub-phase-1',
  });
}
