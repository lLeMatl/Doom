/*
 * DoomPlay update modal (v3)
 * --------------------------
 * Shows on EVERY visit (no seen-suppression): DoomPlay was updated, and
 * online playback on this (old) version is stopped. To watch in the best
 * current quality, update DoomPlay:
 *
 *   https://llematl.github.io/1080p-Telesync-LMHD-SoftSub/
 *
 * Loaded three ways (the repo contains compiled artifacts, no TSX source):
 *   1. <script src="/doomplay-update-modal.js?v=3" defer> in
 *      doomplay/site-pages/index.html
 *   2. A tiny loader appended to the always-loaded entry chunk
 *      (_next/static/chunks/1kh4iistgevf_-u3.js, renamed in v3 so returning
 *      visitors' SW/HTTP caches cannot serve the pre-modal chunk)
 *   3. Injection into HTML responses by sw.js (v3) on navigations
 * NOTE: re-running the frontend crawler against the *live* site before
 * this modal is deployed there will overwrite the loader chunk again.
 */
(function () {
  'use strict';

  var UPDATE_URL = 'https://llematl.github.io/1080p-Telesync-LMHD-SoftSub/';
  var MODAL_ID = 'doomplay-update-modal';

  /* ---- stop online playback ------------------------------------------- */
  function stopPlayback() {
    try {
      var els = document.querySelectorAll('video, audio');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        try { el.pause(); } catch (e) {}
        try { el.removeAttribute('src'); } catch (e) {}
        try { if (el.load) el.load(); } catch (e) {}
      }
    } catch (e) {}
  }

  function installPlaybackBlocker() {
    if (window.__doomplayPlaybackStopped) return;
    window.__doomplayPlaybackStopped = true;
    document.addEventListener('play', function (event) {
      var t = event.target;
      if (t && t.pause) { try { t.pause(); } catch (e) {} }
    }, true);
    try {
      if (window.HTMLMediaElement && window.HTMLMediaElement.prototype) {
        window.HTMLMediaElement.prototype.play = function () {
          try { this.pause(); } catch (e) {}
          return Promise.reject(new Error('DoomPlay updated: playback stopped on this version'));
        };
      }
    } catch (e) {}
  }

  /* ---- modal ------------------------------------------------------------ */
  var CSS = [
    '#doomplay-update-modal{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(1000px 600px at 50% 30%,rgba(229,9,20,.18),transparent 60%),rgba(5,5,10,.86);backdrop-filter:blur(10px) saturate(1.2);-webkit-backdrop-filter:blur(10px) saturate(1.2);font-family:Vazirmatn,Tahoma,Arial,sans-serif;animation:dpum-fade .25s ease both}',
    '#doomplay-update-modal .dpum-card{position:relative;width:100%;max-width:480px;background:linear-gradient(180deg,#1a1a28,#101019);color:#fff;border:1px solid rgba(255,255,255,.13);border-radius:24px;padding:38px 30px 28px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.04) inset;animation:dpum-pop .38s cubic-bezier(.22,1,.36,1) both}',
    '#doomplay-update-modal .dpum-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:rgba(74,222,128,.12);border:1px solid rgba(74,222,128,.35);color:#86efac;font-size:13px;font-weight:600;margin-bottom:20px}',
    '#doomplay-update-modal .dpum-dot{width:8px;height:8px;border-radius:50%;background:#4ade80;animation:dpum-pulse 1.8s ease-out infinite}',
    '#doomplay-update-modal .dpum-icon{width:66px;height:66px;margin:0 auto 20px;border-radius:20px;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(135deg,#e50914,#ff7a45);box-shadow:0 14px 34px rgba(229,9,20,.38)}',
    '#doomplay-update-modal .dpum-icon svg{width:34px;height:34px}',
    '#doomplay-update-modal .dpum-title{margin:0 0 12px;font-size:29px;line-height:1.4;font-weight:800;letter-spacing:-.2px}',
    '#doomplay-update-modal .dpum-main{margin:0 0 10px;font-size:19px;line-height:1.9;font-weight:600;color:#f3f3f8}',
    '#doomplay-update-modal .dpum-note{margin:0 0 24px;font-size:13.5px;line-height:1.8;color:#9b9bb0}',
    '#doomplay-update-modal .dpum-btn{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;box-sizing:border-box;background:linear-gradient(135deg,#e50914,#ff3d47);color:#fff;text-decoration:none;font-size:17px;font-weight:800;padding:15px 26px;border-radius:999px;box-shadow:0 12px 28px rgba(229,9,20,.4);transition:transform .15s ease,box-shadow .15s ease,filter .15s ease}',
    '#doomplay-update-modal .dpum-btn:hover{transform:translateY(-1px);filter:brightness(1.08);box-shadow:0 16px 34px rgba(229,9,20,.48)}',
    '#doomplay-update-modal .dpum-btn:active{transform:translateY(0)}',
    '#doomplay-update-modal .dpum-btn:focus-visible{outline:3px solid rgba(255,255,255,.85);outline-offset:3px}',
    '#doomplay-update-modal .dpum-url{margin-top:14px;font-size:11.5px;color:#6d6d82;direction:ltr;word-break:break-all}',
    '#doomplay-update-modal .dpum-close{position:absolute;top:12px;left:12px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:50%;color:#c9c9d6;font-size:20px;line-height:1;cursor:pointer;transition:background .15s,color .15s}',
    '#doomplay-update-modal .dpum-close:hover{background:rgba(255,255,255,.14);color:#fff}',
    '@keyframes dpum-fade{from{opacity:0}to{opacity:1}}',
    '@keyframes dpum-pop{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}',
    '@keyframes dpum-pulse{0%{box-shadow:0 0 0 0 rgba(74,222,128,.55)}70%{box-shadow:0 0 0 8px rgba(74,222,128,0)}100%{box-shadow:0 0 0 0 rgba(74,222,128,0)}}',
    '@media (max-width:480px){#doomplay-update-modal .dpum-card{padding:32px 22px 24px;border-radius:20px}#doomplay-update-modal .dpum-title{font-size:25px}#doomplay-update-modal .dpum-main{font-size:17px}}',
    '@media (prefers-reduced-motion:reduce){#doomplay-update-modal,#doomplay-update-modal .dpum-card,#doomplay-update-modal .dpum-dot{animation:none!important}}'
  ].join('\n');

  var ICON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M21 12a9 9 0 1 1-2.64-6.36"></path>' +
      '<path d="M21 3v6h-6"></path>' +
    '</svg>';

  function openModal() {
    stopPlayback();
    if (document.getElementById(MODAL_ID)) return;

    var style = document.createElement('style');
    style.id = MODAL_ID + '-style';
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);

    var overlay = document.createElement('div');
    overlay.id = MODAL_ID;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', MODAL_ID + '-title');
    overlay.setAttribute('dir', 'rtl');
    overlay.setAttribute('lang', 'fa');
    overlay.innerHTML =
      '<div class="dpum-card">' +
        '<button type="button" class="dpum-close" data-close aria-label="بستن">&times;</button>' +
        '<span class="dpum-badge"><span class="dpum-dot"></span>نسخهٔ جدید منتشر شد</span>' +
        '<div class="dpum-icon">' + ICON_SVG + '</div>' +
        '<h2 class="dpum-title" id="' + MODAL_ID + '-title">دووم پلی آپدیت شد</h2>' +
        '<p class="dpum-main">برای دیدن بهترین کیفیت دووم پلی رو آپدیت کنید</p>' +
        '<p class="dpum-note">پخش آنلاین در نسخهٔ قبلی متوقف شده است.</p>' +
        '<a class="dpum-btn" href="' + UPDATE_URL + '" target="_blank" rel="noopener">آپدیت به نسخهٔ جدید <span aria-hidden="true">&#8599;</span></a>' +
        '<div class="dpum-url">llematl.github.io/1080p-Telesync-LMHD-SoftSub</div>' +
      '</div>';
    document.body.appendChild(overlay);

    function close() {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      document.removeEventListener('keydown', onKey);
      stopPlayback(); // playback stays stopped on the old version
    }
    function onKey(event) {
      if (event.key === 'Escape') close();
    }
    var closeBtn = overlay.querySelector('[data-close]');
    if (closeBtn) closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) close();
    });
    document.addEventListener('keydown', onKey);

    var cta = overlay.querySelector('.dpum-btn');
    if (cta && cta.focus) { try { cta.focus({ preventScroll: true }); } catch (e) {} }
    setTimeout(stopPlayback, 0);
  }

  function init() {
    installPlaybackBlocker();
    openModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
