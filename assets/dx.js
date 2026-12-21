/* ORCA Private Discovery — client-facing flow */
(function () {
  var DB = { url: 'https://kcrcjiytnjwilrcubkuh.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtjcmNqaXl0bmp3aWxyY3Via3VoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMjgwOTcsImV4cCI6MjExMTYwNDA5N30.FIkxGj67ei3S4jdwi_M02TxuD5OudFOJi5aVU7IPr7s' };
  var KEY = 'orca_dx_v1', D = window.DX, el = null, S = { step: 0, a: {}, c: {}, sent: false, mode: 'express' }, busy = false;
  function SC() { return S.mode === 'deep' ? D.SCREENS : D.SCREENS_X; }
  function NN() { return SC().length; }

  var music = { a: null, want: true, vol: 0.2, fade: null };
  try { music.want = localStorage.getItem('orca_music') !== 'off'; } catch (e) {}
  function musicInit() {
    if (music.a) return;
    var a = new Audio('assets/calm-lounge.mp3'); a.loop = true; a.preload = 'auto'; a.volume = 0; music.a = a;
    document.addEventListener('visibilitychange', function () { if (document.hidden) a.pause(); else if (el && el.classList.contains('open') && music.want) musicPlay(); });
  }
  function musicFade(to, ms, done) {
    var a = music.a; if (!a) return; clearInterval(music.fade); var from = a.volume, t0 = Date.now();
    music.fade = setInterval(function () { var k = Math.min(1, (Date.now() - t0) / ms); a.volume = Math.max(0, Math.min(1, from + (to - from) * k)); if (k >= 1) { clearInterval(music.fade); if (done) done(); } }, 50);
  }
  function musicOff() { var c = window.ORCA_CFG && window.ORCA_CFG.audio; return !!(c && c.music === false); }
  function musicPlay() { if (musicOff()) return; musicInit(); if (!music.want) return; var pr = music.a.play(); if (pr && pr.then) pr.then(function () { musicFade(music.vol, 3500); }).catch(function () {}); }
  function musicStop() { if (!music.a) return; musicFade(0, 1200, function () { music.a.pause(); }); }
  function musicToggle() { music.want = !music.want; try { localStorage.setItem('orca_music', music.want ? 'on' : 'off'); } catch (e) {} if (music.want) musicPlay(); else musicStop(); musicBtn(); }
  function musicBtn() { var b = el && el.querySelector('#dxMusic'); if (!b) return; b.style.display = musicOff() ? 'none' : ''; b.setAttribute('aria-pressed', music.want); b.setAttribute('aria-label', music.want ? T('Mute music', 'إيقاف الموسيقى') : T('Play music', 'تشغيل الموسيقى')); b.innerHTML = music.want ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>' : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>'; }

  function lang() { try { return (typeof currentLang !== 'undefined' && currentLang === 'ar') ? 'ar' : 'en'; } catch (e) { return 'en'; } }
  function T(en, ar) { return lang() === 'ar' ? ar : en; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ step: S.step, a: S.a, c: S.c, sent: S.sent, mode: S.mode })); } catch (e) {} }
  function load() { try { var r = JSON.parse(localStorage.getItem(KEY) || 'null'); if (r) { S.step = r.step || 0; S.a = r.a || {}; S.c = r.c || {}; S.sent = !!r.sent; S.mode = r.mode || (((r.step || 0) > 0 || r.sent) ? 'deep' : 'express'); } } catch (e) {} }
  function answered() { return Object.keys(S.a).filter(function (k) { var v = S.a[k]; return v && (!Array.isArray(v) || v.length); }).length; }

  function build() {
    if (el) return;
    el = document.createElement('div'); el.className = 'dx'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'ORCA Private Discovery');
    el.innerHTML = '<div class="dx-top"><div class="dx-brand"><img src="assets/orca-mark.png" alt="ORCA"></div><button type="button" class="dx-music" id="dxMusic"></button><div class="dx-prog"><small id="dxPl"></small><div class="dx-bar"><i id="dxPb"></i></div></div><button type="button" class="dx-x" id="dxClose"></button></div><div class="dx-main" id="dxMain"><div class="dx-wrap" id="dxBody"></div></div><div class="dx-foot" id="dxFoot"></div>';
    document.body.appendChild(el);
    el.addEventListener('click', onClick);
    el.querySelector('#dxMusic').addEventListener('click', musicToggle);
    el.addEventListener('input', onInput);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el.classList.contains('open')) close(); });
  }

  function open() {
    build(); load();
    if (S.sent) { S.step = NN() + 1; }
    el.classList.add('open'); document.body.style.overflow = 'hidden'; render(); musicBtn(); musicPlay();
  }
  function close() { save(); el.classList.remove('open'); document.body.style.overflow = ''; musicStop(); }

  function qHtml(id) {
    var q = D.Q[id], l = lang(), v = S.a[id], t = D.pick(l, q), out = '<div class="dx-q" data-q="' + id + '">';
    var sub = q.max && q.type !== 'scale' ? '<div class="sub">' + T('Choose up to ' + q.max, 'اختر حتى ' + q.max) + '</div>' : (q.optional ? '<div class="sub">' + T('Optional — skip if you prefer to discuss in person', 'اختياري — يمكنك تخطيه وفتحه في اللقاء') + '</div>' : '');
    out += '<span class="ql" id="ql-' + id + '">' + esc(t) + '</span>' + sub;
    if (q.type === 'single' || q.type === 'multi') {
      var art = window.DXART && window.DXART[id];
      out += '<div class="' + (art ? 'dx-cards' : (q.opts.length > 7 || q.type === 'multi' && q.opts.every(function (o) { return o.en.length < 18; }) ? 'dx-chips' : 'dx-opts')) + '" role="group" aria-labelledby="ql-' + id + '">';
      q.opts.forEach(function (o, oi) {
        var on = q.type === 'multi' ? (v || []).indexOf(o.v) > -1 : v === o.v;
        out += '<button type="button" class="dx-opt' + (art ? ' dx-card' : '') + '" data-pick="' + id + '" data-v="' + o.v + '" aria-pressed="' + on + '">' + (art && art[oi] ? '<span class="art">' + art[oi] + '</span><b>' + esc(D.pick(l, o)) + '</b>' : esc(D.pick(l, o))) + '</button>';
      });
      out += '</div>';
    } else if (q.type === 'pair') {
      out += '<div class="dx-pair" role="group" aria-labelledby="ql-' + id + '">';
      q.opts.forEach(function (o) { out += '<button type="button" class="dx-opt" data-pick="' + id + '" data-v="' + o.v + '" aria-pressed="' + (v === o.v) + '" style="--bg:' + o.bg + '"><b>' + esc(D.pick(l, o)) + '</b></button>'; });
      out += '</div>';
    } else if (q.type === 'swatch') {
      out += '<div class="dx-sw" role="group" aria-labelledby="ql-' + id + '">';
      D.ATMOS.forEach(function (a) {
        var on = (Array.isArray(v) ? v : (v ? [v] : [])).indexOf(a.v) > -1;
        out += '<button type="button" class="dx-opt" data-pick="' + id + '" data-v="' + a.v + '" aria-pressed="' + on + '"><div class="strip">' + a.pal.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</div><div class="meta"><b>' + esc(D.pick(l, a)) + '</b><span>' + esc((l === 'ar' ? a.moodAr : a.mood).join(' · ')) + '</span></div></button>';
      });
      out += '</div>';
    } else if (q.type === 'scale' && q.likert && S.mode !== 'deep' && window.DXICON && DXICON.item(id)) {
      out = '<div class="dx-q dx-mood" data-q="' + id + '"><div class="dx-mi">' + DXICON.item(id) + '</div><div class="dx-mt"><span class="ql" id="ql-' + id + '">' + esc(t) + '</span><div class="dx-orbs" role="radiogroup" aria-labelledby="ql-' + id + '">';
      [[1, 'Not me', 'لا يشبهني'], [4, 'Sometimes', 'أحيانًا'], [7, 'Very me', 'يشبهني تمامًا']].forEach(function (x) { out += '<button type="button" class="dx-orb" data-scale="' + id + '" data-v="' + x[0] + '" aria-pressed="' + (+v === x[0]) + '"><i></i>' + T(x[1], x[2]) + '</button>'; });
      out += '</div></div>';
      return out + '</div>';
    } else if (q.type === 'scale' && q.likert && S.mode !== 'deep') {
      out += '<div class="dx-lk" role="radiogroup" aria-labelledby="ql-' + id + '">';
      [[1, 'Not me', 'لا يشبهني'], [4, 'Sometimes', 'أحيانًا'], [7, 'Very me', 'يشبهني تمامًا']].forEach(function (x) { out += '<button type="button" class="dx-opt" data-scale="' + id + '" data-v="' + x[0] + '" aria-pressed="' + (+v === x[0]) + '">' + esc(l === 'ar' ? x[2] : x[1]) + '</button>'; });
      out += '</div>';
    } else if (q.type === 'scale') {
      out += '<div class="dx-scale"><div class="ends"><span>' + esc(D.pick(l, q.left)) + '</span><span>' + esc(D.pick(l, q.right)) + '</span></div><div class="pts" role="radiogroup" aria-labelledby="ql-' + id + '">';
      for (var i = 1; i <= 7; i++) out += '<button type="button" data-scale="' + id + '" data-v="' + i + '" aria-pressed="' + (+v === i) + '" aria-label="' + i + '">' + i + '</button>';
      out += '</div></div>';
    } else if (q.type === 'text') {
      out += '<textarea data-text="' + id + '" maxlength="600" aria-labelledby="ql-' + id + '">' + esc(v || '') + '</textarea>';
    } else if (q.type === 'line') {
      out += '<input type="text" data-text="' + id + '" maxlength="120" aria-labelledby="ql-' + id + '" value="' + esc(v || '') + '">';
    }
    if (q.type === 'single' || q.type === 'multi' || q.type === 'pair' || q.type === 'swatch') {
      var ov = S.a[id + '__other'] || '';
      out += '<div class="dx-other' + (ov ? ' open' : '') + '"><button type="button" class="dx-oth-b" data-other="' + id + '" aria-expanded="' + (!!ov) + '">+ ' + T('Add your own answer', 'أضف إجابتك الخاصة') + '</button><input type="text" data-text="' + id + '__other" maxlength="200" placeholder="' + T('Write it in your own words…', 'اكتبها بكلماتك…') + '" aria-label="' + T('Your own answer', 'إجابتك الخاصة') + '" value="' + esc(ov) + '"></div>';
    }
    return out + '</div>';
  }

  function contactHtml() {
    var c = S.c, l = lang();
    var pick = function (key, arr) { return '<div class="dx-opts">' + arr.map(function (o) { return '<button type="button" class="dx-opt" data-c="' + key + '" data-v="' + o[0] + '" aria-pressed="' + (c[key] === o[0]) + '">' + esc(l === 'ar' ? o[2] : o[1]) + '</button>'; }).join('') + '</div>'; };
    return '<div class="dx-grid2"><div><label class="ql" style="font-size:14px">' + T('Full name *', 'الاسم الكامل *') + '</label><input type="text" data-cf="name" maxlength="120" autocomplete="name" value="' + esc(c.name || '') + '"></div>' +
      '<div><label class="ql" style="font-size:14px">' + T('Phone / WhatsApp *', 'الهاتف / واتساب *') + '</label><input type="tel" data-cf="phone" maxlength="40" autocomplete="tel" value="' + esc(c.phone || '') + '"></div></div>' +
      '<div style="margin-top:12px"><label class="ql" style="font-size:14px">' + T('Email (optional)', 'البريد الإلكتروني (اختياري)') + '</label><input type="email" data-cf="email" maxlength="160" autocomplete="email" value="' + esc(c.email || '') + '"></div>' +
      '<div class="dx-q"><span class="ql">' + T('How may we reach you?', 'كيف نتواصل معك؟') + '</span>' + pick('channel', [['whatsapp', 'WhatsApp', 'واتساب'], ['call', 'Phone call', 'مكالمة هاتفية'], ['email', 'Email', 'البريد الإلكتروني']]) + '</div>' +
      '<div class="dx-q"><span class="ql">' + T('Where would you like to meet?', 'أين تفضّل أن نلتقي؟') + '</span>' + pick('mformat', [['site', 'At the site', 'في موقع المشروع'], ['studio', 'At the ORCA studio', 'في استوديو أوركا'], ['office', 'At your office', 'في مكتبك'], ['video', 'Private video call', 'مكالمة فيديو خاصة']]) + '</div>' +
      '<div class="dx-q"><label class="ql">' + T('Preferred days and hours', 'الأيام والساعات المناسبة') + '</label><input type="text" data-cf="mwindow" maxlength="300" value="' + esc(c.mwindow || '') + '"></div>' +
      '<label class="dx-check"><input type="checkbox" data-cb="nda"' + (c.nda ? ' checked' : '') + '><span>' + T('I would like a confidentiality agreement (NDA) signed before we discuss my project.', 'أرغب في توقيع اتفاقية سرية (NDA) قبل مناقشة مشروعي.') + '</span></label>' +
      '<label class="dx-check"><input type="checkbox" data-cb="consent"' + (c.consent ? ' checked' : '') + '><span>' + T('I consent to ORCA storing these answers privately for the sole purpose of preparing my consultation. *', 'أوافق على حفظ ORCA لهذه الإجابات بسرية لغرض إعداد استشارتي فقط. *') + '</span></label>' +
      '<input type="text" class="dx-hp" data-cf="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<div class="dx-err" id="dxErr" role="alert"></div>';
  }

  /* The closing mood board: an impression of the guest, never a list of their choices. */
  function moodboardHtml(p, A, l) {
    var a = S.a, ps = p.psy || {}, tiles = [], n = 0;
    var ART = window.DXART || {};
    function art(id, v) { var q = D.Q[id], ix = q && q.opts ? q.opts.findIndex(function (o) { return o.v === v; }) : -1; return ix > -1 && ART[id] && ART[id][ix] ? ART[id][ix] : ''; }
    function add(cls, inner) { tiles.push('<div class="dx-mt2 ' + cls + '" style="--i:' + (n++) + '">' + inner + '</div>'); }
    var at = (Array.isArray(a.atmos) ? a.atmos : (a.atmos ? [a.atmos] : [])).map(function (v) { return D.ATMOS.filter(function (x) { return x.v === v; })[0]; }).filter(Boolean).slice(0, 3);
    at.forEach(function (x, k) {
      add('mt-atm' + (k === 0 ? ' mt-big' : ''), '<div class="mt-bands">' + x.pal.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</div><span class="mt-cap">' + esc(String(l === 'ar' ? x.moodAr : x.mood).replace(/\s*[,،]\s*/g, ' · ')) + '</span>');
    });
    ['scene'].forEach(function (id) { var s = art(id, a[id]); if (s) add('mt-art', '<span class="art">' + s + '</span>'); });
    var mats = Array.isArray(a.materials) ? a.materials.slice(0, 2) : (a.materials ? [a.materials] : []);
    mats.forEach(function (v) { var s = art('materials', v); if (s) add('mt-art', '<span class="art">' + s + '</span>'); });
    var h0 = art('hosting', a.hosting); if (h0) add('mt-art', '<span class="art">' + h0 + '</span>');
    var w = (Array.isArray(a.words) ? a.words : []).map(function (x) { return D.label('words', x, l); }).filter(Boolean);
    if (w.length) add('mt-words mt-wide', w.map(function (x, k) { return '<b style="--k:' + k + '">' + esc(x) + '</b>'; }).join(''));
    var cand = [['SOL', 'door'], ['RST', 'leaf'], ['E', 'people'], ['SEN', 'wave'], ['O', 'star'], ['C', 'check'], ['A', 'heart'], ['S', 'ripple']].map(function (c) { return { k: c[1], v: ps[c[0]] === undefined ? 0 : Math.abs(ps[c[0]] - 50) }; }).sort(function (x, y) { return y.v - x.v; }).slice(0, 2);
    if (window.DXICON) cand.forEach(function (c) { add('mt-ico', DXICON.big(c.k)); });
    var pt = D.portrait({ answers: a, profile: p }, l);
    pt.needs.slice(0, 3).forEach(function (t) { add('mt-quote', '<q>' + esc(t) + '</q>'); });
    add('mt-name mt-wide', '<span class="mt-eyebrow">' + T('You, as a home', 'أنت، كبيت') + '</span><h3>' + esc(D.pick(l, A)) + '</h3><p>' + esc(l === 'ar' ? A.d_ar : A.d_en) + '</p>');
    return '<p class="dx-ch">' + T('Your mood board', 'لوحة مزاجك') + '</p><p class="lead" style="margin-top:0">' + T('Not what you chose, but the feeling of a home that is yours.', 'ليس ما اخترته، بل إحساس البيت الذي يشبهك.') + '</p><div class="dx-mood-board">' + tiles.join('') + '</div>';
  }

  function resultHtml() {
    var l = lang(), p = D.compute(S.a), A = D.ARCH[p.archetype], b = D.brief({ answers: S.a, profile: p, nda_first: S.c.nda }, l);
    var first = String((S.c && S.c.name) || '').trim().split(/\s+/)[0] || '';
    var lt = D.letter ? D.letter({ answers: S.a, profile: p }, l, first) : [];
    var h = '<div class="dx-thanks"><svg class="dx-heart" viewBox="0 0 100 92" width="84" height="78" aria-hidden="true"><defs><linearGradient id="dxHg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7E7C4"/><stop offset=".5" stop-color="#D4B06A"/><stop offset="1" stop-color="#8F6E34"/></linearGradient></defs><path class="h-fill" d="M50 86C22 62 7 45 7 29 7 17 16 8 28 8c9 0 17 5 22 13 5-8 13-13 22-13 12 0 21 9 21 21 0 16-15 33-43 57z" fill="url(#dxHg)"/><path class="h-line" pathLength="1" d="M50 86C22 62 7 45 7 29 7 17 16 8 28 8c9 0 17 5 22 13 5-8 13-13 22-13 12 0 21 9 21 21 0 16-15 33-43 57z" fill="none" stroke="url(#dxHg)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path class="h-line h-in" pathLength="1" d="M50 74C30 56 19 44 19 31c0-8 6-15 15-15 7 0 12 4 16 10 4-6 9-10 16-10 9 0 15 7 15 15 0 13-11 25-31 43z" fill="none" stroke="#F3DFB0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="dx-orn"></span><p class="dx-ch">' + T('A note from ORCA', 'رسالة من ORCA') + '</p><h1>' + (first ? T('Thank you, ' + esc(first) + '.', 'شكرًا لك يا ' + esc(first) + '.') : T('Thank you.', 'شكرًا لك.')) + '</h1>' +
      (lt.length >= 4 ? '<span class="dx-lrule"></span><div class="dx-letter">' + lt.map(function (x, i) { return '<p' + (i === 0 ? ' class="dx-lfirst"' : '') + ' style="animation-delay:' + (.5 + i * .55).toFixed(2) + 's">' + esc(x) + '</p>'; }).join('') + '</div>' : '<p>' + T('You have just given us something rare: your time and your honesty. There were no right answers here, and what you shared tells us more about how you wish to live than any brochure could.', 'لقد منحتنا شيئًا نادرًا: وقتك وصدقك. لم تكن هناك إجابات صحيحة، وما شاركتنا به يخبرنا عن الطريقة التي تتمنى أن تعيش بها أكثر مما يخبرنا به أي كتيّب.') + '</p>') +
      '<p>' + T('A senior principal will read your answers personally, and we will meet you with your own story in hand. Until then, take a slow breath. The most beautiful homes begin exactly like this: with a quiet conversation.', 'سيقرأ إجاباتك مسؤول أول بنفسه، وسنلقاك ومعنا قصتك أنت. وإلى ذلك الحين، خذ نفَسًا هادئًا؛ فأجمل البيوت تبدأ هكذا تمامًا: بحوار هادئ.') + '</p>' +
      '<p class="dx-sign">' + T('With warm regards,<br>ORCA Design &amp; Build', 'مع خالص مودّتنا،<br>ORCA للتصميم والتنفيذ') + '</p></div>' +
      '';
    h += moodboardHtml(p, A, l);
    h += '<div class="dx-pillars"><div><b>' + T('1 · Private review', '١ · مراجعة خاصة') + '</b>' + T('A senior principal reads your answers personally.', 'يقرأ إجاباتك مسؤول أول بنفسه.') + '</div><div><b>' + T('2 · Your first meeting', '٢ · لقاؤك الأول') + '</b>' + T('We prepare the conversation around you — not a generic presentation.', 'نُعدّ الحوار حولك أنت، لا عرضًا عامًّا.') + '</div><div><b>' + T('3 · Your mood board', '٣ · لوحة إلهامك') + '</b>' + T('Built from your own choices, validated with you before any drawing.', 'تُبنى من اختياراتك وتُعتمد معك قبل أي رسم.') + '</div></div>';
    var C = window.ORCA_CONTACT || {};
    h += '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px">' + (C.whatsapp ? '<a class="dx-btn" style="text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/' + String(C.whatsapp).replace(/\D/g, '') + '">WhatsApp</a>' : '') + '</div>';
    h += '<p class="dx-note" style="text-align:start">' + T('Your answers are stored privately and are visible only to ORCA’s principals.', 'إجاباتك محفوظة بسرية ولا يراها إلا مسؤولو ORCA.') + '</p>';
    return h;
  }

  function render() {
    if (!el) return; var l = lang(), body = el.querySelector('#dxBody'), foot = el.querySelector('#dxFoot');
    el.setAttribute('dir', document.documentElement.dir || 'ltr');
    el.querySelector('#dxClose').textContent = T('Save & close', 'حفظ وإغلاق'); musicBtn();
    var pct = S.step === 0 ? 0 : Math.round(Math.min(S.step, NN()) / NN() * 100); if (S.step > NN()) pct = 100;
    el.querySelector('#dxPb').style.width = pct + '%';
    var sc = SC()[S.step - 1];
    el.querySelector('#dxPl').textContent = S.step === 0 ? T('Private Discovery', 'الاستكشاف الخاص') : (S.step > NN() ? T('Complete', 'اكتمل') : (S.mode === 'deep' ? D.pick(l, D.CHAPTERS[sc.ch]) + ' · ' + S.step + '/' + NN() : (function () { var m = Math.max(1, Math.ceil((NN() - S.step + 1) * .3)); return S.step === NN() ? T('Last step', 'الخطوة الأخيرة') : T('Step ' + S.step + ' of ' + NN() + ' · about ' + m + ' min left', 'الخطوة ' + S.step + ' من ' + NN() + ' · باقي نحو ' + m + ' د'); })()));
    var h = '', f = '', arrow = '<span class="dx-arrow">→</span>';
    if (S.step === 0) {
      var resume = answered() > 0;
      h = '<p class="dx-ch">' + T('By invitation of your curiosity', 'دعوة خاصة لفضولك') + '</p><h1>' + T('A conversation, <span class="gold">before any drawing.</span>', 'حوار قبل <span class="gold">أي رسم.</span>') + '</h1><p class="lead">' + T('Great homes are not designed from a brief — they are composed from a person. A few thoughtful questions help us understand how you live, what you feel, and what you could never compromise on. Choose the pace that suits you.', 'البيوت العظيمة لا تُصمَّم من برنامج جاف، بل تُصاغ من إنسان. بضعة أسئلة متأنية تساعدنا على فهم كيف تعيش، وما الذي تشعر به، وما لا يمكنك التنازل عنه. اختر الإيقاع الذي يناسبك.') + '</p>' +
        '<div class="dx-pillars"><div><b>' + T('Private', 'سري') + '</b>' + T('Seen only by ORCA’s principals.', 'لا يراه إلا مسؤولو ORCA.') + '</div><div><b>' + T('Unhurried', 'بلا استعجال') + '</b>' + T('Saved as you go — return any time.', 'يُحفظ تلقائيًّا — عُد متى شئت.') + '</div><div><b>' + T('Yours to skip', 'لك حرية التخطي') + '</b>' + T('Every personal question is optional.', 'كل سؤال شخصي اختياري.') + '</div></div><p class="dx-note" style="text-align:start;margin-top:14px">' + T('A soft, refined lounge track accompanies the questions. You can mute it any time from the top bar.', 'تصاحب الأسئلة موسيقى لاونج هادئة وراقية. يمكنك إيقافها في أي وقت من الشريط العلوي.') + '</p>';
      if (resume) f = '<button type="button" class="dx-btn" data-act="restart">' + T('Start over', 'ابدأ من جديد') + '</button><button type="button" class="dx-btn pri" data-act="next">' + T('Continue where I left off', 'أكمل من حيث توقفت') + ' ' + arrow + '</button>';
      else f = '<button type="button" class="dx-btn" data-act="start-deep">' + T('In-depth · about 12 min', 'معمّق · نحو 12 دقيقة') + '</button><button type="button" class="dx-btn pri" data-act="start-express">' + T('Express · about 2 min', 'سريع · نحو دقيقتين') + ' ' + arrow + '</button>';
    } else if (S.step <= NN()) {
      h = '<p class="dx-ch">' + (S.mode === 'deep' ? T('Chapter ', 'الفصل ') + sc.ch + ' · ' + esc(D.pick(l, D.CHAPTERS[sc.ch])) : T('Step ', 'الخطوة ') + S.step + T(' of ', ' من ') + NN()) + '</p><h2>' + (window.DXICON ? '<span class="dx-hic">' + DXICON.screen(sc) + '</span>' : '') + esc(D.pick(l, sc.title)) + '</h2>' + (sc.note ? '<p class="dx-method">' + esc(D.pick(l, sc.note)) + '</p>' : '');
      h += sc.contact ? '<p class="lead">' + T('Tell us how to reach you. A senior principal will contact you personally to arrange a private first meeting.', 'أخبرنا كيف نصل إليك. سيتواصل معك مسؤول أول شخصيًّا لترتيب لقاء أول خاص.') + '</p>' + contactHtml() : sc.qs.map(qHtml).join('');
      f = '<button type="button" class="dx-btn" data-act="back">' + T('Back', 'السابق') + '</button><button type="button" class="dx-btn pri" id="dxNext" data-act="' + (sc.contact ? 'submit' : 'next') + '">' + (sc.contact ? T('Submit privately', 'إرسال بسرية') : T('Continue', 'متابعة')) + ' ' + arrow + '</button>';
    } else { h = resultHtml(); f = '<div style="display:flex;gap:10px;flex-wrap:wrap">' + (S.mode !== 'deep' ? '<button type="button" class="dx-btn" data-act="deeper">' + T('Add more depth (optional)', 'أضف المزيد من العمق (اختياري)') + '</button>' : '') + '<button type="button" class="dx-btn" data-act="edit">' + T('Review & edit my answers', 'مراجعة إجاباتي وتعديلها') + '</button><button type="button" class="dx-btn" data-act="restart">' + T('Start a new one', 'بدء استكشاف جديد') + '</button></div><button type="button" class="dx-btn pri" data-act="finish">' + T('Return to site', 'العودة إلى الموقع') + '</button>'; }
    body.innerHTML = h; foot.innerHTML = f; el.querySelector('#dxMain').scrollTop = 0; if (window.DXICON && DXICON.draw) DXICON.draw(body);
  }

  function onClick(e) {
    var t = e.target.closest('[data-pick],[data-scale],[data-act],[data-c],[data-other],#dxClose'); if (!t) return;
    if (t.id === 'dxClose') return close();
    if (t.dataset.other) { var bx = t.parentNode; bx.classList.toggle('open'); t.setAttribute('aria-expanded', bx.classList.contains('open')); var ip = bx.querySelector('input'); if (bx.classList.contains('open') && ip) ip.focus(); return; }
    if (t.dataset.pick) {
      var id = t.dataset.pick, q = D.Q[id], v = t.dataset.v;
      if (q.type === 'single' || q.type === 'pair' || (q.type === 'swatch' && q.max === 1)) S.a[id] = S.a[id] === v ? '' : v;
      else { var cur = Array.isArray(S.a[id]) ? S.a[id].slice() : (S.a[id] ? [S.a[id]] : []), ix = cur.indexOf(v); if (ix > -1) cur.splice(ix, 1); else if (!q.max || cur.length < q.max) cur.push(v); S.a[id] = cur; }
      if (id === 'atmos' && S.a.atmos_never && (S.a.atmos || []).indexOf(S.a.atmos_never) > -1) S.a.atmos_never = '';
      if (id === 'atmos_never' && S.a.atmos_never) S.a.atmos = (S.a.atmos || []).filter(function (x) { return x !== S.a.atmos_never; });
      save();
      ['atmos', 'atmos_never'].forEach(function (k) { var bx = el.querySelector('.dx-q[data-q="' + k + '"]'); if (bx && (id === 'atmos' || id === 'atmos_never')) refreshGroup(bx, k); });
      return refreshGroup(t.closest('.dx-q'), id);
    }
    if (t.dataset.scale) { S.a[t.dataset.scale] = String(S.a[t.dataset.scale]) === t.dataset.v ? '' : t.dataset.v; save(); return refreshGroup(t.closest('.dx-q'), t.dataset.scale); }
    if (t.dataset.c) { S.c[t.dataset.c] = S.c[t.dataset.c] === t.dataset.v ? '' : t.dataset.v; save(); var g = t.parentNode; [].forEach.call(g.children, function (b) { b.setAttribute('aria-pressed', b.dataset.v === S.c[t.dataset.c]); }); return; }
    var act = t.dataset.act;
    if (act === 'next') { S.step = Math.min(S.step + 1, NN()); save(); render(); }
    else if (act === 'back') { S.step = Math.max(S.step - 1, 0); save(); render(); }
    else if (act === 'start-express') { S.mode = 'express'; S.step = 1; save(); render(); }
    else if (act === 'start-deep') { S.mode = 'deep'; S.step = 1; save(); render(); }
    else if (act === 'deeper') { S.mode = 'deep'; S.sent = false; S.step = 1; save(); render(); }
    else if (act === 'restart') { S = { step: 1, a: {}, c: {}, sent: false, mode: S.mode }; save(); render(); }
    else if (act === 'edit') { S.sent = false; S.step = 1; save(); render(); }
    else if (act === 'submit') submit();
    else if (act === 'download') download();
    else if (act === 'finish') { close(); }
  }
  function refreshGroup(box, id) {
    var v = S.a[id], arr = Array.isArray(v) ? v : [v];
    [].forEach.call(box.querySelectorAll('[data-pick],[data-scale]'), function (b) { b.setAttribute('aria-pressed', arr.map(String).indexOf(String(b.dataset.v)) > -1); });
  }
  function onInput(e) {
    var t = e.target;
    if (t.dataset.text) { S.a[t.dataset.text] = t.value; save(); }
    else if (t.dataset.cf) { S.c[t.dataset.cf] = t.value; save(); }
    else if (t.dataset.cb) { S.c[t.dataset.cb] = t.checked; save(); }
  }

  function download() {
    var l = lang(), p = D.compute(S.a), lines = ['ORCA DESIGN & BUILD — ' + T('Private Profile', 'الملف الخاص'), '', D.pick(l, D.ARCH[p.archetype]), ''];
    SC().forEach(function (s) { s.qs.forEach(function (id) { var v = D.label(id, S.a[id], l); if (S.a[id + '__other']) v = (v ? v + ' · ' : '') + S.a[id + '__other']; if (v) lines.push(D.pick(l, D.Q[id]) + '\n  → ' + v + '\n'); }); });
    var blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ORCA-Private-Profile.txt'; document.body.appendChild(a); a.click(); a.remove();
  }

  function submit() {
    if (busy) return; var c = S.c, err = el.querySelector('#dxErr'), btn = el.querySelector('#dxNext');
    if (c.website) return;
    if (!(c.name || '').trim()) { err.textContent = T('Please share your name.', 'من فضلك اكتب اسمك.'); return; }
    if (!(c.phone || '').trim() && !(c.email || '').trim()) { err.textContent = T('Please provide a phone number or email.', 'من فضلك اكتب رقم هاتف أو بريدًا إلكترونيًّا.'); return; }
    if (!c.consent) { err.textContent = T('Please confirm your consent to continue.', 'من فضلك أكّد موافقتك للمتابعة.'); return; }
    busy = true; btn.disabled = true; err.textContent = T('Sending privately…', 'جارٍ الإرسال بسرية…');
    var clean = {}; Object.keys(S.a).forEach(function (k) { var v = S.a[k]; if (v && (!Array.isArray(v) || v.length)) clean[k] = v; }); clean._mode = S.mode;
    var row = { lang: lang(), name: c.name.trim(), phone: (c.phone || '').trim() || null, email: (c.email || '').trim() || null, channel: c.channel || null, meeting_format: c.mformat || null, meeting_window: (c.mwindow || '').trim() || null, nda_first: !!c.nda, consent: true, invite_label: (window.orcaInviteLabel && window.orcaInviteLabel()) || null, answers: Object.assign({}, clean, { _studies: (window.orcaStudyInterests && window.orcaStudyInterests()) || [] }), profile: D.compute(clean) };
    fetch(DB.url + '/rest/v1/orca_discovery', { method: 'POST', headers: { apikey: DB.key, Authorization: 'Bearer ' + DB.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(row) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); S.sent = true; S.step = NN() + 1; save(); busy = false; render(); try { window.dispatchEvent(new Event('orca:discovery')); } catch (e) {} })
      .catch(function () { busy = false; btn.disabled = false; err.innerHTML = esc(T('We could not send this just now. Your answers are saved on this device — please try again, or download them.', 'تعذّر الإرسال الآن. إجاباتك محفوظة على هذا الجهاز — حاول مجددًا أو حمّلها.')) + ' <a href="#" id="dxDl" style="color:#DFC48D">' + T('Download', 'تحميل') + '</a>'; var d = el.querySelector('#dxDl'); if (d) d.onclick = function (ev) { ev.preventDefault(); download(); }; });
  }


  function ctaInit() {
    var wiz = document.getElementById('consultation-wizard-form'); if (!wiz) return;
    var card = wiz.closest('.orca-card'); var host = card && card.parentNode; if (!host) return;
    var box = document.getElementById('dxCta');
    if (!box) { box = document.createElement('div'); box.id = 'dxCta'; box.className = 'dx-cta-card'; host.insertBefore(box, card); card.style.display = 'none'; card.id = card.id || 'dxQuick'; }
    var shown = card.style.display !== 'none';
    box.innerHTML = '<h3>' + T('Begin your Private Discovery', 'ابدأ استكشافك الخاص') + '</h3><p>' + T('Two minutes, or take your time. Thoughtful questions about how you live, what you feel and what you could never compromise on — so our first meeting begins with you, not with a brochure.', 'دقيقتان فقط، أو خذ وقتك كما تشاء. أسئلة متأنية عن كيف تعيش وما تشعر به وما لا تتنازل عنه، لنبدأ لقاءنا الأول بك أنت لا بكتيّب.') + '</p><button type="button" class="dx-btn pri" data-dx-open>' + T('Begin', 'ابدأ') + ' <span class="dx-arrow">→</span></button><div style="margin-top:16px"><a href="#" id="dxQuickT" style="color:#DFC48D;font-size:12px;text-decoration:underline">' + (shown ? T('Hide the quick inquiry', 'إخفاء الاستفسار السريع') : T('Prefer a short note? Quick inquiry', 'تفضّل رسالة قصيرة؟ استفسار سريع')) + '</a></div>';
    box.querySelector('#dxQuickT').onclick = function (e) { e.preventDefault(); card.style.display = card.style.display === 'none' ? '' : 'none'; ctaInit(); };
  }
  document.addEventListener('DOMContentLoaded', ctaInit); if (document.readyState !== 'loading') ctaInit();
  window.dxOpen = open;
  document.addEventListener('click', function (e) { var t = e.target.closest('[data-dx-open]'); if (t) { e.preventDefault(); if (typeof closeMobileMenu === 'function') try { closeMobileMenu(); } catch (x) {} open(); } });
  var tl = window.toggleLanguage; if (typeof tl === 'function') window.toggleLanguage = function () { var r = tl.apply(this, arguments); if (el && el.classList.contains('open')) render(); ctaInit(); return r; };
  if (location.hash === '#discovery') window.addEventListener('load', function () { open(); });
})();
