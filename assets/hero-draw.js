/* ORCA hero: a residence draws itself in gold lines, lights up, then dissolves into the photograph. */
(function () {
  var layer = document.getElementById('hero-parallax-layer');
  if (!layer) return;
  var img = layer.querySelector('img');
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (RM || !img) return;
  var NS = 'http://www.w3.org/2000/svg';
  var P = function (d, t, dur, cls) { return '<path d="' + d + '" pathLength="1" class="hd ' + (cls || '') + '" style="--t:' + t + 's;--d:' + (dur || 1.2) + 's"/>'; };
  var ver = function (x0, x1, step, y0, y1) { var s = ''; for (var x = x0; x <= x1; x += step) s += 'M' + x + ' ' + y0 + 'V' + y1; return s; };
  var svg =
    '<defs><linearGradient id="hdG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7E7C4" stop-opacity=".34"/><stop offset="1" stop-color="#C8A664" stop-opacity=".08"/></linearGradient></defs>' +
    '<g class="hd-fills"><rect x="560" y="372" width="760" height="136" fill="url(#hdG)"/><rect x="400" y="540" width="480" height="160" fill="url(#hdG)"/><rect x="900" y="598" width="80" height="102" fill="url(#hdG)"/></g>' +
    '<g class="hd-lines" fill="none" stroke="#DFC48D" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    P('M0 700H1600', 0, 1.6) + P('M0 716H1600M120 732H1480', .3, 1.8, 'dim') +
    P('M360 700V520H1180V700', .5, 1.6) +
    P('M520 520V360H1360V520', 1, 1.6) +
    P('M500 344H1380M500 360H1380M500 344V360M1380 344V360', 1.4, 1.4) +
    P('M330 520H1210M330 506H1210M330 506V520M1210 506V520', 1.6, 1.3) +
    P(ver(560, 1320, 95, 372, 508) + 'M560 440H1320M560 372H1320M560 508H1320', 2, 1.8) +
    P(ver(400, 880, 120, 540, 700) + 'M400 540H880M400 620H880', 2.3, 1.7) +
    P(ver(1010, 1170, 16, 534, 700), 2.6, 1.5, 'dim') +
    P('M900 700V598H980V700M980 650H972', 2.9, 1.1) +
    P('M860 700H1020M872 708H1008M884 716H996', 3, 1.2, 'dim') +
    P('M240 700V612M240 640C214 632 196 618 188 596M240 660C268 650 284 636 292 614', 2.4, 1.6) +
    P('M240 612C150 600 138 498 198 470C188 402 292 392 312 452C384 472 372 582 240 612Z', 2.7, 2) +
    P('M200 520C220 540 250 540 270 520M214 566C236 580 262 578 282 560M230 480C246 490 266 488 280 478', 3.3, 1.4, 'dim') +
    P('M1250 716H1560M1280 732H1530M1310 748H1500M1350 764H1470', 3.1, 1.6, 'dim') +
    P('M1500 160a42 42 0 1 1-84 0 42 42 0 0 1 84 0Z', 3.2, 1.5) + P('M1330 110v10M1325 115h10M1600 80v8M1596 84h8M1250 190v8M1246 194h8', 3.6, 1, 'dim') +
    P('M360 786H1180M360 778V794M1180 778V794M1420 344V700M1412 344H1428M1412 700H1428', 3.4, 1.8, 'dim') +
    P('M160 130a30 30 0 1 1-60 0 30 30 0 0 1 60 0ZM130 90V170M130 90l-8 14M130 90l8 14', 3.5, 1.5, 'dim') +
    '</g>' +
    '<g class="hd-txt" fill="#DFC48D" font-family="Plus Jakarta Sans,sans-serif" font-size="13" letter-spacing="3"><text x="720" y="814">24.0 M</text><text x="1432" y="528" transform="rotate(-90 1432 528)">9.8 M</text><text x="1180" y="840">ORCA · RESIDENCE 01 · 1:100</text><text x="122" y="188">N</text></g>';
  var el = document.createElementNS(NS, 'svg');
  el.setAttribute('viewBox', '0 0 1600 900'); el.setAttribute('preserveAspectRatio', 'xMidYMid slice'); el.setAttribute('class', 'hero-draw'); el.setAttribute('aria-hidden', 'true'); el.innerHTML = svg;
  img.insertAdjacentElement('afterend', el);
  function fit() {
    var portrait = innerHeight > innerWidth * 1.05;
    el.setAttribute('viewBox', portrait ? '280 300 1180 560' : '0 0 1600 900');
    el.setAttribute('preserveAspectRatio', portrait ? 'xMidYMid meet' : 'xMidYMid slice');
    el.classList.toggle('hd-portrait', portrait);
  }
  fit(); addEventListener('resize', fit);
  img.style.opacity = '0'; img.style.transition = 'opacity 2.6s ease';
  var started = false, safety = setTimeout(reveal, 90000);
  function reveal() { clearTimeout(safety); el.classList.add('hd-done'); img.style.opacity = ''; }
  function start() {
    if (started) return; started = true;
    el.classList.add('hd-go');
    setTimeout(function () { el.classList.add('hd-lit'); }, 4300);
    setTimeout(reveal, 5600);
  }
  function dismissed() {
    var g = document.getElementById('vip-invitation-gate'), e = document.getElementById('orca-env');
    if (e) return false;
    if (!g || !document.body.contains(g)) return true;
    var cs = getComputedStyle(g);
    return g.classList.contains('hidden') || cs.display === 'none' || +cs.opacity === 0 || g.style.opacity === '0';
  }
  function ready() {
    var pre = document.getElementById('orca-preloader');
    (function poll() {
      var preGone = !pre || !document.body.contains(pre) || getComputedStyle(pre).display === 'none' || getComputedStyle(pre).visibility === 'hidden' || +getComputedStyle(pre).opacity === 0;
      if (preGone && dismissed()) { setTimeout(function () { if (dismissed()) start(); else poll(); }, 700); return; }
      setTimeout(poll, 250);
    })();
  }
  var gate = window.__orcaEnter && window.__orcaEnter.then ? window.__orcaEnter : Promise.resolve();
  gate.then(function () { setTimeout(ready, 600); });
})();
