// Bosh sahifa: mahsulotlarni ko'rsatish, qidirish va filter
(function () {
  const grid = document.getElementById('products-grid');
  const emptyState = document.getElementById('empty-state');
  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const onlyAvailable = document.getElementById('only-available');
  const countEl = document.getElementById('product-count');
  const yearEl = document.getElementById('footer-year');

  let products = [];

  function init() {
    products = loadProducts();
    populateCategories();
    bindEvents();
    render();
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  function populateCategories() {
    const categories = Array.from(new Set(products.map(p => (p.category || 'Boshqa').trim()))).sort((a, b) => a.localeCompare(b, 'uz'));
    // Reset but keep "all"
    categoryFilter.innerHTML = '<option value="all">Barcha kategoriyalar</option>';
    categories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      categoryFilter.appendChild(opt);
    });
  }

  function bindEvents() {
    searchInput.addEventListener('input', render);
    categoryFilter.addEventListener('change', render);
    onlyAvailable.addEventListener('change', render);
  }

  function getFiltered() {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;
    const only = onlyAvailable.checked;

    return products.filter(p => {
      const name = (p.name || '').toLowerCase();
      const category = (p.category || '').toLowerCase();
      const matchesQuery = !q || name.includes(q) || category.includes(q);
      const matchesCat = cat === 'all' || p.category === cat;
      const matchesAvail = !only || p.available === true;
      return matchesQuery && matchesCat && matchesAvail;
    });
  }

  function render() {
    const list = getFiltered();
    countEl.textContent = list.length + ' ta mahsulot';

    if (list.length === 0) {
      grid.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    grid.innerHTML = list.map(p => productCard(p)).join('');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function isImageValue(val) {
    if (!val) return false;
    const v = String(val).trim();
    return /^(https?:\/\/|data:image\/|\.\/|images\/)/i.test(v) || /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(v);
  }

  function productCard(p) {
    const available = p.available === true;
    const badgeClass = available ? 'badge-available' : 'badge-out';
    const badgeText = available ? 'Bor' : 'Qolmadi';
    const cardClass = available ? 'product-card' : 'product-card is-unavailable';
    const mediaClass = available ? 'product-media' : 'product-media is-out';
    const name = escapeHtml(p.name || 'Nomsiz mahsulot');
    const category = escapeHtml(p.category || 'Boshqa');
    const unit = escapeHtml(p.unit || '');
    const price = formatPrice(p.price);
    const imgVal = (p.image || '').trim();

    let mediaInner = '';
    if (isImageValue(imgVal)) {
      const src = escapeHtml(imgVal);
      mediaInner = `<img src="${src}" alt="${name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
        <span class="product-emoji" style="display:none;">📦</span>`;
    } else {
      const icon = imgVal ? escapeHtml(imgVal) : '📦';
      mediaInner = `<span class="product-emoji" aria-hidden="true">${icon}</span>`;
    }

    const outStamp = available ? '' : '<span class="out-stamp">Qolmadi</span>';

    const priceHtml = (Number(p.price) || 0) > 0
      ? `<div class="product-bottom">
          <div class="product-price">
            <span class="product-price-label">Narxi</span>
            ${price}
          </div>
        </div>`
      : '';

    return `
      <article class="${cardClass}">
        <div class="${mediaClass}">
          ${mediaInner}
          <span class="product-badge ${badgeClass}">${badgeText}</span>
          ${outStamp}
        </div>
        <p class="product-category">${category}</p>
        <h3 class="product-name">${name}</h3>
        <p class="product-unit">${unit ? 'O\'lchov: ' + unit : '&nbsp;'}</p>
        ${priceHtml}
      </article>
    `;
  }

  document.addEventListener('DOMContentLoaded', init);
})();
