const $ = i => document.getElementById(i);
const AUTH_KEY = 'kr_order_auth';
const PASS_HASH = '6d518f9b9e46de11a1c142c17d31966e2cda8caf994e7ba100980767ffdd6f89';
const rupee = v => '₹' + Number(v || 0).toLocaleString('en-IN');

const SETUP_SQL = `alter table public.kr_orders add column if not exists status text not null default 'recent';
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.kr_orders to anon, authenticated, service_role;
alter table public.kr_orders enable row level security;
drop policy if exists "Allow public insert orders" on public.kr_orders;
drop policy if exists "Allow public read orders" on public.kr_orders;
drop policy if exists "Allow public update orders" on public.kr_orders;
drop policy if exists "Allow public delete orders" on public.kr_orders;
create policy "Allow public insert orders" on public.kr_orders for insert to anon, authenticated with check (true);
create policy "Allow public read orders" on public.kr_orders for select to anon, authenticated using (true);
create policy "Allow public update orders" on public.kr_orders for update to anon, authenticated using (true) with check (true);
create policy "Allow public delete orders" on public.kr_orders for delete to anon, authenticated using (true);`;

let pollTimer = null;
let activeTab = 'recent'; // 'recent' | 'completed'

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

async function sha256Hex(str) {
  if (window.crypto && window.crypto.subtle && window.TextEncoder) {
    const buf = await window.crypto.subtle.digest('SHA-256', new window.TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return null;
}

async function verifyPassword(input) {
  const clean = (input || '').trim();
  const digest = await sha256Hex(clean);
  if (digest) return digest === PASS_HASH;
  return clean === atob('dGhla2l0Y2hlbnJldHJlYXQ=');
}

function isUnlocked() {
  try {
    return sessionStorage.getItem(AUTH_KEY) === '1';
  } catch {
    return false;
  }
}

function showPanel() {
  $('adm-gate').hidden = true;
  $('adm-main').hidden = false;
  render();
  if (!pollTimer) pollTimer = setInterval(render, 5000);
}

function setTab(tab) {
  activeTab = tab;
  render();
}

async function completeOrder(id) {
  await window.KRStore.setOrderStatus(id, 'completed');
  render();
}

async function reopenOrder(id) {
  await window.KRStore.setOrderStatus(id, 'recent');
  render();
}

async function removeOrder(id) {
  await window.KRStore.deleteOrder(id);
  render();
}

async function clearTabOrders() {
  const { orders } = await window.KRStore.fetchOrders();
  const ids = orders.filter(o => (o.status || 'recent') === activeTab).map(o => o.id);
  await window.KRStore.clearOrders(ids);
  render();
}

function copySql() {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(SETUP_SQL);
    const btn = $('adm-copy-sql');
    if (btn) btn.textContent = 'Copied ✓';
  }
}

async function render() {
  if (!isUnlocked()) return;
  const { orders, source, needsTable } = await window.KRStore.fetchOrders();
  const recent = orders.filter(o => (o.status || 'recent') !== 'completed');
  const completed = orders.filter(o => o.status === 'completed');
  const shown = activeTab === 'completed' ? completed : recent;

  $('adm-source').textContent = source === 'supabase' ? 'Supabase Live' : 'Local Mode';
  $('adm-source').classList.toggle('live', source === 'supabase');
  $('adm-count').textContent = `${orders.length} total`;

  $('adm-tabs').innerHTML = `
    <button type="button" role="tab" aria-selected="${activeTab === 'recent'}" class="${activeTab === 'recent' ? 'on' : ''}" onclick="setTab('recent')">
      Recent Orders <span class="adm-tab-n">${recent.length}</span>
    </button>
    <button type="button" role="tab" aria-selected="${activeTab === 'completed'}" class="${activeTab === 'completed' ? 'on' : ''}" onclick="setTab('completed')">
      Completed Orders <span class="adm-tab-n">${completed.length}</span>
    </button>`;

  $('adm-clear').style.display = shown.length ? '' : 'none';
  $('adm-clear').textContent = activeTab === 'completed' ? 'Clear completed' : 'Clear recent';

  const setupBox = $('adm-setup');
  if (needsTable) {
    setupBox.hidden = false;
    setupBox.innerHTML = `
      <b>Supabase permissions needed:</b> Click <b>Copy SQL</b>, open Supabase SQL Editor, paste &amp; click <b>Run</b>.
      <div class="row" style="margin-top:8px">
        <button type="button" class="y" id="adm-copy-sql" onclick="copySql()">Copy SQL</button>
        <a href="https://supabase.com/dashboard/project/oojhzefijpjwkeysxxli/sql/new" target="_blank" rel="noopener" style="text-decoration:none;padding:8px 14px;border-radius:30px;background:#1c0c11;color:#fff;font-size:12px;font-weight:600">Open SQL Editor →</a>
      </div>`;
  } else {
    setupBox.hidden = true;
    setupBox.innerHTML = '';
  }

  if (!shown.length) {
    $('adm-list').innerHTML = `
      <div class="adm-empty">
        <p>${activeTab === 'completed' ? 'No completed orders yet.' : 'No recent orders right now.'}</p>
        <a class="y qr-dl-btn" href="/#menu">Go to Menu →</a>
      </div>`;
    return;
  }

  $('adm-list').innerHTML = shown.map(o => `
    <article class="adm-card ${activeTab === 'completed' ? 'is-done' : ''}">
      <div class="adm-card-top">
        <div>
          <strong class="adm-oid">${esc(o.id)}</strong>
          <span class="adm-mode">${esc(o.mode || 'Dine-in')}</span>
          ${activeTab === 'completed' ? '<span class="adm-done-tag">Completed ✓</span>' : ''}
          <span class="adm-meta">${esc(o.customer || 'Walk-in Guest')}${o.phone ? ' · ' + esc(o.phone) : ''} · ${esc(o.time || '')}</span>
        </div>
        <div class="adm-card-btns">
          ${activeTab === 'recent'
            ? `<button type="button" class="adm-done" onclick="completeOrder('${esc(o.id)}')">Complete ✓</button>`
            : `<button type="button" class="adm-reopen" onclick="reopenOrder('${esc(o.id)}')">Reopen</button>`}
          <button type="button" class="adm-del" onclick="removeOrder('${esc(o.id)}')" aria-label="Delete order ${esc(o.id)}">✕</button>
        </div>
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

$('adm-pw-toggle').onclick = () => {
  const pw = $('adm-pw');
  const show = pw.type === 'password';
  pw.type = show ? 'text' : 'password';
  $('adm-pw-toggle').textContent = show ? 'Hide' : 'Show';
};

$('adm-lock-form').onsubmit = async e => {
  e.preventDefault();
  $('adm-pw-err').textContent = '';
  const ok = await verifyPassword($('adm-pw').value);
  if (!ok) {
    $('adm-pw-err').textContent = 'Incorrect password. Please try again.';
    $('adm-pw').focus();
    return;
  }
  try { sessionStorage.setItem(AUTH_KEY, '1'); } catch {}
  showPanel();
};

$('adm-clear').onclick = clearTabOrders;

window.addEventListener('storage', e => {
  if ((e.key === 'kr_orders_v1' || e.key === 'kr_order_status_v1') && isUnlocked()) render();
});
if ('BroadcastChannel' in window) {
  const ch = new BroadcastChannel('kr_orders');
  ch.onmessage = () => { if (isUnlocked()) render(); };
}

if (isUnlocked()) showPanel();
