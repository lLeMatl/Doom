/* Layout audit of the doomplay landing page in headless Chromium.
   Renders the site (default: live Cloudflare URL, override with SITE_URL) at a
   range of viewport widths, prints geometry of the key layout blocks and saves
   full-page screenshots to /tmp/shots for visual review.
   Prints a compact PASS-style report; screenshots are uploaded as CI artifacts. */
const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const SITE = process.env.SITE_URL || 'https://doomplay.altiora-ir.workers.dev/';
const OUT_DIR = process.env.SHOTS_DIR || '/tmp/shots';
const WIDTHS = (process.env.AUDIT_WIDTHS || '320,360,412,768,900,1100,1280').split(',').map(Number);
const ONLY_WIDTH = process.env.AUDIT_ONLY ? Number(process.env.AUDIT_ONLY) : 0;
const SUMMARY = '/tmp/summary.txt';
const PREFIX = process.env.AUDIT_PREFIX || 'live';

function log(s) { s = String(s); console.log(s); fs.appendFileSync(SUMMARY, s + '\n'); }
function findChrome() {
  for (const c of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome']) {
    try { const p = execSync('command -v ' + c, { encoding: 'utf8' }).trim(); if (p) return p; } catch (e) {}
  }
  for (const p of ['/usr/bin/google-chrome', '/usr/bin/chromium']) if (fs.existsSync(p)) return p;
  return null;
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// Scroll through the page once so lazy-loaded images decode before the shot.
async function warmLazyImages(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.round(window.innerHeight * 0.8));
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise(r => setTimeout(r, 250));
    await Promise.all([...document.images].map(img => (img.complete ? null : img.decode().catch(() => null))));
  }).catch(() => {});
}

const MEASURE = () => {
  const q = (s) => document.querySelector(s);
  const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y + window.scrollY), w: Math.round(b.width), h: Math.round(b.height) }; };
  const cs = (el, props) => { if (!el) return null; const c = getComputedStyle(el); const o = {}; props.forEach(p => { o[p] = c.getPropertyValue(p); }); return o; };
  const plans = q('.plans');
  const planCards = [...document.querySelectorAll('.plan')].map(r);
  const title = q('.rooms .title');
  const titleKids = title ? [...title.children].map(e => ({ cls: e.className || e.tagName, ...r(e) })) : [];
  return {
    viewport: { w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio, scrollW: document.documentElement.scrollWidth },
    poster: r(q('.poster')),
    hero: r(q('.hero')),
    heroStyle: cs(q('.hero'), ['height', 'min-height', 'padding-top', 'padding-bottom']),
    details: r(q('.details')),
    detailsStyle: cs(q('.details'), ['width', 'text-align', 'max-width']),
    movie: r(q('.movie')),
    meta: r(q('.meta')),
    para: r(q('.details p')),
    cta: r(q('.cta')),
    ctaStyle: cs(q('.cta'), ['flex-wrap', 'gap']),
    ctaKids: [...document.querySelectorAll('.cta > *')].map(e => ({ txt: (e.innerText || '').trim().slice(0, 24), ...r(e) })),
    rooms: r(q('.rooms')),
    roomsStyle: cs(q('.rooms'), ['max-width', 'padding-top']),
    title: r(title),
    titleStyle: cs(title, ['display', 'flex-direction', 'flex-wrap', 'align-items', 'justify-content', 'margin-bottom']),
    titleKids,
    plans: r(plans),
    plansStyle: cs(plans, ['display', 'grid-template-columns', 'gap']),
    planCards,
    planHeights: [...document.querySelectorAll('.plan')].map(e => Math.round(e.getBoundingClientRect().height)),
    gallery: r(q('.frames') || (q('a[href^="/frames/"]') ? q('a[href^="/frames/"]').parentElement : null)),
    galleryKids: [...document.querySelectorAll('a[href^="/frames/"]')].map(r),
    sections: [...document.querySelectorAll('main > section')].map(e => ({ cls: String(e.className).slice(0, 40), ...r(e) })),
  };
};

async function main() {
  const chrome = findChrome();
  if (!chrome) { log('chrome NOT FOUND'); return 1; }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  if (process.env.AUDIT_TRUNCATE !== '0') { try { fs.writeFileSync(SUMMARY, ''); } catch (e) {} }
  log('=== layout audit (Chromium headless) ' + PREFIX + ' ===');
  log('site: ' + SITE);
  const browser = await puppeteer.launch({
    executablePath: chrome, headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1'],
  });
  const report = {};
  const widths = ONLY_WIDTH ? [ONLY_WIDTH] : WIDTHS;
  for (const w of widths) {
    const page = await browser.newPage();
    await page.setViewport({ width: w, height: 900, deviceScaleFactor: 1, isMobile: w <= 730, hasTouch: w <= 730 });
    await page.setUserAgent('Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36');
    try {
      await page.goto(SITE, { waitUntil: 'networkidle2', timeout: 60000 });
      await page.waitForFunction(() => !!document.querySelector('.plans .plan'), { timeout: 20000 }).catch(() => {});
      await sleep(1200);
      await warmLazyImages(page);
      await sleep(300);
      const m = await page.evaluate(MEASURE).catch(e => ({ err: String(e).slice(0, 200) }));
      report[w] = m;
      log(`--- width ${w} ---`);
      log(JSON.stringify(m));
      const file = path.join(OUT_DIR, `${PREFIX}-${w}.jpg`);
      await page.screenshot({ path: file, fullPage: true, captureBeyondViewport: true, type: 'jpeg', quality: 72 });
      log('shot: ' + file + ' (' + fs.statSync(file).size + ' bytes)');
    } catch (e) {
      log(`width ${w} FAILED: ${e && e.message}`);
    }
    await page.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT_DIR, 'report.json'), JSON.stringify(report, null, 2));
  log('done: ' + Object.keys(report).length + ' widths');
  return 0;
}

main().then(rc => process.exit(rc)).catch(e => { console.error(e); process.exit(1); });
