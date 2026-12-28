// Mehmonning Instagram akkaunti, kirish hisobi va faqat adminga ko'rinadigan xabarlar
(function () {
  const NAME_KEY = 'sulton_ig_username';
  const SID_KEY = 'sulton_visitor_sid';
  const VISIT_KEY = 'sulton_visit_logged';
  const BACKEND_KEY = 'sulton_backend_url';

  const igModal = document.getElementById('ig-modal');
  const igForm = document.getElementById('ig-form');
  const igInput = document.getElementById('ig-input');
  const igSkip = document.getElementById('ig-skip');
  const igEditBtn = document.getElementById('ig-edit-btn');
  const igLabel = document.getElementById('ig-label');
  const guestForm = document.getElementById('guest-form');
  const guestIg = document.getElementById('guest-ig');
  const guestMsg = document.getElementById('guest-msg');
  const guestStatus = document.getElementById('guest-status');

  function backendUrl() {
    return (localStorage.getItem(BACKEND_KEY) || (typeof SULTON_BACKEND_URL !== 'undefined' ? SULTON_BACKEND_URL : '') || '').replace(/\/+$/, '');
  }

  function normalizeHandle(raw) {
    const u = String(raw || '').trim().replace(/^@+/, '').replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 30);
    return u ? '@' + u : '';
  }

  function getHandle() {
    try { return localStorage.getItem(NAME_KEY) || ''; } catch (e) { return ''; }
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

  function showHandle() {
    const h = getHandle();
    if (igLabel) igLabel.textContent = h ? h : 'Instagram';
    if (guestIg && !guestIg.value) guestIg.value = h;
  }

  async function sendRecord(payload) {
    const url = backendUrl();
    if (!url || typeof SultonCrypto === 'undefined' || typeof SULTON_PUBLIC_KEY === 'undefined') return false;
    const enc = await SultonCrypto.encrypt(payload, SULTON_PUBLIC_KEY);
    const res = await fetch(url + '/records.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enc: enc, ts: Date.now() })
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return true;
  }

  async function logVisit() {
    try {
      if (sessionStorage.getItem(VISIT_KEY)) return;
      sessionStorage.setItem(VISIT_KEY, '1');
      await sendRecord({ type: 'visit', u: getHandle(), sid: getSid(), ts: Date.now() });
    } catch (e) {}
  }

  function openModal() {
    if (!igModal) return;
    if (igInput) igInput.value = (getHandle() || '').replace(/^@/, '');
    igModal.classList.add('show');
    igModal.setAttribute('aria-hidden', 'false');
    setTimeout(function () { if (igInput) igInput.focus(); }, 60);
  }

  function closeModal() {
    if (!igModal) return;
    igModal.classList.remove('show');
    igModal.setAttribute('aria-hidden', 'true');
  }

  function saveHandle(raw) {
    const handle = normalizeHandle(raw);
    try {
      if (handle) localStorage.setItem(NAME_KEY, handle);
      else localStorage.removeItem(NAME_KEY);
    } catch (e) {}
    showHandle();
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
    showHandle();

    if (igForm) {
      igForm.addEventListener('submit', function (e) {
        e.preventDefault();
        saveHandle(igInput.value);
        closeModal();
        logVisit();
      });
    }
    if (igSkip) {
      igSkip.addEventListener('click', function () {
        saveHandle('');
        closeModal();
        logVisit();
      });
    }
    if (igEditBtn) {
      igEditBtn.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
      });
    }

    if (guestForm) {
      guestForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const text = (guestMsg.value || '').trim();
        if (!text) return;
        const handle = normalizeHandle(guestIg.value || getHandle());
        saveHandle(handle);
        if (!backendUrl()) {
          setStatus('Ulanish hali sozlanmagan', true);
          return;
        }
        guestForm.querySelector('button[type=submit]').disabled = true;
        setStatus('Yuborilmoqda...', false);
        try {
          await sendRecord({ type: 'msg', u: handle || '@mehmon', m: text.slice(0, 160), sid: getSid(), ts: Date.now() });
          guestMsg.value = '';
          setStatus('Yuborildi ✅ Faqat do\'kon egasi ko\'radi', false);
        } catch (err) {
          setStatus('Yuborilmadi, qayta urinib ko\'ring', true);
        } finally {
          guestForm.querySelector('button[type=submit]').disabled = false;
        }
      });
    }

    // Birinchi kirishda Instagram akkauntini so'rash
    if (getHandle()) {
      logVisit();
    } else {
      openModal();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
