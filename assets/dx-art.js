/* ORCA Private Discovery: illustrated answer cards (drawn in code, no external images) */
(function () {
  var TONES = [['#3A2C20', '#8B6B45'], ['#1F2F2A', '#4F6B52'], ['#2A2F3A', '#6D7A8C'], ['#3B2227', '#9A5A5A'], ['#2D2A22', '#A58140'], ['#202528', '#58656C'], ['#33261C', '#B9915C'], ['#1D2A33', '#5C86A0'], ['#2B2420', '#8F7A63'], ['#262A22', '#7E8C5E']];
  var G = '#F1E3C0';
  var I = {
    moon: '<path d="M6 -22 A22 22 0 1 0 24 8 A17 17 0 0 1 6 -22Z"/><path d="M-22 -18 v6 M-25 -15 h6" />',
    lamp: '<path d="M-14 -2 L14 -2 L9 -22 L-9 -22Z"/><path d="M0 -2 V16 M-10 18 H10"/><path d="M-22 -10 q-4 6 0 12 M22 -10 q4 6 0 12" opacity=".6"/>',
    chat: '<path d="M-26 -18 h26 a6 6 0 0 1 6 6 v8 a6 6 0 0 1 -6 6 h-12 l-8 8 v-8 h-6 a6 6 0 0 1 -6 -6 v-8 a6 6 0 0 1 6 -6z"/><path d="M4 2 h18 a6 6 0 0 1 6 6 v6 a6 6 0 0 1 -6 6 h-4 v7 l-8 -7 h-6"/>',
    horizon: '<path d="M-28 12 H28"/><path d="M-15 12 A15 15 0 0 1 15 12"/><path d="M0 -12 V-20 M-18 -4 l-6 -5 M18 -4 l6 -5"/><path d="M-20 20 H20" opacity=".5"/>',
    cloud: '<path d="M-18 14 a10 10 0 0 1 2 -19 a14 14 0 0 1 27 3 a8 8 0 0 1 1 16z"/><path d="M-10 22 H12" opacity=".5"/>',
    sunlow: '<path d="M-28 14 H28"/><path d="M-16 14 A16 16 0 0 1 16 14"/><path d="M-26 4 H-20 M20 4 H26 M-18 -8 l4 4 M18 -8 l-4 4 M0 -16 V-10"/>',
    half: '<circle r="20"/><path d="M0 -20 A20 20 0 0 1 0 20Z" fill="' + G + '" stroke="none" opacity=".85"/>',
    candle: '<rect x="-7" y="-4" width="14" height="26" rx="2"/><path d="M0 -6 C-8 -14 0 -18 0 -26 C8 -18 8 -12 0 -6Z"/>',
    chair: '<path d="M-14 -4 V-20 a4 4 0 0 1 4 -4 h20 a4 4 0 0 1 4 4 V-4"/><path d="M-18 -4 h36 v14 h-36z M-14 10 V20 M14 10 V20"/>',
    round: '<circle r="9"/><circle cx="0" cy="-20" r="4"/><circle cx="0" cy="20" r="4"/><circle cx="-22" cy="0" r="4"/><circle cx="22" cy="0" r="4"/>',
    table: '<rect x="-24" y="-5" width="48" height="10" rx="3"/><circle cx="-16" cy="-15" r="3.5"/><circle cx="0" cy="-15" r="3.5"/><circle cx="16" cy="-15" r="3.5"/><circle cx="-16" cy="15" r="3.5"/><circle cx="0" cy="15" r="3.5"/><circle cx="16" cy="15" r="3.5"/>',
    crowd: '<circle r="11"/><circle cx="0" cy="-23" r="3.5"/><circle cx="16" cy="-16" r="3.5"/><circle cx="23" cy="0" r="3.5"/><circle cx="16" cy="16" r="3.5"/><circle cx="0" cy="23" r="3.5"/><circle cx="-16" cy="16" r="3.5"/><circle cx="-23" cy="0" r="3.5"/><circle cx="-16" cy="-16" r="3.5"/>',
    villa: '<path d="M-28 4 L0 -20 L28 4"/><path d="M-20 0 V20 H20 V0"/><path d="M-6 20 V6 H6 V20"/><path d="M14 -10 V-18 H20 V-6" opacity=".7"/>',
    tower: '<path d="M-11 22 V-14 H11 V22"/><path d="M-11 -2 H11 M-11 8 H11 M-4 -24 H4 V-14"/><path d="M-20 22 H20"/>',
    reno: '<path d="M-26 6 L0 -16 L26 6"/><path d="M-18 2 V20 H18 V2"/><path d="M8 -2 l10 10 M14 -8 l-6 6 l8 8 l6 -6z" opacity=".85"/>',
    bed: '<path d="M-26 16 V-10 M-26 6 H26 V16 M26 6 V16"/><path d="M-26 -2 H-6 a4 4 0 0 1 4 4 V6"/><rect x="2" y="-6" width="20" height="12" rx="3"/>',
    dots: '<circle cx="-14" r="4"/><circle r="4"/><circle cx="14" r="4"/>',
    trio: '<circle cx="-16" cy="-6" r="6"/><circle cy="-10" r="7"/><circle cx="16" cy="-6" r="6"/><path d="M-26 20 a10 10 0 0 1 20 0 M-10 20 a10 10 0 0 1 20 0 M6 20 a10 10 0 0 1 20 0"/>',
    tree: '<circle cy="-8" r="16"/><path d="M0 8 V22 M-12 22 H12"/><path d="M-6 -10 q6 -6 12 0" opacity=".6"/>',
    toast: '<path d="M-16 -18 h12 l-2 14 a4 4 0 0 1 -8 0z M-10 -4 V14 M-16 16 h12"/><path d="M4 -18 h12 l-2 14 a4 4 0 0 1 -8 0z M10 -4 V14 M4 16 h12"/>',
    sun: '<circle r="9"/><path d="M0 -24 V-16 M0 16 V24 M-24 0 H-16 M16 0 H24 M-17 -17 l6 6 M11 11 l6 6 M17 -17 l-6 6 M-11 11 l-6 6"/>',
    hatch: '<rect x="-20" y="-20" width="40" height="40" rx="3"/><path d="M-20 -6 L-6 -20 M-20 8 L8 -20 M-20 20 L20 -20 M-8 20 L20 -8 M6 20 L20 6"/>',
    ruler: '<rect x="-24" y="-8" width="48" height="16" rx="2"/><path d="M-16 -8 v6 M-8 -8 v9 M0 -8 v6 M8 -8 v9 M16 -8 v6"/>',
    sound: '<path d="M-22 -8 H-12 L2 -20 V20 L-12 8 H-22Z"/><path d="M10 -10 q8 10 0 20 M16 -16 q14 16 0 32" opacity=".7"/>',
    scent: '<path d="M-6 22 C-20 10 -4 4 -8 -8 C-10 -16 2 -18 2 -26"/><path d="M8 22 C20 12 4 6 10 -6" opacity=".7"/>',
    window: '<rect x="-18" y="-22" width="36" height="44" rx="2"/><path d="M0 -22 V22 M-18 0 H18"/>',
    stone: '<path d="M-24 8 L-14 -14 L6 -20 L24 -6 L20 14 L-6 20Z"/><path d="M-14 -14 L-6 20 M6 -20 L-2 2 L24 -6" opacity=".55"/>',
    rings: '<circle r="20"/><circle r="13"/><circle r="6"/><path d="M0 -20 L3 -13" opacity=".6"/>',
    metal: '<rect x="-16" y="-22" width="32" height="44" rx="6"/><path d="M-8 -16 V16" opacity=".6"/>',
    glass: '<path d="M-20 -22 H14 L20 -16 V22 H-14 L-20 16Z"/><path d="M-8 -12 L6 -26 M-2 4 L12 -10" opacity=".6"/>',
    plaster: '<path d="M-26 -10 q13 -12 26 0 t26 0 M-26 2 q13 -12 26 0 t26 0 M-26 14 q13 -12 26 0 t26 0"/>',
    weave: '<path d="M-24 -16 H24 M-24 -5 H24 M-24 6 H24 M-24 17 H24 M-16 -24 V24 M-5 -24 V24 M6 -24 V24 M17 -24 V24" opacity=".8"/>',
    leather: '<rect x="-24" y="-16" width="48" height="32" rx="6"/><rect x="-19" y="-11" width="38" height="22" rx="4" stroke-dasharray="3 3" opacity=".7"/>',
    marble: '<rect x="-22" y="-22" width="44" height="44" rx="2"/><path d="M-22 -4 q12 -14 22 0 t22 -8 M-10 22 q4 -14 14 -18" opacity=".7"/>',
    concrete: '<rect x="-24" y="-16" width="48" height="32" rx="2"/><circle cx="-12" cy="-6" r="1.6" fill="' + G + '"/><circle cx="6" cy="4" r="1.6" fill="' + G + '"/><circle cx="14" cy="-8" r="1.6" fill="' + G + '"/><circle cx="-6" cy="9" r="1.6" fill="' + G + '"/>',
    water: '<path d="M-26 -8 q6.5 -8 13 0 t13 0 t13 0 t13 0 M-26 4 q6.5 -8 13 0 t13 0 t13 0 t13 0 M-26 16 q6.5 -8 13 0 t13 0 t13 0 t13 0"/>',
    land: '<path d="M-28 14 H28 M-20 14 l10 -10 l8 6 l10 -12 l12 16" /><circle cx="18" cy="-14" r="5"/>',
    shell: '<path d="M-22 20 V-8 H22 V20 M-22 -8 L0 -22 L22 -8 M-22 4 H22 M-8 -8 V20 M8 -8 V20" opacity=".9"/>',
    home2: '<path d="M-24 4 L0 -18 L24 4 M-18 0 V20 H18 V0 M-5 20 V8 H5 V20"/><circle cx="14" cy="-8" r="3" opacity=".7"/>',
    quest: '<path d="M-8 -12 a8 8 0 1 1 12 7 c-4 3 -4 4 -4 8 M0 18 v.1"/>',
    arch: '<path d="M-26 20 H26 M-18 20 V-8 L0 -22 L18 -8 V20 M-8 20 V4 H8 V20"/>',
    sofa: '<path d="M-24 4 V-6 a6 6 0 0 1 6 -6 h36 a6 6 0 0 1 6 6 V4"/><path d="M-28 4 h56 v12 h-56z M-22 16 V22 M22 16 V22"/>',
    trees: '<circle cx="-12" cy="-6" r="11"/><circle cx="12" cy="-2" r="9"/><path d="M-12 5 V20 M12 7 V20 M-24 20 H24"/>',
    chair2: '<path d="M-10 -22 V6 M-10 -8 H10 M10 -8 V6 M-14 6 H14 M-10 6 V22 M10 6 V22"/>',
    bulb: '<path d="M-10 6 a14 14 0 1 1 20 0 c-4 4 -4 6 -4 10 h-12 c0 -4 0 -6 -4 -10z"/><path d="M-6 22 H6 M-4 19 H4"/>',
    key: '<circle cx="-12" cy="0" r="9"/><path d="M-3 0 H24 M16 0 V10 M24 0 V8"/>'
  };
  function svg(name, i) {
    var t = TONES[i % TONES.length], id = 'dxg' + Math.random().toString(36).slice(2, 7);
    return '<svg viewBox="0 0 120 80" aria-hidden="true" focusable="false"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + t[0] + '"/><stop offset="1" stop-color="' + t[1] + '"/></linearGradient></defs><rect width="120" height="80" fill="url(#' + id + ')"/><circle cx="96" cy="-6" r="34" fill="rgba(255,255,255,.07)"/><g transform="translate(60 40) scale(.92)" fill="none" stroke="' + G + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (I[name] || I.dots) + '</g></svg>';
  }
  var MAP = {
    scene: ['moon', 'lamp', 'chat', 'horizon'],
    light: ['cloud', 'sunlow', 'half', 'candle'],
    hosting: ['chair', 'round', 'table', 'crowd'],
    ptype: ['villa', 'tower', 'reno', 'bed', 'quest'],
    recharge: ['moon', 'trio', 'tree', 'toast'],
    entry: ['sun', 'hatch', 'ruler', 'sound', 'scent', 'window'],
    materials: ['stone', 'rings', 'metal', 'glass', 'plaster', 'weave', 'leather', 'marble', 'concrete', 'water'],
    stage: ['land', 'shell', 'home2', 'quest'],
    disciplines: ['arch', 'sofa', 'trees', 'chair2', 'bulb', 'key']
  };
  var ART = {};
  Object.keys(MAP).forEach(function (q) { ART[q] = MAP[q].map(function (n, i) { return svg(n, i + (q.length % 3)); }); });
  window.DXART = ART;
})();
