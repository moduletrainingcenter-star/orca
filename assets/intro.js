/* ORCA logo intro sting: tries to play with the splash; if the browser blocks autoplay, plays on the visitor's first touch/click/key. */
(function () {
  var pref = 'on'; try { pref = localStorage.getItem('orca_music') || 'on'; } catch (e) {}
  var seen = false; try { seen = sessionStorage.getItem('orca_sting') === '1'; } catch (e) {}
  if (pref === 'off' || seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var a = new Audio('assets/intro-sting.mp3'); a.preload = 'auto'; a.volume = 0.75;
  var started = false, t0 = Date.now(), evs = ['pointerdown', 'keydown', 'touchstart', 'wheel', 'click'];
  function mark() { try { sessionStorage.setItem('orca_sting', '1'); } catch (e) {} }
  function disarm() { evs.forEach(function (n) { removeEventListener(n, onGesture, true); }); }
  function replayLogo() {
    ['gate-emblem', 'hero-emblem-frame'].forEach(function (id) { var e = document.getElementById(id); if (e && e.classList.contains('lg-anim')) { e.classList.remove('lg-anim'); void e.offsetWidth; e.classList.add('lg-anim'); } });
  }
  function start(late) {
    if (started) return; started = true;
    var p = a.play();
    if (p && p.then) p.then(function () { mark(); disarm(); if (late) replayLogo(); }).catch(function () { started = false; });
  }
  function onGesture() { start(Date.now() - t0 > 1500); }
  evs.forEach(function (n) { addEventListener(n, onGesture, true); });
  start(false);
})();
