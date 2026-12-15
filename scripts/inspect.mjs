// scripts/inspect.mjs
// Opens /, /dev and /support at desktop (1440x900) and mobile (390x844),
// captures every console message (errors + warnings), full-page screenshots
// into /tmp/shots, and prints React component stacks for key warnings.
import { chromium } from '@playwright/test';

const BASE = 'http://localhost:3000';
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];
const ROUTES = ['/', '/dev', '/support'];

function shotName(route, viewport) {
  const clean = route === '/' ? 'home' : route.slice(1);
  return `/tmp/shots/${viewport.name}_${clean}.png`;
}

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    acceptDownloads: false,
  });

  // Listen to console across all pages in this context.
  context.on('console', (msg) => {
    const type = msg.type();
    if (type !== 'log' && type !== 'info') {
      console.log(`\n[CONSOLE ${type.toUpperCase()}] ${msg.location().url}`);
      console.log(`  ${msg.text()}`);
      if (msg.text().includes('same key') || msg.text().includes('component stack')) {
        console.log('  >> possible duplicate-key / render warning');
      }
    }
    // Capture React component stack warnings verbatim.
    if (msg.text().includes('See react.org') || msg.text().includes('component stack') || msg.text().includes('the above error occurred')) {
      console.log('  >>> REACT STACK DETAIL <<<');
    }
  });

  context.on('pageerror', (err) => {
    console.log(`\n[PAGE ERROR] ${err.message}`);
    console.log(err.stack);
  });

  for (const route of ROUTES) {
    for (const vp of VIEWPORTS) {
      const page = await context.newPage();
      await page.setViewportSize({ width: vp.width, height: vp.height });

      const messages = [];
      page.on('console', (msg) => messages.push(msg));

      await page.goto(`${BASE}${route}`, { waitUntil: 'load', timeout: 60000 });
      // Let hydration, R3F mesh and framer-motion settle before screenshotting.
      await page.waitForTimeout(2500);

      await page.screenshot({ path: shotName(route, vp), fullPage: true });
      console.log(`shot: ${shotName(route, vp)} (console messages: ${messages.length})`);

      for (const msg of messages) {
        const t = msg.type();
        if (t === 'error' || t === 'warning') {
          console.log(`  [${t}] ${msg.text().slice(0, 400)}`);
          if (/same key|duplicate/i.test(msg.text())) {
            console.log('    ^^ DUPLICATE-KEY WARNING — see component stack above in React dev output');
          }
        }
      }

      await page.close();
    }
  }

  await browser.close();
  console.log('\nAll screenshots written to /tmp/shots');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
