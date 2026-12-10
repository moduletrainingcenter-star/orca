/* ORCA logo intro sting: plays only during the opening logo splash. If the browser blocks autoplay, a tap during the splash starts it; after the splash it never plays. */
(function () {
  var pref = 'on'; try { pref = localStorage.getItem('orca_music') || 'on'; } catch (e) {}
  var seen = false; try { seen = sessionStorage.getItem('orca_sting') === '1'; } catch (e) {}
  if (pref === 'off' || seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var pre = document.getElementById('orca-preloader'); if (!pre) return;
  var a = new Audio('assets/intro-sting.mp3'); a.preload = 'auto'; a.volume = 0.75;
  var started = false, over = false, hint = null, evs = ['pointerdown', 'keydown', 'touchstart', 'click'];
  function mark() { try { sessionStorage.setItem('orca_sting', '1'); } catch (e) {} }
  function disarm() { evs.forEach(function (n) { removeEventListener(n, onGesture, true); }); if (hint) { hint.remove(); hint = null; } }
  function start() {
    if (started || over) return; started = true;
    var p = a.play();
    if (p && p.then) p.then(function () { mark(); disarm(); }).catch(function () { started = false; showHint(); });
  }
  function onGesture() { start(); }
  function showHint() {
    if (hint || over || started) return;
    var ar = document.documentElement.dir === 'rtl';
    hint = document.createElement('div'); hint.textContent = ar ? 'المس الشاشة لتشغيل الصوت' : 'Tap for sound';
    hint.style.cssText = 'position:absolute;left:0;right:0;bottom:7%;text-align:center;font:500 11px system-ui,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:rgba(223,196,141,.6);animation:lgReveal 1.2s ease 1.2s both;pointer-events:none';
    pre.appendChild(hint);
  }
  evs.forEach(function (n) { addEventListener(n, onGesture, true); });
  start();
  // the sting belongs to the splash only
  setTimeout(function () { over = true; disarm(); }, 3700);
  setTimeout(function () { if (!a.paused) { var v = a.volume, k = setInterval(function () { v -= 0.08; if (v <= 0) { clearInterval(k); a.pause(); } else a.volume = v; }, 60); } }, 4400);
})();
