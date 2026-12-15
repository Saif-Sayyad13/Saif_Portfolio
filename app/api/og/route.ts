import { MODES, modeForPath } from '@/lib/mode-config';

export const dynamic = 'force-dynamic';
export const revalidate = 3600;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const mode = modeForPath(`/${searchParams.get('mode') ?? 'ai-ml'}`);
  const config = MODES[mode];

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <rect width="1200" height="630" fill="#050508" />
      <text x="600" y="300" font-family="ui-sans-serif, system-ui" font-size="48" font-weight="600" fill="${config.accent}" text-anchor="middle">${config.label}</text>
      <text x="600" y="360" font-family="ui-monospace, monospace" font-size="20" fill="rgba(255,255,255,0.64)" text-anchor="middle">Saif Sayyad · Portfolio</text>
    </svg>
  `.trim();

  return new Response(svg, {
    headers: { 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=3600, stale-while-revalidate=86400' },
  });
}
