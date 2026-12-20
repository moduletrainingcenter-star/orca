/* ORCA — invitation-only entry (soft gate). Codes live in Supabase, never in this file. */
(function () {
  var A = window.ORCA_ACCESS || { inviteRequired: true };
  var DB = { url: 'https://kcrcjiytnjwilrcubkuh.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtjcmNqaXl0bmp3aWxyY3Via3VoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMjgwOTcsImV4cCI6MjExMTYwNDA5N30.FIkxGj67ei3S4jdwi_M02TxuD5OudFOJi5aVU7IPr7s' };
  var SK = 'orca_inv', origEnter = window.enterVipExperience, state = { ok: false, label: '' }, panel = null;

  function lang() { try { return currentLang === 'ar' ? 'ar' : 'en'; } catch (e) { return 'en'; } }
  function T(en, ar) { return lang() === 'ar' ? ar : en; }
  function load() { try { var r = JSON.parse(localStorage.getItem(SK) || 'null'); if (r && r.ok) { state.ok = true; state.label = r.label || ''; } } catch (e) {} }
  function save() { try { localStorage.setItem(SK, JSON.stringify({ ok: state.ok, label: state.label })); } catch (e) {} }
  function fire() { try { window.dispatchEvent(new Event('orca:entered')); } catch (e) {} }
  window.orcaInviteLabel = function () { return state.label || ''; };

  function redeem(code) {
    return fetch(DB.url + '/rest/v1/rpc/redeem_invite', { method: 'POST', headers: { apikey: DB.key, Authorization: 'Bearer ' + DB.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_code: code }) })
      .then(function (r) { if (!r.ok) throw new Error('net'); return r.json(); });
  }

  function greet() {
    var g = document.getElementById('gate-greeting');
    var card = document.querySelector('#vip-invitation-gate .orca-card');
    if (!card) return;
    if (!g) { g = document.createElement('p'); g.id = 'gate-greeting'; g.style.cssText = 'color:#DFC48D;font-size:15px;letter-spacing:.04em;margin:0'; card.insertBefore(g, card.children[1] || null); }
    g.style.display = state.label ? '' : 'none';
    g.textContent = state.label ? T('Welcome, ' + state.label, 'أهلًا بك، ' + state.label) : '';
  }

  function welcomeInHero() {
    if (!state.label) return;
    var k = document.getElementById('hero-kicker'); if (!k) return;
    var w = document.getElementById('hero-welcome');
    if (!w) { w = document.createElement('p'); w.id = 'hero-welcome'; w.style.cssText = 'color:#DFC48D;font-size:13px;margin:12px 0 0'; var pill = k.parentNode; pill.parentNode.insertBefore(w, pill.nextSibling); }
    w.textContent = T('Prepared for ' + state.label, 'أُعدّت خصيصًا لـ ' + state.label);
  }

  function showCode() {
    var gate = document.getElementById('vip-invitation-gate'); if (!gate) return;
    var card = gate.querySelector('.orca-card'); if (card) card.style.display = 'none';
    if (!panel) {
      panel = document.createElement('div'); panel.className = 'gc'; gate.appendChild(panel);
      panel.addEventListener('click', function (e) {
        var t = e.target.closest('[data-g]'); if (!t) return;
        if (t.dataset.g === 'go') verify();
        else if (t.dataset.g === 'req') { if (window.dxOpen) window.dxOpen(); }
        else if (t.dataset.g === 'back') { panel.style.display = 'none'; if (card) card.style.display = ''; }
      });
      panel.addEventListener('keydown', function (e) { if (e.key === 'Enter') verify(); });
    }
    panel.style.display = '';
    panel.setAttribute('dir', document.documentElement.dir || 'ltr');
    panel.innerHTML = '<div class="gc-card"><img src="assets/orca-mark.png" alt="ORCA" class="gc-logo"><p class="gc-k">' + T('BY INVITATION ONLY', 'بدعوة خاصة فقط') + '</p><h2 class="gc-h">' + T('Enter your invitation code', 'أدخل كود دعوتك') + '</h2><p class="gc-p">' + T('ORCA welcomes a limited number of private clients. Your code was shared with you personally.', 'تستقبل ORCA عددًا محدودًا من العملاء الخاصين. وصلك الكود بشكل شخصي.') + '</p><input id="gc-in" class="gc-in" dir="ltr" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" placeholder="ORCA-XXXX-XXXX-XXXX" aria-label="' + T('Invitation code', 'كود الدعوة') + '"><div id="gc-err" class="gc-err" role="alert"></div><button type="button" class="gc-btn" data-g="go">' + T('Enter', 'دخول') + '</button><button type="button" class="gc-link" data-g="req">' + T('No code? Request a private invitation', 'ليس لديك كود؟ اطلب دعوة خاصة') + '</button><button type="button" class="gc-link gc-back" data-g="back">' + T('Back', 'رجوع') + '</button></div>';
    setTimeout(function () { var i = document.getElementById('gc-in'); if (i) i.focus(); }, 50);
  }

  function verify() {
    var i = document.getElementById('gc-in'), err = document.getElementById('gc-err'), code = (i.value || '').trim();
    if (code.length < 8) { err.textContent = T('Please enter the full code.', 'من فضلك أدخل الكود كاملًا.'); return; }
    err.textContent = T('Verifying…', 'جارٍ التحقق…');
    redeem(code).then(function (r) {
      if (r && r.ok) { state.ok = true; state.label = r.label || ''; save(); panel.style.display = 'none'; origEnter(); welcomeInHero(); fire(); }
      else err.textContent = T('This code is not valid, has expired, or has reached its limit.', 'هذا الكود غير صالح أو منتهي أو استُنفد عدد مرات استخدامه.');
    }).catch(function () { err.textContent = T('Connection problem. Please try again.', 'مشكلة في الاتصال. حاول مرة أخرى.'); });
  }

  if (typeof origEnter === 'function') {
    window.enterVipExperience = function (langChoice) {
      if (A.inviteRequired === false) { return origEnter.apply(this, arguments); }
      if (langChoice && langChoice !== lang()) { try { toggleLanguage(); } catch (e) {} }
      if (state.ok && (new URLSearchParams(location.search).get('invite') || sessionStorage.getItem('orca_inv_s'))) { try { sessionStorage.setItem('orca_inv_s', '1'); } catch (e) {} origEnter(); welcomeInHero(); fire(); return; }
      if (state.ok) { try { sessionStorage.setItem('orca_inv_s', '1'); } catch (e) {} origEnter(); welcomeInHero(); fire(); return; }
      showCode();
    };
    load();
    var p = new URLSearchParams(location.search), c = p.get('invite');
    function boot() {
      greet();
      if (c) {
        redeem(c).then(function (r) {
          if (r && r.ok) { state.ok = true; state.label = r.label || ''; save(); try { sessionStorage.setItem('orca_inv_s', '1'); } catch (e) {} greet(); }
          try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
        }).catch(function () {});
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
    var tl = window.toggleLanguage; if (typeof tl === 'function') window.toggleLanguage = function () { var r = tl.apply(this, arguments); greet(); welcomeInHero(); if (panel && panel.style.display !== 'none' && document.getElementById('vip-invitation-gate') && !document.getElementById('vip-invitation-gate').classList.contains('hidden')) showCode(); return r; };
  }
})();
