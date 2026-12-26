/*
 * DoomPlay update modal
 * ---------------------
 * Shows on every visit (no seen-suppression): DoomPlay was updated, and
 * online playback on this (old) version is stopped. The only way to watch
 * in the best current quality is the updated site:
 *
 *   https://llematl.github.io/1080p-Telesync-LMHD-SoftSub/
 *
 * Loaded two ways (repo contains compiled artifacts, no TSX source):
 *   1. <script src="/doomplay-update-modal.js" defer></script> in
 *      doomplay/site-pages/index.html
 *   2. A tiny loader appended to the always-loaded entry chunk
 *      (_next/static/chunks/1kh4iistgevf_.js), so the deployed
 *      Workers Assets site also loads this file on every page.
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
    // Block any future play (capture phase, before the player handles it)
    document.addEventListener('play', function (event) {
      var t = event.target;
      if (t && t.pause) { try { t.pause(); } catch (e) {} }
    }, true);
    // Block programmatic play() calls (e.g. HLS/player code)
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
    '#doomplay-update-modal{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.82);backdrop-filter:blur(6px);font-family:Tahoma,Arial,sans-serif}',
    '#doomplay-update-modal .dpum-card{position:relative;max-width:460px;width:100%;background:#14141c;color:#fff;border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:32px 26px 26px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.6)}',
    '#doomplay-update-modal .dpum-title{margin:0 0 14px;font-size:26px;line-height:1.5;font-weight:800}',
    '#doomplay-update-modal .dpum-text{margin:0 0 10px;font-size:16px;line-height:1.9;color:#e8e8ef}',
    '#doomplay-update-modal .dpum-note{margin:0 0 22px;font-size:13px;line-height:1.8;color:#9a9aad}',
    '#doomplay-update-modal .dpum-btn{display:inline-block;background:#e50914;color:#fff;text-decoration:none;font-size:17px;font-weight:700;padding:13px 30px;border-radius:999px;transition:opacity .15s}',
    '#doomplay-update-modal .dpum-btn:hover{opacity:.85}',
    '#doomplay-update-modal .dpum-close{position:absolute;top:10px;left:12px;background:transparent;border:0;color:#9a9aad;font-size:22px;line-height:1;cursor:pointer;padding:6px 10px}',
    '#doomplay-update-modal .dpum-close:hover{color:#fff}'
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
        '<p class="dpum-text">برای دیدن بهترین کیفیت، حال حاضر دووم پلی رو آپدیت کنید.</p>' +
        '<p class="dpum-note">پخش آنلاین در نسخهٔ قبلی متوقف شده است.</p>' +
        '<a class="dpum-btn" href="' + UPDATE_URL + '" target="_blank" rel="noopener">آپدیت به نسخهٔ جدید</a>' +
      '</div>';
    document.body.appendChild(overlay);

    var closeBtn = overlay.querySelector('[data-close]');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        stopPlayback(); // playback stays stopped on the old version
      });
    }
    // A player may try to (re)start right after we open; stop it again.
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
