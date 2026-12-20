/* ORCA sealed invitation: a one-time personal envelope opened by the guest.
   Drawn in HTML/CSS, sound synthesised with WebAudio. Shown after a valid invitation. */
(function () {
  var SEEN = 'orca_env_seen', RM = matchMedia('(prefers-reduced-motion: reduce)').matches, ov = null, ac = null;
  function ar() { try { return currentLang === 'ar'; } catch (e) { return false; } }
  function T(en, a) { return ar() ? a : en; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function soundOk() { try { if (localStorage.getItem('orca_music') === 'off') return false; if (window.ORCA_CFG && ORCA_CFG.audio && ORCA_CFG.audio.intro === false) return false; } catch (e) {} return true; }
  function ctx() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
  function noise(dur, f0, f1, vol, type) {
    var c = ctx(); if (!c || !soundOk()) return;
    var n = c.sampleRate * dur | 0, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0), i;
    for (i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 1.6);
    var s = c.createBufferSource(); s.buffer = b;
    var f = c.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.setValueAtTime(f0, c.currentTime); f.frequency.exponentialRampToValueAtTime(f1, c.currentTime + dur); f.Q.value = .9;
    var g = c.createGain(); g.gain.value = vol; s.connect(f); f.connect(g); g.connect(c.destination); s.start();
  }
  function tone(freq, dur, vol, delay) {
    var c = ctx(); if (!c || !soundOk()) return;
    var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + (delay || 0);
    o.type = 'sine'; o.frequency.value = freq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + .05);
  }
  function label() { try { return window.orcaInviteLabel ? window.orcaInviteLabel() : ''; } catch (e) { return ''; } }
  function seen() { try { return localStorage.getItem(SEEN) === label() && !!label(); } catch (e) { return false; } }

  function build() {
    var name = label(), rtl = ar();
    var d = document.createElement('div'); d.id = 'orca-env'; d.className = 'env'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', T('Your private invitation', 'دعوتك الخاصة')); d.dir = rtl ? 'rtl' : 'ltr';
    d.innerHTML =
      '<div class="env-bg"></div>' +
      '<button type="button" class="env-skip" data-e="skip">' + T('Skip', 'تخطّي') + '</button>' +
      '<div class="env-stage">' +
        '<div class="env-pre">' + T('A private invitation, prepared for', 'دعوة خاصة، أُعدّت لـ') + '</div>' +
        '<div class="env-name">' + esc(name || T('our guest', 'ضيفنا')) + '</div>' +
        '<div class="env-wrap" id="envWrap">' +
          '<div class="env-back"></div>' +
          '<div class="env-letter" id="envLetter"><div class="env-lt"><img src="assets/orca-mark.png" alt="" class="env-mark"><p class="env-to">' + T('Dear ', 'أهلًا بك، ') + '<em>' + esc(name || T('guest', 'ضيفنا')) + '</em>' + (rtl ? '،' : ',') + '</p>' +
            '<p class="env-p">' + T('This invitation was prepared for you alone.', 'أُعدّت هذه الدعوة لك وحدك.') + '</p>' +
            '<p class="env-p">' + T('Behind it is not a website but a private journey. We begin by understanding how you live. Only then do we speak about walls, light and materials, and when the time is right, we meet.', 'خلفها ليس موقعًا إلكترونيًا بل رحلة خاصة. نبدأ بفهم كيف تعيش، وبعدها فقط نتحدث عن الجدران والضوء والخامات، وحين يحين الوقت نلتقي.') + '</p>' +
            '<p class="env-p">' + T('All the time is yours.', 'الوقت كله لك.') + '</p>' +
            '<svg class="env-sig" viewBox="0 0 220 56" aria-hidden="true"><path d="M6 40 C 30 6, 44 52, 62 24 S 92 8, 100 34 S 128 44, 140 18 C 148 4, 160 36, 176 28 S 200 14, 214 30" /></svg>' +
            '<p class="env-sg">' + T('ORCA Design &amp; Build', 'أوركا للتصميم والتنفيذ') + '</p>' +
            '<button type="button" class="env-go" data-e="go">' + T('Enter', 'ادخل') + '</button></div></div>' +
          '<div class="env-flap" id="envFlap"></div>' +
          '<div class="env-front"></div>' +
          '<button type="button" class="env-seal" id="envSeal" data-e="open" aria-label="' + T('Break the seal', 'اكسر الختم') + '"><span class="s1"></span><span class="s2"></span><img src="assets/orca-mark.png" alt=""></button>' +
        '</div>' +
        '<div class="env-hint" id="envHint">' + T('Touch the seal to open', 'المس الختم لتفتح الدعوة') + '</div>' +
      '</div>';
    return d;
  }
  function open() {
    if (!ov || ov.classList.contains('opened')) return;
    ov.classList.add('opened');
    var h = document.getElementById('envHint'); if (h) h.style.opacity = 0;
    noise(.22, 3200, 900, .5, 'highpass'); tone(196, .5, .05, 0);
    var delay = RM ? 0 : 650;
    setTimeout(function () { ov.classList.add('flap'); noise(.5, 700, 2400, .14); }, RM ? 0 : 450);
    setTimeout(function () { ov.classList.add('out'); noise(.7, 1800, 500, .1); tone(523, 1.6, .035, .1); tone(784, 1.9, .028, .22); }, delay + 700);
    setTimeout(function () { ov.classList.add('read'); }, delay + (RM ? 0 : 1900));
    setTimeout(function () { var g = ov.querySelector('.env-go'); if (g) g.focus({ preventScroll: true }); }, delay + (RM ? 50 : 3200));
  }
  function close() {
    if (!ov) return;
    try { localStorage.setItem(SEEN, label()); } catch (e) {}
    ov.classList.add('bye'); var o = ov; ov = null; document.documentElement.classList.remove('env-lock');
    setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 900);
  }
  function show(force) {
    if (ov || !label()) return;
    if (!force && seen()) return;
    ov = build(); document.body.appendChild(ov); document.documentElement.classList.add('env-lock');
    ov.addEventListener('click', function (e) { var t = e.target.closest('[data-e]'); if (!t) return; var a = t.getAttribute('data-e'); if (a === 'open') open(); else close(); });
    ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    var seal = document.getElementById('envSeal'); if (seal) setTimeout(function () { seal.focus({ preventScroll: true }); }, 400);
    requestAnimationFrame(function () { ov && ov.classList.add('in'); });
  }
  var forced = /[?&]envelope=1/.test(location.search);
  window.addEventListener('orca:entered', function () { setTimeout(function () { show(forced); }, 450); });
  window.orcaEnvelope = function () { show(true); };
})();
