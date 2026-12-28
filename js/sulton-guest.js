// Mehmonlar kirishini jim yozish va faqat adminga ko'rinadigan xabarlar
(function () {
  const SID_KEY = 'sulton_visitor_sid';
  const VISIT_KEY = 'sulton_visit_logged';
  const BACKEND_KEY = 'sulton_backend_url';

  const guestForm = document.getElementById('guest-form');
  const guestMsg = document.getElementById('guest-msg');
  const guestStatus = document.getElementById('guest-status');

  function backendUrl() {
    return (localStorage.getItem(BACKEND_KEY) || (typeof SULTON_BACKEND_URL !== 'undefined' ? SULTON_BACKEND_URL : '') || '').replace(/\/+$/, '');
  }

  function getSid() {
    let sid = '';
    try { sid = localStorage.getItem(SID_KEY) || ''; } catch (e) {}
    if (!sid) {
      sid = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      try { localStorage.setItem(SID_KEY, sid); } catch (e) {}
    }
    return sid;
  }

  function isInstagram() {
    return /Instagram/i.test(navigator.userAgent || '') || /instagram\.com/i.test(document.referrer || '');
  }

  function backendType() {
    const saved = localStorage.getItem('sulton_backend_type') || '';
    if (saved) return saved;
    if (typeof SULTON_BACKEND_TYPE !== 'undefined') return SULTON_BACKEND_TYPE;
    return /firebaseio\.com|firebasedatabase\.app/i.test(backendUrl()) ? 'firebase' : 'restful';
  }

  async function sendRecord(payload) {
    const url = backendUrl();
    if (!url || typeof SultonCrypto === 'undefined' || typeof SULTON_PUBLIC_KEY === 'undefined') return false;
    const enc = await SultonCrypto.encrypt(payload, SULTON_PUBLIC_KEY);
    const ts = Date.now();
    const isFirebase = backendType() === 'firebase';
    const body = isFirebase
      ? { enc: enc, ts: ts }
      : { name: 'Sulton Optom_2', data: { enc: enc, ts: ts } };
    const res = await fetch(url + (isFirebase ? '/records.json' : '/objects'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return true;
  }

  function logVisit() {
    try {
      if (sessionStorage.getItem(VISIT_KEY)) return;
      sessionStorage.setItem(VISIT_KEY, '1');
      sendRecord({
        type: 'visit',
        sid: getSid(),
        ts: Date.now(),
        ig: isInstagram(),
        ref: (document.referrer || '').slice(0, 120)
      }).catch(function () {});
    } catch (e) {}
  }

  function setStatus(text, isError) {
    if (!guestStatus) return;
    guestStatus.textContent = text;
    guestStatus.className = 'gb-status' + (isError ? ' is-error' : ' is-ok');
    if (text) setTimeout(function () {
      if (guestStatus.textContent === text) guestStatus.textContent = '';
    }, 4000);
  }

  function init() {
    // Kirishdar hech qanday oyna yoki savolsiz avtomatik qayd etiladi
    logVisit();

    if (guestForm) {
      guestForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const text = (guestMsg.value || '').trim();
        if (!text) return;
        if (!backendUrl()) {
          setStatus('Ulanish hali sozlanmagan', true);
          return;
        }
        const btn = guestForm.querySelector('button[type=submit]');
        btn.disabled = true;
        setStatus('Yuborilmoqda...', false);
        try {
          await sendRecord({
            type: 'msg',
            m: text.slice(0, 220),
            sid: getSid(),
            ts: Date.now(),
            ig: isInstagram()
          });
          guestMsg.value = '';
          setStatus('Yuborildi ✅', false);
        } catch (err) {
          setStatus('Yuborilmadi, qayta urinib ko\'ring', true);
        } finally {
          btn.disabled = false;
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
