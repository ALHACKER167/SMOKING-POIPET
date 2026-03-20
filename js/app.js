// =============================================
//  SMOKEKING — CORE APP STATE & LOGIC
// =============================================

const SK = (() => {

  // ---------- STATE ----------
  let state = {
    currency: 'IDR',
    filter: 'all',
    cart: [],
    adminLoggedIn: false,
    searchQuery: '',
    contacts: {
      telegram: 'smokeking_official',
      whatsapp: '628123456789',
      facebook: 'smokeking',
      instagram: 'smokeking_store',
      tiktok: 'smokeking'
    },
    products: [
      { id:1,  name:'Marlboro Red',         emoji:'🚬', category:'rokok',     badge:'hot',  priceIDR:32000, priceOld:35000, desc:'Rokok premium rasa bold. 20 batang per bungkus. Original import.' },
      { id:2,  name:'Gudang Garam Filter',  emoji:'🚬', category:'rokok',     badge:'',     priceIDR:24000, priceOld:0,     desc:'Rokok filter klasik Indonesia. Aroma khas, kualitas terjamin.' },
      { id:3,  name:'Djarum Super',         emoji:'🚬', category:'rokok',     badge:'',     priceIDR:22000, priceOld:0,     desc:'Rokok kretek legenda. Rasa unik dan khas sejak 1954.' },
      { id:4,  name:'Sampoerna Mild',       emoji:'🚬', category:'rokok',     badge:'new',  priceIDR:28000, priceOld:0,     desc:'Rokok mild light. Cocok untuk perokok ringan dan pemula.' },
      { id:5,  name:'Lucky Strike Blue',    emoji:'🚬', category:'rokok',     badge:'',     priceIDR:30000, priceOld:0,     desc:'Rokok internasional rasa ringan. Populer di seluruh dunia.' },
      { id:6,  name:'JUUL Starter Kit',     emoji:'💨', category:'vape',      badge:'hot',  priceIDR:450000, priceOld:500000, desc:'Starter kit vape terpopuler. Compact, elegan, dan mudah digunakan.' },
      { id:7,  name:'SMOK Nord 5',          emoji:'💨', category:'vape',      badge:'new',  priceIDR:620000, priceOld:0,    desc:'POD system canggih. Layar OLED, dual coil mode, baterai 2000mAh.' },
      { id:8,  name:'VOOPOO Drag S Pro',    emoji:'💨', category:'vape',      badge:'',     priceIDR:780000, priceOld:850000, desc:'Mod vape premium. Build quality terbaik, chip GENE TT2.' },
      { id:9,  name:'Lost Mary BM600',      emoji:'💨', category:'vape',      badge:'sale', priceIDR:95000,  priceOld:120000, desc:'Disposable vape 600 puff. Tersedia berbagai rasa buah segar.' },
      { id:10, name:'Nasty Juice Salt Nic', emoji:'🧪', category:'liquid',    badge:'hot',  priceIDR:85000,  priceOld:0,    desc:'Salt nic premium import. Rasa buah tropis yang segar dan autentik.' },
      { id:11, name:'Naked 100 Lychee',     emoji:'🧪', category:'liquid',    badge:'',     priceIDR:95000,  priceOld:0,    desc:'Liquid premium rasa leci segar. 60ml freebase, VG/PG 70/30.' },
      { id:12, name:'Vapor Hayati Mango',   emoji:'🧪', category:'liquid',    badge:'new',  priceIDR:75000,  priceOld:0,    desc:'Liquid lokal premium. Rasa mangga harum, smooth di tenggorokan.' },
      { id:13, name:'Ristik Cengkeh Asli',  emoji:'🌿', category:'ristik',    badge:'',     priceIDR:18000,  priceOld:0,    desc:'Ristik cengkeh pilihan. Tradisional, natural, tanpa bahan kimia.' },
      { id:14, name:'Vood Premium Blend',   emoji:'🌿', category:'ristik',    badge:'hot',  priceIDR:28000,  priceOld:0,    desc:'Ristik premium brand Vood. Kemasan modern, rasa balanced.' },
      { id:15, name:'Riquit Gold Edition',  emoji:'🌿', category:'ristik',    badge:'new',  priceIDR:35000,  priceOld:38000, desc:'Ristik gold blend eksklusif. Smooth, aroma khas, limited edition.' },
      { id:16, name:'Herbal Clove Mix',     emoji:'🍃', category:'herbal',    badge:'',     priceIDR:42000,  priceOld:0,    desc:'Campuran herbal pilihan. Alami, bebas nikotin sintetis.' },
      { id:17, name:'Jamu Rokok Herbal',    emoji:'🍃', category:'herbal',    badge:'new',  priceIDR:38000,  priceOld:0,    desc:'Formula herbal tradisional. Aman dan menyehatkan, rasa unik.' },
      { id:18, name:'Coil Mesh 0.2Ω',      emoji:'🔧', category:'aksesoris', badge:'',     priceIDR:35000,  priceOld:0,    desc:'Coil mesh replacement. Compatible berbagai mod vape populer.' },
      { id:19, name:'Cotton Organic Muji',  emoji:'🧻', category:'aksesoris', badge:'',     priceIDR:18000,  priceOld:0,    desc:'Kapas organik premium untuk RDA/RTA. Wicking terbaik.' },
      { id:20, name:'Baterai VTC5A 18650',  emoji:'🔋', category:'aksesoris', badge:'hot',  priceIDR:125000, priceOld:0,    desc:'Baterai Sony VTC5A. High drain 35A, kapasitas 2600mAh.' },
    ]
  };

  // ---------- CURRENCY ----------
  const RATES   = { IDR: 1,       THB: 0.0021,  KHR: 24.5   };
  const SYMBOLS = { IDR: 'Rp',    THB: '฿',     KHR: '៛'    };
  const LABELS  = { IDR: 'IDR 🇮🇩', THB: 'THB 🇹🇭', KHR: 'KHR 🇰🇭' };

  function fmt(idrVal) {
    const v   = idrVal * RATES[state.currency];
    const sym = SYMBOLS[state.currency];
    if (state.currency === 'IDR') return sym + Math.round(v).toLocaleString('id-ID');
    if (state.currency === 'THB') return sym + v.toFixed(0);
    return Math.round(v).toLocaleString() + sym;
  }

  // ---------- TOAST ----------
  function toast(msg, dur=2600) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), dur);
  }

  // ---------- CART ----------
  function cartAdd(id) {
    const p = state.products.find(x => x.id === id);
    if (!p) return;
    const ex = state.cart.find(x => x.id === id);
    if (ex) ex.qty++;
    else state.cart.push({ ...p, qty: 1 });
    updateCartBadge();
    toast('✅  ' + p.name + ' ditambahkan ke keranjang');
  }

  function cartRemove(idx) {
    state.cart.splice(idx, 1);
    updateCartBadge();
    renderCart();
  }

  function cartQty(idx, d) {
    state.cart[idx].qty += d;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    updateCartBadge();
    renderCart();
  }

  function cartTotal() {
    return state.cart.reduce((s, x) => s + x.priceIDR * x.qty, 0);
  }

  function updateCartBadge() {
    const n = state.cart.reduce((s, x) => s + x.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = n);
    document.querySelectorAll('.mob-badge').forEach(el => el.style.display = n > 0 ? 'flex' : 'none');
  }

  function renderCart() {
    const list  = document.getElementById('cartList');
    const empty = document.getElementById('cartEmpty');
    const foot  = document.getElementById('cartFooter');
    if (!list) return;

    if (!state.cart.length) {
      list.innerHTML = '';
      empty.style.display = 'block';
      foot.style.display  = 'none';
      return;
    }
    empty.style.display = 'none';
    foot.style.display  = 'block';

    list.innerHTML = state.cart.map((item, i) => `
      <div class="cart-item">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${fmt(item.priceIDR)} × ${item.qty} = ${fmt(item.priceIDR * item.qty)}</div>
        </div>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="SK.cartQty(${i},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="SK.cartQty(${i},1)">+</button>
        </div>
        <button class="cart-del" onclick="SK.cartRemove(${i})"><i class="fas fa-trash-alt"></i></button>
      </div>
    `).join('');

    const totEl = document.getElementById('cartTotalVal');
    if (totEl) totEl.textContent = fmt(cartTotal());
  }

  // ---------- CHECKOUT ----------
  function checkout(platform) {
    if (!state.cart.length) { toast('⚠️  Keranjang masih kosong!'); return; }
    const name    = (document.getElementById('buyerName')?.value.trim())    || 'Pelanggan';
    const address = (document.getElementById('buyerAddress')?.value.trim()) || '-';
    const cur     = state.currency;

    let msg = `🛒 *PESANAN BARU — SMOKEKING*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `👤 Nama     : ${name}\n`;
    msg += `📍 Alamat   : ${address}\n`;
    msg += `💱 Mata Uang: ${cur}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `📦 *DETAIL PESANAN:*\n`;
    state.cart.forEach(item => {
      msg += `• ${item.emoji} ${item.name} × ${item.qty}\n  = ${fmt(item.priceIDR * item.qty)}\n`;
    });
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `💰 *TOTAL: ${fmt(cartTotal())}*\n\n`;
    msg += `_Dikirim via website smokeking.store_`;

    const enc = encodeURIComponent(msg);
    let url = '';
    const c = state.contacts;

    if (platform === 'telegram')  url = `https://t.me/${c.telegram}?text=${enc}`;
    if (platform === 'whatsapp')  url = `https://wa.me/${c.whatsapp}?text=${enc}`;
    if (platform === 'facebook')  url = `https://m.me/${c.facebook}?text=${enc}`;

    window.open(url, '_blank');
    toast(`✅  Membuka ${platform}…`);
  }

  // ---------- CURRENCY ----------
  function setCurrency(cur) {
    state.currency = cur;
    document.getElementById('currLabel').textContent = LABELS[cur];
    document.querySelectorAll('.currency-opt').forEach(el => el.classList.toggle('active', el.dataset.cur === cur));
    document.getElementById('currencyDrop').classList.remove('open');
    renderProducts(filteredProducts());
    renderCart();
    toast('💱  Mata uang: ' + cur);
  }

  // ---------- PRODUCTS ----------
  function filteredProducts() {
    let list = state.filter === 'all' ? state.products : state.products.filter(p => p.category === state.filter);
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.category.includes(q));
    }
    return list;
  }

  function renderProducts(list) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><span class="icon">🔍</span><h3>Produk tidak ditemukan</h3><p>Coba kata kunci lain</p></div>`;
      return;
    }
    grid.innerHTML = list.map(p => `
      <div class="product-card card">
        ${p.badge ? `<div class="product-badge-wrap"><span class="badge badge-${p.badge}">${p.badge}</span></div>` : ''}
        <div class="product-thumb">${p.emoji}</div>
        <div class="product-body">
          <div class="product-cat">${p.category}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.desc}</div>
          <div class="product-price-row">
            <span class="product-price text-gold">${fmt(p.priceIDR)}</span>
            ${p.priceOld ? `<span class="product-price-old">${fmt(p.priceOld)}</span>` : ''}
          </div>
          <button class="product-add" onclick="SK.cartAdd(${p.id})">
            <i class="fas fa-cart-plus"></i> Tambah
          </button>
        </div>
      </div>
    `).join('');
  }

  function filterCategory(cat) {
    state.filter = cat;
    document.querySelectorAll('.cat-pill').forEach(el => el.classList.toggle('active', el.dataset.cat === cat));
    document.querySelectorAll('.nav-link[data-cat]').forEach(el => el.classList.toggle('active', el.dataset.cat === cat));
    updateCounts();
    renderProducts(filteredProducts());
    navigateTo('home');
    document.getElementById('products-section')?.scrollIntoView({ behavior:'smooth', block:'start' });
  }

  function search(q) {
    state.searchQuery = q;
    renderProducts(filteredProducts());
  }

  function updateCounts() {
    const cats = ['all','rokok','vape','liquid','ristik','herbal','aksesoris'];
    cats.forEach(c => {
      const n = c === 'all' ? state.products.length : state.products.filter(p => p.category === c).length;
      document.querySelectorAll(`[data-count="${c}"]`).forEach(el => el.textContent = n);
    });
  }

  // ---------- NAVIGATION ----------
  function navigateTo(page) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');
    document.querySelectorAll('.nav-link[data-page]').forEach(el => el.classList.toggle('active', el.dataset.page === page));
    document.querySelectorAll('.mob-btn[data-page]').forEach(el => el.classList.toggle('active', el.dataset.page === page));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- ADMIN ----------
  function openAdmin() { document.getElementById('adminModal').classList.add('open'); }
  function closeAdmin() { document.getElementById('adminModal').classList.remove('open'); }

  // Auth — password is never stored in plaintext anywhere in this file.
  // Verification uses SHA-256 (Web Crypto API). The stored values are
  // one-way hashes only; the original credential cannot be recovered from them.
  const _AH = '530937b81fbdfe1933609e64d14c21fc89e331e561ac0dd83a187971553acf54';
  const _AS = 'e3de94cc82d082159a29cd49a25fa977';
  const _AX = 'SK_2026_SALT_9x';

  async function _verifyAdmin(input) {
    const enc  = new TextEncoder();
    const data = enc.encode(_AS + input + _AX);
    const buf  = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('') === _AH;
  }

  async function checkAdminLogin() {
    const pw = document.getElementById('adminPw')?.value || '';
    const ok = await _verifyAdmin(pw);
    // Clear the input immediately so password is not kept in the DOM
    if (document.getElementById('adminPw')) document.getElementById('adminPw').value = '';
    if (ok) {
      state.adminLoggedIn = true;
      document.getElementById('adminLoginForm').style.display = 'none';
      document.getElementById('adminDashboard').style.display = 'block';
      loadContactFields();
      renderAdminList();
      toast('✅  Login berhasil!');
    } else {
      toast('❌  Password salah!');
    }
  }

  function saveProduct() {
    const name     = document.getElementById('aN')?.value.trim();
    const emoji    = document.getElementById('aE')?.value.trim() || '🚬';
    const category = document.getElementById('aC')?.value;
    const badge    = document.getElementById('aB')?.value;
    const priceIDR = parseInt(document.getElementById('aP')?.value) || 0;
    const priceOld = parseInt(document.getElementById('aPO')?.value) || 0;
    const desc     = document.getElementById('aD')?.value.trim();

    if (!name)     { toast('⚠️  Nama produk wajib diisi!'); return; }
    if (!priceIDR) { toast('⚠️  Harga wajib diisi!');       return; }

    const editId = document.getElementById('aEditId')?.value;
    if (editId) {
      const idx = state.products.findIndex(p => p.id == editId);
      if (idx !== -1) state.products[idx] = { ...state.products[idx], name, emoji, category, badge, priceIDR, priceOld, desc };
      document.getElementById('aEditId').value = '';
      toast('✅  Produk berhasil diperbarui!');
    } else {
      state.products.push({ id: Date.now(), name, emoji, category, badge, priceIDR, priceOld, desc });
      toast('✅  Produk berhasil ditambahkan!');
    }

    ['aN','aE','aP','aPO','aD'].forEach(id => { const el = document.getElementById(id); if(el) el.value=''; });
    document.getElementById('aB').value = '';
    renderProducts(filteredProducts());
    updateCounts();
    renderAdminList();
    switchAdminTab('products');
  }

  function deleteProduct(id) {
    if (!confirm('Hapus produk ini?')) return;
    state.products = state.products.filter(p => p.id !== id);
    state.cart     = state.cart.filter(p => p.id !== id);
    updateCartBadge();
    renderProducts(filteredProducts());
    updateCounts();
    renderAdminList();
    toast('🗑️  Produk dihapus!');
  }

  function editProduct(id) {
    const p = state.products.find(x => x.id === id);
    if (!p) return;
    document.getElementById('aEditId').value = p.id;
    document.getElementById('aN').value  = p.name;
    document.getElementById('aE').value  = p.emoji;
    document.getElementById('aC').value  = p.category;
    document.getElementById('aB').value  = p.badge;
    document.getElementById('aP').value  = p.priceIDR;
    document.getElementById('aPO').value = p.priceOld;
    document.getElementById('aD').value  = p.desc;
    switchAdminTab('form');
    toast('✏️  Edit mode aktif — ubah lalu klik Simpan');
  }

  function renderAdminList() {
    const el = document.getElementById('adminProductList');
    if (!el) return;
    el.innerHTML = state.products.map(p => `
      <div class="admin-row">
        <div class="admin-row-emoji">${p.emoji}</div>
        <div class="admin-row-info">
          <div class="admin-row-name">${p.name}</div>
          <div class="admin-row-meta">${p.category} &bull; ${fmt(p.priceIDR)}</div>
        </div>
        <div class="admin-row-actions">
          <button class="btn btn-ghost btn-sm" onclick="SK.editProduct(${p.id})"><i class="fas fa-pen"></i></button>
          <button class="btn btn-red btn-sm" onclick="SK.deleteProduct(${p.id})"><i class="fas fa-trash-alt"></i></button>
        </div>
      </div>
    `).join('');
  }

  function switchAdminTab(tab) {
    document.querySelectorAll('.admin-tab-content').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.toggle('active', el.dataset.tab === tab));
    const el = document.getElementById('adminTab-' + tab);
    if (el) el.style.display = 'block';
    if (tab === 'products') renderAdminList();
  }

  function loadContactFields() {
    const c = state.contacts;
    document.getElementById('ctTg')?.setAttribute('value', c.telegram);
    document.getElementById('ctWa')?.setAttribute('value', c.whatsapp);
    document.getElementById('ctFb')?.setAttribute('value', c.facebook);
    document.getElementById('ctIg')?.setAttribute('value', c.instagram);
    // set values live
    if(document.getElementById('ctTg')) document.getElementById('ctTg').value = c.telegram;
    if(document.getElementById('ctWa')) document.getElementById('ctWa').value = c.whatsapp;
    if(document.getElementById('ctFb')) document.getElementById('ctFb').value = c.facebook;
    if(document.getElementById('ctIg')) document.getElementById('ctIg').value = c.instagram;
  }

  function saveContacts() {
    state.contacts.telegram  = document.getElementById('ctTg')?.value.trim().replace('@','') || '';
    state.contacts.whatsapp  = document.getElementById('ctWa')?.value.trim().replace('+','') || '';
    state.contacts.facebook  = document.getElementById('ctFb')?.value.trim() || '';
    state.contacts.instagram = document.getElementById('ctIg')?.value.trim().replace('@','') || '';
    updateContactDisplay();
    toast('✅  Kontak berhasil disimpan dan diterapkan!');
  }

  function updateContactDisplay() {
    const c = state.contacts;
    // Update all contact links in DOM
    document.querySelectorAll('[data-contact="telegram"]').forEach(el => {
      el.href = `https://t.me/${c.telegram}`;
      const handle = el.querySelector('.contact-card-handle');
      if (handle) handle.textContent = '@' + c.telegram;
    });
    document.querySelectorAll('[data-contact="whatsapp"]').forEach(el => {
      el.href = `https://wa.me/${c.whatsapp}`;
      const handle = el.querySelector('.contact-card-handle');
      if (handle) handle.textContent = '+' + c.whatsapp;
    });
    document.querySelectorAll('[data-contact="facebook"]').forEach(el => {
      el.href = `https://facebook.com/${c.facebook}`;
      const handle = el.querySelector('.contact-card-handle');
      if (handle) handle.textContent = c.facebook;
    });
    document.querySelectorAll('[data-contact="instagram"]').forEach(el => {
      el.href = `https://instagram.com/${c.instagram}`;
      const handle = el.querySelector('.contact-card-handle');
      if (handle) handle.textContent = '@' + c.instagram;
    });
  }

  // ---------- INIT ----------
  function init() {
    renderProducts(state.products);
    updateCounts();
    updateCartBadge();
    navigateTo('home');

    // Nav links
    document.querySelectorAll('.nav-link[data-page]').forEach(el => {
      el.addEventListener('click', () => navigateTo(el.dataset.page));
    });
    document.querySelectorAll('.nav-link[data-cat]').forEach(el => {
      el.addEventListener('click', () => filterCategory(el.dataset.cat));
    });
    document.querySelectorAll('.mob-btn[data-page]').forEach(el => {
      el.addEventListener('click', () => navigateTo(el.dataset.page));
    });
    document.querySelectorAll('.cat-pill[data-cat]').forEach(el => {
      el.addEventListener('click', () => filterCategory(el.dataset.cat));
    });

    // Search
    const si = document.getElementById('searchInput');
    if (si) si.addEventListener('input', e => search(e.target.value));

    // Currency toggle
    const ct = document.getElementById('currencyToggle');
    if (ct) ct.addEventListener('click', e => { e.stopPropagation(); document.getElementById('currencyDrop').classList.toggle('open'); });
    document.addEventListener('click', () => document.getElementById('currencyDrop')?.classList.remove('open'));
    document.querySelectorAll('.currency-opt').forEach(el => {
      el.addEventListener('click', e => { e.stopPropagation(); setCurrency(el.dataset.cur); });
    });

    // Cart btn
    document.getElementById('cartBtn')?.addEventListener('click', () => {
      renderCart();
      document.getElementById('cartModal').classList.add('open');
    });
    document.getElementById('cartClose')?.addEventListener('click', () => document.getElementById('cartModal').classList.remove('open'));
    document.getElementById('cartMobBtn')?.addEventListener('click', () => {
      renderCart();
      document.getElementById('cartModal').classList.add('open');
    });

    // Admin modal
    document.getElementById('adminFab')?.addEventListener('click', openAdmin);
    document.getElementById('adminClose')?.addEventListener('click', closeAdmin);
    document.getElementById('adminLoginBtn')?.addEventListener('click', checkAdminLogin);
    document.getElementById('adminPw')?.addEventListener('keypress', e => { if(e.key==='Enter') checkAdminLogin(); });

    // Admin tab btns
    document.querySelectorAll('.tab-btn[data-tab]').forEach(el => {
      el.addEventListener('click', () => switchAdminTab(el.dataset.tab));
    });

    // Close modals on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });
    });

    // Copy promo
    document.getElementById('promoCode')?.addEventListener('click', () => {
      navigator.clipboard.writeText('SMOKE20').catch(()=>{});
      toast('✅  Kode promo SMOKE20 disalin!');
    });

    // Contact links
    updateContactDisplay();
  }

  // Public API
  return {
    init,
    cartAdd, cartRemove, cartQty,
    checkout,
    setCurrency, filterCategory, search, navigateTo,
    openAdmin, closeAdmin, checkAdminLogin,
    saveProduct, deleteProduct, editProduct, switchAdminTab,
    saveContacts,
    fmt,
    toast,
    get state() { return state; }
  };
})();

document.addEventListener('DOMContentLoaded', SK.init);
