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

    // Interaction 1: free-watch CTA -> redirect to GitHub Pages
    const clickedFree = await clickByText(page, 'تماشای رایگان').catch(() => false);
    log(`[CF] click «تماشای رایگان»: ${clickedFree}`);
    await sleep(3500);
    const url1 = page.url();
    log(`[CF] url after free-watch click: ${url1}`);
    check('CF', 'free-watch CTA redirects to GitHub Pages', clickedFree && url1.startsWith('https://llematl.github.io/Doom/'), url1.slice(0, 120));

    // Interaction 2: reload CF, click 15-min preview -> player overlay + video
    await page.goto('https://doomplay.altiora-ir.workers.dev/', { waitUntil: 'networkidle2', timeout: 60000 }).catch(() => {});
    await sleep(2000);
    const clickedPrev = await clickByText(page, 'پیش‌نمایش ۱۵ دقیقه‌ای').catch(() => false);
    log(`[CF] click preview («پیش‌نمایش ۱۵ دقیقه‌ای»): ${clickedPrev}`);
    await sleep(4000);
    const pinfo = await page.evaluate(() => {
      const v = document.querySelector('video');
      return v ? {
        src: (v.src || v.currentSrc || '').slice(0, 160),
        readyState: v.readyState, networkState: v.networkState,
        err: v.error ? v.error.code + ':' + v.error.message : null,
        tracks: v.querySelectorAll('track').length,
        trackSrcs: [...v.querySelectorAll('track')].map(t => t.getAttribute('src')),
      } : null;
    }).catch(e => ({ err: String(e).slice(0, 200) }));
    log(`[CF] preview player video: ${JSON.stringify(pinfo)}`);
    const hevcSupported = (info.hevcCanPlay || '').includes('"hvc1":"probably"') || (info.hevcCanPlay || '').includes('"hvc1":"maybe"');
    if (!clickedPrev || !pinfo || !pinfo.src) check('CF', '15-min preview opens player', false, JSON.stringify(pinfo).slice(0, 200));
    else if (!hevcSupported) check('CF', '15-min preview opens player (HEVC decode unsupported on Linux Chrome = WARN expected)', 'WARN', 'src=' + pinfo.src.slice(0, 120) + ' err=' + JSON.stringify(pinfo.err));
    else check('CF', '15-min preview opens player', pinfo.src.includes('movie-hevc-v1') || pinfo.src.includes('part1'), pinfo.src.slice(0, 140));
    // Preview duration display must be 00:15:00 (not full part1 01:10:41)
    const disp = await page.evaluate(() => {
      const spans = [...document.querySelectorAll('.bottom span')];
      const t = spans.map(s => s.innerText || '').find(x => x.includes('/')) || '';
      return { text: t.trim() };
    }).catch(e => ({ err: String(e).slice(0, 120) }));
    log(`[CF] preview time display: ${JSON.stringify(disp)}`);
    check('CF', 'preview displays 15:00 total (not 1:10:41)', !!disp && (disp.text || '').includes('00:15:00'), JSON.stringify(disp).slice(0, 200));
    // Sound guard: player chunk must contain cross-origin WebAudio guard
    const guardHit = await page.evaluate(async () => {
      const res = performance.getEntriesByType('resource').map(r => r.name).find(n => n.includes('3dpdgfvfmo3'));
      if (!res) return 'no-player-resource';
      try { const tx = await (await fetch(res)).text(); return tx.includes('new URL(cs).origin') ? 'guard-present' : 'guard-missing'; } catch (e) { return 'fetch-err'; }
    }).catch(() => 'eval-err');
    log(`[CF] WebAudio cross-origin guard: ${guardHit}`);
    check('CF', 'cross-origin WebAudio guard present (sound not silenced)', guardHit === 'guard-present', String(guardHit));
    // Audio Lab: open, set volume 35, reset -> defaults (volume 100, cinema, auto on)
    let labOk = 'WARN';
    try {
      const openedLab = await page.evaluate(() => { const b = document.querySelector('button[aria-label="تنظیم صدای هوشمند"]'); if (b) { b.click(); return true; } return false; });
      await sleep(1200);
      const lab1 = await page.evaluate(() => {
        const reset = document.querySelector('.al-reset');
        const vol = document.querySelector('#al-volume');
        return { hasReset: !!reset, resetText: (reset && reset.innerText || '').trim(), vol: vol && vol.value, panelHidden: document.querySelector('.al-panel')?.hidden };
      }).catch(e => ({ err: String(e).slice(0, 120) }));
      log(`[CF] audio lab open=${openedLab} ${JSON.stringify(lab1)}`);
      if (openedLab && lab1 && lab1.hasReset) {
        await page.evaluate(() => { const v = document.querySelector('#al-volume'); if (v) { v.value = '35'; v.dispatchEvent(new Event('input', { bubbles: true })); } });
        await sleep(300);
        await page.evaluate(() => document.querySelector('.al-reset')?.click());
        await sleep(400);
        const lab2 = await page.evaluate(() => ({
          vol: document.querySelector('#al-volume')?.value,
          cinemaPressed: document.querySelector('[data-preset="cinema"]')?.getAttribute('aria-pressed'),
          autoChecked: document.querySelector('.al-switch')?.getAttribute('aria-checked'),
          savedVol: (() => { try { const s = JSON.parse(localStorage.getItem('doomplay-audio-v1') || '{}'); return s.volume; } catch (e) { return null; } })(),
        })).catch(e => ({ err: String(e).slice(0, 120) }));
        log(`[CF] audio lab after reset: ${JSON.stringify(lab2)}`);
        labOk = !!(lab2 && lab2.vol === '100' && lab2.cinemaPressed === 'true' && lab2.autoChecked === 'true' && lab2.savedVol === 100);
        await page.evaluate(() => document.querySelector('.al-close')?.click()).catch(() => {});
      }
    } catch (e) { log(`[CF] audio lab test error: ${String(e).slice(0, 160)}`); }
    check('CF', 'Audio Lab reset to defaults (vol=100/cinema/auto)', labOk, 'open lab, set vol 35, click reset');

    // Preview-end enforcement simulation (seek near 900; PASS only if ended overlay shows, WARN if Linux HEVC inconclusive)
    let enf = 'WARN';
    try {
      await page.evaluate(async () => {
        const v = document.querySelector('video');
        if (!v) return;
        try { v.currentTime = 898; } catch (e) {}
        if (v.paused) { try { await v.play(); } catch (e) {} }
      });
      await sleep(3000);
      const after = await page.evaluate(() => {
        const v = document.querySelector('video');
        return { t: v ? v.currentTime : null, paused: v ? v.paused : null, endedShown: (document.body.innerText || '').includes('پایان تماشای رایگان') };
      });
      log(`[CF] preview-end simulation after: ${JSON.stringify(after)}`);
      if (after && after.endedShown) enf = true;
      else if (after && after.t >= 900) enf = false;
      else enf = 'WARN';
    } catch (e) { log(`[CF] preview-end simulation error: ${String(e).slice(0, 160)}`); }
    check('CF', 'preview stops at 15:00 with پایان تماشای رایگان', enf, 'seek-simulation (WARN=HEVC seek/play inconclusive on Linux)');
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
