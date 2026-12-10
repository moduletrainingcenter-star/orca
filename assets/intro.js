/* ORCA opening: a quiet "Enter" screen, then the logo reveal with its intro sound (a tap guarantees the browser allows audio). */
(function () {
  var pref = 'on'; try { pref = localStorage.getItem('orca_music') || 'on'; } catch (e) {}
  var seen = false; try { seen = sessionStorage.getItem('orca_sting') === '1'; } catch (e) {}
  var pre = document.getElementById('orca-preloader');
  if (!pre || seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function audioCfg() { return (window.ORCA_CFG && window.ORCA_CFG.audio) || {}; }
  if (audioCfg().intro === false) return;
  var a = new Audio('assets/intro-sting.mp3'); a.preload = 'auto'; a.volume = 0.75;
  var useEnter = audioCfg().enterScreen !== false, done = false, btn = null, resolve = null;
  function mark() { try { sessionStorage.setItem('orca_sting', '1'); } catch (e) {} }
  function release() { if (done) return; done = true; pre.classList.remove('pre-wait'); if (btn) { btn.classList.add('out'); var b = btn; setTimeout(function () { b.remove(); }, 600); } if (resolve) resolve(); }
  if (!useEnter) {
    if (pref !== 'off') { var p = a.play(); if (p && p.then) p.then(mark).catch(function () {}); }
    return;
  }
  pre.classList.add('pre-wait');
  window.__orcaEnter = new Promise(function (res) { resolve = res; });
  var ar = document.documentElement.dir === 'rtl';
  btn = document.createElement('button'); btn.type = 'button'; btn.className = 'orca-enter';
  btn.innerHTML = '<img src="assets/orca-mark.png" alt="" aria-hidden="true"><span class="en">ENTER</span><span class="ar">ادخل</span>';
  btn.setAttribute('aria-label', 'Enter ORCA · ادخل');
  btn.addEventListener('click', function () {
    if (pref !== 'off') { var p = a.play(); if (p && p.then) p.then(mark).catch(function () {}); }
    release();
  });
  pre.appendChild(btn); setTimeout(function () { try { btn.focus({ preventScroll: true }); } catch (e) {} }, 50);
  // if the admin turns the intro off while the screen is waiting, let the visitor straight in
  document.addEventListener('orca:cfg', function () { var c = audioCfg(); if (c.intro === false || c.enterScreen === false) release(); });
})();
