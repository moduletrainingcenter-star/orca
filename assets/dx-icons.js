/* ORCA animated line icons: gold strokes, CSS-animated (see dx.css .ic-*) */
(function (root) {
  var A = 'viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
  function S(b) { return '<svg class="dxi" ' + A + '>' + b + '</svg>'; }
  var I = {
    eye: S('<path d="M5 32C15 15 49 15 59 32 49 49 15 49 5 32Z" class="ic-draw"/><circle cx="32" cy="32" r="8" class="ic-look"/><circle cx="32" cy="32" r="2.6" fill="currentColor" stroke="none" class="ic-look"/><path d="M32 6v5M14 11l3 4M50 11l-3 4" class="ic-twinkle"/>'),
    profile: S('<g class="ic-orbit"><circle cx="32" cy="32" r="26" stroke-dasharray="2 7" opacity=".55"/><circle cx="32" cy="6" r="2.6" fill="currentColor" stroke="none"/></g><circle cx="32" cy="25" r="8" class="ic-float"/><path d="M17 50c0-9 7-14 15-14s15 5 15 14" class="ic-float"/>'),
    heart: S('<path class="ic-beat" d="M32 54S9 40 9 24c0-7 5-12 11-12 5 0 9 3 12 8 3-5 7-8 12-8 6 0 11 5 11 12 0 16-23 30-23 30Z"/><path d="M4 34h10l4-8 6 14 5-9h8" class="ic-pulse-line" opacity=".7"/>'),
    palette: S('<rect x="9" y="16" width="20" height="32" rx="4" class="ic-fan f1"/><rect x="22" y="14" width="20" height="34" rx="4" class="ic-fan f2"/><rect x="35" y="16" width="20" height="32" rx="4" class="ic-fan f3"/><circle cx="19" cy="54" r="2" fill="currentColor" stroke="none" class="ic-twinkle"/>'),
    sun: S('<g class="ic-spin"><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6"/></g><circle cx="32" cy="32" r="11" class="ic-breath"/>'),
    house: S('<path d="M8 30 32 9l24 21" class="ic-draw"/><path d="M14 27v26h36V27" class="ic-draw"/><rect x="27" y="36" width="10" height="17" rx="1.5"/><rect x="18" y="33" width="6" height="7" rx="1" class="ic-glow"/><rect x="40" y="33" width="6" height="7" rx="1" class="ic-glow g2"/>'),
    compass: S('<circle cx="32" cy="32" r="25"/><circle cx="32" cy="32" r="2" fill="currentColor" stroke="none"/><g class="ic-needle"><path d="M32 12l6 20-6 20-6-20z" fill="currentColor" fill-opacity=".14"/></g><path d="M32 4v4M32 56v4M4 32h4M56 32h4" opacity=".6"/>'),
    shield: S('<path d="M32 6 10 14v16c0 14 9 24 22 28 13-4 22-14 22-28V14z" class="ic-draw"/><path d="m21 32 8 8 15-16" class="ic-check"/>'),
    envelope: S('<rect x="7" y="16" width="50" height="34" rx="3"/><path d="M7 19 32 38 57 19" class="ic-flap"/><circle cx="32" cy="38" r="4.5" fill="currentColor" fill-opacity=".25" class="ic-breath"/>'),
    star: S('<g class="ic-spin slow"><path d="M32 6c2 14 6 18 26 26-20 8-24 12-26 26-2-14-6-18-26-26 20-8 24-12 26-26Z"/></g><circle cx="32" cy="32" r="3" fill="currentColor" stroke="none" class="ic-breath"/>'),
    check: S('<circle cx="32" cy="32" r="24" class="ic-draw"/><path d="m20 33 9 9 16-19" class="ic-check"/><path d="M12 12l4 4M52 12l-4 4" opacity=".5" class="ic-twinkle"/>'),
    ripple: S('<circle cx="32" cy="32" r="5" fill="currentColor" stroke="none"/><circle cx="32" cy="32" r="10" class="ic-rip r1"/><circle cx="32" cy="32" r="10" class="ic-rip r2"/><circle cx="32" cy="32" r="10" class="ic-rip r3"/>'),
    people: S('<circle cx="14" cy="26" r="6" class="ic-bob b1"/><circle cx="32" cy="22" r="7" class="ic-bob b2"/><circle cx="50" cy="26" r="6" class="ic-bob b3"/><path d="M5 50c0-7 4-11 9-11M23 50c0-8 4-13 9-13s9 5 9 13M59 50c0-7-4-11-9-11" class="ic-float"/><path d="M28 8l1 3M36 8l-1 3M32 5v3" class="ic-twinkle"/>'),
    door: S('<path d="M12 56V10h40v46" /><path d="M6 56h52"/><g class="ic-door"><rect x="16" y="12" width="32" height="44" rx="1.5" fill="currentColor" fill-opacity=".1"/><circle cx="42" cy="35" r="2" fill="currentColor" stroke="none"/></g>'),
    wave: S('<path d="M10 20v24" class="ic-bar b1"/><path d="M19 12v40" class="ic-bar b2"/><path d="M28 18v28" class="ic-bar b3"/><path d="M37 8v48" class="ic-bar b4"/><path d="M46 16v32" class="ic-bar b5"/><path d="M55 22v20" class="ic-bar b6"/>'),
    leaf: S('<g class="ic-sway"><path d="M32 54V26"/><path d="M32 40C18 40 12 28 14 16c14 0 20 10 18 24Z"/><path d="M32 34c10 0 16-8 16-18-11 0-17 7-16 18Z"/></g><path d="M8 58c6-4 10 4 16 0s10 4 16 0 10 4 16 0" class="ic-water"/>'),
    gate: S('<path d="M8 56V14M56 56V14M8 14h48"/><g class="ic-gate l"><path d="M10 56V20h20v36z" fill="currentColor" fill-opacity=".08"/></g><g class="ic-gate r"><path d="M54 56V20H34v36z" fill="currentColor" fill-opacity=".08"/></g>')
  };
  var ITEM = { l_o1: 'star', l_c1: 'check', l_n1: 'ripple', l_e1: 'people', l_a1: 'heart', l_p1: 'door', l_s3: 'wave', l_r1: 'leaf', privacy: 'gate' };
  function forScreen(sc) {
    if (!sc) return 'spark';
    if (sc.contact) return 'envelope';
    var q = sc.qs || [], has = function (x) { return q.indexOf(x) > -1; };
    if (has('scene')) return 'eye';
    if (has('atmos')) return 'palette';
    if (has('light') || has('p_calm')) return 'sun';
    if (has('hosting') || has('privacy')) return 'house';
    if (has('ptype')) return 'compass';
    if (has('fears') || has('success')) return 'shield';
    if (q.some(function (x) { return /^l_/.test(x); })) return q.some(function (x) { return /^l_(n|s|r|p)/.test(x); }) ? 'heart' : 'profile';
    return 'profile';
  }
  /* strokes draw themselves in when an icon appears */
  function draw(scope) {
    if (!scope || !scope.querySelectorAll || !scope.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    [].forEach.call(scope.querySelectorAll('.dxi'), function (svg, si) {
      [].forEach.call(svg.querySelectorAll('path,circle,rect,line,polyline'), function (el, i) {
        if (/ic-(draw|check|pulse-line)/.test(el.getAttribute('class') || '')) return;
        var L = 0; try { L = el.getTotalLength(); } catch (e) {} if (!L || L < 1) return;
        el.animate([{ strokeDasharray: L + ' ' + L, strokeDashoffset: L }, { strokeDasharray: L + ' ' + L, strokeDashoffset: 0 }], { duration: 1100, delay: 120 + si * 90 + i * 70, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' });
      });
    });
  }
  root.DXICON = { draw: draw, I: I, item: function (id) { return I[ITEM[id]] || ''; }, screen: function (sc) { return I[forScreen(sc)] || ''; }, big: function (k) { return I[k] || ''; } };
})(window);
