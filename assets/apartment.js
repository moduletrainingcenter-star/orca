/* ORCA Residence: an interactive isometric model apartment.
   Walk between rooms, restyle walls / floors / fabrics, switch day to evening.
   Stylised design study, drawn in code (SVG). No external libraries. */
(function () {
  'use strict';
  var root = document.getElementById('residence');
  if (!root) return;

  var S = 34, K = 0.866, H = 3, PH = 1.25;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- language ---------- */
  function ar() { try { return typeof currentLang !== 'undefined' && currentLang === 'ar'; } catch (e) { return false; } }
  function T(en, a) { return ar() ? a : en; }
  function N(o) { return ar() ? o.ar : o.en; }

  /* ---------- palettes ---------- */
  var OPT = {
    wall: [
      { id: 'ivory', hex: '#E8DFCF', en: 'Warm Ivory', ar: 'عاجي دافئ' },
      { id: 'greige', hex: '#C9BFAE', en: 'Greige', ar: 'رمادي بيج' },
      { id: 'champagne', hex: '#D8C39A', en: 'Champagne', ar: 'شمبانيا' },
      { id: 'blush', hex: '#D9BFB2', en: 'Blush Clay', ar: 'وردي طيني' },
      { id: 'olive', hex: '#A6A98A', en: 'Olive Mist', ar: 'زيتوني فاتح' },
      { id: 'terracotta', hex: '#B97B5E', en: 'Terracotta', ar: 'تيراكوتا' },
      { id: 'navy', hex: '#2E3A4F', en: 'Midnight Navy', ar: 'كحلي ليلي' },
      { id: 'charcoal', hex: '#3A3A3C', en: 'Charcoal', ar: 'فحمي' }
    ],
    floor: [
      { id: 'marble', hex: '#E9E5DD', pat: 'marble', en: 'Calacatta Marble', ar: 'رخام كرارا' },
      { id: 'oak', hex: '#B58F62', pat: 'herring', en: 'Herringbone Oak', ar: 'باركيه سنديان' },
      { id: 'walnut', hex: '#6B4A32', pat: 'plank', en: 'Walnut Plank', ar: 'جوز داكن' },
      { id: 'limestone', hex: '#CBB99A', pat: 'tile', en: 'Limestone', ar: 'حجر جيري' },
      { id: 'travertine', hex: '#D8C7A9', pat: 'plank', en: 'Travertine', ar: 'ترافرتين' },
      { id: 'slate', hex: '#3F4144', pat: 'tile', en: 'Dark Slate', ar: 'أردواز داكن' }
    ],
    fabric: [
      { id: 'ivory', hex: '#EDE6D8', en: 'Ivory Bouclé', ar: 'بوكليه عاجي' },
      { id: 'sand', hex: '#CDB892', en: 'Sand Linen', ar: 'كتان رملي' },
      { id: 'camel', hex: '#B07F4A', en: 'Camel Velvet', ar: 'قطيفة جملية' },
      { id: 'emerald', hex: '#245F4D', en: 'Emerald Velvet', ar: 'قطيفة زمردية' },
      { id: 'slate', hex: '#5C6670', en: 'Slate Linen', ar: 'كتان رمادي' },
      { id: 'burgundy', hex: '#6E2B35', en: 'Burgundy', ar: 'عنابي' }
    ],
    wood: [
      { id: 'oak', hex: '#B38B5C', en: 'Natural Oak', ar: 'سنديان طبيعي' },
      { id: 'walnut', hex: '#6A4630', en: 'Walnut', ar: 'جوز' },
      { id: 'smoked', hex: '#4A3A2E', en: 'Smoked Oak', ar: 'سنديان مدخّن' },
      { id: 'ebony', hex: '#25201C', en: 'Ebony', ar: 'أبنوس' },
      { id: 'ash', hex: '#D9C9AE', en: 'White Ash', ar: 'دردار أبيض' }
    ],
    accent: [
      { id: 'gold', hex: '#C8A664', en: 'Antique Gold', ar: 'ذهبي عتيق' },
      { id: 'teal', hex: '#2F7A7A', en: 'Deep Teal', ar: 'تركوازي عميق' },
      { id: 'rust', hex: '#B5532F', en: 'Rust', ar: 'صدأ' },
      { id: 'ink', hex: '#27324A', en: 'Ink Blue', ar: 'أزرق حبري' },
      { id: 'rose', hex: '#C98C8C', en: 'Dusty Rose', ar: 'وردي مغبر' }
    ]
  };
  var CATS = [
    { id: 'wall', en: 'Walls', ar: 'الجدران' },
    { id: 'floor', en: 'Floor', ar: 'الأرضية' },
    { id: 'fabric', en: 'Fabric', ar: 'الأقمشة' },
    { id: 'wood', en: 'Wood', ar: 'الخشب' },
    { id: 'accent', en: 'Accent', ar: 'اللمسات' }
  ];
  var ROOMS = [
    { id: 'living', x: 0, y: 0, w: 8, d: 6, en: 'Living', ar: 'الصالون' },
    { id: 'dining', x: 8, y: 0, w: 6, d: 5, en: 'Dining', ar: 'السفرة' },
    { id: 'kitchen', x: 8, y: 5, w: 6, d: 5, en: 'Kitchen', ar: 'المطبخ' },
    { id: 'master', x: 0, y: 6, w: 5, d: 4, en: 'Master suite', ar: 'جناح النوم' },
    { id: 'bath', x: 5, y: 6, w: 3, d: 4, en: 'Bathroom', ar: 'الحمّام' }
  ];
  var DEF = { wall: 'ivory', floor: 'oak', fabric: 'ivory', wood: 'oak', accent: 'gold' };

  /* ---------- colour helpers ---------- */
  function opt(cat, id) { var l = OPT[cat]; for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return l[0]; }
  function rgb(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function mixc(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  var ev = 0, shadowList = [], collect = false;
  function C(c, f) {
    var r = c[0] * f, g = c[1] * f, b = c[2] * f;
    if (ev > 0.001) {
      r = r * (1 - .38 * ev) + 18 * ev; g = g * (1 - .46 * ev) + 12 * ev; b = b * (1 - .5 * ev) + 16 * ev;
      r *= 1 + .1 * ev; g *= 1 + .03 * ev;
    }
    return 'rgb(' + Math.max(0, Math.min(255, r | 0)) + ',' + Math.max(0, Math.min(255, g | 0)) + ',' + Math.max(0, Math.min(255, b | 0)) + ')';
  }
  function lum(c) { return (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; }

  /* ---------- state ---------- */
  var state = { sel: {}, room: 'all', scope: 'room', cat: 'wall', ev: 0, entered: false };
  ROOMS.forEach(function (r) { state.sel[r.id] = Object.assign({}, DEF); });
  try {
    var sv = JSON.parse(localStorage.getItem('orca_apt') || 'null');
    if (sv && sv.sel) ROOMS.forEach(function (r) { if (sv.sel[r.id]) Object.keys(DEF).forEach(function (k) { var o = sv.sel[r.id][k]; if (o && OPT[k].some(function (x) { return x.id === o; })) state.sel[r.id][k] = o; }); });
  } catch (e) {}
  function persist() { try { localStorage.setItem('orca_apt', JSON.stringify({ sel: state.sel })); } catch (e) {} }

  var disp = { ev: 0, rooms: {} };
  function targetOf(sel) { var o = {}; Object.keys(DEF).forEach(function (k) { var op = opt(k, sel[k]); o[k] = rgb(op.hex); if (k === 'floor') o.fpat = op.pat; }); return o; }
  ROOMS.forEach(function (r) { disp.rooms[r.id] = targetOf(state.sel[r.id]); });

  /* ---------- projection and primitives ---------- */
  function P(x, y, z) { return [(x - y) * K * S, (x + y) * .5 * S - z * S]; }
  function pp(p) { var q = P(p[0], p[1], p[2]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }
  function poly(pts, fill, ex) { return '<polygon points="' + pts.map(pp).join(' ') + '" fill="' + fill + '" stroke="' + fill + '" stroke-width=".5" stroke-linejoin="round"' + (ex || '') + '/>'; }
  function B(x, y, z, w, d, h, c, o) {
    o = o || {}; var fT = o.t || 1, fL = o.l || .8, fR = o.r || .62;
    if (collect && z === 0 && h >= .3) shadowList.push([x, y, w, d, h]);
    return poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], C(c, fL)) +
      poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], C(c, fR)) +
      poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], C(c, fT)) +
      (h >= .1 ? LN([x, y + d, z + h], [x + w, y + d, z + h], 'rgba(255,255,255,.24)', .8) + LN([x + w, y + d, z + h], [x + w, y, z + h], 'rgba(255,255,255,.14)', .8) + LN([x, y + d, z], [x + w, y + d, z], 'rgba(0,0,0,.18)', .8) : '');
  }
  function CY(cx, cy, z, r, h, c) {
    var a = P(cx, cy, z), b = P(cx, cy, z + h), rx = 1.2247 * r * S, ry = .7071 * r * S;
    return '<path d="M' + (a[0] - rx).toFixed(1) + ',' + b[1].toFixed(1) + ' L' + (a[0] - rx).toFixed(1) + ',' + a[1].toFixed(1) +
      ' A' + rx.toFixed(1) + ' ' + ry.toFixed(1) + ' 0 0 0 ' + (a[0] + rx).toFixed(1) + ',' + a[1].toFixed(1) +
      ' L' + (a[0] + rx).toFixed(1) + ',' + b[1].toFixed(1) + ' Z" fill="' + C(c, .72) + '"/>' +
      '<ellipse cx="' + b[0].toFixed(1) + '" cy="' + b[1].toFixed(1) + '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="' + C(c, 1) + '"/>';
  }
  function EL(cx, cy, z, r, c, f) { var a = P(cx, cy, z); return '<ellipse cx="' + a[0].toFixed(1) + '" cy="' + a[1].toFixed(1) + '" rx="' + (1.2247 * r * S).toFixed(1) + '" ry="' + (.7071 * r * S).toFixed(1) + '" fill="' + C(c, f || 1) + '"/>'; }
  function LN(a, b, col, w) { var p = P(a[0], a[1], a[2]), q = P(b[0], b[1], b[2]); return '<line x1="' + p[0].toFixed(1) + '" y1="' + p[1].toFixed(1) + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '" stroke="' + col + '" stroke-width="' + (w || 1) + '" stroke-linecap="round"/>'; }
  var WHITE = [238, 233, 224], STEEL = [150, 154, 158], DARK = [38, 34, 30], GREEN = [78, 112, 82], GREEN2 = [58, 92, 66], WATER = [196, 214, 220];

  /* ---------- floors ---------- */
  function floorSvg(r) {
    var d = disp.rooms[r.id], c = d.floor, x0 = r.x, y0 = r.y, x1 = r.x + r.w, y1 = r.y + r.d, s = '';
    s += poly([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], C(c, 1), ' class="res-floor" data-room="' + r.id + '"');
    var dk = lum(c) < .35, line = dk ? 'rgba(255,255,255,.09)' : 'rgba(0,0,0,.13)', dd = '', i, x, y;
    function seg(a, b, c2, e) { var p = P(a, b, 0), q = P(c2, e, 0); dd += 'M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + 'L' + q[0].toFixed(1) + ',' + q[1].toFixed(1); }
    var pat = d.fpat;
    if (pat === 'plank') {
      for (y = y0 + .55; y < y1 - .01; y += .55) seg(x0, y, x1, y);
      var row = 0; for (y = y0; y < y1 - .01; y += .55, row++) for (x = x0 + (row % 3) * .9 + .6; x < x1 - .01; x += 2.7) seg(x, y, x, Math.min(y + .55, y1));
    } else if (pat === 'herring') {
      for (y = y0; y < y1 - .01; y += .6) {
        var pts = '', k = 0, yb = Math.min(y + .6, y1);
        for (x = x0; x <= x1 + .001; x += .6, k++) { var p = P(Math.min(x, x1), (k % 2 ? y : yb), 0); pts += (k ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }
        dd += pts;
      }
    } else if (pat === 'tile') {
      for (x = x0 + 1; x < x1 - .01; x += 1) seg(x, y0, x, y1);
      for (y = y0 + 1; y < y1 - .01; y += 1) seg(x0, y, x1, y);
    } else {
      for (x = x0 + 2; x < x1 - .01; x += 2) seg(x, y0, x, y1);
      for (y = y0 + 2; y < y1 - .01; y += 2) seg(x0, y, x1, y);
      var vein = ''; for (i = 0; i < 3; i++) {
        var vx = x0 + (r.w * (.18 + i * .3)), vy = y0 + .2, q2 = '';
        for (var t = 0; t < 6; t++) { var pr = P(vx + Math.sin(t * 1.3 + i * 2) * .5 + t * .25, vy + t * (r.d / 6), 0); q2 += (t ? 'L' : 'M') + pr[0].toFixed(1) + ',' + pr[1].toFixed(1); }
        vein += q2;
      }
      s += '<path d="' + vein + '" fill="none" stroke="rgba(120,110,100,.22)" stroke-width=".9"/>';
    }
    s += '<path d="' + dd + '" fill="none" stroke="' + line + '" stroke-width=".6"/>';
    return s;
  }

  /* ---------- windows ---------- */
  function winY0(a, b, z1, z2, curt) {
    var t = .22, s = '';
    s += poly([[a - .1, t, z1 - .1], [b + .1, t, z1 - .1], [b + .1, t, z2 + .1], [a - .1, t, z2 + .1]], C([60, 52, 44], 1));
    s += poly([[a, t, z1], [b, t, z1], [b, t, z2], [a, t, z2]], 'url(#resGD)');
    s += poly([[a, t, z1], [b, t, z1], [b, t, z2], [a, t, z2]], 'url(#resGE)', ' opacity="' + ev.toFixed(2) + '"');
    var m = (a + b) / 2; s += LN([m, t, z1], [m, t, z2], C([60, 52, 44], 1), 1.4) + LN([a, t, (z1 + z2) / 2], [b, t, (z1 + z2) / 2], C([60, 52, 44], 1), 1.2);
    if (curt) { s += poly([[a - .75, t + .02, z1 - .2], [a - .05, t + .02, z1 - .2], [a - .05, t + .02, 2.85], [a - .75, t + .02, 2.85]], C(curt, .96)) + poly([[b + .05, t + .02, z1 - .2], [b + .75, t + .02, z1 - .2], [b + .75, t + .02, 2.85], [b + .05, t + .02, 2.85]], C(curt, .96)); }
    return s;
  }
  function winX0(a, b, z1, z2, curt) {
    var t = .22, s = '';
    s += poly([[t, a - .1, z1 - .1], [t, b + .1, z1 - .1], [t, b + .1, z2 + .1], [t, a - .1, z2 + .1]], C([60, 52, 44], .85));
    s += poly([[t, a, z1], [t, b, z1], [t, b, z2], [t, a, z2]], 'url(#resGD)');
    s += poly([[t, a, z1], [t, b, z1], [t, b, z2], [t, a, z2]], 'url(#resGE)', ' opacity="' + ev.toFixed(2) + '"');
    var m = (a + b) / 2; s += LN([t, m, z1], [t, m, z2], C([60, 52, 44], .85), 1.4);
    if (curt) { s += poly([[t + .02, a - .75, z1 - .2], [t + .02, a - .05, z1 - .2], [t + .02, a - .05, 2.85], [t + .02, a - .75, 2.85]], C(curt, .8)) + poly([[t + .02, b + .05, z1 - .2], [t + .02, b + .75, z1 - .2], [t + .02, b + .75, 2.85], [t + .02, b + .05, 2.85]], C(curt, .8)); }
    return s;
  }

  /* ---------- furniture per room ---------- */
  var glows = [];
  function grain(x, y, z, w, d) { var s = '', i; for (i = 1; i < 6; i++) s += LN([x + .08, y + d * i / 6, z], [x + w - .08, y + d * i / 6 + (i % 2 ? .03 : -.03), z], 'rgba(0,0,0,.11)', .6); return s; }
  function U(k, s) { return { k: k, s: s }; }
  function glow(x, y, z, r) { glows.push([x, y, z, r]); }

  function living(c) {
    var it = [], F = c.fabric, W = c.wood, A = c.accent;
    var rugC = mixc(F, A, .35);
    it.push(U(-1, B(2.2, 1.3, 0, 4.4, 3.6, .03, rugC, { l: .9, r: .8 }) + B(2.5, 1.6, .03, 3.8, 3.0, .01, mixc(rugC, WHITE, .35), { l: 1, r: 1 })));
    // sofa along x=0 wall
    it.push(U(1.4 + 4.8, B(.3, 1.1, 0, 1.25, 3.8, .35, F) + B(.3, 1.1, .35, .38, 3.8, .75, F) + B(.3, 1.1, .35, 1.25, .35, .45, F) + B(.3, 4.55, .35, 1.25, .35, .45, F) +
      B(.7, 1.5, .35, .8, 1.5, .2, mixc(F, WHITE, .12)) + B(.7, 3.0, .35, .8, 1.5, .2, mixc(F, WHITE, .12)) +
      B(.75, 1.7, .55, .3, .7, .45, A, { l: .85 }) + B(.75, 3.7, .55, .3, .7, .45, mixc(A, WHITE, .25), { l: .85 })));
    // armchairs
    [[6.0, 1.0], [6.0, 3.9]].forEach(function (p) {
      it.push(U(p[0] + 1.2 + p[1] + 1.2, B(p[0], p[1], 0, 1.2, 1.2, .35, F) + B(p[0] + .8, p[1], .35, .4, 1.2, .8, F) + B(p[0], p[1], .35, 1.0, .25, .4, F) + B(p[0], p[1] + .95, .35, 1.0, .25, .4, F) + B(p[0] + .15, p[1] + .25, .35, .65, .7, .15, mixc(F, WHITE, .12))));
    });
    // coffee table
    it.push(U(4.4 + 3.8, B(3.0, 2.3, 0, 1.4, 1.5, .08, DARK) + B(3.0, 2.3, .08, 1.4, 1.5, .34, W) + grain(3.0, 2.3, .42, 1.4, 1.5) + B(3.1, 2.4, .42, .35, .35, .06, A)));
    // console + art + lamp
    it.push(U(6.2 + 1.0, B(3.2, .24, 0, 3.0, .6, .62, W) + CY(4.0, .55, .62, .22, .28, mixc(A, WHITE, .2)) + B(5.2, .35, .62, .5, .3, .08, A)));
    it.push(U(7.8 + 1.4, CY(7.4, .8, 0, .32, .42, [120, 88, 62]) + CY(7.4, .8, .42, .08, .8, GREEN2) + EL(7.4, .8, 1.3, .55, GREEN, 1) + EL(7.4, .8, 1.6, .38, GREEN2, 1)));
    it.push(U(1.5 + 5.3, CY(1.0, 5.3, 0, .22, .02, DARK) + B(.96, 5.26, 0, .08, .08, 1.45, DARK, { l: 1, r: 1 }) + CY(1.0, 5.3, 1.45, .42, .4, [244, 232, 205])));
    glow(1.0, 5.3, 1.65, 2.6);
    return it;
  }
  function dining(c) {
    var it = [], F = c.fabric, W = c.wood, A = c.accent;
    it.push(U(-1, B(9.1, .9, 0, 4.0, 3.2, .03, mixc(F, A, .25), { l: .9, r: .8 })));
    it.push(U(12.6 + 3.4, B(9.6, 1.5, .0, .15, .15, .72, W) + B(12.45, 1.5, 0, .15, .15, .72, W) + B(9.6, 3.2, 0, .15, .15, .72, W) + B(12.45, 3.2, 0, .15, .15, .72, W) + B(9.4, 1.35, .72, 3.35, 2.1, .08, W) + grain(9.4, 1.35, .8, 3.35, 2.1)));
    [10.3, 11.3, 12.3].forEach(function (x) { it.push(U(x + .5 + 1.1, B(x, .75, 0, .55, .55, .5, F) + B(x, .75, .5, .55, .1, .45, F))); });
    [10.3, 11.3, 12.3].forEach(function (x) { it.push(U(x + .55 + 3.95, B(x, 3.5, 0, .55, .55, .5, F) + B(x, 4.0, .5, .55, .1, .45, F))); });
    it.push(U(13.2 + 2.2, B(12.9, 1.4, .0, .55, .55, .5, F) + B(13.4, 1.4, .5, .1, .55, .45, F)));
    it.push(U(9.4 + 2.0, B(8.9, 1.4, 0, .55, .55, .5, F) + B(8.9, 1.4, .5, .1, .55, .45, F)));
    it.push(U(12.8 + .9, B(9.2, .24, 0, 3.6, .62, .82, W) + B(9.5, .3, .82, .5, .3, .1, A) + CY(11.9, .55, .82, .18, .4, mixc(A, WHITE, .3))));
    it.push(U(14 + 1, CY(13.4, .8, 0, .3, .4, [120, 88, 62]) + CY(13.4, .8, .4, .07, .7, GREEN2) + EL(13.4, .8, 1.15, .5, GREEN, 1) + EL(13.4, .8, 1.4, .34, GREEN2, 1)));
    it.push(U(30, LN([11.0, 2.4, 3], [11.0, 2.4, 2.25], C(DARK, 1), 1.3) + CY(11.0, 2.4, 1.95, .55, .3, mixc(A, DARK, .15)) + EL(11.0, 2.4, 1.93, .4, [255, 236, 190], 1)));
    glow(11.0, 2.4, 1.9, 2.8);
    return it;
  }
  function kitchen(c) {
    var it = [], F = c.fabric, W = c.wood, A = c.accent, TOP = mixc(WHITE, A, .06);
    it.push(U(-1, B(9.4, 6.9, 0, 3.4, 2.0, .03, mixc(F, A, .2), { l: .9, r: .8 })));
    it.push(U(13.2 + 5.9, B(8.4, 5.15, 0, 4.4, .75, .9, W) + B(8.35, 5.1, .9, 4.5, .85, .07, TOP) + B(9.6, 5.3, .97, .5, .3, .03, STEEL) + CY(11.2, 5.5, .97, .22, .06, STEEL)));
    it.push(U(14 + 6.0, B(13.0, 5.15, 0, 1.0, .85, 2.15, STEEL, { t: 1.05 }) + LN([13.5, 6.0, 1.6], [13.5, 6.0, 1.0], 'rgba(255,255,255,.5)', 1.2)));
    it.push(U(12.4 + 8.2, B(9.6, 7.3, 0, 2.8, 1.0, .9, W) + B(9.5, 7.2, .9, 3.0, 1.2, .07, TOP)));
    [10.1, 11.0, 11.9].forEach(function (x) { it.push(U(x + 3 + 9, CY(x + .15, 8.75, 0, .27, .66, F) + EL(x + .15, 8.75, .7, .3, mixc(F, WHITE, .1), 1) + LN([x + .15, 8.75, 0], [x + .15, 8.75, .66], C(DARK, 1), 1))); });
    [10.4, 11.6].forEach(function (x) { it.push(U(40 + x, LN([x, 7.8, 3], [x, 7.8, 2.1], C(DARK, 1), 1.2) + CY(x, 7.8, 1.85, .3, .26, mixc(A, DARK, .1)) + EL(x, 7.8, 1.83, .22, [255, 236, 190], 1))); glow(x, 7.8, 1.8, 2.0); });
    it.push(U(8.4 + 6.2, B(8.35, 6.0, 0, .55, .75, .9, W) + B(8.3, 5.95, .9, .65, .85, .06, TOP)));
    return it;
  }
  function master(c) {
    var it = [], F = c.fabric, W = c.wood, A = c.accent;
    it.push(U(-1, B(.9, 6.4, 0, 3.6, 3.2, .03, mixc(F, A, .3), { l: .9, r: .8 })));
    it.push(U(2.8 + 9.1, B(.2, 6.9, 0, 2.6, 2.2, .35, W) + B(.25, 6.95, .35, 2.5, 2.1, .3, mixc(F, WHITE, .55)) + B(.2, 6.8, 0, .3, 2.4, 1.35, F) +
      B(.5, 7.1, .65, .55, .8, .18, mixc(F, WHITE, .75)) + B(.5, 8.05, .65, .55, .8, .18, mixc(F, WHITE, .75)) +
      B(1.5, 6.95, .65, 1.25, 2.1, .06, A) + B(1.45, 6.9, .62, .12, 2.2, .1, mixc(A, DARK, .15))));
    it.push(U(.85 + 6.8, B(.25, 6.25, 0, .6, .55, .5, W) + CY(.55, 6.52, .5, .12, .08, DARK) + CY(.55, 6.52, .58, .17, .32, [244, 232, 205])));
    it.push(U(.85 + 9.8, B(.25, 9.2, 0, .6, .55, .5, W) + CY(.55, 9.47, .5, .12, .08, DARK) + CY(.55, 9.47, .58, .17, .32, [244, 232, 205])));
    glow(.55, 6.52, .75, 1.8); glow(.55, 9.47, .75, 1.8);
    it.push(U(3.5 + 9.0, B(3.0, 7.0, 0, .55, 2.0, .42, F) + B(3.0, 7.0, .42, .55, 2.0, .06, mixc(F, WHITE, .2))));
    it.push(U(4.8 + 6.5, CY(4.3, 6.7, 0, .3, .4, [120, 88, 62]) + CY(4.3, 6.7, .4, .06, .6, GREEN2) + EL(4.3, 6.7, 1.0, .45, GREEN, 1) + EL(4.3, 6.7, 1.25, .3, GREEN2, 1)));
    return it;
  }
  function bath(c) {
    var it = [], F = c.fabric, W = c.wood, A = c.accent;
    it.push(U(-1, B(5.5, 8.0, 0, 1.4, 1.0, .03, F, { l: .9, r: .8 })));
    it.push(U(7.7 + 7.2, B(5.4, 6.3, 0, 2.3, .95, .62, WHITE, { t: 1.03 }) + poly([[5.55, 6.45, .62], [7.55, 6.45, .62], [7.55, 7.1, .62], [5.55, 7.1, .62]], C(WATER, .92)) + CY(7.45, 6.8, .62, .05, .5, STEEL)));
    it.push(U(7.7 + 9.6, B(6.9, 8.3, 0, .8, 1.3, .85, W) + B(6.85, 8.25, .85, .9, 1.4, .06, mixc(WHITE, A, .05)) + EL(7.3, 8.95, .92, .28, WHITE, 1) + CY(7.3, 8.55, .92, .03, .26, STEEL)));
    it.push(U(5.9 + 7.4, B(5.45, 7.4, 0, .5, .4, .55, mixc(F, WHITE, .35)) + B(5.5, 7.45, .55, .4, .3, .06, A)));
    it.push(U(5.5 + 9.7, CY(5.55, 9.5, 0, .28, .36, [120, 88, 62]) + CY(5.55, 9.5, .36, .05, .5, GREEN2) + EL(5.55, 9.5, .95, .4, GREEN, 1) + EL(5.55, 9.5, 1.15, .28, GREEN2, 1)));
    return it;
  }
  var BUILD = { living: living, dining: dining, kitchen: kitchen, master: master, bath: bath };

  /* ---------- walls ---------- */
  function wallC(rid) { return disp.rooms[rid].wall; }
  var PARTS = [
    [7.9, .22, .2, 1.78, 'dining'], [7.9, 4, .2, 1, 'dining'], [7.9, 5, .2, 5, 'kitchen'],
    [8.1, 4.9, 1.9, .2, 'kitchen'], [12, 4.9, 2, .2, 'kitchen'],
    [.22, 5.9, 1.78, .2, 'master'], [4, 5.9, 1, .2, 'master'], [5, 5.9, 2.9, .2, 'bath'],
    [4.9, 6.1, .2, 2.3, 'bath'], [4.9, 9.6, .2, .4, 'bath']
  ];

  /* ---------- render ---------- */
  var svg = null, vb = { x: -200, y: -120, w: 400, h: 300 }, selRoom = 'all';
  var DEFS = '<defs>' +
    '<linearGradient id="resGD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe2f0"/><stop offset="1" stop-color="#f5efe2"/></linearGradient>' +
    '<linearGradient id="resGE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1630"/><stop offset=".6" stop-color="#2d2b4a"/><stop offset="1" stop-color="#7a5a52"/></linearGradient>' +
    '<radialGradient id="resGlow"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".85"/><stop offset=".45" stop-color="#ffb866" stop-opacity=".28"/><stop offset="1" stop-color="#ffb866" stop-opacity="0"/></radialGradient>' +
    '<filter id="resBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"/></filter>' +
    '<filter id="resBlur2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter>' +
    '<linearGradient id="resSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".10"/></linearGradient>' +
    '<linearGradient id="resWallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient>' +
    '</defs>';

  function render() {
    ev = disp.ev; glows = [];
    var o = [DEFS];
    shadowList = []; collect = true;
    var items = [];
    ROOMS.forEach(function (r) { BUILD[r.id](disp.rooms[r.id]).forEach(function (i) { items.push(i); }); });
    collect = false;
    // plinth
    o.push(B(0, 0, -.4, 14, 10, .4, [34, 30, 26], { l: .9, r: .7 }));
    ROOMS.forEach(function (r) { o.push(floorSvg(r)); });
    // floor sheen, contact shadows, wall occlusion, sun
    ROOMS.forEach(function (r) {
      var op = disp.rooms[r.id].fpat === 'marble' ? .7 : disp.rooms[r.id].fpat === 'tile' ? .4 : .28;
      o.push(poly([[r.x, r.y, 0], [r.x + r.w, r.y, 0], [r.x + r.w, r.y + r.d, 0], [r.x, r.y + r.d, 0]], 'url(#resSheen)', ' opacity="' + op + '" pointer-events="none"'));
    });
    var shA = (.34 * (1 - .3 * ev)).toFixed(3), sh = '<g filter="url(#resBlur)">';
    shadowList.forEach(function (q) {
      var x = q[0], y = q[1], w = q[2], d = q[3], a = Math.min(1.1, q[4] * .5), b = Math.min(.8, q[4] * .35);
      sh += poly([[x, y, 0], [x + w, y, 0], [x + w + a, y + b, 0], [x + w + a, y + d + b, 0], [x + a, y + d + b, 0], [x, y + d, 0]], 'rgba(0,0,0,' + shA + ')');
    });
    o.push(sh + '</g>');
    o.push('<g filter="url(#resBlur2)">' +
      poly([[.22, .22, 0], [14, .22, 0], [14, .85, 0], [.22, .85, 0]], 'rgba(0,0,0,.22)') + poly([[.22, .22, 0], [.85, .22, 0], [.85, 10, 0], [.22, 10, 0]], 'rgba(0,0,0,.22)') + '</g>');
    o.push('<g filter="url(#resBlur2)">' +
      poly([[2.4, .3, 0], [6.8, .3, 0], [7.9, 3.5, 0], [3.5, 3.5, 0]], 'rgba(255,244,214,' + (.26 * (1 - ev)).toFixed(3) + ')') +
      poly([[9.4, .3, 0], [12.8, .3, 0], [13.8, 3.2, 0], [10.4, 3.2, 0]], 'rgba(255,244,214,' + (.24 * (1 - ev)).toFixed(3) + ')') + '</g>');
    // outer back walls
    var wl = wallC('living'), wd = wallC('dining'), wm = wallC('master');
    o.push(B(0, 0, 0, 8, .22, H, wl, { l: .92, r: .7, t: 1.08 }));
    o.push(B(8, 0, 0, 6, .22, H, wd, { l: .92, r: .7, t: 1.08 }));
    o.push(B(0, .22, 0, .22, 5.78, H, wl, { l: .92, r: .7, t: 1.08 }));
    o.push(B(0, 6, 0, .22, 4, H, wm, { l: .92, r: .7, t: 1.08 }));
    var tw = .22;
    o.push(poly([[0, tw, 0], [14, tw, 0], [14, tw, H], [0, tw, H]], 'url(#resWallG)', ' pointer-events="none"') + poly([[tw, .22, 0], [tw, 10, 0], [tw, 10, H], [tw, .22, H]], 'url(#resWallG)', ' pointer-events="none"'));
    o.push(poly([[0, tw, 0], [14, tw, 0], [14, tw, .14], [0, tw, .14]], C(WHITE, .88)) + poly([[tw, .22, 0], [tw, 10, 0], [tw, 10, .14], [tw, .22, .14]], C(WHITE, .7)));
    o.push(winY0(2.0, 6.8, .7, 2.6, disp.rooms.living.fabric));
    o.push(winY0(9.3, 12.8, .8, 2.55, disp.rooms.dining.fabric));
    o.push(winX0(6.5, 9.5, 1.45, 2.7, disp.rooms.master.fabric));
    // wall art (living): above sofa on x=0 wall
    var ac = disp.rooms.living.accent;
    o.push(poly([[.23, 1.7, 1.5], [.23, 4.3, 1.5], [.23, 4.3, 2.45], [.23, 1.7, 2.45]], C([40, 34, 28], .9)) + poly([[.24, 1.8, 1.6], [.24, 4.2, 1.6], [.24, 4.2, 2.35], [.24, 1.8, 2.35]], C(mixc(WHITE, ac, .28), .9)) +
      poly([[.25, 2.1, 1.7], [.25, 3.5, 1.7], [.25, 3.1, 2.2], [.25, 2.3, 2.25]], C(ac, .85)) + LN([.25, 2.0, 1.95], [.25, 4.0, 2.1], C([40, 34, 28], 1), 1.4));
    // items
    PARTS.forEach(function (p) {
      var w = wallC(p[4]);
      items.push(U(p[0] + p[2] + p[1] + p[3] - .01, B(p[0], p[1], 0, p[2], p[3], PH, w, { l: .9, r: .7, t: 1.1 })));
    });
    items.sort(function (a, b) { return a.k - b.k; });
    items.forEach(function (i) { o.push(i.s); });
    // glows
    if (ev > .02) glows.forEach(function (g) { var p = P(g[0], g[1], g[2]), r = g[3] * S; o.push('<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r.toFixed(1) + '" fill="url(#resGlow)" opacity="' + (ev * .8).toFixed(2) + '" style="mix-blend-mode:screen"/>'); });
    // selection outline
    if (selRoom !== 'all') { var r = ROOMS.filter(function (q) { return q.id === selRoom; })[0]; o.push('<polygon points="' + [[r.x, r.y, 0], [r.x + r.w, r.y, 0], [r.x + r.w, r.y + r.d, 0], [r.x, r.y + r.d, 0]].map(pp).join(' ') + '" fill="none" stroke="#DFC48D" stroke-width="1.6" stroke-dasharray="5 4" opacity=".75" pointer-events="none"/>'); }
    svg.innerHTML = o.join('');
  }

  /* ---------- camera ---------- */
  function bboxOf(id) {
    var pts;
    if (id === 'all') pts = [[0, 0, H], [14, 0, H], [0, 10, H], [14, 10, 0], [14, 0, 0], [0, 10, 0], [14, 10, -.4], [0, 0, -.4]];
    else { var r = ROOMS.filter(function (q) { return q.id === id; })[0]; pts = [[r.x, r.y, H], [r.x + r.w, r.y, H], [r.x, r.y + r.d, H], [r.x + r.w, r.y + r.d, 0], [r.x + r.w, r.y, 0], [r.x, r.y + r.d, 0]]; }
    var a = pts.map(function (p) { return P(p[0], p[1], p[2]); }), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    a.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  var stage, uiPanel, uiTop;
  function fitView(id, pad) {
    var b = bboxOf(id), cw = svg.clientWidth || 800, ch = svg.clientHeight || 560, f = 0, tf = 0;
    if (state.entered && uiPanel) { f = Math.min(.4, uiPanel.offsetHeight * .62 / ch); tf = Math.min(.14, uiTop.offsetHeight * .5 / ch); }
    var px = b.w * (pad || .1), py = b.h * (pad || .1), bw = b.w + px * 2, bh = b.h + py * 2;
    var availH = ch * (1 - f - tf), rc = cw / Math.max(1, availH), w, h;
    if (bw / bh < rc) { h = bh; w = bh * rc; } else { w = bw; h = bw / rc; }
    var vh = h * (ch / availH), cx = b.x + b.w / 2, topY = b.y + b.h / 2 - h / 2 - vh * tf;
    return { x: cx - w / 2, y: topY, w: w, h: vh };
  }
  function setVB(v) { vb = v; svg.setAttribute('viewBox', v.x.toFixed(1) + ' ' + v.y.toFixed(1) + ' ' + v.w.toFixed(1) + ' ' + v.h.toFixed(1)); }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var camRaf = 0;
  function flyTo(v, dur) {
    cancelAnimationFrame(camRaf);
    if (RM || !dur) { setVB(v); return; }
    var from = Object.assign({}, vb), t0 = performance.now();
    (function step(now) {
      var t = Math.min(1, (now - t0) / dur), e = ease(t);
      setVB({ x: from.x + (v.x - from.x) * e, y: from.y + (v.y - from.y) * e, w: from.w + (v.w - from.w) * e, h: from.h + (v.h - from.h) * e });
      if (t < 1) camRaf = requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- tween colours and light ---------- */
  var twRaf = 0;
  function tween(targetEv, rooms, dur) {
    cancelAnimationFrame(twRaf);
    var from = JSON.parse(JSON.stringify(disp)), to = {};
    (rooms || ROOMS.map(function (r) { return r.id; })).forEach(function (id) { to[id] = targetOf(state.sel[id]); });
    var tEv = targetEv == null ? disp.ev : targetEv;
    Object.keys(to).forEach(function (id) { disp.rooms[id].fpat = to[id].fpat; });
    if (RM || !dur) { Object.keys(to).forEach(function (id) { disp.rooms[id] = to[id]; }); disp.ev = tEv; render(); return; }
    var t0 = performance.now();
    (function step(now) {
      var t = Math.min(1, (now - t0) / dur), e = ease(t);
      Object.keys(to).forEach(function (id) { Object.keys(DEF).forEach(function (k) { disp.rooms[id][k] = mixc(from.rooms[id][k], to[id][k], e); }); });
      disp.ev = from.ev + (tEv - from.ev) * e; render();
      if (t < 1) twRaf = requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- music ---------- */
  var au = null, want = true, musicHidden = false;
  try { want = localStorage.getItem('orca_music') !== 'off'; } catch (e) {}
  try { if (window.ORCA_CFG && ORCA_CFG.audio && ORCA_CFG.audio.music === false) musicHidden = true; } catch (e) {}
  function fade(to, ms) {
    if (!au) return; var from = au.volume, t0 = performance.now();
    (function s(now) { var t = Math.min(1, (now - t0) / ms); au.volume = Math.max(0, Math.min(1, from + (to - from) * t)); if (t < 1) requestAnimationFrame(s); else if (to === 0) au.pause(); })(t0);
  }
  function musicOn() {
    if (!want || musicHidden) return;
    if (!au) { au = new Audio('assets/calm-lounge.mp3'); au.loop = true; au.volume = 0; }
    var p = au.play(); if (p && p.catch) p.catch(function () {}); fade(.5, 1800);
  }
  function musicOff() { fade(0, 700); }

  /* ---------- UI ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function build() {
    root.className = 'res-section'; root.innerHTML = '';
    var head = document.createElement('div'); head.className = 'res-head'; head.id = 'resHead';
    var st = document.createElement('div'); st.className = 'res-stage'; st.id = 'resStage';
    st.innerHTML = '<svg class="res-svg" id="resSvg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img"></svg>' +
      '<div class="res-cover" id="resCover"></div>' +
      '<div class="res-top" id="resTop" hidden></div>' +
      '<div class="res-panel" id="resPanel" hidden></div>' +
      '<div class="res-sum" id="resSum" hidden></div>';
    root.appendChild(head); root.appendChild(st);
    stage = st; svg = st.querySelector('#resSvg'); uiPanel = st.querySelector('#resPanel'); uiTop = st.querySelector('#resTop');
  }
  function renderText() {
    var h = document.getElementById('resHead');
    h.innerHTML = '<span class="res-eyebrow">' + T('The Residence', 'المسكن') + '</span><h2>' + T('Walk through a home that’s <em>yours</em>', 'تجوّل في بيتٍ <em>يشبهك</em>') + '</h2><p>' +
      T('Step inside a model residence. Move between the rooms, change the walls, floors and fabrics, and watch the light turn from day to evening. Every choice is a glimpse of your taste.', 'ادخل إلى مسكنٍ نموذجي. تنقّل بين الغرف، وبدّل ألوان الجدران والأرضيات والأقمشة، وشاهد الضوء ينتقل من النهار إلى المساء. كل اختيار هو لمحة من ذوقك.') + '</p>';
    document.getElementById('resCover').innerHTML = '<div class="res-cover-in"><button type="button" class="res-enter" id="resEnter"><span>' + T('Enter the residence', 'ادخل المسكن') + '</span></button><small>' + T('Design study · illustrative model', 'دراسة تصميمية · نموذج توضيحي') + '</small></div>';
    svg.setAttribute('aria-label', T('Interactive model apartment', 'شقة نموذجية تفاعلية'));
    renderTop(); renderPanel(); renderSum(); if (window.__seedNote) window.__seedNote();
  }
  function renderTop() {
    var h = '<div class="res-chips">' + '<button type="button" data-room="all" class="' + (selRoom === 'all' ? 'on' : '') + '">' + T('Overview', 'نظرة عامة') + '</button>';
    ROOMS.forEach(function (r) { h += '<button type="button" data-room="' + r.id + '" class="' + (selRoom === r.id ? 'on' : '') + '">' + esc(N(r)) + '</button>'; });
    h += '</div><div class="res-tools">' +
      '<button type="button" id="rtLight" title="' + T('Day / Evening', 'نهار / مساء') + '">' + (state.ev ? '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>' : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>') + '<span>' + (state.ev ? T('Evening', 'المساء') : T('Day', 'النهار')) + '</span></button>' +
      '<button type="button" id="rtScope" class="' + (state.scope === 'all' ? 'on' : '') + '">' + (state.scope === 'all' ? T('All rooms', 'كل الغرف') : T('This room', 'هذه الغرفة')) + '</button>' +
      (musicHidden ? '' : '<button type="button" id="rtMusic" class="' + (want ? 'on' : '') + '" title="' + T('Music', 'الموسيقى') + '"><svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></button>') +
      '<button type="button" id="rtReset" title="' + T('Reset', 'إعادة') + '"><svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg></button>' +
      '<button type="button" id="rtDone" class="gold"><span>' + T('Finish', 'إنهاء') + '</span></button></div>';
    uiTop.innerHTML = h;
  }
  function curRoomId() { return selRoom === 'all' ? 'living' : selRoom; }
  function renderPanel() {
    var cur = state.sel[curRoomId()][state.cat], h = '<div class="res-tabs">';
    CATS.forEach(function (c) { h += '<button type="button" data-cat="' + c.id + '" class="' + (state.cat === c.id ? 'on' : '') + '">' + esc(N(c)) + '</button>'; });
    h += '</div><div class="res-sw">';
    OPT[state.cat].forEach(function (o) {
      h += '<button type="button" class="res-swatch' + (cur === o.id ? ' on' : '') + '" data-opt="' + o.id + '" title="' + esc(N(o)) + '" aria-label="' + esc(N(o)) + '" style="--c:' + o.hex + '"></button>';
    });
    h += '</div><div class="res-name">' + esc(N(opt(state.cat, cur))) + '<i>' + (selRoom === 'all' ? T('Living', 'الصالون') : N(ROOMS.filter(function (r) { return r.id === selRoom; })[0])) + (state.scope === 'all' ? ' · ' + T('all rooms', 'كل الغرف') : '') + '</i></div>';
    uiPanel.innerHTML = h;
  }
  function renderSum() {
    var s = document.getElementById('resSum'), L = state.sel[curRoomId()], h = '<div class="res-sum-card"><span class="res-eyebrow">' + T('Your palette', 'لوحتك') + '</span><h3>' + T('This is your taste.', 'هذا ذوقك.') + '</h3><p>' + T('We turn it into a real project, privately and at your pace.', 'نحوّله إلى مشروع حقيقي، بخصوصية وعلى راحتك.') + '</p><div class="res-pal">';
    CATS.forEach(function (c) { var o = opt(c.id, L[c.id]); h += '<div><b style="--c:' + o.hex + '"></b><small>' + esc(N(c)) + '</small><span>' + esc(N(o)) + '</span></div>'; });
    h += '</div><div class="res-sum-act"><button type="button" class="gold" id="rsDisc">' + T('Begin private discovery', 'ابدأ الاستكشاف الخاص') + '</button><button type="button" id="rsCons">' + T('Request a consultation', 'اطلب استشارة') + '</button><button type="button" class="ghost" id="rsBack">' + T('Keep exploring', 'تابع التجول') + '</button></div></div>';
    s.innerHTML = h;
  }

  /* ---------- actions ---------- */
  function goRoom(id, dur) { selRoom = id; renderTop(); renderPanel(); render(); flyTo(fitView(id, id === 'all' ? .06 : .12), dur == null ? 1100 : dur); }
  function apply(cat, id) {
    var ids = state.scope === 'all' ? ROOMS.map(function (r) { return r.id; }) : [curRoomId()];
    ids.forEach(function (r) { state.sel[r][cat] = id; });
    persist(); renderPanel(); tween(null, ids, 450);
  }
  function enter() {
    if (state.entered) return; state.entered = true;
    stopIdle();
    var cov = document.getElementById('resCover'); cov.classList.add('out'); setTimeout(function () { cov.hidden = true; }, 600);
    uiTop.hidden = false; uiPanel.hidden = false; stage.classList.add('live');
    var v = fitView('living', .12), c = { x: v.x + v.w * .2, y: v.y + v.h * .2, w: v.w * .6, h: v.h * .6 };
    selRoom = 'living'; renderTop(); renderPanel(); render();
    setVB(fitView('all', .06)); flyTo(v, 2200);
    musicOn();
  }
  function finish() { document.getElementById('resSum').hidden = false; stage.classList.add('done'); }
  function resumeExplore() { document.getElementById('resSum').hidden = true; stage.classList.remove('done'); }
  function reset() {
    ROOMS.forEach(function (r) { state.sel[r.id] = Object.assign({}, DEF); }); persist(); renderPanel(); renderSum(); tween(state.ev, null, 600);
  }

  /* idle preview: slow day / evening loop while the cover is up */
  var idleT = 0, idleOn = false, visible = false;
  function startIdle() { if (idleT || state.entered || RM) return; idleT = setInterval(function () { if (!visible || state.entered) return; tween(disp.ev > .5 ? 0 : 1, [], 2200); }, 5200); }
  function stopIdle() { clearInterval(idleT); idleT = 0; if (!state.entered) return; tween(state.ev, [], 900); }

  function bind() {
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button,[data-room]'); if (!t) return;
      if (t.id === 'resEnter') return enter();
      if (t.hasAttribute('data-room') && state.entered) return goRoom(t.getAttribute('data-room'));
      if (t.hasAttribute('data-cat')) { state.cat = t.getAttribute('data-cat'); return renderPanel(); }
      if (t.hasAttribute('data-opt')) return apply(state.cat, t.getAttribute('data-opt'));
      if (t.id === 'rtLight') { state.ev = state.ev ? 0 : 1; renderTop(); return tween(state.ev, [], 1400); }
      if (t.id === 'rtScope') { state.scope = state.scope === 'all' ? 'room' : 'all'; renderTop(); return renderPanel(); }
      if (t.id === 'rtMusic') { want = !want; try { localStorage.setItem('orca_music', want ? 'on' : 'off'); } catch (er) {} renderTop(); return want ? musicOn() : musicOff(); }
      if (t.id === 'rtReset') return reset();
      if (t.id === 'rtDone') { renderSum(); return finish(); }
      if (t.id === 'rsBack') return resumeExplore();
      if (t.id === 'rsDisc') { resumeExplore(); try { if (window.dxOpen) window.dxOpen(); } catch (er) {} return; }
      if (t.id === 'rsCons') { resumeExplore(); var c = document.getElementById('consultation'); if (c) c.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); return; }
    });
    document.addEventListener('keydown', function (e) {
      if (!state.entered || !visible) return;
      var ids = ['all'].concat(ROOMS.map(function (r) { return r.id; })), i = ids.indexOf(selRoom);
      if (e.key === 'Escape' && !document.getElementById('resSum').hidden) return resumeExplore();
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { if (e.target.closest && e.target.closest('input,textarea')) return; goRoom(ids[(i + 1) % ids.length]); e.preventDefault(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { if (e.target.closest && e.target.closest('input,textarea')) return; goRoom(ids[(i + ids.length - 1) % ids.length]); e.preventDefault(); }
    });
    var rz = 0; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { setVB(fitView(selRoom === 'all' && !state.entered ? 'all' : selRoom, selRoom === 'all' ? .06 : .12)); }, 120); });
    new MutationObserver(function () { renderText(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['dir', 'lang'] });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting && en[0].intersectionRatio > .15;
      if (!visible && au && !au.paused) musicOff(); else if (visible && state.entered && want) musicOn();
    }, { threshold: [0, .15, .4] }).observe(stage);
    else visible = true;
  }

  /* ---------- seed from the guest's discovery answers ---------- */
  var TASTE = {
    limestone:  { wall: 'ivory', floor: 'limestone', fabric: 'sand', wood: 'oak', accent: 'gold' },
    walnut:     { wall: 'champagne', floor: 'walnut', fabric: 'camel', wood: 'walnut', accent: 'gold' },
    charcoal:   { wall: 'charcoal', floor: 'slate', fabric: 'slate', wood: 'ebony', accent: 'gold' },
    terracotta: { wall: 'terracotta', floor: 'travertine', fabric: 'camel', wood: 'walnut', accent: 'rust' },
    forest:     { wall: 'olive', floor: 'oak', fabric: 'emerald', wood: 'smoked', accent: 'teal' },
    marble:     { wall: 'ivory', floor: 'marble', fabric: 'ivory', wood: 'ash', accent: 'gold' },
    midnight:   { wall: 'navy', floor: 'slate', fabric: 'slate', wood: 'ebony', accent: 'ink' },
    gallery:    { wall: 'greige', floor: 'marble', fabric: 'ivory', wood: 'ash', accent: 'ink' }
  };
  function readAnswers() {
    try { var st = JSON.parse(localStorage.getItem('orca_dx_v1') || 'null'); return st && st.a ? st.a : null; } catch (e) { return null; }
  }
  function validOpt(cat, id) { return OPT[cat].some(function (x) { return x.id === id; }); }
  function seedFromDiscovery(force) {
    var a = readAnswers(); if (!a) return false;
    var at = Array.isArray(a.atmos) ? a.atmos.filter(function (x) { return TASTE[x]; }) : (TASTE[a.atmos] ? [a.atmos] : []);
    if (!at.length) return false;
    if (!force) { try { if (localStorage.getItem('orca_apt')) return false; } catch (e) {} }
    var order = { living: 0, dining: 0, kitchen: 0, master: 1, bath: 2 };
    ROOMS.forEach(function (r) {
      var t = TASTE[at[Math.min(order[r.id] || 0, at.length - 1)]], o = {};
      Object.keys(DEF).forEach(function (k) { o[k] = validOpt(k, t[k]) ? t[k] : DEF[k]; });
      if (a.p_rich === 'pure' && r.id !== 'master' && validOpt('wall', 'ivory') && o.wall !== 'navy' && o.wall !== 'charcoal') o.wall = 'ivory';
      state.sel[r.id] = o;
    });
    state.ev = (a.light === 'lowlit' || a.light === 'golden') ? 1 : 0;
    state.seeded = true; persist();
    try { localStorage.setItem('orca_apt_seeded', '1'); } catch (e) {}
    return true;
  }
  window.__seedNote = function () { seededNote(); };
  function seededNote() {
    var h = document.getElementById('resHead'); if (!h) return;
    var old = h.querySelector('.res-seeded'); if (old) old.remove();
    if (!state.seeded) return;
    var d = document.createElement('div'); d.className = 'res-seeded';
    d.innerHTML = '<span></span>' + T('Pre-styled from your answers: the home we imagine for you. Change anything you like.', 'جُهّز من إجاباتك: البيت الذي نتخيله لك. غيّر فيه ما تشاء.');
    h.appendChild(d);
  }
  window.addEventListener('orca:discovery', function () {
    if (seedFromDiscovery(true)) {
      ROOMS.forEach(function (r) { disp.rooms[r.id] = targetOf(state.sel[r.id]); });
      renderText(); tween(state.ev, null, 900); seededNote();
    }
  });
  try { if (localStorage.getItem('orca_apt_seeded') === '1' && !localStorage.getItem('orca_apt')) localStorage.removeItem('orca_apt_seeded'); } catch (e) {}
  seedFromDiscovery(false);

  build(); renderText(); render(); setVB(fitView('all', .06)); bind(); startIdle(); seededNote();
  window.orcaApartment = function () {
    var L = state.sel.living, o = {}; ROOMS.forEach(function (r) { o[r.id] = Object.assign({}, state.sel[r.id]); });
    return { rooms: o, evening: !!state.ev };
  };
})();
