const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Hero wheel: 6 signature dishes matching exact menu items (menu catalog loaded from menu-data.js)
const findId = name => M.findIndex(m => m.n === name);
const H = [
  ['Paneer', 'Butter Masala', 'Creamy slow-simmered tomato-cashew makhani gravy loaded with soft cottage cheese cubes.', 'Rich, buttery, aromatic', findId('Paneer Butter Masala'), I.paneerButterMasala, '#ff8a1f', '45443', 'Indian Aroma', '🍅 Makhani,Slow simmered;🧈 Butter,Creamy finish;🧀 Fresh Paneer,Soft cubes'],
  ['Paneer', 'Tikki Burger', 'Crispy golden spiced paneer patty layered with melted cheddar, lettuce and tandoori mayo.', 'Crunchy, cheesy, bold', findId('Paneer Tikki Burger'), I.paneerTikkiBurger, '#4fd36a', '35443', 'Chef Special', '🧀 Spiced Paneer,Crispy patty;🥬 Fresh Greens,Brioche bun;🌶️ Tandoori Mayo,House dip'],
  ['Margherita', 'Pizza', 'Freshly baked golden crust topped with tangy herb tomato sauce, mozzarella and sweet basil.', 'Cheesy, crisp, classic', findId('Margherita Pizza'), I.margheritaPizza, '#ff1f62', '24434', 'Stone Baked', '🍅 San Marzano,Herb sauce;🧀 Mozzarella,Bubbly melt;🌿 Fresh Basil,Aromatic'],
  ['Chhola', 'Bhatura', 'Fluffy golden puffed bhaturas paired with tangy spiced Punjabi chickpeas, onion and pickle.', 'Fluffy, tangy, hearty', findId('Chhola Bhatura'), I.chholaBhatura, '#e9ac00', '34544', 'All-Day Favourite', '🫓 Puffed Bhatura,Hot & crisp;🍲 Pindi Chhole,Slow spiced;🍋 Tangy Pickle,House side'],
  ['Veg', 'Chowmein', 'High-flame wok-tossed noodles with crisp julienned veggies, soy glaze and spring onions.', 'Smoky, crisp, savoury', findId('Veg Chowmein'), I.vegChowmein, '#19c3b1', '34453', 'Wok Fired', '🥢 Hakka Noodles,High flame;🥕 Crisp Veggies,Fresh julienne;🧄 Soy Garlic,Wok aroma'],
  ['Chilled', 'Cold Coffee', 'Smooth café-style blended cold coffee finished with rich foam and roasted espresso notes.', 'Creamy, chilled, bold', findId('Cold Coffee'), I.coldCoffee, '#a56bff', '13532', 'Cooler Favourite', '☕ Arabica Roast,Chilled blend;🥛 Thick Foam,Velvet top;🧊 Ice Cold,Freshly spun'],
];

const ADDONS = [
  ['Extra Butter / Ghee', 25],
  ['Extra Cheese Slice / Mozzarella', 35],
  ['Mint Chutney & Masala Onion', 20],
  ['Boondi Raita Cup', 45],
  ['Roasted Papad (2 pc.)', 25],
  ['Ice Cream Scoop Add-on', 35],
];

let h = 0, cart = {}, cat = 0, ch = 0, o = 0, disc = 0, orderMode = 'Dine-in', promoCode = '', promoMsg = '';
const PROMOS = {
  THALI20: [20, 60, 200],
  WOK20: [20, 80, 249],
  BITE40: [0, 40, 220],
  CHILL30: [0, 30, 199],
  FIRST20: [20, 100, 199],
};
let oid = 'KR-' + (1000 + Math.random() * 9000 | 0);

function S(i) {
  h = i;
  let k = ((h % 6) + 6) % 6;
  let [a, b, d, f, mIdx, img, col, v, label, tags] = H[k];
  let item = M[mIdx];
  let priceLabel = item.pFull ? `Half ${rupee(item.p)} · Full ${rupee(item.pFull)}` : rupee(item.p);
  $('info').innerHTML = `
    <small>🌿 The Kitchen Retreat · Hotel · Restaurant · Banquet<br><br><span style="color:var(--y)">0${k + 1}</span> / 06 ——— ${label}</small>
    <h1>${a}<span>${b}</span></h1>
    <p>${d}</p>
    <i>${f}</i>
    <div class="meter">${['Spice', 'Crunch', 'Rich', 'Aroma', 'Tang'].map((t, j) => `<div>${t}<em style="--v:${v[j] * 20}%"></em></div>`).join('')}</div>
    <div class="row">
      <span class="a" style="font-size:32px">${priceLabel}</span>
      <button type="button" class="y" onclick="T(${mIdx})">Add-ons +</button>
      <button type="button" onclick="add(${mIdx})">Quick add</button>
    </div>
    <div class="row">
      <button type="button" class="round" onclick="S(h-1)" aria-label="Previous dish">←</button>
      ${H.map((_, j) => `<button type="button" class="dot ${j == k ? 'on' : ''}" onclick="go(${j})" aria-label="Dish ${j + 1}"></button>`).join('')}
      <button type="button" class="round" onclick="S(h+1)" aria-label="Next dish">→</button>
    </div>`;

  [...$('dishes').children].forEach((e, j) => {
    let r = 142 + (j - h) * 60;
    e.style.transform = `rotate(${r}deg) translateX(317px) rotate(${-r}deg) scale(${j == k ? 1 : .52})`;
    e.classList.toggle('on', j == k);
    e.style.setProperty('--g', col + 'cc');
  });
  $('ring').style.transform = `rotate(${-h * 60}deg)`;
  $('top').onclick = () => T(mIdx);
  $('tags').innerHTML = tags.split(';').map((t, j) => {
    let [n, x] = t.split(',');
    return `<div class="tag" style="left:${[1090, 1190, 1110][j]}px;top:${[466, 619, 765][j]}px">${n}<small>${x}</small></div>`;
  }).join('');
}

function go(j) {
  let k = ((h % 6) + 6) % 6, d = ((j - k + 9) % 6) - 3;
  S(h + d);
}

$('dishes').innerHTML = H.map((x, j) =>
  `<img class="dish" width="322" height="322" alt="${x[0]} ${x[1]}" src="${x[5]}" ${j === 0 ? 'fetchpriority="high"' : 'fetchpriority="low"'} onclick="go(${j})">`
).join('');

let last = 0;
$('plate').addEventListener('wheel', e => {
  e.preventDefault();
  if (Date.now() - last < 700 || Math.abs(e.deltaY) < 8) return;
  last = Date.now();
  S(h + Math.sign(e.deltaY));
}, { passive: false });

let ty;
$('plate').ontouchstart = e => ty = e.touches[0].clientX;
$('plate').ontouchend = e => {
  let d = ty - e.changedTouches[0].clientX;
  if (Math.abs(d) > 40) S(h + Math.sign(d));
};

function fit() {
  let w = document.documentElement.clientWidth, z = Math.min(w / 1470, 1.22);
  $('stage').style.transform = `translateX(-50%) scale(${z})`;
  $('home').style.height = w > 800 ? 806 * z + 'px' : 'auto';
  $('home').style.setProperty('--m', Math.min(w / 770, .64));
}
addEventListener('resize', fit);
fit();

function itemUnitPrice(m, sz) {
  return (sz === 'full' && m.pFull) ? m.pFull : m.p;
}

function add(i, q = 1, x = 0, sz) {
  let m = M[i];
  let chosen = sz || (m.pFull ? m.size : 'std');
  let k = `${i}|${x}|${chosen}`;
  cart[k] = (cart[k] || 0) + q;
  if (cart[k] < 1) delete cart[k];
  draw();
  if (q > 0) fly(m.img);
}

function qty(i) {
  return Object.entries(cart).reduce((a, [k, q]) => a + (+k.split('|')[0] === i ? q : 0), 0);
}

function less(i) {
  let k = Object.keys(cart).filter(k => +k.split('|')[0] === i).pop();
  if (!k) return;
  let [id, x, sz] = k.split('|');
  add(+id, -1, +x, sz);
}

function setSize(i, sz) {
  M[i].size = sz;
  list();
}

function stepKey(k, delta) {
  cart[k] = (cart[k] || 0) + delta;
  if (cart[k] < 1) delete cart[k];
  draw();
}

function setOrderMode(mode) {
  orderMode = mode;
  draw();
}

function applyPromoCode(code) {
  let c = (code || '').trim().toUpperCase();
  if (!c) {
    promoCode = '';
    disc = 0;
    promoMsg = '';
    draw();
    return;
  }
  if (PROMOS[c]) {
    promoCode = c;
    disc = PROMOS[c];
    let sub = Object.entries(cart).reduce((acc, [k, q]) => {
      let [iStr, xStr, sz] = k.split('|');
      return acc + (itemUnitPrice(M[+iStr], sz) + +xStr) * q;
    }, 0);
    promoMsg = sub >= disc[2]
      ? `Promo ${c} applied!`
      : `Add ${rupee(disc[2] - sub)} more to unlock ${c}.`;
  } else {
    promoMsg = `Invalid code "${c}". Try THALI20, WOK20, BITE40 or CHILL30.`;
  }
  draw();
}

function openTableDrawer() {
  renderDrawer();
  const drw = $('table-drawer');
  if (!drw.open) drw.showModal();
}

function closeTableDrawer() {
  const drw = $('table-drawer');
  if (drw.open) drw.close();
}

function proceedCheckout() {
  let n = Object.values(cart).reduce((a, b) => a + b, 0);
  if (!n) {
    closeTableDrawer();
    location.hash = 'menu';
    return;
  }
  closeTableDrawer();

  let s = 0;
  let items = Object.entries(cart).map(([k, q]) => {
    let [iStr, xStr, sz] = k.split('|');
    let i = +iStr, x = +xStr, m = M[i];
    let unit = itemUnitPrice(m, sz) + x;
    let total = unit * q;
    s += total;
    let szTag = m.pFull ? ` (${sz === 'full' ? 'Full' : 'Half'})` : '';
    return { name: `${m.n}${szTag}${x ? ' + add-ons' : ''}`, qty: q, unitPrice: unit, total };
  });
  let off = disc && s >= disc[2] ? (disc[0] ? Math.min(disc[1], Math.round(s * disc[0] / 100)) : disc[1]) : 0;
  let gst = Math.round((s - off) * .05);
  let grandTotal = Math.max(0, s - off + gst);

  $('dg').innerHTML = `
    <h3>Place Order · ${oid}</h3>
    <p style="margin:8px 0 12px">${n} ${n === 1 ? 'item' : 'items'} · ${orderMode} · Total <b>${rupee(grandTotal)}</b></p>
    <form id="place-order-form" class="co-form">
      <input id="co-name" placeholder="Name or Table No. (e.g. Table 4)" autocomplete="name" aria-label="Customer name or Table number">
      <input id="co-phone" type="tel" inputmode="numeric" placeholder="Mobile number (optional)" autocomplete="tel-national" aria-label="Mobile number">
      <div class="row">
        <button type="submit" class="y">Confirm &amp; Place Order →</button>
        <button type="button" onclick="$('dg').close()">Cancel</button>
      </div>
    </form>`;

  $('place-order-form').onsubmit = async e => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Placing order...';

    const placedId = oid;
    const customer = (($('co-name').value || '').trim() || 'Walk-in Guest').slice(0, 60);
    const phone = ($('co-phone').value || '').replace(/[^\d+ -]/g, '').trim().slice(0, 15);
    const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const order = { id: placedId, mode: orderMode, customer, phone, time, items, subtotal: s, discount: off, gst, total: grandTotal };

    await window.KRStore.saveOrder(order);

    cart = {};
    promoCode = '';
    disc = 0;
    promoMsg = '';
    oid = 'KR-' + (1000 + Math.random() * 9000 | 0);
    draw();

    $('dg').innerHTML = `
      <h3>Order ${esc(placedId)} Placed!</h3>
      <p style="margin:12px 0">Thank you! Your ${esc(orderMode)} order (${n} ${n === 1 ? 'item' : 'items'} · ${rupee(grandTotal)}) has been sent to our kitchen.</p>
      <div class="row">
        <button type="button" class="y" onclick="$('dg').close()">Done</button>
      </div>`;
  };
  $('dg').showModal();
}

function renderDrawer() {
  const drw = $('table-drawer');
  if (!drw) return;
  let s = 0, n = 0;
  let rows = Object.entries(cart).map(([k, q]) => {
    let [iStr, xStr, sz] = k.split('|');
    let i = +iStr, x = +xStr, m = M[i];
    let unit = itemUnitPrice(m, sz) + x;
    let v = unit * q;
    s += v; n += q;
    let szTag = m.pFull ? ` (${sz === 'full' ? 'Full' : 'Half'})` : '';
    let eachLabel = m.mrp && x === 0 ? `On MRP (~${rupee(unit)} each)` : `${rupee(unit)} each`;
    return `
      <div class="drw-item">
        <img src="${m.img}" alt="${m.n}" width="54" height="54">
        <div class="drw-item-info">
          <b>${m.n}${szTag}${x ? ' + add-ons' : ''}</b>
          <small>${eachLabel}</small>
        </div>
        <div class="drw-item-right">
          <strong>${rupee(v)}</strong>
          <div class="drw-qty">
            <button type="button" onclick="stepKey('${k}',-1)" aria-label="Remove one ${m.n}">−</button>
            <span>${q}</span>
            <button type="button" onclick="stepKey('${k}',1)" aria-label="Add one ${m.n}">+</button>
          </div>
        </div>
      </div>`;
  }).join('');

  let off = disc && s >= disc[2] ? (disc[0] ? Math.min(disc[1], Math.round(s * disc[0] / 100)) : disc[1]) : 0;
  let gst = Math.round((s - off) * .05);
  let total = Math.max(0, s - off + gst);

  drw.innerHTML = `
    <div class="drw-head">
      <h2>MY TABLE <span>(${n})</span></h2>
      <button type="button" class="drw-close" onclick="closeTableDrawer()" aria-label="Close my table">✕</button>
    </div>
    <div class="drw-modes" role="tablist" aria-label="Order type">
      ${['Dine-in', 'Pickup'].map(m =>
        `<button type="button" role="tab" aria-selected="${orderMode === m}" class="${orderMode === m ? 'on' : ''}" onclick="setOrderMode('${m}')">${m.toUpperCase()}</button>`
      ).join('')}
    </div>
    <div class="drw-items">
      ${n ? rows : `<div class="drw-empty"><p>Your table is currently empty.</p><button type="button" class="y" onclick="closeTableDrawer();location.hash='menu'">Browse menu →</button></div>`}
    </div>
    <div class="drw-foot">
      <form class="drw-promo" id="drw-promo-form">
        <input id="drw-promo-in" value="${promoCode}" placeholder="THALI20 / WOK20 / BITE40" aria-label="Promo code">
        <button type="submit">APPLY</button>
      </form>
      <div class="drw-promo-msg">${promoMsg}</div>
      <div class="drw-line"><span>Subtotal</span><span>${rupee(s)}</span></div>
      <div class="drw-line"><span>Discount</span><span>−${rupee(off)}</span></div>
      <div class="drw-line"><span>GST (5%)</span><span>${rupee(gst)}</span></div>
      <div class="drw-total"><span>To pay</span><b>${rupee(total)}</b></div>
      <button type="button" class="drw-cta" onclick="proceedCheckout()">PROCEED TO CHECKOUT →</button>
    </div>`;

  $('drw-promo-form').onsubmit = e => {
    e.preventDefault();
    applyPromoCode($('drw-promo-in').value);
  };
}

function draw() {
  let s = 0, n = 0;
  let l = Object.entries(cart).map(([k, q]) => {
    let [iStr, xStr, sz] = k.split('|');
    let i = +iStr, x = +xStr, m = M[i];
    let unit = itemUnitPrice(m, sz) + x;
    let v = unit * q;
    s += v; n += q;
    let szTag = m.pFull ? ` (${sz === 'full' ? 'Full' : 'Half'})` : '';
    return `<div class="line"><span>${q} × ${m.n}${szTag}${x ? ' + add-ons' : ''}</span><b>${m.mrp && x === 0 ? 'On MRP (~' + rupee(v) + ')' : rupee(v)}</b></div>`;
  }).join('');

  let off = disc && s >= disc[2] ? (disc[0] ? Math.min(disc[1], Math.round(s * disc[0] / 100)) : disc[1]) : 0;
  let g = Math.round((s - off) * .05);
  $('n').textContent = $('pre').textContent = n;

  $('cart').innerHTML = `
    <div class="th">
      <small>— ${n} ITEMS</small>
      <h3>Your table</h3>
      <button type="button" onclick="cart={};promoCode='';disc=0;promoMsg='';draw()">Clear table</button>
      <div class="meta">
        <div><small>ORDER</small>${oid}</div>
        <div><small>TYPE</small>${orderMode}</div>
        <div><small>ETA</small>15–20 min</div>
      </div>
    </div>
    <div class="sca"></div>
    <div class="tb">${n ? l + `
      <div class="line"><span>Subtotal</span><b>${rupee(s)}</b></div>
      ${off ? `<div class="line"><span>Discount</span><b>−${rupee(off)}</b></div>` : ''}
      <div class="line" style="align-items:end"><span>Total incl. 5% GST</span><span class="a" style="font-size:32px;color:#c4004a">${rupee(s - off + g)}</span></div>
      <button type="button" class="y" onclick="openTableDrawer()">Proceed to checkout →</button>
      <div class="bar"></div>` : 'Your table is empty. Add any dish or drink to start.'}
    </div>`;

  let ids = [...new Set(Object.keys(cart).map(k => +k.split('|')[0]))].slice(-4);
  [...$('pl').querySelectorAll('img')].forEach(e => { if (!ids.includes(+e.dataset.i)) e.remove(); });
  ids.forEach(i => {
    if ($('pl').querySelector(`[data-i="${i}"]`)) return;
    let used = [...$('pl').querySelectorAll('img')].map(e => +e.dataset.s);
    let p = [0, 1, 2, 3].find(p => !used.includes(p));
    let e = document.createElement('img');
    e.src = M[i].img;
    e.alt = M[i].n;
    e.width = 172;
    e.height = 172;
    e.dataset.i = i;
    e.dataset.s = p;
    e.style.cssText = `left:${p % 2 ? 274 : 58}px;top:${p > 1 ? 288 : 72}px`;
    $('pl').append(e);
  });
  renderDrawer();
  list();
}

let pt;
addEventListener('click', e => { if (!e.target.closest('dialog')) pt = [e.clientX, e.clientY]; }, true);

function fly(src) {
  let r = $('pl').getBoundingClientRect();
  if (!pt || r.bottom < 0 || r.top > innerHeight) return;
  let f = document.createElement('img');
  f.src = src; f.alt = ''; f.className = 'fly';
  f.style.cssText = `left:${pt[0] - 30}px;top:${pt[1] - 30}px`;
  document.body.append(f);
  f.animate([{}, { transform: `translate(${r.left + r.width / 2 - pt[0]}px,${r.top + r.height / 2 - pt[1]}px) scale(2) rotate(360deg)`, opacity: .3 }], { duration: 800, easing: 'ease-in-out' }).onfinish = () => f.remove();
}

const row = m => {
  let i = m.id, n = qty(i);
  let activePrice = itemUnitPrice(m, m.size);
  let priceHtml = m.mrp
    ? `<span class="pr-note">On MRP</span>`
    : m.pFull
      ? `<div class="sz" role="group" aria-label="Portion size">
           <button type="button" class="${m.size === 'half' ? 'on' : ''}" onclick="setSize(${i},'half')">Half ${rupee(m.p)}</button>
           <button type="button" class="${m.size === 'full' ? 'on' : ''}" onclick="setSize(${i},'full')">Full ${rupee(m.pFull)}</button>
         </div>`
      : `<span>${rupee(activePrice)}</span>`;

  return `
    <div class="it">
      <img alt="${m.n}" src="${m.img}" width="68" height="68" loading="lazy">
      <div>
        <h3>
          <img src="images/icons/veg-mark.svg" alt="Vegetarian" class="veg-ic" width="14" height="14">
          ${m.n}
          ${m.badge ? `<mark>${m.badge}</mark>` : ''}
        </h3>
        <p>${m.desc}</p>
      </div>
      <span>
        ${priceHtml}
        ${n ? `<div class="qty"><button type="button" onclick="less(${i})" aria-label="Remove one">−</button>${n}<button type="button" onclick="add(${i})" aria-label="Add one">+</button></div>`
            : `<button type="button" class="y plus" onclick="add(${i})" aria-label="Add ${m.n}">+</button>`}
        <button type="button" class="top" onclick="T(${i})">+ Add-ons</button>
      </span>
    </div>`;
};

function selectCat(j) {
  cat = (j + CATS.length) % CATS.length;
  $('q').value = '';
  list();
}

function list() {
  let q = $('q').value.trim().toLowerCase();
  $('cats').innerHTML = CATS.map((c, j) =>
    `<button type="button" class="${!q && cat === j ? 'on' : ''}" onclick="selectCat(${j})"><img src="${c.icon}" alt="" class="cat-ic" width="16" height="16">${c.name}</button>`
  ).join('');
  let r = M.filter(m => q
    ? (m.n.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || CATS[m.c].name.toLowerCase().includes(q))
    : m.c === cat
  ).map(row).join('');
  let stepNav = !q ? `<div class="cat-step">
    <button type="button" onclick="selectCat(${cat - 1})">← ${CATS[(cat - 1 + CATS.length) % CATS.length].name}</button>
    <span>${CATS[cat].name}</span>
    <button type="button" class="y" onclick="selectCat(${cat + 1})">${CATS[(cat + 1) % CATS.length].name} →</button>
  </div>` : '';
  $('list').innerHTML = (r || '<p style="padding:20px 0">No dishes match your search. Try paneer, burger, momos, dosa or cold coffee.</p>') + stepNav;
}
$('q').oninput = list;

function info(a, b) {
  $('dg').innerHTML = `<h3>${a}</h3><p style="margin:12px 0">${b}</p><form method="dialog" class="row"><button class="y">Close</button></form>`;
  $('dg').showModal();
}

function T(i) {
  let m = M[i];
  let base = itemUnitPrice(m, m.size);
  let sizeInfo = m.pFull ? ` (${m.size === 'full' ? 'Full' : 'Half'})` : '';
  $('dg').innerHTML = `
    <h3>${m.n}${sizeInfo}</h3>
    <p>${m.mrp ? 'On MRP' : 'Base price ' + rupee(base)}</p>
    ${ADDONS.map(t => `<label><input type="checkbox" value="${t[1]}"> ${t[0]} +₹${t[1]}</label>`).join('')}
    <form method="dialog" class="row">
      <button type="submit" class="y" id="modal-add-btn">Add to table</button>
      <button type="submit">Cancel</button>
    </form>`;
  $('modal-add-btn').onclick = () => add(i, 1, [...$('dg').querySelectorAll(':checked')].reduce((a, e) => a + +e.value, 0));
  $('dg').showModal();
}

$('track').onclick = () => {
  const orders = window.KRStore ? window.KRStore.getLocalOrders() : [];
  if (orders.length) {
    const latest = orders[0];
    info(`Latest Order · ${esc(latest.id)}`, `${esc(latest.mode)} · ${(latest.items || []).length} ${(latest.items || []).length === 1 ? 'item' : 'items'} · ${rupee(latest.total)} (${esc(latest.time)}). For updates call +91 88082 44816.`);
    return;
  }
  info('Call The Kitchen Retreat', 'No order placed yet. Place an order from the menu or call +91 88082 44816, +91 91406 47633 or +91 78498 92371.');
};
$('my-table-btn').onclick = openTableDrawer;
$('banquet-info-btn').onclick = () => info('Banquet & Birthday Celebrations', 'Celebrate birthdays, anniversaries and family get-togethers at our Jankipuram Banquet Hall. Call +91 88082 44816 for packages.');

// Flip-style Menu Book (Front Cover, 13 Menu Chapters with Full-Plate Prices Only, Chef's Tasting, Back Cover)
let shut = 1, busy = 0, bookIdx = -1;
const front = `<div class="front-cov"><div class="front-top">${BOOK_EMBLEM}<div class="cov-kicker">THE</div><div class="cov-title">KITCHEN RETREAT</div><div class="cov-sub">The Menu</div><button type="button" class="cov-pill">TAP TO OPEN</button><div class="cov-est">EST. 2026 · LUCKNOW</div></div></div>`;
const backCov = `<div class="back-cov"><div class="ty">Thank you</div>${BOOK_EMBLEM}<div class="cov-kicker">THE</div><div class="cov-title">KITCHEN RETREAT</div><button type="button" class="cov-pill" onclick="event.stopPropagation();location.hash='menu'">OPEN MY TABLE</button></div>`;

const cov = c => {
  if (c === CATS.length) {
    return `<div class="cover chap-cov" style="background-image:linear-gradient(to top,rgba(15,4,8,.92),rgba(15,4,8,.35) 55%,transparent),url(${I.celebration})"><span class="ch-num">CHEF'S TABLE</span><span class="ch-title">THE TASTING</span></div>`;
  }
  const num = String(c + 1).padStart(2, '0');
  return `<div class="cover chap-cov" style="background-image:linear-gradient(to top,rgba(15,4,8,.92),rgba(15,4,8,.38) 55%,transparent),url(${CATS[c].cover})"><span class="script">Welcome to</span><span class="brand">THE KITCHEN RETREAT</span><span class="ch-num">CHAPTER ${num}</span><span class="ch-title">${CATS[c].name}</span></div>`;
};

const pg = c => {
  if (c === CATS.length) {
    return `<div class="page">
      <div class="pg-head"><h3>CHEF'S TASTING</h3><small>6 courses</small></div>
      <div class="pg-body">${TASTING_COURSES.map((t, idx) => `<div class="taste-row"><small>0${idx + 1}</small><b>${t}</b></div>`).join('')}</div>
      <div class="taste-foot">
        <div><span class="taste-price">₹699</span><small style="color:#6d5c61">per person</small></div>
        <button type="button" class="taste-btn" onclick="event.stopPropagation();location.hash='book'">RESERVE THE TASTING</button>
      </div>
      <div class="pg-foot">THE KITCHEN RETREAT · MENU</div>
    </div>`;
  }
  const items = M.filter(m => m.c === c);
  return `<div class="page">
    <div class="pg-head"><h3>${CATS[c].name}</h3><small>${items.length} ${items.length === 1 ? 'dish' : 'dishes'}</small></div>
    <div class="pg-body">${items.map(m => {
      // Remove half plate option in the book and keep full plate price
      const fullPrice = m.pFull ? m.pFull : m.p;
      const pr = m.mrp ? 'On MRP' : rupee(fullPrice);
      const szArg = m.pFull ? "'full'" : "'std'";
      return `<div class="pg-row">
        <div class="pg-info"><b>${m.n}</b><span>${m.desc}</span></div>
        <div class="pg-act"><strong>${pr}</strong><button type="button" class="pg-add" onclick="event.stopPropagation();add(${m.id},1,0,${szArg})" aria-label="Add ${m.n}">+</button></div>
      </div>`;
    }).join('')}</div>
    <div class="pg-foot">THE KITCHEN RETREAT · MENU</div>
  </div>`;
};

function sides(l, r) { $('bk').innerHTML = `<div class="side l">${l}</div><div class="side r">${r}</div>`; }
function tabs() {
  const pills = CATS.map((c, k) => `<button type="button" class="${!shut && bookIdx === k ? 'on' : ''}" onclick="book(${k})">${c.name}</button>`).join('')
    + `<button type="button" class="${!shut && bookIdx === CATS.length ? 'on' : ''}" onclick="book(${CATS.length})">Tasting</button>`;
  $('ch').innerHTML = `<button type="button" class="ch-nav prev" onclick="book(bookIdx-1)" aria-label="Previous page">←</button>`
    + `<div class="ch-pills">${pills}</div>`
    + `<button type="button" class="ch-nav next" onclick="book(bookIdx+1)" aria-label="Next page">→</button>`;
}

function book(j) {
  if (busy) return;
  const maxPage = CATS.length + 1; // -1 = Front Cover, 0..12 = Chapters, 13 = Tasting, 14 = Back Cover
  if (j < -1) j = maxPage;
  if (j > maxPage) j = -1;
  if (j === bookIdx) return;

  busy = 1;
  const old = bookIdx;
  const fwd = j > old && !(old === maxPage && j === -1);
  const b = $('bk');

  const leftOf = idx => idx === -1 ? '' : idx === maxPage ? backCov : cov(idx);
  const rightOf = idx => idx === -1 ? front : idx === maxPage ? '' : pg(idx);

  b.classList.remove('shut', 'back');
  if (j === -1) b.classList.add('shut');
  if (j === maxPage) b.classList.add('back');

  bookIdx = j;
  ch = Math.max(0, Math.min(CATS.length - 1, j));
  shut = (j === -1 || j === maxPage) ? 1 : 0;
  tabs();

  if (matchMedia('(max-width:700px)').matches) {
    sides(leftOf(bookIdx), rightOf(bookIdx));
    busy = 0;
    return;
  }

  if (fwd) sides(leftOf(old), rightOf(j));
  else sides(leftOf(j), rightOf(old));

  const f = document.createElement('div');
  f.className = 'leaf';
  f.style.cssText = fwd ? 'left:50%;transform-origin:left' : 'left:0;transform-origin:right';
  f.innerHTML = `<div class="side">${fwd ? rightOf(old) : leftOf(old)}</div><div class="side">${fwd ? leftOf(j) : rightOf(j)}</div>`;
  b.append(f);

  f.offsetWidth;
  f.style.transform = `rotateY(${fwd ? -180 : 180}deg)`;
  setTimeout(() => {
    sides(leftOf(bookIdx), rightOf(bookIdx));
    busy = 0;
  }, 1250);
}

$('bk').onclick = e => {
  const r = $('bk').getBoundingClientRect();
  if (bookIdx === -1) { book(0); return; }
  if (bookIdx === CATS.length + 1) { book(CATS.length); return; }
  book(bookIdx + (e.clientX < r.left + r.width / 2 ? -1 : 1));
};
$('bk').className = 'book shut';
sides('', front);
tabs();

// Deals / Offers
const O_ = [
  ["Chef's Special", 'Royal', 'Delux Thali', 'Complete feast: Paneer, Dry Subzi, Dal, 4 Tawa Roti, Rice, Salad, Papad, Raita & Sweet at ₹250.', 'THALI20', [20, 60, 200], I.deluxThali, '₹50 OFF'],
  ['Wok & Roll', 'Chinese', 'Combo Night', '20% off (up to ₹80) on orders above ₹249 across Chowmein, Chilli Paneer & Momos.', 'WOK20', [20, 80, 249], I.vegChowmein, '20%'],
  ['Oven Fresh', 'Pizza &', 'Burger Treat', '₹40 off on Burgers, Sandwiches & Pizzas above ₹220.', 'BITE40', [0, 40, 220], I.margheritaPizza, '₹40'],
  ['Chilled Hour', 'Shakes &', 'Cold Coffee', '₹30 off when your table reaches ₹199 on Shakes, Lassi & Cold Coffee.', 'CHILL30', [0, 30, 199], I.coldCoffee, '₹30'],
];
let ot;
function show() {
  let x = O_[o];
  $('cnt').textContent = `0${o + 1} / 04`;
  $('off').innerHTML = `
    <div>
      <i style="font:700 30px Caveat">${x[0]}</i>
      <h3 style="font-size:52px">${x[1]}</h3>
      <h3 style="font-size:26px;color:var(--y)">${x[2]}</h3>
      <p>${x[3]}</p>
      <div class="row">
        <button type="button" onclick="applyPromoCode('${x[4]}');this.textContent='Applied ✓'">${x[4]} · tap to apply</button>
        <button type="button" class="y" onclick="location.hash='menu'">Order now →</button>
      </div>
    </div>
    <div style="text-align:center"><img alt="${x[1]} ${x[2]}" src="${x[6]}" width="220" height="220" loading="lazy"><br><b class="a" style="font-size:30px">${x[7]} off</b></div>`;
}
function O(d) {
  clearTimeout(ot);
  o = (o + d + 4) % 4;
  if (d) {
    $('off').insertAdjacentHTML('beforeend', '<div class="wipe"><i></i><i></i><i></i></div>');
    setTimeout(show, 430);
  } else show();
  ot = setTimeout(() => O(1), 6000);
}
$('offer-prev').onclick = () => O(-1);
$('offer-next').onclick = () => O(1);

// Quick scroll strip — curated highlight dishes across all categories
const quickIds = [
  'Paneer Butter Masala', 'Kadhai Paneer', 'Dal Makhani', 'Chhola Bhatura',
  'Pav Bhaji', 'Masala Dosa', 'Margherita Pizza', 'Paneer Tikki Burger',
  'Veg Chowmein', 'Chilli Paneer Dry/Gravy', 'Veg. Momos', 'Veg Biryani',
  'Delux Thali', 'Butter Naan', 'Cold Coffee', 'Chocolate Shake', 'Gulab Jamun', 'Shahi Tukda'
].map(findId).filter(i => i >= 0);

const Q = quickIds.map(i => {
  let m = M[i];
  return `<figure tabindex="0" onclick="add(${i})"><img alt="${m.n}" src="${m.img}" width="76" height="76" loading="lazy"><br>${m.n}<b>${rupee(m.p)} +</b></figure>`;
}).join('');
$('quick').innerHTML = `<div class="track">${Q}${Q}</div>`;

// Featured Thali & Combo Cards
const FEATURED_COMBOS = [
  ['Value Meal', 'Veg. Thali', I.vegThali],
  ['Popular', 'Special Thali', I.specialThali],
  ['Royal Feast', 'Delux Thali', I.deluxThali],
  ['Combo Hit', 'Paneer Masala With Paratha (2 pcs.)', I.paneerButterMasala],
];
$('combos').innerHTML = FEATURED_COMBOS.map(([badge, name, img]) => {
  let i = findId(name);
  let m = M[i];
  return `
    <div class="card">
      <mark>${badge}</mark>
      <img alt="${m.n}" src="${img}" width="320" height="180" loading="lazy">
      <h3>${m.n}</h3>
      <p>${m.desc}</p>
      <div class="row" style="justify-content:space-between">
        <b class="a" style="font-size:26px;color:#c4004a">${rupee(m.p)}</b>
        <span>
          <button type="button" style="background:#1c0c11;color:#fff" onclick="T(${i})">Add-ons</button>
          <button type="button" class="y" onclick="add(${i})" aria-label="Add ${m.n}">+</button>
        </span>
      </div>
    </div>`;
}).join('');

// Dining Accordion
$('acc').innerHTML = [
  [I.coldCoffee, 'Cold Coffee & Shakes'],
  [I.kadhaiPaneer, 'Indian Aroma Curries'],
  [I.paneerTikkiBurger, 'Burgers & Sandwiches'],
  [I.margheritaPizza, 'Stone-Baked Pizzas'],
  [I.vegMomos, 'Indo-Chinese Wok'],
  [I.celebration, 'Banquet & Parties'],
].map((a, j) => `<div class="${j ? '' : 'on'}" tabindex="0" style="background-image:url(${a[0]})"><span class="a">${a[1]}</span></div>`).join('');
$('acc').onmouseover = $('acc').onclick = $('acc').onfocusin = e => {
  let d = e.target.closest('#acc>div');
  if (d) [...$('acc').children].forEach(x => x.classList.toggle('on', x == d));
};

// Celebrations & Banquet muted video reel (2 celebration videos)
$('vid-reel').innerHTML = [
  ['public/videos/WhatsApp%20Video%202026-12-21%20at%2023.55.52.mp4', I.dining, 'Banquet Hall', 'Group & Kitty Parties'],
  ['public/videos/WhatsApp%20Video%202026-12-21%20at%2023.55.55%20(1).mp4', I.celebration, 'Celebrations', 'Birthday Parties'],
].map(([src, poster, kicker, title]) => `
  <div class="vid-card">
    <video autoplay muted loop playsinline preload="metadata" poster="${poster}" aria-hidden="true">
      <source src="${src}" type="video/mp4">
    </video>
    <span class="a"><small>${kicker}</small>${title}</span>
  </div>`).join('');

// Enforce zero audio on all ambient videos
document.querySelectorAll('video').forEach(v => { v.muted = true; v.defaultMuted = true; v.volume = 0; });

// Coolers & Beverages Scroller (all from BEVERAGES (3.pdf)
const COOLER_CARDS = [
  [I.coldCoffee, 'Cold Coffee'],
  [I.coldCoffeeIceCream, 'Cold Coffee (With Ice Cream)'],
  [I.vanillaShake, 'Vanilla Shake'],
  [I.strawberryShake, 'Strawberry Shake'],
  [I.chocolateShake, 'Chocolate Shake'],
  [I.sweetLassi, 'Lassi'],
  [I.coldDrinks, 'Cold Drinks (Per Glass)'],
  [I.masalaTea, 'Tea (Special)'],
];
$('del').innerHTML = COOLER_CARDS.map(([img, name], j) => {
  let i = findId(name);
  let m = M[i];
  return `
    <div class="dr">
      <b>0${j + 1}</b>
      <div style="background-image:linear-gradient(#0000 50%,#000b),url(${img})">
        <span class="a">${m.n}</span>
        <span>${rupee(m.p)}</span>
      </div>
      <button type="button" class="y" aria-label="Add ${m.n}" onclick="add(${i})">+</button>
    </div>`;
}).join('');

// Reservation Chips & Controls
let g = 2;
function G(d) {
  g = Math.max(1, Math.min(30, g + d));
  $('g').textContent = g + (g > 1 ? ' guests' : ' guest');
}
$('guest-less').onclick = () => G(-1);
$('guest-more').onclick = () => G(1);

const chip = (id, l) => {
  $(id).innerHTML = l.map(x => `<button type="button">${x}</button>`).join('');
  $(id).onclick = e => {
    let b = e.target.closest('button');
    if (!b) return;
    [...$(id).children].forEach(c => c.classList.toggle('on', c == b));
  };
};
chip('dates', [...Array(14)].map((_, j) => {
  let d = new Date(); d.setDate(d.getDate() + j);
  return `<small>${j ? d.toLocaleDateString('en-GB', { weekday: 'short' }) : 'Today'}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-GB', { month: 'short' })}</small>`;
}));
chip('times', [...Array(22)].map((_, j) => {
  let hr = 11 + (j >> 1);
  let disp = hr > 12 ? hr - 12 : hr;
  return `${disp}:${j % 2 ? '30' : '00'} ${hr >= 12 ? 'PM' : 'AM'}`;
}));

$('pic').style.backgroundImage = `url(${I.celebration})`;

const cl = v => Math.max(0, Math.min(1, v));
let cur = 0;
(function tick() {
  let H_ = innerHeight, r = $('ser').getBoundingClientRect(), t = cl((H_ - r.top) / (H_ + r.height * .4));
  cur += (t - cur) * .07;
  let still = matchMedia('(prefers-reduced-motion:reduce)').matches, p = still ? .5 : cur, w = cl(p * 2.2);
  $('big').style.transform = `translateX(${(w - 1) * 40}vw)`;
  $('big').style.opacity = w;
  $('big2').style.transform = `translateX(${(1 - cl(p * 1.8)) * 30}vw)`;
  let max = Math.max(0, $('del').scrollWidth - document.documentElement.clientWidth);
  $('del').style.transform = `translateX(${-cl((p - .25) / .75) * max}px)`;
  [...$('del').children].forEach((c, j) => {
    let e = still ? 1 : cl(p * 3 - .3 - j * .12);
    c.style.transform = `translateY(${(1 - e) * 220 + (j % 2 ? 22 : 0)}px) rotate(${(j % 2 ? 1 : -1) * (4 + (1 - e) * 10)}deg)`;
  });
  let k = $('kitchen').getBoundingClientRect();
  $('kitchen').style.transform = `scale(${still ? 1 : .9 + .1 * cl((H_ - k.top) / (H_ * .7))})`;
  requestAnimationFrame(tick);
})();

$('plate').animate([{ transform: 'translateY(-200px) scale(.5) rotate(-90deg)', opacity: 0 }, {}], { duration: matchMedia('(max-width:800px)').matches ? 0 : 1400, easing: 'ease-out' });

$('strip').innerHTML = [
  I.paneerButterMasala, I.vegBurger, I.margheritaPizza, I.coldCoffee,
  I.chholaBhatura, I.vegChowmein, I.deluxThali, I.gulabJamun
].map(src => `<img alt="" src="${src}" width="190" height="130" loading="lazy">`).join('');

$('kitchen').style.setProperty('--b', `url(${I.dining})`);
document.querySelectorAll('[data-m]').forEach(e => e.innerHTML = `<div>${e.dataset.m.repeat(6)}</div><div>${e.dataset.m.repeat(6)}</div>`);

$('rf').onsubmit = e => {
  e.preventDefault();
  if (document.querySelectorAll('.chips .on').length < 2) {
    $('ok').textContent = 'Pick a date & time first';
    return;
  }
  $('ok').textContent = 'Request noted! Call +91 88082 44816 or +91 91406 47633 to confirm immediately.';
};
$('jf').onsubmit = e => {
  e.preventDefault();
  info('Thank you!', 'For instant table, banquet or takeaway offers, contact +91 88082 44816.');
};

document.querySelectorAll('form[data-web3form]').forEach(form => {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = form.querySelector('[role="status"], #cf-msg');
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    if (msg) msg.textContent = 'Sending...';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        if (msg) msg.textContent = 'Thank you! Your query has been sent.';
        form.reset();
      } else {
        if (msg) msg.textContent = data.message || 'Could not send query. Please try again.';
      }
    } catch {
      if (msg) msg.textContent = 'Network error. Please try again or call +91 88082 44816.';
    } finally {
      btn.disabled = false;
    }
  });
});

S(0);
O(0);
draw();
$('pl').insertAdjacentHTML('beforeend', `
  <div class="pl-brand" aria-hidden="true">
    <small>WELCOME TO</small>
    <strong class="a">THE KITCHEN<br>RETREAT</strong>
    <i></i>
    <span>HOTEL · RESTAURANT · BANQUET</span>
  </div>
  <button type="button" onclick="$('q').focus()">+ ADD MORE</button>
`);

const nv = document.querySelector('nav'), LK = [...nv.querySelectorAll('a:not(.l)')];
function spy() {
  let curHash = '#home', bestTop = -Infinity;
  LK.forEach(a => {
    let e = document.querySelector(a.hash);
    if (!e) return;
    let top = e.getBoundingClientRect().top;
    if (top < 200 && top > bestTop) {
      bestTop = top;
      curHash = a.hash;
    }
  });
  LK.forEach(a => a.classList.toggle('on', a.hash === curHash));
  nv.classList.toggle('lt', $('home').getBoundingClientRect().bottom < 0);
}
addEventListener('scroll', spy);
spy();

// Content copy & hotlink deterrents (allow normal typing in inputs/textareas)
document.addEventListener('contextmenu', e => {
  if (!e.target.closest('input, textarea, select')) e.preventDefault();
});
document.addEventListener('dragstart', e => {
  if (e.target.closest('img, video')) e.preventDefault();
});
document.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && (k === 'u' || k === 's' || (e.shiftKey && (k === 'i' || k === 'j' || k === 'c')))) {
    e.preventDefault();
  }
  if (e.key === 'F12') e.preventDefault();
});
