const $ = i => document.getElementById(i);
const rupee = v => '₹' + Number(v || 0).toLocaleString('en-IN');

const SETUP_SQL = `create table if not exists public.kr_orders (
  id text primary key,
  mode text not null default 'Dine-in',
  customer text not null default 'Walk-in Guest',
  phone text default '',
  time text default '',
  items jsonb not null default '[]'::jsonb,
  subtotal integer not null default 0,
  discount integer not null default 0,
  gst integer not null default 0,
  total integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.kr_orders enable row level security;
create policy "Allow public insert orders" on public.kr_orders for insert to anon with check (true);
create policy "Allow public read orders" on public.kr_orders for select to anon using (true);
create policy "Allow public delete orders" on public.kr_orders for delete to anon using (true);`;

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

async function removeOrder(id) {
  await window.KRStore.deleteOrder(id);
  render();
}

async function clearAll() {
  await window.KRStore.clearOrders();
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
  const { orders, source, needsTable } = await window.KRStore.fetchOrders();
  $('adm-source').textContent = source === 'supabase' ? 'Supabase Live' : 'Local Mode';
  $('adm-source').classList.toggle('live', source === 'supabase');
  $('adm-count').textContent = `${orders.length} ${orders.length === 1 ? 'order' : 'orders'}`;
  $('adm-clear').style.display = orders.length ? '' : 'none';

  const setupBox = $('adm-setup');
  if (needsTable) {
    setupBox.hidden = false;
    setupBox.innerHTML = `
      <b>One-time Supabase setup needed:</b> Run <code>supabase/schema.sql</code> in Supabase Dashboard → SQL Editor so orders sync across all phones &amp; devices.
      <div class="row" style="margin-top:8px">
        <button type="button" class="y" id="adm-copy-sql" onclick="copySql()">Copy SQL</button>
      </div>`;
  } else {
    setupBox.hidden = true;
    setupBox.innerHTML = '';
  }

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
  if (e.key === 'kr_orders_v1') render();
});
if ('BroadcastChannel' in window) {
  const ch = new BroadcastChannel('kr_orders');
  ch.onmessage = render;
}
render();
setInterval(render, 5000);
