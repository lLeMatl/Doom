/* Frontend debug of BOTH sites with headless Chromium (system chrome via puppeteer-core).
   CF: https://doomplay.altiora-ir.workers.dev/   Pages: https://llematl.github.io/Doom/
   Loads each site, collects console/page errors + failed requests, runs real interactions,
   prints sanitized PASS/FAIL/WARN lines. No media content, no secrets. Summary -> /tmp/summary.txt */
const puppeteer = require('puppeteer-core');
const fs = require('fs');
const { execSync } = require('child_process');

const OUT = [];
function log(s) { s = String(s); console.log(s); OUT.push(s); }
function findChrome() {
  const cands = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome'];
  for (const c of cands) {
    try { const p = execSync('command -v ' + c, { encoding: 'utf8' }).trim(); if (p) return p; } catch (e) {}
  }
  for (const p of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/snap/bin/chromium']) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function newPage(browser, label, store) {
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36');
  await page.setViewport({ width: 412, height: 915, isMobile: true, hasTouch: true });
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) store.console.push(m.type() + ': ' + m.text().slice(0, 220)); });
  page.on('pageerror', e => store.pageErrors.push(String(e && e.message || e).slice(0, 220)));
  page.on('requestfailed', r => store.failed.push((r.url() || '').slice(0, 160) + ' :: ' + (r.failure() && r.failure().errorText || '')));
  page.on('response', r => { if (r.status() >= 400) store.httpErr.push(r.status() + ' ' + r.url().slice(0, 160)); });
  return page;
}

async function clickByText(page, text) {
  return page.evaluate((t) => {
    const els = [...document.querySelectorAll('button, a, [role=button]')];
    const el = els.find(e => (e.innerText || '').includes(t));
    if (!el) return false;
    el.click(); return true;
  }, text);
}

async function main() {
  const chromePath = findChrome();
  log('=== frontend debug (Chromium headless) ===');
  log('chrome binary: ' + (chromePath || 'NOT FOUND'));
  if (!chromePath) return 1;
  const browser = await puppeteer.launch({
    executablePath: chromePath, headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--mute-audio'],
  });
  const results = [];
  const check = (site, name, ok, detail) => {
    const st = ok === true ? 'PASS' : ok === 'WARN' ? 'WARN' : 'FAIL';
    results.push({ site, name, st });
    log(`[${site}] ${st} ${name}${detail ? ' — ' + detail : ''}`);
  };

  /* ================= Cloudflare site ================= */
  try {
    const store = { console: [], pageErrors: [], failed: [], httpErr: [] };
    const page = await newPage(browser, 'CF', store);
    const resp = await page.goto('https://doomplay.altiora-ir.workers.dev/', { waitUntil: 'networkidle2', timeout: 60000 }).catch(e => null);
    log(`[CF] navigation status=${resp ? resp.status() : 'TIMEOUT/ERR'}`);
    await sleep(2500);
    const info = await page.evaluate(() => ({
      title: document.title,
      rootChildren: document.querySelector('#root, #__next') ? document.querySelector('#root, #__next').children.length : -1,
      bodyTextHead: (document.body.innerText || '').slice(0, 300).replace(/\s+/g, ' '),
      buttons: [...document.querySelectorAll('button')].slice(0, 25).map(b => (b.innerText || '').trim().slice(0, 40)),
      videos: [...document.querySelectorAll('video')].length,
      hevcCanPlay: (() => { const v = document.createElement('video'); return JSON.stringify({ hvc1: v.canPlayType('video/mp4; codecs="hvc1.1.6.L120.B0"'), hev1: v.canPlayType('video/mp4; codecs="hev1.1.6.L120.B0"'), av1mkv: v.canPlayType('video/x-matroska; codecs="av01.0.05M.08"') }); })(),
    })).catch(e => ({ err: String(e).slice(0, 200) }));
    log(`[CF] title=${JSON.stringify(info.title)} rootChildren=${info.rootChildren} videos=${info.videos}`);
    log(`[CF] body head: ${info.bodyTextHead || info.err || ''}`);
    log(`[CF] buttons: ${JSON.stringify(info.buttons || [])}`);
    log(`[CF] canPlayType (Linux chrome): ${info.hevcCanPlay || ''}`);
    check('CF', 'homepage loads + renders', !!resp && resp.status() === 200 && ((info.bodyTextHead || '').length > 150) && (info.buttons || []).length >= 3, `status=${resp ? resp.status() : '?'} textLen=${(info.bodyTextHead || '').length} buttons=${(info.buttons || []).length}`);

    // Header/banner (v15): sticky Chromium header, accessible mobile toggle, no startup VPN banner
    const headerInfo = await page.evaluate(() => {
      const h = document.querySelector('header');
      const cs = h ? getComputedStyle(h) : null;
      const btn = h ? h.querySelector('.mobile') : null;
      const br = btn ? btn.getBoundingClientRect() : null;
      const nav = h ? h.querySelector('nav') : null;
      return {
        position: cs ? cs.position : null,
        top: cs ? cs.top : null,
        height: h ? Math.round(h.getBoundingClientRect().height) : 0,
        mobileW: br ? Math.round(br.width) : 0,
        mobileH: br ? Math.round(br.height) : 0,
        navId: nav ? nav.id : null,
        expanded: btn ? btn.getAttribute('aria-expanded') : null,
        controls: btn ? btn.getAttribute('aria-controls') : null,
        checkingBanners: document.querySelectorAll('.runtime-banner.checking').length,
        startupVpnText: (document.body.innerText || '').includes('برای اتصال به سرویس، فیلترشکن را روشن کنید.'),
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        posterBg: (() => { const p = document.querySelector('.poster'); return p ? String(getComputedStyle(p).backgroundImage || '') : ''; })(),
        posterPos: (() => { const p = document.querySelector('.poster'); return p ? String(getComputedStyle(p).backgroundPosition || '') : ''; })(),
      };
    }).catch(e => ({ err: String(e).slice(0, 160) }));
    log(`[CF] header/banner: ${JSON.stringify(headerInfo).slice(0, 400)}`);
    check('CF', 'Chromium header sticky + mobile toggle a11y, startup VPN banner gone', !!(headerInfo && headerInfo.position === 'sticky' && headerInfo.top === '0px' && headerInfo.height >= 60 && headerInfo.mobileW >= 40 && headerInfo.mobileH >= 40 && headerInfo.navId === 'primary-nav' && headerInfo.controls === 'primary-nav' && headerInfo.expanded === 'false' && headerInfo.checkingBanners === 0 && !headerInfo.startupVpnText && headerInfo.overflow <= 1), JSON.stringify(headerInfo).slice(0, 260));
    let headerMenuOpened = false;
    for (let attempt = 0; attempt < 5 && !headerMenuOpened; attempt++) {
      await page.evaluate(() => { const b = document.querySelector('header .mobile'); const n = document.querySelector('header nav'); if (b && n && !n.classList.contains('shown')) b.click(); }).catch(() => {});
      await sleep(450);
      headerMenuOpened = await page.evaluate(() => { const b = document.querySelector('header .mobile'); const n = document.querySelector('header nav'); return !!(b && n && n.classList.contains('shown') && b.getAttribute('aria-expanded') === 'true'); }).catch(() => false);
    }
    log(`[CF] header mobile menu opens: ${headerMenuOpened}`);
    check('CF', 'Chromium header mobile menu toggles with aria-expanded', headerMenuOpened, String(headerMenuOpened));
    await page.evaluate(() => { const b = document.querySelector('header .mobile'); const n = document.querySelector('header nav'); if (b && n && n.classList.contains('shown')) b.click(); }).catch(() => {});
    await sleep(350);

    // Hero image (v16): new warm crop served at native 736x460, centered poster, optimized size
    const heroInfo = await page.evaluate(async () => {
      try {
        const r = await fetch('/hero-doom-v17.jpg');
        const buf = await r.arrayBuffer();
        const img = new Image();
        img.src = '/hero-doom-v17.jpg';
        await img.decode();
        return { status: r.status, bytes: buf.byteLength, w: img.naturalWidth, h: img.naturalHeight };
      } catch (e) { return { err: String(e).slice(0, 120) }; }
    }).catch(e => ({ err: String(e).slice(0, 120) }));
    log(`[CF] hero v17: ${JSON.stringify(heroInfo)} posterBg=${(headerInfo && headerInfo.posterBg || '').slice(0, 120)} posterPos=${headerInfo && headerInfo.posterPos}`);
    check('CF', 'Chromium hero uses new v17 crop 736x600 centered, optimized size', !!(heroInfo && heroInfo.status === 200 && heroInfo.w === 736 && heroInfo.h === 600 && heroInfo.bytes > 100000 && heroInfo.bytes < 190000 && headerInfo && (headerInfo.posterBg || '').includes('hero-doom-v17.jpg') && (headerInfo.posterPos || '').includes('50%')), JSON.stringify(heroInfo).slice(0, 200));

    // Header responsive sweep (v17): bar must never overflow/overlap at any width; burger/nav exclusive; tap targets
    const sweepWidths = [1920, 1440, 1280, 1150, 1101, 1100, 1024, 900, 768, 640, 480, 412, 390, 360, 320];
    const sweepFails = [];
    for (const w of sweepWidths) {
      await page.setViewport({ width: w, height: 900 });
      await sleep(120);
      const m = await page.evaluate(() => {
        const q = (s) => document.querySelector(s);
        const vis = (el) => !!el && getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().height > 0;
        const bar = q('header .bar'), brand = q('header .brand-link'), actions = q('header .actions'), nav = q('header nav'), burger = q('header .mobile'), sup = q('header .support'), out = q('header .outline');
        const r = (el) => { const x = el.getBoundingClientRect(); return { l: x.left, r: x.right, t: x.top, b: x.bottom, w: x.width, h: x.height }; };
        const overlap = (a, c) => Math.min(a.r, c.r) - Math.max(a.l, c.l) > 1 && Math.min(a.b, c.b) - Math.max(a.t, c.t) > 1;
        const navV = vis(nav), burV = vis(burger);
        const br = r(brand), ar = r(actions);
        return {
          barOverflow: bar.scrollWidth - bar.clientWidth,
          docOverflow: document.documentElement.scrollWidth - window.innerWidth,
          navV, burV,
          overlapBA: overlap(br, ar),
          overlapBN: navV ? overlap(br, r(nav)) : false,
          overlapNA: navV ? overlap(r(nav), ar) : false,
          burgerH: burV ? r(burger).h : 0,
          supH: vis(sup) ? r(sup).h : 0,
          outH: vis(out) ? r(out).h : 0,
          outWrap: !!out && out.scrollHeight > out.clientHeight + 1,
        };
      }).catch(e => ({ err: String(e).slice(0, 100) }));
      if (!m || m.err || m.barOverflow > 1 || m.overlapBA || m.overlapBN || m.overlapNA || m.navV === m.burV || (m.burV && m.burgerH < 40) || (m.supH && m.supH < 40) || (m.outH && m.outH < 38) || m.outWrap || (m.burV && Math.abs(m.burgerH - m.outH) > 1)) {
        sweepFails.push(w + ':' + JSON.stringify(m).slice(0, 150));
      } else {
        log(`[CF] sweep w=${w} docOverflow=${m.docOverflow} barOverflow=${m.barOverflow} nav=${m.navV} burger=${m.burV}`);
      }
    }
    await page.setViewport({ width: 412, height: 915, isMobile: true, hasTouch: true });
    await sleep(200);
    check('CF', 'Chromium header responsive sweep 320-1920 (no overflow/overlap, burger-nav exclusive, tap targets)', sweepFails.length === 0, sweepFails.join(' | ').slice(0, 240));
    const panelOK = await page.evaluate(async () => {
      const btn = document.querySelector('header .mobile'), n = document.querySelector('header nav');
      if (!btn || !n) return false;
      let open = false;
      for (let a = 0; a < 3 && !open; a++) {
        if (!n.classList.contains('shown')) btn.click();
        const t0 = Date.now();
        while (Date.now() - t0 < 900) { if (n.classList.contains('shown')) { open = true; break; } await new Promise(r2 => setTimeout(r2, 100)); }
      }
      if (!open) return false;
      const rect = n.getBoundingClientRect();
      const itemsOK = [...n.querySelectorAll(':scope > *')].every(e => e.getBoundingClientRect().height >= 44);
      const sup = n.querySelector('.support');
      const supOK = !!sup && sup.getBoundingClientRect().height >= 44 && (sup.innerText || '').includes('پشتیبانی');
      const inside = rect.left >= 8 && rect.right <= window.innerWidth - 8 && rect.width >= 200 && rect.width <= 360;
      btn.click();
      return !!(open && itemsOK && inside && supOK);
    }).catch(() => false);
    check('CF', 'Chromium mobile menu panel fits viewport, 44px+ items, contains پشتیبانی item', panelOK === true);
    const cornerFails = [];
    for (const w of [1024, 768, 640, 412, 360, 320]) {
      await page.setViewport({ width: w, height: 900 });
      await sleep(120);
      const cm = await page.evaluate(() => {
        const q = (s) => document.querySelector(s);
        const burger = q('header .mobile'), brand = q('header .brand-link'), actions = q('header .actions');
        const br = burger.getBoundingClientRect(), bd = brand.getBoundingClientRect(), ac = actions.getBoundingClientRect();
        let mC = null;
        try {
          const walker = document.createTreeWalker(burger.closest('header').querySelector('.brand'), NodeFilter.SHOW_TEXT);
          let tn = null, nd;
          while ((nd = walker.nextNode())) { if ((nd.textContent || '').includes('DOOM')) { tn = nd; break; } }
          if (tn) { const rg = document.createRange(); const ii = tn.textContent.indexOf('M'); rg.setStart(tn, ii); rg.setEnd(tn, ii + 1); const mb = rg.getBoundingClientRect(); mC = Math.round((mb.left + mb.right) / 2); }
        } catch (e) {}
        return { vw: window.innerWidth, burgerGap: Math.round(window.innerWidth - br.right), actionsGap: Math.round(ac.left), brandC: Math.round((bd.left + bd.right) / 2), gapMid: Math.round((br.left + ac.right) / 2), btnMid: Math.round(((br.left + br.right) / 2 + (ac.left + ac.right) / 2) / 2), mC };
      }).catch(e => ({ err: String(e).slice(0, 100) }));
      const expC = w >= 731 ? cm.vw / 2 : cm.gapMid; const cErr = cm.err ? 99 : Math.abs(cm.brandC - expC);
      if (!cm || cm.err || cm.burgerGap > 0.05 * w + 20 || cm.actionsGap > 0.05 * w + 20 || cErr > 4) cornerFails.push(w + ':' + JSON.stringify(cm).slice(0, 140));
      else log(`[CF] corners w=${w} burgerGap=${cm.burgerGap} actionsGap=${cm.actionsGap} brandC=${cm.brandC} mC=${cm.mC} gapMid=${cm.gapMid} btnMid=${cm.btnMid} shiftToBtnMid=${cm.mC === null ? '?' : cm.btnMid - cm.mC}`);
    }
    await page.setViewport({ width: 412, height: 915, isMobile: true, hasTouch: true });
    await sleep(200);
    check('CF', 'Chromium header corners+center (burger right corner, brand centered, ورود با بلیت left corner)', cornerFails.length === 0, cornerFails.join(' | ').slice(0, 240));
    const supBarOK = await page.evaluate(() => {
      const inActions = document.querySelector('header .actions .support');
      const inNav = document.querySelector('header nav .support');
      return !inActions && !!inNav;
    }).catch(() => false);
    check('CF', 'Chromium support button absent from header bar (lives in nav/menu only)', supBarOK === true);
    // Layout system (v23): uniform section gaps, 2x2/1-col samples, centered preview link
    await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => (b.innerText || '').includes('پیش‌نمایش ۱۵ دقیقه‌ای')), { timeout: 8000 }).catch(() => {});
    const layoutFails = [];
    for (const w of [1280, 1000, 412]) {
      if (w === 412) await page.setViewport({ width: w, height: 915, isMobile: true, hasTouch: true });
      else await page.setViewport({ width: w, height: 900 });
      await sleep(180);
      await page.waitForFunction(() => { const el = document.querySelector('.plans .plan'); return el && el.getBoundingClientRect().width > 0; }, { timeout: 10000 }).catch(() => {});
      if (w <= 1100) await page.waitForFunction(() => [...document.querySelectorAll('.cta button')].some(e => !(e.classList || []).contains('primary')), { timeout: 10000 }).catch(() => {});
      await sleep(120);
      const lm = await page.evaluate(() => {
        const R = (el) => el ? el.getBoundingClientRect() : null;
        const rowsOf = (els) => { const tops = {}; els.forEach(e => { const tp = Math.round(e.getBoundingClientRect().top); tops[tp] = (tops[tp] || 0) + 1; }); return Object.values(tops).sort((a, b) => b - a); };
        const sampleEls = [...document.querySelectorAll('.samples > a')];
        const hero = R(document.querySelector('section.hero')), rooms = R(document.getElementById('rooms'));
        const roomsTitle = R(document.querySelector('#rooms .title'));
        const secs = [...document.querySelectorAll('section.sec')].map(R).filter(b => b && b.height > 0);
        const footer = R(document.querySelector('footer.wrap'));
        const polaris = secs[0] || null, affiliate = secs[1] || null;
        const preview = [...document.querySelectorAll('.cta button')].find(e => !(e.classList || []).contains('primary'));
        let pv = null;
        if (preview && hero) {
          const pb = preview.getBoundingClientRect();
          const prim = document.querySelector('.cta .primary'), sec2 = document.querySelector('.cta .secondary');
          const pr = R(prim), sr = R(sec2);
          if (pr && sr) pv = { delta: Math.round(Math.abs((pb.left + pb.right) / 2 - (Math.min(pr.left, sr.left) + Math.max(pr.right, sr.right)) / 2)), rdelta: Math.round(Math.abs(pb.right - Math.max(pr.right, sr.right))), ta: getComputedStyle(preview).textAlign, mt: parseFloat(getComputedStyle(preview).marginTop) || 0 };
        }
        return {
          vw: window.innerWidth, sampleRows: rowsOf(sampleEls), sampleN: sampleEls.length, secs: secs.length, pv,
          heroRooms: hero && roomsTitle ? Math.round(roomsTitle.top - hero.bottom) : null,
          gap1: rooms && polaris ? Math.round(polaris.top - rooms.bottom) : null,
          gap2: polaris ? Math.round((affiliate || footer).top - polaris.bottom) : null,
          gap3: footer ? Math.round(footer.top - (affiliate || polaris).bottom) : null,
        };
      }).catch(e => ({ err: String(e).slice(0, 100) }));
      log(`[CF] layoutsys w=${w} ${JSON.stringify(lm)}`);
      if (!lm || lm.err || lm.sampleN !== 4 || !lm.secs) layoutFails.push(w + ':bad ' + JSON.stringify(lm).slice(0, 160));
      else {
        const expSamples = w > 730 ? [2, 2] : [1, 1, 1, 1];
        if (JSON.stringify(lm.sampleRows) !== JSON.stringify(expSamples)) layoutFails.push(w + ':samples ' + JSON.stringify(lm.sampleRows));
        const token = w > 730 ? 56 : 40;
        for (const [k, v] of [['gap1', lm.gap1], ['gap2', lm.gap2], ['gap3', lm.gap3]]) if (v === null || Math.abs(v - token) > 2) layoutFails.push(w + ':' + k + '=' + v + ' exp' + token);
        const expHero = w > 730 ? 28 : 40;
        if (lm.heroRooms === null || Math.abs(lm.heroRooms - expHero) > 2) layoutFails.push(w + ':heroRooms=' + lm.heroRooms + ' exp' + expHero);
        if (lm.pv) {
          if (w > 730 && !(lm.pv.rdelta <= 6 && lm.pv.mt >= 8 && (lm.pv.ta === 'right' || lm.pv.ta === 'start'))) layoutFails.push(w + ':preview-right ' + JSON.stringify(lm.pv));
          if (w <= 730 && !(lm.pv.delta <= 6 && lm.pv.mt >= 8)) layoutFails.push(w + ':preview-center ' + JSON.stringify(lm.pv));
        }
      }
    }
    await page.setViewport({ width: 412, height: 915, isMobile: true, hasTouch: true });
    await sleep(150);
    check('CF', 'Chromium layout system (uniform section gaps, samples 2x2 desktop/1-col mobile, preview right-aligned under CTAs (>730px))', layoutFails.length === 0, layoutFails.join(' | ').slice(0, 240));

    // CTA placement (placement-only fix): preview link below primary+buy, centered, NOT inside primary button
    await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => (b.innerText || '').includes('پیش‌نمایش ۱۵ دقیقه‌ای')), { timeout: 10000 }).catch(() => {});
    const cta = await page.evaluate(() => {
      const all = [...document.querySelectorAll('button, a')];
      const primary = all.find(e => (e.innerText || '').includes('تماشای رایگان') && e.classList && e.classList.contains('primary')) || all.find(e => (e.innerText || '').includes('تماشای رایگان'));
      const preview = all.find(e => (e.innerText || '').includes('پیش‌نمایش ۱۵ دقیقه‌ای'));
      const buy = all.find(e => e.tagName === 'A' && (e.innerText || '').includes('خرید بلیت'));
      const box = document.querySelector('.cta');
      const r = el => { if (!el) return null; const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height), cx: Math.round(b.x + b.width / 2), bottom: Math.round(b.bottom), text: (el.innerText || '').replace(/\s+/g, ' ').slice(0, 70) }; };
      return { primary: r(primary), preview: r(preview), buy: r(buy), cta: r(box), previewInsidePrimary: !!(primary && preview && primary.contains(preview)) };
    }).catch(e => ({ err: String(e).slice(0, 160) }));
    log(`[CF] CTA placement: ${JSON.stringify(cta).slice(0, 600)}`);
    const ctaOk = !!(cta && cta.primary && cta.preview && cta.buy && !cta.previewInsidePrimary && !(cta.primary.text || '').includes('پیش‌نمایش') && cta.preview.y >= Math.max(cta.primary.bottom, cta.buy.bottom) - 2 && cta.cta && Math.abs(cta.preview.cx - cta.cta.cx) <= 60);
    check('CF', 'CTA placement: preview below buttons, centered, outside primary', ctaOk, JSON.stringify(cta).slice(0, 260));

    // Sample-frame gallery (v13): exactly the 4 new MarvelVerse sample photos, comparison image gone
    await page.evaluate(() => { const el = document.querySelector('a[href="/frames/frame-1.jpg"]'); if (el) el.scrollIntoView(); }).catch(() => {});
    await sleep(1500);
    const framesInfo = await page.evaluate(() => ({
      links: [...document.querySelectorAll('a[href^="/frames/"]')].map(a => a.getAttribute('href')),
      imgs: [...document.querySelectorAll('img')].filter(im => (im.getAttribute('src') || '').includes('/frames/')).map(im => im.getAttribute('src')),
    })).catch(e => ({ err: String(e).slice(0, 160) }));
    // Probe HTTP statuses from Node (not the page) so the intentional 404 for the
    // removed comparison image does not pollute the page console-error check.
    if (framesInfo && !framesInfo.err) {
      framesInfo.probe = {};
      for (const n of [1, 2, 3, 4]) { try { framesInfo.probe[n] = (await fetch(`https://doomplay.altiora-ir.workers.dev/frames/frame-${n}.jpg`)).status; } catch (e) { framesInfo.probe[n] = 'ERR'; } }
      try { framesInfo.cmp = (await fetch('https://doomplay.altiora-ir.workers.dev/frames/quality-compare.jpg')).status; } catch (e) { framesInfo.cmp = 'ERR'; }
    }
    log(`[CF] sample frames: ${JSON.stringify(framesInfo).slice(0, 400)}`);
    check('CF', 'sample gallery = exactly 4 new frames, comparison image gone (404)',
      !!framesInfo && Array.isArray(framesInfo.links) && framesInfo.links.length === 4 && framesInfo.links.every((h, i) => h === `/frames/frame-${i + 1}.jpg`) && framesInfo.imgs.length === 4 && [1, 2, 3, 4].every(n => framesInfo.probe[n] === 200) && framesInfo.cmp === 404,
      JSON.stringify(framesInfo).slice(0, 260));

    // Ticket-card VPN badges (v14): single without VPN, 2/4-person with VPN
    const badges = await page.evaluate(() => [...document.querySelectorAll('.plan')].map(p => (p.innerText || '').replace(/\s+/g, ' '))).catch(() => []);
    log(`[CF] ticket card badges: ${JSON.stringify(badges).slice(0, 400)}`);
    check('CF', 'ticket cards show VPN badges (single without / 2+4 with)',
      badges.length === 3 && badges[0].includes('بدون فیلترشکن') && badges[1].includes('با فیلترشکن') && badges[2].includes('با فیلترشکن'),
      JSON.stringify(badges).slice(0, 260));

    // Interaction 1: free-watch CTA -> redirect to GitHub Pages
    const clickedFree = await clickByText(page, 'تماشای رایگان').catch(() => false);
    log(`[CF] click «تماشای رایگان»: ${clickedFree}`);
    await sleep(3500);
    const url1 = page.url();
    log(`[CF] url after free-watch click: ${url1}`);
    check('CF', 'free-watch CTA redirects to GitHub Pages', clickedFree && url1.startsWith('https://llematl.github.io/Doom/'), url1.slice(0, 120));

    // Interaction 2: reload CF, click 15-min preview -> redirects to GitHub Pages player in preview mode
    await page.goto('https://doomplay.altiora-ir.workers.dev/', { waitUntil: 'networkidle2', timeout: 60000 }).catch(() => {});
    await sleep(2000);
    // Live-served CF player chunk (paid rooms) still carries 15-min cap / sound guard / audio reset
    const chunkHit = await page.evaluate(async () => {
      try {
        const tx = await (await fetch('/_next/static/chunks/3dpdgfvfmo3-1-u14.js')).text();
        return { cap: tx.includes('Z(!i?900:'), end: tx.includes('!i&&b>=900'), guard: tx.includes('new URL(cs).origin'), reset: tx.includes('(Z=aw(null)),_=!1'), single: tx.includes('1==d.size') && tx.includes('llematl.github.io/Doom/') };
      } catch (e) { return { err: String(e).slice(0, 120) }; }
    }).catch(e => ({ err: String(e).slice(0, 120) }));
    log(`[CF] live player chunk needles: ${JSON.stringify(chunkHit)}`);
    check('CF', 'live player chunk has preview cap/sound guard/audio reset', !!(chunkHit && chunkHit.cap && chunkHit.end && chunkHit.guard && chunkHit.reset && chunkHit.single), JSON.stringify(chunkHit).slice(0, 200));
    const landHit = await page.evaluate(async () => {
      try {
        const tx = await (await fetch('/_next/static/chunks/3-589jlx6ph24-u22.js')).text();
        return { polaris: tx.includes('تیم پولاریس با همکاری'), noVpn: tx.includes('بدون فیلترشکن'), withVpn: tx.includes('با فیلترشکن'), single: tx.includes('szr?.size'), bannerGone: !tx.includes('برای اتصال به سرویس، فیلترشکن را روشن کنید.'), headerA11y: tx.includes('aria-controls') && tx.includes('primary-nav') && tx.includes('brand-link') };
      } catch (e) { return { err: String(e).slice(0, 120) }; }
    }).catch(e => ({ err: String(e).slice(0, 120) }));
    log(`[CF] live landing chunk needles: ${JSON.stringify(landHit)}`);
    check('CF', 'live landing chunk has Polaris card, VPN badges, single-room Pages redirect, no startup banner', !!(landHit && landHit.polaris && landHit.noVpn && landHit.withVpn && landHit.single && landHit.bannerGone && landHit.headerA11y), JSON.stringify(landHit).slice(0, 200));
    const clickedPrev = await clickByText(page, 'پیش‌نمایش ۱۵ دقیقه‌ای').catch(() => false);
    log(`[CF] click preview («پیش‌نمایش ۱۵ دقیقه‌ای»): ${clickedPrev}`);
    await sleep(3500);
    const url2 = page.url();
    log(`[CF] url after preview click: ${url2}`);
    check('CF', '15-min preview redirects to GitHub Pages player (?preview=1)', clickedPrev && url2.startsWith('https://llematl.github.io/Doom/') && url2.includes('preview=1'), url2.slice(0, 140));
    const pvinfo = await page.evaluate(() => {
      const v = document.querySelector('video');
      return {
        src: v ? (v.src || v.currentSrc || '').slice(0, 140) : null,
        time: document.getElementById('time')?.innerText,
        seekMax: document.getElementById('seek')?.max,
        title: document.getElementById('topTitle')?.innerText,
      };
    }).catch(e => ({ err: String(e).slice(0, 120) }));
    log(`[CF] preview on Pages player: ${JSON.stringify(pvinfo)}`);
    check('CF', 'preview plays in Pages player (part1, 15:00 cap)', !!(pvinfo && pvinfo.src && pvinfo.src.includes('part1') && (pvinfo.time || '').includes('00:15:00') && String(pvinfo.seekMax) === '900'), JSON.stringify(pvinfo).slice(0, 220));
    await page.close();

    log(`[CF] console errors/warnings: ${store.console.length} ${JSON.stringify(store.console.slice(0, 6))}`);
    log(`[CF] pageerrors: ${store.pageErrors.length} ${JSON.stringify(store.pageErrors.slice(0, 5))}`);
    log(`[CF] failed requests: ${store.failed.length} ${JSON.stringify(store.failed.slice(0, 8))}`);
    log(`[CF] http>=400: ${store.httpErr.length} ${JSON.stringify(store.httpErr.slice(0, 8))}`);
    check('CF', 'no page JS errors', store.pageErrors.length === 0, store.pageErrors.slice(0, 3).join(' | '));
    check('CF', 'no console errors', store.console.filter(c => c.startsWith('error')).length === 0, store.console.filter(c => c.startsWith('error')).slice(0, 3).join(' | '));
  } catch (e) {
    log(`[CF] EXCEPTION ${String(e).slice(0, 300)}`);
    check('CF', 'CF debug completed', false, String(e).slice(0, 160));
  }

  /* ================= GitHub Pages site ================= */
  try {
    const store = { console: [], pageErrors: [], failed: [], httpErr: [] };
    const page = await newPage(browser, 'Pages', store);
    const resp = await page.goto('https://llematl.github.io/Doom/', { waitUntil: 'networkidle2', timeout: 60000 }).catch(e => null);
    log(`[Pages] navigation status=${resp ? resp.status() : 'TIMEOUT/ERR'}`);
    await sleep(2000);
    const info = await page.evaluate(() => {
      const v = document.getElementById('v');
      return {
        title: document.title,
        noticeVisible: (() => { const n = document.getElementById('notice'); return n ? getComputedStyle(n).display !== 'none' : false; })(),
        noticeText: (document.getElementById('notice')?.innerText || '').replace(/\s+/g, ' ').slice(0, 220),
        hasDeletedText: document.body.innerText.includes('پیش‌نمایش رایگان ۱۵ دقیقه‌ای، خرید بلیت'),
        videoSrc: v ? (v.src || '').slice(0, 160) : null,
        trackSrc: document.getElementById('trk')?.getAttribute('src'),
        eqBtn: !!document.getElementById('eqBtn'),
        seekExists: !!document.getElementById('seek'),
        hevcCanPlay: (() => { const x = document.createElement('video'); return x.canPlayType('video/mp4; codecs="hvc1.1.6.L120.B0"'); })(),
      };
    }).catch(e => ({ err: String(e).slice(0, 200) }));
    log(`[Pages] title=${JSON.stringify(info.title)} noticeVisible=${info.noticeVisible}`);
    log(`[Pages] notice: ${info.noticeText || info.err || ''}`);
    log(`[Pages] videoSrc=${info.videoSrc} track=${info.trackSrc} hevcCanPlay=${info.hevcCanPlay}`);
    check('Pages', 'site loads (200)', !!resp && resp.status() === 200, `status=${resp ? resp.status() : '?'}`);
    check('Pages', 'pre-play VPN notice visible', info.noticeVisible === true && (info.noticeText || '').includes('فیلترشکن'), (info.noticeText || '').slice(0, 120));
    check('Pages', 'deleted preview/tickets paragraph absent', info.hasDeletedText === false, '');
    check('Pages', 'player + HEVC part1 + subtitle track present', !!info.videoSrc && info.videoSrc.includes('part1') && !!info.trackSrc && info.trackSrc.includes('hevc-part1'), `${info.videoSrc || ''} track=${info.trackSrc || ''}`);

    // Interaction: start button -> playback attempt
    const clickedStart = await page.evaluate(() => { const b = document.getElementById('startBtn'); if (b) { b.click(); return true; } return false; }).catch(() => false);
    await sleep(3500);
    const pstate = await page.evaluate(() => {
      const v = document.getElementById('v');
      return v ? { paused: v.paused, readyState: v.readyState, networkState: v.networkState, errCode: v.error ? v.error.code : null, src: (v.currentSrc || v.src || '').slice(0, 140) } : null;
    }).catch(e => ({ err: String(e).slice(0, 160) }));
    log(`[Pages] after start click: ${JSON.stringify(pstate)}`);
    const hevcSup = info.hevcCanPlay && info.hevcCanPlay !== '';
    if (!hevcSup) check('Pages', 'playback attempt after VPN notice (HEVC unsupported on Linux Chrome = WARN expected)', 'WARN', `canPlay="" readyState=${pstate && pstate.readyState} err=${pstate && pstate.errCode}`);
    else check('Pages', 'playback starts after VPN notice', pstate && (pstate.readyState >= 2 || !pstate.paused), JSON.stringify(pstate).slice(0, 200));

    // Bottom controls fit + seek direction + unmuted audio
    const fit = await page.evaluate(() => {
      const vw = window.innerWidth;
      const els = [...document.querySelectorAll('.cbtn, #seek')];
      const bad = els.filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && (b.right > vw + 1 || b.left < -1); }).map(el => el.id || el.className);
      const seekEl = document.getElementById('seek');
      const vv = document.getElementById('v');
      return { vw, bad, seekDir: seekEl ? getComputedStyle(seekEl).direction : null, muted: vv ? vv.muted : null, volume: vv ? vv.volume : null };
    }).catch(e => ({ err: String(e).slice(0, 120) }));
    log(`[Pages] controls fit: ${JSON.stringify(fit)}`);
    check('Pages', 'bottom controls fit viewport (no clipped buttons)', !!fit && Array.isArray(fit.bad) && fit.bad.length === 0, JSON.stringify(fit).slice(0, 220));
    check('Pages', 'seek bar LTR (thumb starts at 0)', !!fit && fit.seekDir === 'ltr', String(fit && fit.seekDir));
    check('Pages', 'audio unmuted (direct media element)', !!fit && fit.muted === false && fit.volume > 0, `muted=${fit && fit.muted} vol=${fit && fit.volume}`);
    const bottomPolish = await page.evaluate(() => {
      const seekEl = document.getElementById('seek'), pp = document.getElementById('pp'), tm = document.getElementById('time'), row = document.querySelector('.bottom .row');
      if (!seekEl || !pp || !tm || !row) return null;
      const sb = seekEl.getBoundingClientRect(), tb = tm.getBoundingClientRect(), rb = row.getBoundingClientRect();
      return { seekH: Math.round(sb.height), ppBg: getComputedStyle(pp).backgroundColor, timeAboveRow: tb.bottom <= rb.top + 1, timeInRow: tm.parentElement === row };
    }).catch(e => ({ err: String(e).slice(0, 120) }));
    log(`[Pages] bottom polish: ${JSON.stringify(bottomPolish)}`);
    check('Pages', 'bottom menu polished (22px seek hit area, accent play button, time row above buttons)', !!(bottomPolish && bottomPolish.seekH >= 20 && bottomPolish.ppBg === 'rgb(60, 177, 121)' && bottomPolish.timeAboveRow && !bottomPolish.timeInRow), JSON.stringify(bottomPolish).slice(0, 200));
    const skipIcons = await page.evaluate(() => {
      const bb = document.getElementById('back10'), ff = document.getElementById('fwd10');
      if (!bb || !ff) return null;
      const bs = bb.querySelector('svg'), fst = ff.querySelector('svg'), ten = bb.querySelector('.ten');
      return { fill: bs ? getComputedStyle(bs).fill : null, strokeW: bs ? getComputedStyle(bs).strokeWidth : null, fStroke: fst ? getComputedStyle(fst).fill : null, tenW: ten ? getComputedStyle(ten).fontWeight : null, tenText: ten ? ten.textContent : null };
    }).catch(() => null);
    log(`[Pages] skip icons: ${JSON.stringify(skipIcons)}`);
    check('Pages', '±10s buttons have clean stroke icons with bold 10 label', !!(skipIcons && skipIcons.fill === 'none' && skipIcons.fStroke === 'none' && skipIcons.strokeW === '2px' && skipIcons.tenW === '700' && skipIcons.tenText === '10'), JSON.stringify(skipIcons).slice(0, 200));

    // Audio Lab interactions    // Audio Lab interactions
    const labOpened = await page.evaluate(() => { const b = document.getElementById('eqBtn'); if (b) { b.click(); return true; } return false; }).catch(() => false);
    await sleep(800);
    const lab1 = await page.evaluate(() => ({
      open: document.getElementById('lab')?.classList.contains('open'),
      canvas: !!document.getElementById('eqCanvas'),
      gainBefore: document.getElementById('gainVal')?.innerText,
    })).catch(e => ({ err: String(e).slice(0, 160) }));
    log(`[Pages] audio lab opened=${labOpened} state=${JSON.stringify(lab1)}`);
    check('Pages', 'Audio Lab opens', labOpened && lab1.open === true && lab1.canvas === true, JSON.stringify(lab1).slice(0, 160));

    const presetOk = await page.evaluate(() => {
      const b = document.querySelector('[data-preset="dialogue"]'); if (!b) return 'no-preset-btn';
      b.click();
      return document.getElementById('gainVal')?.innerText || '';
    }).catch(e => 'err:' + String(e).slice(0, 120));
    log(`[Pages] dialogue preset -> gain label: ${presetOk}`);
    check('Pages', 'EQ dialogue preset applies (+2dB @1.3K)', String(presetOk).includes('+2 dB'), String(presetOk));

    // Canvas drag on the 1.3K point
    let dragOk = false, dragDetail = '';
    try {
      const box = await page.evaluate(() => { const c = document.getElementById('eqCanvas'); const r = c.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
      const fx = 54 + (Math.log10(1300) - Math.log10(63)) / (Math.log10(16000) - Math.log10(63)) * (920 - 54 - 18);
      const fy5 = 26 + (12 - 5) / 24 * (320 - 44 - 26);
      const sx = box.x + fx / 920 * box.w, sy = box.y + fy5 / 320 * box.h;
      const before = await page.evaluate(() => document.getElementById('gainVal')?.innerText);
      await page.mouse.move(sx, sy); await page.mouse.down();
      await page.mouse.move(sx, sy - box.h * 0.18, { steps: 8 });
      await page.mouse.up();
      await sleep(300);
      const after = await page.evaluate(() => document.getElementById('gainVal')?.innerText);
      dragDetail = `before=${before} after=${after}`;
      dragOk = before !== after;
    } catch (e) { dragDetail = String(e).slice(0, 160); }
    log(`[Pages] canvas drag: ${dragDetail}`);
    check('Pages', 'EQ canvas point draggable (gain changes)', dragOk, dragDetail);

    // EQ reset to defaults
    const rst = await page.evaluate(() => {
      const b = document.getElementById('eqReset'); if (!b) return { err: 'no-reset-btn' };
      b.click();
      return {
        gain: document.getElementById('gainVal')?.innerText,
        q: document.getElementById('qVal')?.innerText,
        band: document.getElementById('bandSel')?.value,
        auto: document.getElementById('autoEq')?.checked,
        cinemaOn: document.querySelector('[data-preset="cinema"]')?.classList.contains('on'),
        saved: (() => { try { return localStorage.getItem('dp-hevc-eq-v2'); } catch (e) { return null; } })(),
      };
    }).catch(e => ({ err: String(e).slice(0, 120) }));
    log(`[Pages] EQ reset: ${JSON.stringify(rst)}`);
    check('Pages', 'EQ reset to defaults (0dB/Q0.9/band2/cinema)', !!rst && rst.gain === '0 dB' && rst.q === '0.9' && rst.band === '2' && rst.auto === false && rst.cinemaOn === true, JSON.stringify(rst).slice(0, 240));
    check('Pages', 'EQ settings persist to localStorage', !!rst && !!rst.saved && rst.saved.includes('"db":[0,0,0,0,0]'), String(rst && rst.saved).slice(0, 120));

    // Settings gear + speed
    const gear = await page.evaluate(() => {
      document.getElementById('labClose')?.click();
      const g = document.getElementById('gearBtn'); if (g) g.click();
      const m = document.getElementById('menu');
      const open = m ? m.classList.contains('open') : false;
      const sp = document.querySelector('[data-speed="1.5"]'); if (sp) sp.click();
      return { open, rate: document.getElementById('v')?.playbackRate };
    }).catch(e => ({ err: String(e).slice(0, 160) }));
    log(`[Pages] settings gear: ${JSON.stringify(gear)}`);
    check('Pages', 'settings menu opens + speed 1.5x applies', gear && gear.open === true && gear.rate === 1.5, JSON.stringify(gear).slice(0, 160));

    // Preview mode (?preview=1): 00:15:00 display, seek max 900, title, settings toggle
    await page.goto('https://llematl.github.io/Doom/?preview=1', { waitUntil: 'networkidle2', timeout: 60000 }).catch(() => {});
    await sleep(1500);
    const pv = await page.evaluate(() => ({
      time: document.getElementById('time')?.innerText,
      seekMax: document.getElementById('seek')?.max,
      title: document.getElementById('topTitle')?.innerText,
      hasModeBtn: [...document.querySelectorAll('#modeOpts button')].some(b => (b.innerText || '').includes('پیش‌نمایش ۱۵ دقیقه‌ای')),
    })).catch(e => ({ err: String(e).slice(0, 120) }));
    log(`[Pages] preview mode: ${JSON.stringify(pv)}`);
    check('Pages', 'preview mode shows 00:15:00 + seek max 900', !!pv && (pv.time || '').includes('00:15:00') && String(pv.seekMax) === '900', JSON.stringify(pv).slice(0, 220));
    check('Pages', 'preview toggle in settings + preview title', !!pv && pv.hasModeBtn === true && (pv.title || '').includes('پیش‌نمایش'), JSON.stringify(pv).slice(0, 160));

    // Preview-mode end enforcement on Pages: seek near 900, expect pause + end overlay (WARN if inconclusive)
    let pvEnf = 'WARN';
    try {
      await page.evaluate(async () => {
        const v = document.getElementById('v');
        try { v.currentTime = 898; } catch (e) {}
        try { await v.play(); } catch (e) {}
      });
      await sleep(3000);
      const pvAfter = await page.evaluate(() => {
        const v = document.getElementById('v');
        return { t: v ? v.currentTime : null, paused: v ? v.paused : null, open: document.getElementById('previewEnd')?.classList.contains('open') };
      }).catch(e => ({ err: String(e).slice(0, 120) }));
      log(`[Pages] preview-end simulation: ${JSON.stringify(pvAfter)}`);
      if (pvAfter && pvAfter.open) pvEnf = true;
      else if (pvAfter && pvAfter.t >= 900) pvEnf = false;
    } catch (e) { log(`[Pages] preview-end simulation error: ${String(e).slice(0, 160)}`); }
    check('Pages', 'preview mode stops at 15:00 with end overlay', pvEnf, 'seek-simulation (WARN=HEVC seek/play inconclusive on Linux)');

    // EQ persistence across reload: set night preset, reload, expect +1 dB at band2 retained
    await page.evaluate(() => document.querySelector('[data-preset="night"]')?.click()).catch(() => {});
    await sleep(200);
    await page.goto('https://llematl.github.io/Doom/', { waitUntil: 'networkidle2', timeout: 60000 }).catch(() => {});
    await sleep(1200);
    const persist = await page.evaluate(() => ({
      gain: document.getElementById('gainVal')?.innerText,
      nightOn: document.querySelector('[data-preset="night"]')?.classList.contains('on'),
    })).catch(e => ({ err: String(e).slice(0, 120) }));
    log(`[Pages] EQ persistence after reload: ${JSON.stringify(persist)}`);
    check('Pages', 'EQ persists across reload (night +1dB)', !!persist && persist.gain === '+1 dB' && persist.nightOn === true, JSON.stringify(persist).slice(0, 200));

    log(`[Pages] console errors/warnings: ${store.console.length} ${JSON.stringify(store.console.slice(0, 6))}`);
    log(`[Pages] pageerrors: ${store.pageErrors.length} ${JSON.stringify(store.pageErrors.slice(0, 5))}`);
    log(`[Pages] failed requests: ${store.failed.length} ${JSON.stringify(store.failed.slice(0, 8))}`);
    log(`[Pages] http>=400: ${store.httpErr.length} ${JSON.stringify(store.httpErr.slice(0, 8))}`);
    check('Pages', 'no page JS errors', store.pageErrors.length === 0, store.pageErrors.slice(0, 3).join(' | '));
    check('Pages', 'no console errors', store.console.filter(c => c.startsWith('error')).length === 0, store.console.filter(c => c.startsWith('error')).slice(0, 3).join(' | '));
    await page.close();
  } catch (e) {
    log(`[Pages] EXCEPTION ${String(e).slice(0, 300)}`);
    check('Pages', 'Pages debug completed', false, String(e).slice(0, 160));
  }

  await browser.close().catch(() => {});
  const fails = results.filter(r => r.st === 'FAIL'), warns = results.filter(r => r.st === 'WARN');
  log(`=== SUMMARY: ${results.length} checks, PASS=${results.filter(r => r.st === 'PASS').length} WARN=${warns.length} FAIL=${fails.length} ===`);
  fails.forEach(f => log(`FAILED: [${f.site}] ${f.name}`));
  warns.forEach(w => log(`WARNED: [${w.site}] ${w.name}`));
  log('=== debug done ===');
  return fails.length ? 1 : 0;
}

main().then(rc => {
  try { fs.writeFileSync('/tmp/summary.txt', OUT.join('\n').slice(0, 14000) + '\n', 'utf8'); } catch (e) {}
  process.exit(rc || 0);
}).catch(e => {
  log('FATAL ' + String(e).slice(0, 300));
  try { fs.writeFileSync('/tmp/summary.txt', OUT.join('\n').slice(0, 14000) + '\n', 'utf8'); } catch (e2) {}
  process.exit(1);
});
