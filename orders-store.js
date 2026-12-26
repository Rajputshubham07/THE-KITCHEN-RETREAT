(() => {
  const SUPABASE_URL = 'https://oojhzefijpjwkeysxxli.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_E_XJz0CU-I54Ruj7q1Wg9A_B_COAmoy';
  const ENDPOINT = `${SUPABASE_URL}/rest/v1/kr_orders`;
  const STORAGE_KEY = 'kr_orders_v1';

  const headers = (extra = {}) => ({
    apikey: SUPABASE_KEY,
    'Content-Type': 'application/json',
    ...extra,
  });

  function getLocalOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function setLocalOrders(orders) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
      if ('BroadcastChannel' in window) {
        new BroadcastChannel('kr_orders').postMessage('update');
      }
    } catch {}
  }

  async function saveOrder(order) {
    setLocalOrders([order, ...getLocalOrders().filter(o => o.id !== order.id)]);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: headers({ Prefer: 'return=representation' }),
        body: JSON.stringify(order),
      });
      if (res.ok) return { ok: true, synced: true };
      const err = await res.json().catch(() => ({}));
      return { ok: true, synced: false, error: err.message || res.statusText };
    } catch (e) {
      return { ok: true, synced: false, error: e.message || 'Network error' };
    }
  }

  async function fetchOrders() {
    try {
      const res = await fetch(`${ENDPOINT}?select=*&order=created_at.desc`, {
        headers: headers(),
        cache: 'no-store',
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) {
          setLocalOrders(rows);
          return { orders: rows, source: 'supabase', needsTable: false };
        }
      }
      const err = await res.json().catch(() => ({}));
      const needsTable = err.code === 'PGRST205' || err.code === '42501' || /kr_orders/i.test(err.message || '');
      return { orders: getLocalOrders(), source: 'local', needsTable };
    } catch {
      return { orders: getLocalOrders(), source: 'local', needsTable: false };
    }
  }

  async function deleteOrder(id) {
    setLocalOrders(getLocalOrders().filter(o => o.id !== id));
    try {
      await fetch(`${ENDPOINT}?id=eq.${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: headers(),
      });
    } catch {}
  }

  async function clearOrders() {
    setLocalOrders([]);
    try {
      await fetch(`${ENDPOINT}?id=not.is.null`, {
        method: 'DELETE',
        headers: headers(),
      });
    } catch {}
  }

  window.KRStore = { saveOrder, fetchOrders, deleteOrder, clearOrders, getLocalOrders };
})();
