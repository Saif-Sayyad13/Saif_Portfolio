import { NextResponse } from 'next/server';
import { getGitHubData } from '@/lib/github';

export const revalidate = 1800;
export const dynamic = 'auto';

export async function GET() {
  const data = await getGitHubData();
  return NextResponse.json(data, {
    headers: {
      'cache-control': 'public, max-age=1800, stale-while-revalidate=86400',
    },
  });
}
