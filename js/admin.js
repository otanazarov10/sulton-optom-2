// Admin panel logikasi
(function () {
  // Login
  const loginSection = document.getElementById('login-section');
  const adminPanel = document.getElementById('admin-panel');
  const loginForm = document.getElementById('login-form');
  const loginUsername = document.getElementById('login-username');
  const loginPassword = document.getElementById('login-password');
  const loginError = document.getElementById('login-error');
  const logoutBtn = document.getElementById('logout-btn');

  // Stats
  const statTotal = document.getElementById('stat-total');
  const statAvailable = document.getElementById('stat-available');
  const statOut = document.getElementById('stat-out');
  const statCats = document.getElementById('stat-cats');

  // Form
  const form = document.getElementById('product-form');
  const formTitle = document.getElementById('form-title');
  const productId = document.getElementById('product-id');
  const nameInput = document.getElementById('product-name');
  const priceInput = document.getElementById('product-price');
  const unitInput = document.getElementById('product-unit');
  const categoryInput = document.getElementById('product-category');
  const imageInput = document.getElementById('product-image');
  const imageFileInput = document.getElementById('product-image-file');
  const availableInput = document.getElementById('product-available');
  const formMessage = document.getElementById('form-message');
  const cancelEditBtn = document.getElementById('cancel-edit-btn');
  const categorySuggestions = document.getElementById('category-suggestions');

  // Table
  const tbody = document.getElementById('products-tbody');
  const adminEmpty = document.getElementById('admin-empty');
  const resetDataBtn = document.getElementById('reset-data-btn');

  // GitHub sync
  const syncBtn = document.getElementById('sync-btn');
  const pullGithubBtn = document.getElementById('pull-github-btn');
  const exportBtn = document.getElementById('export-btn');
  const exportBox = document.getElementById('export-box');
  const githubToken = document.getElementById('github-token');
  const syncMessage = document.getElementById('sync-message');

  // Visitors / private chat
  const refreshVisitorsBtn = document.getElementById('refresh-visitors-btn');
  const visitsToday = document.getElementById('visits-today');
  const visitsTotal = document.getElementById('visits-total');
  const visitorsUnique = document.getElementById('visitors-unique');
  const msgsTotal = document.getElementById('msgs-total');
  const visitorMsg = document.getElementById('visitor-msg');
  const visitorsList = document.getElementById('visitors-list');
  const messagesList = document.getElementById('messages-list');
  const firebaseUrlInput = document.getElementById('firebase-url');
  const saveFirebaseBtn = document.getElementById('save-firebase-btn');
  const adminKeyInput = document.getElementById('admin-key');
  const adminKeyFile = document.getElementById('admin-key-file');
  const saveAdminKeyBtn = document.getElementById('save-admin-key-btn');
  let visitorsTimer = null;

  // Password
  const passwordForm = document.getElementById('password-form');
  const newPassword = document.getElementById('new-password');
  const newPassword2 = document.getElementById('new-password2');
  const passwordMessage = document.getElementById('password-message');

  // Modal
  const modal = document.getElementById('confirm-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const confirmCancel = document.getElementById('confirm-cancel');
  const confirmOk = document.getElementById('confirm-ok');
  const confirmMessage = document.getElementById('confirm-message');
  let confirmAction = null;

  const yearEl = document.getElementById('footer-year');

  let products = [];

  function init() {
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    bindEvents();
    if (isLoggedIn()) {
      showPanel();
    } else {
      showLogin();
    }
  }

  function bindEvents() {
    loginForm.addEventListener('submit', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    form.addEventListener('submit', handleSave);
    cancelEditBtn.addEventListener('click', resetForm);
    resetDataBtn.addEventListener('click', handleResetData);
    passwordForm.addEventListener('submit', handlePasswordChange);
    if (syncBtn) syncBtn.addEventListener('click', function () { publishToGithub(false); });
    if (pullGithubBtn) pullGithubBtn.addEventListener('click', pullFromGithub);
    if (exportBtn) exportBtn.addEventListener('click', exportProducts);
    if (githubToken) {
      githubToken.value = localStorage.getItem('oziq_github_token') || '';
    }
    if (firebaseUrlInput) firebaseUrlInput.value = getBackendUrl();
    if (adminKeyInput) adminKeyInput.value = localStorage.getItem('sulton_admin_key') || '';
    if (refreshVisitorsBtn) refreshVisitorsBtn.addEventListener('click', refreshVisitors);
    if (saveFirebaseBtn) saveFirebaseBtn.addEventListener('click', saveFirebaseUrl);
    if (saveAdminKeyBtn) saveAdminKeyBtn.addEventListener('click', saveAdminKey);
    if (adminKeyFile) adminKeyFile.addEventListener('change', function () {
      const f = adminKeyFile.files && adminKeyFile.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = function () {
        if (adminKeyInput) adminKeyInput.value = String(reader.result || '').trim();
        saveAdminKey();
      };
      reader.readAsText(f);
    });

    modalBackdrop.addEventListener('click', closeModal);
    confirmCancel.addEventListener('click', closeModal);
    confirmOk.addEventListener('click', function () {
      if (typeof confirmAction === 'function') confirmAction();
      closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });
  }

  /* ---------- Auth ---------- */
  function showLogin() {
    loginSection.style.display = 'block';
    adminPanel.style.display = 'none';
    loginUsername.value = '';
    loginPassword.value = '';
    hideMessage(loginError);
  }

  function showPanel() {
    loginSection.style.display = 'none';
    adminPanel.style.display = 'block';
    products = loadProducts();
    refreshUI();
    loadPrivateKeyFromGithub().then(refreshVisitors);
    if (!visitorsTimer) {
      const isFirebase = getBackendType() === 'firebase';
      function autoRefresh() {
        if (document.hidden) return;
        if (!isFirebase) {
          const day = new Date().toLocaleDateString('sv-SE');
          const k = 'sulton_auto_poll_' + day;
          const n = Number(localStorage.getItem(k) || '0');
          if (n >= 30) return; // vaqtinchalik bepul bazaning kunlik limitini asrash
          localStorage.setItem(k, String(n + 1));
        }
        refreshVisitors();
      }
      visitorsTimer = setInterval(autoRefresh, isFirebase ? 5000 : 60000);
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) autoRefresh();
      });
    }
  }

  function handleLogin(e) {
    e.preventDefault();
    const user = (loginUsername.value || '').trim();
    const pass = loginPassword.value;
    if (user === getAdminUser() && pass === getAdminPassword()) {
      setLoggedIn(true);
      hideMessage(loginError);
      showPanel();
    } else {
      showMessage(loginError, 'Login yoki parol noto\'g\'ri. Qayta urinib ko\'ring.', 'error');
    }
  }

  function handleLogout() {
    setLoggedIn(false);
    if (visitorsTimer) { clearInterval(visitorsTimer); visitorsTimer = null; }
    resetForm();
    showLogin();
  }

  /* ---------- UI ---------- */
  function refreshUI() {
    renderStats();
    renderTable();
    renderCategorySuggestions();
  }

  function renderStats() {
    const total = products.length;
    const available = products.filter(p => p.available).length;
    const out = total - available;
    const cats = new Set(products.map(p => (p.category || 'Boshqa').trim())).size;
    statTotal.textContent = total;
    statAvailable.textContent = available;
    statOut.textContent = out;
    statCats.textContent = cats;
  }

  function renderCategorySuggestions() {
    const cats = Array.from(new Set(products.map(p => (p.category || '').trim()).filter(Boolean))).sort((a,b) => a.localeCompare(b, 'uz'));
    categorySuggestions.innerHTML = cats.map(c => `<option value="${escapeAttr(c)}"></option>`).join('');
  }

  function renderTable() {
    if (products.length === 0) {
      tbody.innerHTML = '';
      adminEmpty.style.display = 'block';
      return;
    }
    adminEmpty.style.display = 'none';

    // Sort: available first, then by name
    const sorted = [...products].sort((a, b) => {
      if (a.available !== b.available) return a.available ? -1 : 1;
      return (a.name || '').localeCompare(b.name || '', 'uz');
    });

    tbody.innerHTML = sorted.map((p, idx) => {
      const available = p.available === true;
      const statusClass = available ? 'ok' : 'out';
      const statusText = available ? 'Bor' : 'Qolmadi';
      const toggleText = available ? 'Qolmadi' : 'Bor qilish';
      const imgVal = (p.image || '').trim();
      const isImg = /^(https?:\/\/|data:image\/|\.\/|images\/)/i.test(imgVal) || /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(imgVal);
      const icon = isImg
        ? `<img src="${escapeAttr(imgVal)}" alt="" style="width:36px;height:36px;object-fit:cover;border-radius:6px;vertical-align:middle;margin-right:8px;border:1px solid #e6e1da;background:#f7f4ef;" onerror="this.style.display='none'">`
        : (imgVal ? escapeHtml(imgVal) + ' ' : '');
      return `
        <tr data-id="${p.id}">
          <td class="num">${idx + 1}</td>
          <td>
            <span class="prod-name">${icon}${escapeHtml(p.name || '')}</span>
            <span class="prod-meta">${escapeHtml(p.unit || '')}</span>
          </td>
          <td>${escapeHtml(p.category || '')}</td>
          <td class="price-cell">${formatPrice(p.price)}</td>
          <td><span class="status-pill ${statusClass}">${statusText}</span></td>
          <td>
            <div class="row-actions">
              <button type="button" class="action-btn" data-action="toggle" data-id="${p.id}" title="Holatini o'zgartirish">${toggleText}</button>
              <button type="button" class="action-btn edit" data-action="edit" data-id="${p.id}">Tahrirlash</button>
              <button type="button" class="action-btn delete" data-action="delete" data-id="${p.id}">O'chirish</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    // Attach events
    tbody.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', handleRowAction);
    });
  }

  function handleRowAction(e) {
    const btn = e.currentTarget;
    const action = btn.getAttribute('data-action');
    const id = Number(btn.getAttribute('data-id'));
    const product = products.find(p => Number(p.id) === id);
    if (!product) return;

    if (action === 'toggle') {
      product.available = !product.available;
      saveProducts(products);
      autoPublish();
      refreshUI();
      showMessage(formMessage, `"${product.name}" holati yangilandi.`, 'success');
      autoHideMessage(formMessage);
    } else if (action === 'edit') {
      startEdit(product);
    } else if (action === 'delete') {
      openConfirm(`"${product.name}" mahsulotini o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi.`, function () {
        products = products.filter(p => Number(p.id) !== id);
        saveProducts(products);
        autoPublish();
        if (String(productId.value) === String(id)) resetForm();
        refreshUI();
        showMessage(formMessage, 'Mahsulot o\'chirildi.', 'success');
        autoHideMessage(formMessage);
      });
    }
  }

  /* ---------- Form ---------- */
  function startEdit(product) {
    formTitle.textContent = 'Mahsulotni tahrirlash';
    productId.value = product.id;
    nameInput.value = product.name || '';
    priceInput.value = product.price ?? '';
    unitInput.value = product.unit || '';
    categoryInput.value = product.category || '';
    imageInput.value = product.image || '';
    availableInput.checked = !!product.available;
    cancelEditBtn.style.display = 'inline-flex';
    hideMessage(formMessage);
    // Scroll form into view on small screens
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    nameInput.focus();
  }

  function resetForm() {
    formTitle.textContent = 'Yangi mahsulot qo\'shish';
    form.reset();
    if (imageFileInput) imageFileInput.value = '';
    productId.value = '';
    availableInput.checked = true;
    cancelEditBtn.style.display = 'none';
    hideMessage(formMessage);
  }

  async function handleSave(e) {
    e.preventDefault();
    hideMessage(formMessage);

    const name = nameInput.value.trim();
    const price = Number(priceInput.value);
    const unit = unitInput.value.trim();
    const category = categoryInput.value.trim();
    let image = imageInput.value.trim();
    const available = availableInput.checked;

    if (!name) {
      showMessage(formMessage, 'Mahsulot nomini kiriting.', 'error');
      nameInput.focus();
      return;
    }
    if (!Number.isFinite(price) || price < 0) {
      showMessage(formMessage, 'Narxni to\'g\'ri kiriting (0 yoki undan katta).', 'error');
      priceInput.focus();
      return;
    }
    if (!category) {
      showMessage(formMessage, 'Kategoriyani kiriting.', 'error');
      categoryInput.focus();
      return;
    }

    if (imageFileInput && imageFileInput.files && imageFileInput.files[0]) {
      const token = (githubToken.value || '').trim() || localStorage.getItem('oziq_github_token') || '';
      if (!token) {
        showMessage(formMessage, 'Rasm yuklash uchun GitHub token kiriting.', 'error');
        return;
      }
      try {
        image = await uploadImageToGithub(imageFileInput.files[0], token);
      } catch (err) {
        showMessage(formMessage, 'Rasm yuklanmadi: ' + (err && err.message ? err.message : String(err)), 'error');
        return;
      }
    }

    const idVal = productId.value;
    if (idVal) {
      // Update
      const idx = products.findIndex(p => String(p.id) === String(idVal));
      if (idx === -1) {
        showMessage(formMessage, 'Mahsulot topilmadi.', 'error');
        return;
      }
      products[idx] = {
        ...products[idx],
        name,
        price,
        unit: unit || products[idx].unit || '',
        category,
        image: image || '📦',
        available
      };
      saveProducts(products);
      autoPublish();
      refreshUI();
      showMessage(formMessage, 'Mahsulot yangilandi.', 'success');
      // keep form in edit? no, reset
      const savedName = name;
      resetForm();
      showMessage(formMessage, `"${savedName}" yangilandi.`, 'success');
      autoHideMessage(formMessage);
    } else {
      // Create
      const newProduct = {
        id: nextId(products),
        name,
        price,
        unit: unit || 'dona',
        category,
        image: image || '📦',
        available
      };
      products.push(newProduct);
      saveProducts(products);
      autoPublish();
      refreshUI();
      resetForm();
      showMessage(formMessage, `"${newProduct.name}" qo'shildi.`, 'success');
      autoHideMessage(formMessage);
    }
  }

  function handleResetData() {
    openConfirm('Barcha mahsulotlar boshlang\'ich holatga qaytariladi. Qo\'shgan/o\'zgartirganlaringiz yo\'qoladi. Davom etasizmi?', function () {
      products = [...DEFAULT_PRODUCTS];
      saveProducts(products);
      autoPublish();
      resetForm();
      refreshUI();
      showMessage(formMessage, 'Boshlang\'ich ma\'lumotlar qaytarildi.', 'success');
      autoHideMessage(formMessage);
    });
  }

  /* ---------- Password ---------- */
  function handlePasswordChange(e) {
    e.preventDefault();
    hideMessage(passwordMessage);
    const p1 = newPassword.value;
    const p2 = newPassword2.value;
    if (!p1 || p1.length < 4) {
      showMessage(passwordMessage, 'Parol kamida 4 ta belgidan iborat bo\'lishi kerak.', 'error');
      return;
    }
    if (p1 !== p2) {
      showMessage(passwordMessage, 'Parollar mos kelmadi.', 'error');
      return;
    }
    setAdminPassword(p1);
    newPassword.value = '';
    newPassword2.value = '';
    showMessage(passwordMessage, 'Parol muvaffaqiyatli yangilandi.', 'success');
    autoHideMessage(passwordMessage);
  }

  /* ---------- Modal ---------- */
  function openConfirm(message, onOk) {
    confirmMessage.textContent = message;
    confirmAction = onOk;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    confirmOk.focus();
  }

  function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    confirmAction = null;
  }

  /* ---------- Helpers ---------- */
  function showMessage(el, text, type) {
    el.textContent = text;
    el.className = 'form-message show ' + (type || '');
  }
  function hideMessage(el) {
    el.textContent = '';
    el.className = 'form-message';
  }
  function autoHideMessage(el) {
    setTimeout(() => { hideMessage(el); }, 3500);
  }
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
  function escapeAttr(str) {
    return escapeHtml(str).replace(/`/g, '&#096;');
  }

  /* ---------- GitHub image upload ---------- */
  function fileToBase64(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        const res = String(reader.result);
        const comma = res.indexOf(',');
        resolve(comma >= 0 ? res.slice(comma + 1) : res);
      };
      reader.onerror = function () { reject(new Error('Rasm o\'qilmadi')); };
      reader.readAsDataURL(file);
    });
  }
  async function uploadImageToGithub(file, token) {
    const rawExt = (file.name || '').split('.').pop() || 'png';
    const ext = rawExt.toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
    const name = 'admin-' + Date.now() + '.' + ext;
    const content = await fileToBase64(file);
    const res = await fetch('https://api.github.com/repos/otanazarov10/sulton-optom-2/contents/images/' + name, {
      method: 'PUT',
      headers: {
        'Authorization': 'token ' + token,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: 'Admin image: ' + name, content: content, branch: 'main' })
    });
    if (!res.ok) {
      let detail = '';
      try { detail = (await res.json()).message || ''; } catch (e) {}
      throw new Error('GitHub ' + res.status + (detail ? ': ' + detail : ''));
    }
    return 'images/' + name;
  }

  /* ---------- GitHub publish ---------- */
  function decodeBase64Utf8(b64) {
    return decodeURIComponent(escape(atob(String(b64).replace(/\s/g, ''))));
  }
  function encodeBase64Utf8(text) {
    return btoa(unescape(encodeURIComponent(text)));
  }
  async function putGithubFile(url, headers, sha, text, message, version) {
    const body = {
      message: message,
      content: encodeBase64Utf8(text),
      sha: sha,
      branch: 'main'
    };
    const res = await fetch(url, { method: 'PUT', headers: headers, body: JSON.stringify(body) });
    if (!res.ok) {
      let detail = '';
      try { const j = await res.json(); detail = j.message || ''; } catch (e) {}
      throw new Error('Yuklash xatosi ' + res.status + (detail ? ': ' + detail : ''));
    }
  }
  async function pullFromGithub() {
    const ok = window.confirm('Telefondagi admin o\'zgarishlari GitHub\'dagi eng yangi versiya bilan almashtiriladi. Davom etasizmi?');
    if (!ok) return;
    try {
      const res = await fetch('https://api.github.com/repos/otanazarov10/sulton-optom-2/contents/js/data.js?t=' + Date.now(), {
        headers: { 'Accept': 'application/vnd.github+json' }
      });
      if (!res.ok) throw new Error('GitHub ma\'lumoti o\'qilmadi (' + res.status + ')');
      const info = await res.json();
      const src = decodeBase64Utf8(info.content);
      const parsed = new Function(src + '; return { DEFAULT_PRODUCTS: DEFAULT_PRODUCTS, DATA_VERSION: DATA_VERSION };')();
      if (!Array.isArray(parsed.DEFAULT_PRODUCTS) || parsed.DEFAULT_PRODUCTS.length === 0) throw new Error('Bo\'sh ma\'lumot');
      products = parsed.DEFAULT_PRODUCTS.map(function (p) { return Object.assign({}, p); });
      saveProducts(products);
      try { localStorage.setItem(DATA_VERSION_KEY, parsed.DATA_VERSION); } catch (e) {}
      refreshUI();
      showMessage(syncMessage, 'GitHub\'dagi yangi ma\'lumot olindi: ' + products.length + ' ta mahsulot.', 'success');
    } catch (err) {
      showMessage(syncMessage, 'Xatolik: ' + (err && err.message ? err.message : String(err)), 'error');
    }
  }

  function exportProducts() {
    if (exportBox) {
      exportBox.style.display = 'block';
      exportBox.value = JSON.stringify(products);
      exportBox.focus();
      exportBox.select();
    }
    try { navigator.clipboard.writeText(JSON.stringify(products)); } catch (e) {}
    showMessage(syncMessage, 'Nusxalandi. Agar yuborish kerak bo\'lsa, pastdagi matnni menga yuboring.', 'success');
  }

  function autoPublish() {
    if (!localStorage.getItem('oziq_github_token')) return;
    publishToGithub(true);
  }
  async function publishToGithub(silent) {
    if (silent && typeof silent.preventDefault === 'function') silent = false;
    hideMessage(syncMessage);
    const token = (githubToken.value || '').trim() || localStorage.getItem('oziq_github_token') || '';
    if (!token) {
      if (!silent) showMessage(syncMessage, 'Avval GitHub token kiriting: github.com/settings/tokens', 'error');
      return;
    }
    if (!silent) {
      syncBtn.disabled = true;
      showMessage(syncMessage, 'Yuklanmoqda...', 'success');
    }
    try {
      const version = 'v' + Date.now();
      const apiBase = 'https://api.github.com/repos/otanazarov10/sulton-optom-2/contents/';
      const headers = {
        'Authorization': 'token ' + token,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json'
      };

      const dataRes = await fetch(apiBase + 'js/data.js', { headers: headers });
      if (!dataRes.ok) throw new Error('js/data.js o\'qilmadi — token noto\'g\'ri bo\'lishi mumkin');
      const dataInfo = await dataRes.json();
      let source = decodeBase64Utf8(dataInfo.content);

      const remoteVersion = (source.match(/const\s+DATA_VERSION\s*=\s*"([^"]+)"/) || [])[1] || '';
      const localVersion = localStorage.getItem(DATA_VERSION_KEY) || '';
      if (remoteVersion && localVersion && remoteVersion !== localVersion) {
        const ok = window.confirm('GitHub\'da yangi versiya bor (' + remoteVersion + '). Avval "GitHub\'dan olish" tavsiya etiladi, aks holda yangi rasmlar o\'chib qolishi mumkin. Baribir o\'zgarishlaringizni yuklaysizmi?');
        if (!ok) return;
      }

      const arrayRe = /const\s+DEFAULT_PRODUCTS\s*=\s*\[[\s\S]*?\n\];/;
      if (!arrayRe.test(source)) throw new Error('DEFAULT_PRODUCTS topilmadi');
      const pretty = products.map(function (p) { return '  ' + JSON.stringify(p); }).join(',\n');
      source = source.replace(arrayRe, function () { return 'const DEFAULT_PRODUCTS = [\n' + pretty + '\n];'; });
      source = source.replace(/const\s+DATA_VERSION\s*=\s*"[^"]*";/, function () {
        return 'const DATA_VERSION = "' + version + '";';
      });

      const htmlRes = await fetch(apiBase + 'index.html', { headers: headers });
      if (!htmlRes.ok) throw new Error('index.html o\'qilmadi');
      const htmlInfo = await htmlRes.json();
      const html = decodeBase64Utf8(htmlInfo.content).replace(/(\?v=)[^"']*/g, '$1' + version);

      await putGithubFile(apiBase + 'js/data.js', headers, dataInfo.sha, source, version + ' admin update', version);
      await putGithubFile(apiBase + 'index.html', headers, htmlInfo.sha, html, version + ' cache bust', version);

      localStorage.setItem('oziq_github_token', token);
      try { localStorage.setItem(DATA_VERSION_KEY, version); } catch (e) {}
      loadPrivateKeyFromGithub().then(refreshVisitors);
      if (silent) {
        showMessage(formMessage, 'Hammaga yuklandi ✅', 'success');
        autoHideMessage(formMessage);
      } else {
        showMessage(syncMessage, 'Tayyor! Hamma yangi ma\'lumotni ko\'radi.', 'success');
      }
    } catch (err) {
      const msg = 'Xatolik: ' + (err && err.message ? err.message : String(err));
      if (silent) showMessage(formMessage, msg, 'error');
      else showMessage(syncMessage, msg, 'error');
    } finally {
      if (!silent) syncBtn.disabled = false;
    }
  }

  /* ---------- Mehmonlar va xabarlar ---------- */
  function getBackendUrl() {
    return localStorage.getItem('sulton_backend_url') ||
      (typeof SULTON_BACKEND_URL !== 'undefined' ? SULTON_BACKEND_URL : '') || '';
  }

  function getBackendType() {
    const saved = localStorage.getItem('sulton_backend_type') || '';
    if (saved) return saved;
    if (typeof SULTON_BACKEND_TYPE !== 'undefined') return SULTON_BACKEND_TYPE;
    return /firebaseio\.com|firebasedatabase\.app/i.test(getBackendUrl()) ? 'firebase' : 'restful';
  }

  function formatTime(ts) {
    try {
      return new Date(Number(ts) || Date.now()).toLocaleString('uz-UZ', {
        day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
      });
    } catch (e) { return ''; }
  }

  async function loadPrivateKeyFromGithub() {
    if (localStorage.getItem('sulton_admin_key')) return;
    const token = (githubToken.value || '').trim() || localStorage.getItem('oziq_github_token') || '';
    if (!token) return;
    try {
      const res = await fetch('https://api.github.com/repos/otanazarov10/sulton-optom-2-private/contents/admin-key.txt?t=' + Date.now(), {
        headers: { 'Authorization': 'token ' + token, 'Accept': 'application/vnd.github+json' }
      });
      if (!res.ok) return;
      const info = await res.json();
      const key = decodeBase64Utf8(info.content).trim();
      const bytes = Uint8Array.from(atob(key.replace(/\s/g, '')), c => c.charCodeAt(0));
      await crypto.subtle.importKey('pkcs8', bytes, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['decrypt']);
      localStorage.setItem('sulton_admin_key', key);
      if (adminKeyInput) adminKeyInput.value = key;
    } catch (e) {}
  }

  async function refreshVisitors() {
    if (!visitorMsg || !isLoggedIn()) return;
    const url = getBackendUrl().replace(/\/+$/, '');
    const key = localStorage.getItem('sulton_admin_key') || '';
    if (!url) {
      showMessage(visitorMsg, 'Avval Firebase bazasini ulang (1-qadam).', 'error');
      return;
    }
    if (!key) {
      showMessage(visitorMsg, 'Xabarlarni o\'qish uchun maxfiy kalitni kiriting (2-qadam).', 'error');
      return;
    }
    if (refreshVisitorsBtn) refreshVisitorsBtn.disabled = true;
    try {
      const isFirebase = getBackendType() === 'firebase';
      const res = await fetch(url + (isFirebase ? '/records.json?t=' : '/objects?t=') + Date.now());
      if (!res.ok) throw new Error('Baza o\'qilmadi (' + res.status + ')');
      const raw = await res.json();
      const items = [];
      const records = raw && typeof raw === 'object' ? Object.values(raw) : [];
      for (const row of records) {
        const r = isFirebase ? row : (row && row.data ? row.data : null);
        if (!r || !r.enc) continue;
        try {
          const d = await SultonCrypto.decrypt(r.enc, key);
          if (d && (d.type === 'visit' || d.type === 'msg')) {
            items.push({
              type: d.type,
              u: d.u || '',
              m: d.m || '',
              sid: d.sid || '',
              ig: !!d.ig,
              ts: Number(d.ts) || Number(r.ts) || 0
            });
          }
        } catch (e) {}
      }
      items.sort(function (a, b) { return b.ts - a.ts; });

      const visits = items.filter(function (i) { return i.type === 'visit'; });
      const msgs = items.filter(function (i) { return i.type === 'msg'; });
      const sids = new Set(visits.map(function (i) { return i.sid; }).filter(Boolean));
      const today = new Date().toLocaleDateString('sv-SE');
      const todayVisits = visits.filter(function (i) { return new Date(i.ts).toLocaleDateString('sv-SE') === today; });
      const todaySids = new Set(todayVisits.map(function (i) { return i.sid; }).filter(Boolean));

      if (visitsToday) visitsToday.textContent = String(todaySids.size || todayVisits.length);
      if (visitsTotal) visitsTotal.textContent = String(visits.length);
      if (visitorsUnique) visitorsUnique.textContent = String(sids.size || visits.length);
      if (msgsTotal) msgsTotal.textContent = String(msgs.length);

      function label(sid, ig) {
        const num = String(sid || '?').replace(/^s/, '').slice(-4).toUpperCase();
        return 'Mehmon #' + num + (ig ? ' <span class="v-ig-tag">Instagram</span>' : '');
      }

      // Mehmonlar bo'yicha guruhlash
      const byUser = {};
      visits.forEach(function (i) {
        const k = i.sid || String(i.ts);
        if (!byUser[k]) byUser[k] = { sid: i.sid, ig: i.ig, count: 0, last: 0 };
        byUser[k].count++;
        if (i.ig) byUser[k].ig = true;
        if (i.ts > byUser[k].last) byUser[k].last = i.ts;
      });
      const userList = Object.values(byUser).sort(function (a, b) { return b.last - a.last; });
      if (visitorsList) {
        visitorsList.innerHTML = userList.length
          ? userList.map(function (v) {
              return '<div class="visitor-item"><span class="v-user">' + label(v.sid, v.ig) +
                '</span><span class="v-meta">' + v.count + ' marta · ' + formatTime(v.last) + '</span></div>';
            }).join('')
          : '<p class="panel-sub">Hali kirishlar yo\'q.</p>';
      }
      if (messagesList) {
        messagesList.innerHTML = msgs.length
          ? msgs.map(function (m) {
              const handle = (m.m.match(/@[a-zA-Z0-9._-]{2,30}/) || [])[0];
              const who = handle ? escapeHtml(handle) : label(m.sid, m.ig);
              return '<div class="msg-item"><div class="msg-head"><span class="v-user">' + who +
                '</span><span class="v-meta">' + formatTime(m.ts) + '</span></div><p>' + escapeHtml(m.m) + '</p></div>';
            }).join('')
          : '<p class="panel-sub">Hali xabar yo\'q.</p>';
      }
      hideMessage(visitorMsg);
    } catch (err) {
      showMessage(visitorMsg, 'Xatolik: ' + (err && err.message ? err.message : String(err)), 'error');
    } finally {
      if (refreshVisitorsBtn) refreshVisitorsBtn.disabled = false;
    }
  }

  async function saveFirebaseUrl() {
    hideMessage(visitorMsg);
    const url = (firebaseUrlInput.value || '').trim().replace(/\/+$/, '');
    if (!/^https:\/\/[a-z0-9.-]+\.(firebaseio\.com|firebasedatabase\.app)$/i.test(url)) {
      showMessage(visitorMsg, 'To\'g\'ri Firebase Database URL kiriting (https://...firebaseio.com)', 'error');
      return;
    }
    const token = (githubToken.value || '').trim() || localStorage.getItem('oziq_github_token') || '';
    if (!token) {
      showMessage(visitorMsg, 'Hammaga ulash uchun GitHub token kiriting.', 'error');
      return;
    }
    if (saveFirebaseBtn) saveFirebaseBtn.disabled = true;
    showMessage(visitorMsg, 'Ulashmoqda...', 'success');
    try {
      const api = 'https://api.github.com/repos/otanazarov10/sulton-optom-2/contents/js/sulton-config.js';
      const headers = {
        'Authorization': 'token ' + token,
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json'
      };
      const cur = await fetch(api, { headers: headers });
      if (!cur.ok) throw new Error('Konfiguratsiya o\'qilmadi (' + cur.status + ')');
      const info = await cur.json();
      const content = '// Firebase Realtime Database manzili (admin panel orqali yangilanadi)\n' +
        'const SULTON_BACKEND_URL = ' + JSON.stringify(url) + ';\n' +
        'const SULTON_BACKEND_TYPE = "firebase";\n';
      await putGithubFile(api, headers, info.sha, content, 'Connect Firebase visitor backend', 'v' + Date.now());
      localStorage.setItem('sulton_backend_url', url);
      localStorage.setItem('sulton_backend_type', 'firebase');
      localStorage.setItem('oziq_github_token', token);
      showMessage(visitorMsg, 'Ulendi! Endi mehmonlar yozishi mumkin ✅', 'success');
      refreshVisitors();
    } catch (err) {
      showMessage(visitorMsg, 'Xatolik: ' + (err && err.message ? err.message : String(err)), 'error');
    } finally {
      if (saveFirebaseBtn) saveFirebaseBtn.disabled = false;
    }
  }

  async function saveAdminKey() {
    hideMessage(visitorMsg);
    const key = (adminKeyInput.value || '').trim();
    if (!key) {
      showMessage(visitorMsg, 'Maxfiy kalitni kiriting yoki faylni tanlang.', 'error');
      return;
    }
    try {
      const bytes = Uint8Array.from(atob(key.replace(/\s/g, '')), c => c.charCodeAt(0));
      await crypto.subtle.importKey('pkcs8', bytes, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['decrypt']);
      localStorage.setItem('sulton_admin_key', key);
      if (adminKeyFile) adminKeyFile.value = '';
      showMessage(visitorMsg, 'Kalit saqlandi ✅', 'success');
      refreshVisitors();
    } catch (e) {
      showMessage(visitorMsg, 'Kalit noto\'g\'ri ko\'rinadi. Faylni to\'liq tanlang.', 'error');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
