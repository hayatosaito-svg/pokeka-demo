// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DATA (TypeScript → JS inline)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/** @type {Store[]} */
const STORES = [
  { id: 'torecolo', name: 'トレコロ', location: '東京・秋葉原', url: 'https://torecolo.jp', badge: '最高値', rating: 4.8, features: ['送料無料', '即日振込', 'LINE査定'] },
  { id: 'magi', name: 'magi', location: '東京・渋谷', url: 'https://magi.com', badge: '即日対応', rating: 4.6, features: ['C2C併設', '高額買取', '予約不要'] },
  { id: 'cardmarket', name: 'カードマーケット秋葉原', location: '東京・秋葉原', url: '#', rating: 4.5, features: ['現金払い', '店頭買取', '予約不要'] },
  { id: 'bigmagic', name: 'BigMagic', location: '東京・秋葉原', url: 'https://bigmagic.net', badge: '送料無料', rating: 4.4, features: ['宅配買取', '送料無料', '翌日振込'] },
  { id: 'yellowsubmarine', name: 'イエローサブマリン', location: '東京・秋葉原', url: 'https://www.yellowsubmarine.co.jp', rating: 4.3, features: ['全国5店舗', '現金払い', '即日対応'] },
  { id: 'cardbox', name: 'カードボックス', location: '大阪・日本橋', url: '#', rating: 4.2, features: ['関西最大級', '高額買取', '宅配OK'] },
  { id: 'surugaya', name: 'suruga-ya', location: '東京・秋葉原', url: 'https://www.suruga-ya.jp', badge: '大手安心', rating: 4.1, features: ['全国展開', '安定価格', '宅配買取'] },
  { id: 'cardrush', name: 'カードラッシュ', location: '東京・池袋', url: '#', rating: 4.0, features: ['査定スピード', '現金払い', '即日対応'] },
  { id: 'mintjam', name: 'MintJam', location: '東京・秋葉原', url: '#', rating: 3.9, features: ['丁寧な査定', 'PSA対応', 'グレード品'] },
  { id: 'dragonstar', name: 'ドラゴンスター', location: '名古屋・大須', url: '#', rating: 3.8, features: ['東海最大', '現金払い', '宅配OK'] },
];

function rng(seed) {
  // Simple deterministic-ish random for consistent demo data
  return function() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function genPrices(base, spread, storeIds) {
  const rand = rng(base + spread);
  return storeIds.map((storeId, i) => ({
    storeId,
    price: Math.round((base + (rand() - 0.5) * spread) / 100) * 100,
    condition: ['S','A','A','B','A'][i % 5],
    updatedAt: (() => { const d = new Date(); d.setDate(d.getDate() - (i % 4)); return d.toISOString().split('T')[0]; })(),
    inStock: rand() > 0.2,
  }));
}

const storeIds = STORES.map(s => s.id);

/** @type {Card[]} */
const CARDS = [
  { id: 'charizard-ex', name: 'リザードンex', set: 'スカーレット&バイオレット', rarity: 'SR', imageUrl: '🦖', category: 'pokemon', prices: genPrices(28000, 8000, storeIds) },
  { id: 'pikachu-ir', name: 'ピカチュウ（イラストレア）', set: 'スカーレット&バイオレット151', rarity: 'IR', imageUrl: '⚡', category: 'pokemon', prices: genPrices(9000, 3000, storeIds) },
  { id: 'mewtwo-ur', name: 'ミュウツーex UR', set: 'スカーレット&バイオレット151', rarity: 'UR', imageUrl: '🌀', category: 'pokemon', prices: genPrices(42000, 12000, storeIds) },
  { id: 'eevee-sr', name: 'イーブイ SR', set: 'イーブイヒーローズ', rarity: 'SR', imageUrl: '🦊', category: 'pokemon', prices: genPrices(5500, 2000, storeIds) },
  { id: 'arceus-ur', name: 'アルセウスVSTAR UR', set: 'スターバース', rarity: 'UR', imageUrl: '✨', category: 'pokemon', prices: genPrices(18000, 6000, storeIds) },
  { id: 'umbreon-sa', name: 'ブラッキーVMAX SA', set: 'イーブイヒーローズ', rarity: 'SA', imageUrl: '🌙', category: 'pokemon', prices: genPrices(55000, 15000, storeIds) },
  { id: 'lugia-ur', name: 'ルギアVSTAR UR', set: 'ロストアビス', rarity: 'UR', imageUrl: '🌊', category: 'pokemon', prices: genPrices(12000, 4000, storeIds) },
  { id: 'gardevoir-sr', name: 'サーナイトex SR', set: 'スカーレット&バイオレット', rarity: 'SR', imageUrl: '💚', category: 'pokemon', prices: genPrices(7500, 2500, storeIds) },
  { id: 'dialga-ur', name: 'オリジンディアルガVSTAR UR', set: 'タイムゲイザー', rarity: 'UR', imageUrl: '⏱', category: 'pokemon', prices: genPrices(8000, 3000, storeIds) },
  { id: 'rayquaza-sa', name: 'レックウザVMAX SA', set: 'エボルビングスカイ', rarity: 'SA', imageUrl: '🐲', category: 'pokemon', prices: genPrices(38000, 10000, storeIds) },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// STATE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
let selectedCard = null;
let conditionFilter = 'all';
let isLoggedIn = false;
let selectedPlan = 'free';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// UTILS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function fmtPrice(n) {
  return '¥' + n.toLocaleString('ja-JP');
}
function storeById(id) {
  return STORES.find(s => s.id === id);
}
function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
}
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}
function formatDate(iso) {
  const d = new Date(iso);
  const today = new Date();
  const diff = Math.round((today - d) / 86400000);
  if (diff === 0) return '今日';
  if (diff === 1) return '昨日';
  return diff + '日前';
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RENDER: CARD GRID
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function renderCardGrid(filterText = '', filterRarity = '', filterSet = '') {
  const grid = document.getElementById('card-grid');
  const filtered = CARDS.filter(c => {
    const txt = filterText.toLowerCase();
    const matchText = !txt || c.name.toLowerCase().includes(txt) || c.set.toLowerCase().includes(txt);
    const matchRarity = !filterRarity || c.rarity === filterRarity;
    const matchSet = !filterSet || c.set === filterSet;
    return matchText && matchRarity && matchSet;
  });

  grid.innerHTML = filtered.length ? filtered.map(card => `
    <div class="card-item ${selectedCard?.id === card.id ? 'active' : ''}"
         data-id="${card.id}" onclick="selectCard('${card.id}')">
      <span class="card-emoji">${card.imageUrl}</span>
      <div class="card-name">${card.name}</div>
      <div class="card-meta">${card.set}</div>
      <div class="card-rarity">${card.rarity}</div>
    </div>
  `).join('') : '<div style="color:var(--text-muted);font-size:.85rem;padding:20px 0;grid-column:1/-1">該当するカードが見つかりませんでした</div>';
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RENDER: SET SELECT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function renderSetOptions() {
  const sets = [...new Set(CARDS.map(c => c.set))];
  const sel = document.getElementById('filter-set');
  sets.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s; opt.textContent = s;
    sel.appendChild(opt);
  });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SELECT CARD
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function selectCard(cardId) {
  selectedCard = CARDS.find(c => c.id === cardId);
  renderCardGrid(
    document.getElementById('filter-input').value,
    document.getElementById('filter-rarity').value,
    document.getElementById('filter-set').value,
  );
  renderPriceTable();
  renderBarChart();
  document.getElementById('price-table-wrap').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RENDER: PRICE TABLE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function renderPriceTable() {
  if (!selectedCard) return;

  document.getElementById('selected-card-emoji').textContent = selectedCard.imageUrl;
  document.getElementById('selected-card-name').textContent = selectedCard.name;
  document.getElementById('selected-card-meta').textContent = `${selectedCard.set} / ${selectedCard.rarity}`;

  let prices = [...selectedCard.prices];
  if (conditionFilter !== 'all') {
    prices = prices.filter(p => p.condition === conditionFilter);
  }
  prices.sort((a, b) => b.price - a.price);

  const maxPrice = prices[0]?.price || 0;
  const VISIBLE_FREE = 3;

  const tbody = document.getElementById('price-tbody');
  tbody.innerHTML = prices.map((p, i) => {
    const store = storeById(p.storeId);
    if (!store) return '';
    const rank = i + 1;
    const isBest = rank === 1;
    const isLocked = !isLoggedIn && rank > VISIBLE_FREE;
    const diff = isBest ? null : p.price - maxPrice;

    const rankClass = rank === 1 ? 'r1' : rank === 2 ? 'r2' : rank === 3 ? 'r3' : 'rn';

    return `
      <tr class="${isBest ? 'rank1' : ''} ${isLocked ? 'locked-row' : ''}" style="${isLocked ? 'filter:blur(4px);user-select:none;pointer-events:none;' : ''}">
        <td class="td-rank"><span class="rank-badge ${rankClass}">${rank}</span></td>
        <td class="td-store">
          <div class="store-name-cell">
            ${store.name}
            ${store.badge ? `<span class="store-badge-cell">${store.badge}</span>` : ''}
          </div>
          <div class="store-loc">${store.location}</div>
        </td>
        <td class="td-price">
          <div class="price-val ${isBest ? 'best' : ''}">${fmtPrice(p.price)}</div>
          ${diff !== null ? `<div class="price-diff">${fmtPrice(diff)}</div>` : '<div class="price-diff positive">最高値 🏆</div>'}
        </td>
        <td><span class="cond-badge cond-${p.condition}">${p.condition}</span></td>
        <td class="updated-cell">${formatDate(p.updatedAt)}</td>
        <td class="action-cell ${p.inStock ? '' : 'unavailable'}">
          <a href="${store.url}" target="_blank" class="btn-visit" ${isLocked ? 'tabindex="-1"' : ''}>
            ${p.inStock ? '持ち込む →' : '買取停止中'}
          </a>
          <button class="btn-alert" onclick="showToast('アラート機能はPROプランでご利用いただけます 🔒')" title="価格アラート">🔔</button>
        </td>
      </tr>
    `;
  }).join('');

  // Blur hint for locked rows
  const hint = document.getElementById('member-blur-hint');
  if (!isLoggedIn && prices.length > VISIBLE_FREE) {
    hint.style.display = 'flex';
  } else {
    hint.style.display = 'none';
  }
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RENDER: BAR CHART
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function renderBarChart() {
  if (!selectedCard) return;
  const wrap = document.getElementById('bar-chart-wrap');
  wrap.style.display = 'block';

  let prices = [...selectedCard.prices];
  if (conditionFilter !== 'all') prices = prices.filter(p => p.condition === conditionFilter);
  prices.sort((a, b) => b.price - a.price);

  const maxPrice = prices[0]?.price || 1;
  const VISIBLE = isLoggedIn ? prices.length : 3;

  const chart = document.getElementById('bar-chart');
  chart.innerHTML = prices.map((p, i) => {
    const store = storeById(p.storeId);
    const isBest = i === 0;
    const isLocked = !isLoggedIn && i >= VISIBLE;
    const width = (p.price / maxPrice * 100).toFixed(1);
    return `
      <div class="bar-row" style="${isLocked ? 'filter:blur(5px)' : ''}">
        <div class="bar-label">${store?.name || ''}</div>
        <div class="bar-track">
          <div class="bar-fill ${isBest ? 'best' : ''}" style="width:0%" data-width="${width}"></div>
        </div>
        <div class="bar-price ${isBest ? 'best' : ''}">${fmtPrice(p.price)}</div>
      </div>
    `;
  }).join('');

  // Animate bars
  requestAnimationFrame(() => {
    chart.querySelectorAll('.bar-fill').forEach(el => {
      el.style.width = el.dataset.width + '%';
    });
  });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RENDER: STORE GRID
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function renderStoreGrid() {
  const grid = document.getElementById('store-grid');
  grid.innerHTML = STORES.map(s => `
    <div class="store-card">
      <div class="store-card-header">
        <div>
          <div class="store-card-name">${s.name}</div>
          <div class="store-card-loc">📍 ${s.location}</div>
        </div>
        ${s.badge ? `<div class="store-card-badge">${s.badge}</div>` : ''}
      </div>
      <div class="store-rating">
        <span class="stars">${stars(s.rating)}</span>
        <span class="rating-num">${s.rating}</span>
      </div>
      <div class="store-features">
        ${s.features.map(f => `<span class="store-feature">${f}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MODAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function openModal(tab = 'login') {
  const modal = document.getElementById('auth-modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  switchTab(tab);
}

function closeModal() {
  document.getElementById('auth-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function switchTab(tab) {
  document.querySelectorAll('.modal-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
  });
  document.querySelectorAll('.modal-form').forEach(f => {
    f.classList.toggle('active', f.id === `form-${tab}`);
  });
  document.getElementById('stripe-notice').style.display = 'none';
}

// Plan radio toggle in modal
function initPlanRadio() {
  document.querySelectorAll('.plan-radio').forEach(r => {
    r.addEventListener('click', () => {
      document.querySelectorAll('.plan-radio').forEach(x => x.classList.remove('selected'));
      r.classList.add('selected');
      selectedPlan = r.dataset.plan;
    });
  });
}

// Register button
document.getElementById('register-btn')?.addEventListener('click', () => {
  if (selectedPlan === 'pro') {
    document.getElementById('form-signup').style.display = 'none';
    document.getElementById('stripe-notice').style.display = 'flex';
  } else {
    // Free signup
    isLoggedIn = true;
    closeModal();
    showToast('✅ 登録が完了しました！ようこそ PokePrice へ');
    renderPriceTable();
    renderBarChart();
  }
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SEARCH SUGGEST
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function initSearch() {
  const input = document.getElementById('hero-search-input');
  const suggest = document.getElementById('search-suggest');
  const btn = document.getElementById('hero-search-btn');

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { suggest.classList.remove('open'); return; }
    const matches = CARDS.filter(c => c.name.toLowerCase().includes(q) || c.set.toLowerCase().includes(q)).slice(0, 5);
    if (!matches.length) { suggest.classList.remove('open'); return; }
    suggest.innerHTML = matches.map(c => `
      <div class="suggest-item" onclick="goToCard('${c.id}')">
        <span class="suggest-emoji">${c.imageUrl}</span>
        <div class="suggest-text">
          <div class="suggest-name">${c.name}</div>
          <div class="suggest-meta">${c.set} / ${c.rarity}</div>
        </div>
      </div>
    `).join('');
    suggest.classList.add('open');
  });

  btn.addEventListener('click', () => {
    const q = input.value.trim().toLowerCase();
    const match = CARDS.find(c => c.name.toLowerCase().includes(q) || c.set.toLowerCase().includes(q));
    if (match) goToCard(match.id);
    suggest.classList.remove('open');
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') btn.click();
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.hero-search')) suggest.classList.remove('open');
  });
}

function goToCard(cardId) {
  document.getElementById('search-suggest').classList.remove('open');
  document.getElementById('compare').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => selectCard(cardId), 400);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONDITION FILTER TABS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function initConditionTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      conditionFilter = btn.dataset.condition;
      renderPriceTable();
      renderBarChart();
    });
  });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILTER INPUTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function initFilters() {
  const fi = document.getElementById('filter-input');
  const fr = document.getElementById('filter-rarity');
  const fs = document.getElementById('filter-set');
  const update = () => renderCardGrid(fi.value, fr.value, fs.value);
  fi.addEventListener('input', update);
  fr.addEventListener('change', update);
  fs.addEventListener('change', update);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HEADER SCROLL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function initHeader() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MODAL TRIGGERS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function initModalTriggers() {
  document.getElementById('btn-login')?.addEventListener('click', () => openModal('login'));
  document.getElementById('btn-signup')?.addEventListener('click', () => openModal('signup'));
  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  document.getElementById('unlock-btn')?.addEventListener('click', () => openModal('signup'));
  document.getElementById('free-plan-btn')?.addEventListener('click', () => openModal('signup'));
  document.getElementById('pro-plan-btn')?.addEventListener('click', () => {
    openModal('signup');
    // Pre-select PRO
    setTimeout(() => {
      document.querySelectorAll('.plan-radio').forEach(r => r.classList.remove('selected'));
      document.getElementById('pro-radio')?.classList.add('selected');
      selectedPlan = 'pro';
    }, 50);
  });

  document.querySelectorAll('.modal-tab').forEach(t => {
    t.addEventListener('click', () => switchTab(t.dataset.tab));
  });

  // Close on overlay click
  document.getElementById('auth-modal')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCROLL ANIMATIONS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function initScrollAnimations() {
  const els = document.querySelectorAll('.step, .store-card, .plan, .section-header');
  els.forEach(el => el.classList.add('fade-in'));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// INIT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
document.addEventListener('DOMContentLoaded', () => {
  renderSetOptions();
  renderCardGrid();
  renderStoreGrid();
  initSearch();
  initConditionTabs();
  initFilters();
  initHeader();
  initModalTriggers();
  initPlanRadio();
  initScrollAnimations();

  // Auto-select first card for demo
  setTimeout(() => selectCard('charizard-ex'), 300);
});
