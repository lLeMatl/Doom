/*
 * DoomPlay update modal (v5 - minimal)
 * ------------------------------------
 * Shows on EVERY visit (no seen-suppression): DoomPlay was updated, and
 * online playback is stopped while it is open (closing it re-enables
 * playback of the updated MKV source in the player). To watch in the best
 * current quality, update DoomPlay:
 *
 *   https://llematl.github.io/1080p-Telesync-LMHD-SoftSub/
 *
 * Loaded three ways (the repo contains compiled artifacts, no TSX source):
 *   1. <script src="/doomplay-update-modal.js?v=5" defer> in
 *      doomplay/site-pages/index.html
 *   2. A tiny loader appended to the always-loaded entry chunk
 *      (_next/static/chunks/1kh4iistgevf_-u5.js; renamed per release so
 *      returning visitors' SW/HTTP caches cannot serve a stale chunk)
 *   3. Injection into HTML responses by sw.js (v4) on navigations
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

  var onPlayCapture = function (event) {
    var t = event.target;
    if (t && t.pause) { try { t.pause(); } catch (e) {} }
  };

  function installPlaybackBlocker() {
    if (window.__doomplayPlaybackStopped) return;
    window.__doomplayPlaybackStopped = true;
    document.addEventListener('play', onPlayCapture, true);
    try {
      if (window.HTMLMediaElement && window.HTMLMediaElement.prototype) {
        if (!window.__doomplayOrigPlay) {
          window.__doomplayOrigPlay = window.HTMLMediaElement.prototype.play;
        }
        window.HTMLMediaElement.prototype.play = function () {
          try { this.pause(); } catch (e) {}
          return Promise.reject(new Error('DoomPlay updated: playback stopped on this version'));
        };
      }
    } catch (e) {}
  }

  function restorePlayback() {
    try {
      if (window.__doomplayOrigPlay && window.HTMLMediaElement && window.HTMLMediaElement.prototype) {
        window.HTMLMediaElement.prototype.play = window.__doomplayOrigPlay;
      }
    } catch (e) {}
    try { document.removeEventListener('play', onPlayCapture, true); } catch (e) {}
    window.__doomplayPlaybackStopped = false;
  }

  /* ---- modal (minimal) -------------------------------------------------- */
  var CSS = [
    '#doomplay-update-modal{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.62);font-family:Vazirmatn,Tahoma,Arial,sans-serif}',
    '#doomplay-update-modal .dpum-card{position:relative;width:100%;max-width:400px;background:#171717;color:#fff;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:28px 24px;text-align:center}',
    '#doomplay-update-modal .dpum-title{margin:0 0 10px;font-size:21px;line-height:1.5;font-weight:700}',
    '#doomplay-update-modal .dpum-main{margin:0 0 8px;font-size:15px;line-height:1.9;color:#d4d4d4}',
    '#doomplay-update-modal .dpum-note{margin:0 0 20px;font-size:12.5px;line-height:1.8;color:#8a8a8a}',
    '#doomplay-update-modal .dpum-btn{display:block;background:#e50914;color:#fff;text-decoration:none;font-size:15px;font-weight:600;padding:12px 20px;border-radius:10px}',
    '#doomplay-update-modal .dpum-btn:hover{opacity:.88}',
    '#doomplay-update-modal .dpum-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}',
    '#doomplay-update-modal .dpum-close{position:absolute;top:8px;left:8px;background:none;border:0;color:#8a8a8a;font-size:22px;line-height:1;cursor:pointer;padding:6px 10px}',
    '#doomplay-update-modal .dpum-close:hover{color:#fff}',
    '@media (max-width:480px){#doomplay-update-modal .dpum-card{padding:24px 18px}}'
  ].join('\n');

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
        '<h2 class="dpum-title" id="' + MODAL_ID + '-title">دووم پلی آپدیت شد</h2>' +
        '<p class="dpum-main">برای دیدن بهترین کیفیت دووم پلی رو آپدیت کنید</p>' +
        '<p class="dpum-note">پخش آنلاین در نسخهٔ قبلی متوقف شده است.</p>' +
        '<a class="dpum-btn" href="' + UPDATE_URL + '" target="_blank" rel="noopener">آپدیت به نسخهٔ جدید</a>' +
      '</div>';
    document.body.appendChild(overlay);

    function close() {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      document.removeEventListener('keydown', onKey);
      restorePlayback(); // modal closed: re-enable playback (updated MKV source)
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
