(() => {
  const SUPABASE_URL = 'https://oojhzefijpjwkeysxxli.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_E_XJz0CU-I54Ruj7q1Wg9A_B_COAmoy';
  const ENDPOINT = `${SUPABASE_URL}/rest/v1/kr_orders`;
  const STORAGE_KEY = 'kr_orders_v1';
  const STATUS_KEY = 'kr_order_status_v1';

  const headers = (extra = {}) => ({
    apikey: SUPABASE_KEY,
    'Content-Type': 'application/json',
    ...extra,
  });

  function getStatusMap() {
    try {
      const raw = localStorage.getItem(STATUS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function setStatusMap(map) {
    try {
      localStorage.setItem(STATUS_KEY, JSON.stringify(map));
    } catch {}
  }

  function broadcast() {
    try {
      if ('BroadcastChannel' in window) {
        new BroadcastChannel('kr_orders').postMessage('update');
      }
    } catch {}
  }

  function getLocalOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      const map = getStatusMap();
      return Array.isArray(parsed)
        ? parsed.map(o => ({ ...o, status: o.status || map[o.id] || 'recent' }))
        : [];
    } catch {
      return [];
    }
  }

  function setLocalOrders(orders) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
      broadcast();
    } catch {}
  }

  async function saveOrder(order) {
    const withStatus = { ...order, status: order.status || 'recent' };
    setLocalOrders([withStatus, ...getLocalOrders().filter(o => o.id !== order.id)]);
    try {
      let res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: headers({ Prefer: 'return=representation' }),
        body: JSON.stringify(withStatus),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        if (err.code === 'PGRST204') {
          const { status, ...legacyOrder } = withStatus;
          res = await fetch(ENDPOINT, {
            method: 'POST',
            headers: headers({ Prefer: 'return=representation' }),
            body: JSON.stringify(legacyOrder),
          });
        }
      }
      if (res.ok) return { ok: true, synced: true };
      const err2 = await res.json().catch(() => ({}));
      return { ok: true, synced: false, error: err2.message || res.statusText };
    } catch (e) {
      return { ok: true, synced: false, error: e.message || 'Network error' };
    }
  }

  async function fetchOrders() {
    const map = getStatusMap();
    try {
      const res = await fetch(`${ENDPOINT}?select=*&order=created_at.desc`, {
        headers: headers(),
        cache: 'no-store',
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) {
          const merged = rows.map(r => ({
            ...r,
            status: r.status || map[r.id] || 'recent',
          }));
          setLocalOrders(merged);
          return { orders: merged, source: 'supabase', needsTable: false };
        }
      }
      const err = await res.json().catch(() => ({}));
      const needsTable = err.code === 'PGRST205' || err.code === '42501' || /kr_orders/i.test(err.message || '');
      return { orders: getLocalOrders(), source: 'local', needsTable };
    } catch {
      return { orders: getLocalOrders(), source: 'local', needsTable: false };
    }
  }

  async function setOrderStatus(id, status) {
    const map = getStatusMap();
    map[id] = status;
    setStatusMap(map);
    setLocalOrders(getLocalOrders().map(o => (o.id === id ? { ...o, status } : o)));
    try {
      await fetch(`${ENDPOINT}?id=eq.${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: headers(),
        body: JSON.stringify({ status }),
      });
    } catch {}
  }

  async function deleteOrder(id) {
    const map = getStatusMap();
    delete map[id];
    setStatusMap(map);
    setLocalOrders(getLocalOrders().filter(o => o.id !== id));
    try {
      await fetch(`${ENDPOINT}?id=eq.${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: headers(),
      });
    } catch {}
  }

  async function clearOrders(ids) {
    if (Array.isArray(ids)) {
      for (const id of ids) {
        await deleteOrder(id);
      }
      return;
    }
    setStatusMap({});
    setLocalOrders([]);
    try {
      await fetch(`${ENDPOINT}?id=not.is.null`, {
        method: 'DELETE',
        headers: headers(),
      });
    } catch {}
  }

  window.KRStore = { saveOrder, fetchOrders, setOrderStatus, deleteOrder, clearOrders, getLocalOrders };
})();
