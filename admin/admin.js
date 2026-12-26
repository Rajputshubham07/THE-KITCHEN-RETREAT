const STORAGE_KEY = 'kr_orders_v1';
const $ = i => document.getElementById(i);
const rupee = v => '₹' + Number(v || 0).toLocaleString('en-IN');

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function getOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

function removeOrder(id) {
  const next = getOrders().filter(o => o.id !== id);
  saveOrders(next);
  render();
}

function clearAll() {
  saveOrders([]);
  render();
}

function render() {
  const orders = getOrders();
  $('adm-count').textContent = `${orders.length} ${orders.length === 1 ? 'order' : 'orders'}`;
  $('adm-clear').style.display = orders.length ? '' : 'none';

  if (!orders.length) {
    $('adm-list').innerHTML = `
      <div class="adm-empty">
        <p>No orders placed yet.</p>
        <a class="y qr-dl-btn" href="/#menu">Go to Menu →</a>
      </div>`;
    return;
  }

  $('adm-list').innerHTML = orders.map(o => `
    <article class="adm-card">
      <div class="adm-card-top">
        <div>
          <strong class="adm-oid">${esc(o.id)}</strong>
          <span class="adm-mode">${esc(o.mode || 'Dine-in')}</span>
          <span class="adm-meta">${esc(o.customer || 'Walk-in Guest')}${o.phone ? ' · ' + esc(o.phone) : ''} · ${esc(o.time || '')}</span>
        </div>
        <button type="button" class="adm-done" onclick="removeOrder('${esc(o.id)}')">Done ✓</button>
      </div>
      <div class="adm-items">
        ${(o.items || []).map(it => `
          <div class="adm-item">
            <span>${esc(it.qty)} × <b>${esc(it.name)}</b></span>
            <strong>${rupee(it.total)}</strong>
          </div>`).join('')}
      </div>
      <div class="adm-card-foot">
        <span>Total incl. 5% GST</span>
        <b>${rupee(o.total)}</b>
      </div>
    </article>`).join('');
}

$('adm-clear').onclick = clearAll;
window.addEventListener('storage', e => {
  if (e.key === STORAGE_KEY) render();
});
if ('BroadcastChannel' in window) {
  const ch = new BroadcastChannel('kr_orders');
  ch.onmessage = render;
}
render();
