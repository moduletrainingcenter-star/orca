/* ORCA site control: loads admin-managed settings (stale-while-revalidate) and exposes window.ORCA_CFG */
(function () {
  var DB = { url: 'https://kcrcjiytnjwilrcubkuh.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtjcmNqaXl0bmp3aWxyY3Via3VoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMjgwOTcsImV4cCI6MjExMTYwNDA5N30.FIkxGj67ei3S4jdwi_M02TxuD5OudFOJi5aVU7IPr7s' };
  var CK = 'orca_cfg_v1', cfg = {};
  try { cfg = JSON.parse(localStorage.getItem(CK) || '{}') || {}; } catch (e) { cfg = {}; }
  function apply(c) {
    window.ORCA_CFG = c;
    var ac = c.access; if (ac && typeof ac.inviteRequired === 'boolean') { window.ORCA_ACCESS = window.ORCA_ACCESS || {}; window.ORCA_ACCESS.inviteRequired = ac.inviteRequired; }
    var ct = c.contact; if (ct) { window.ORCA_CONTACT = window.ORCA_CONTACT || {}; if (typeof ct.email === 'string') window.ORCA_CONTACT.email = ct.email; if (typeof ct.whatsapp === 'string') window.ORCA_CONTACT.whatsapp = ct.whatsapp; }
    try { document.dispatchEvent(new CustomEvent('orca:cfg')); } catch (e) {}
  }
  apply(cfg);
  try {
    fetch(DB.url + '/rest/v1/orca_settings?select=key,value', { headers: { apikey: DB.key, Authorization: 'Bearer ' + DB.key } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (rows) { var c = {}; (rows || []).forEach(function (r) { c[r.key] = r.value; }); try { localStorage.setItem(CK, JSON.stringify(c)); } catch (e) {} apply(c); })
      .catch(function () {});
  } catch (e) {}
})();
