const $ = i => document.getElementById(i);

// Standalone QR Menu Book: starts directly open on Chapter 01, shows Half & Full pricing, NO cart / add buttons
let shut = 0, busy = 0, bookIdx = 0, ch = 0, qrCat = -1;

const front = `<div class="front-cov"><div class="front-top">${BOOK_EMBLEM}<div class="cov-kicker">THE</div><div class="cov-title">KITCHEN RETREAT</div><div class="cov-sub">The Menu</div><button type="button" class="cov-pill">TAP TO OPEN</button><div class="cov-est">EST. 2026 · LUCKNOW</div></div></div>`;
const backCov = `<div class="back-cov"><div class="ty">Thank you</div>${BOOK_EMBLEM}<div class="cov-kicker">THE</div><div class="cov-title">KITCHEN RETREAT</div><a class="cov-pill" href="#qr-full-menu" onclick="event.stopPropagation()" style="text-decoration:none">VIEW FULL MENU</a></div>`;

const cov = c => {
  if (c === CATS.length) {
    return `<div class="cover chap-cov" style="background-image:linear-gradient(to top,rgba(15,4,8,.92),rgba(15,4,8,.35) 55%,transparent),url(${I.celebration})"><span class="ch-num">CHEF'S TABLE</span><span class="ch-title">THE TASTING</span></div>`;
  }
  const num = String(c + 1).padStart(2, '0');
  return `<div class="cover chap-cov" style="background-image:linear-gradient(to top,rgba(15,4,8,.92),rgba(15,4,8,.38) 55%,transparent),url(${CATS[c].cover})"><span class="script">Welcome to</span><span class="brand">THE KITCHEN RETREAT</span><span class="ch-num">CHAPTER ${num}</span><span class="ch-title">${CATS[c].name}</span></div>`;
};

const formatBookPrice = m => {
  if (m.mrp) return `<span class="qr-price-single">On MRP</span>`;
  if (m.pFull) {
    return `<div class="qr-price-dual">
      <span class="qr-badge-half"><small>Half</small>${rupee(m.p)}</span>
      <span class="qr-badge-full"><small>Full</small>${rupee(m.pFull)}</span>
    </div>`;
  }
  return `<span class="qr-price-single">${rupee(m.p)}</span>`;
};

const pg = c => {
  if (c === CATS.length) {
    return `<div class="page">
      <div class="pg-head"><h3>CHEF'S TASTING</h3><small>6 courses</small></div>
      <div class="pg-body">${TASTING_COURSES.map((t, idx) => `<div class="taste-row"><small>0${idx + 1}</small><b>${t}</b></div>`).join('')}</div>
      <div class="taste-foot">
        <div><span class="taste-price">₹699</span><small style="color:#6d5c61">per person</small></div>
      </div>
      <div class="pg-foot">THE KITCHEN RETREAT · MENU</div>
    </div>`;
  }
  const items = M.filter(m => m.c === c);
  return `<div class="page">
    <div class="pg-head"><h3>${CATS[c].name}</h3><small>${items.length} ${items.length === 1 ? 'dish' : 'dishes'}</small></div>
    <div class="pg-body">${items.map(m => `
      <div class="pg-row">
        <div class="pg-info"><b>${m.n}</b><span>${m.desc}</span></div>
        <div class="pg-act">${formatBookPrice(m)}</div>
      </div>`).join('')}
    </div>
    <div class="pg-foot">THE KITCHEN RETREAT · MENU</div>
  </div>`;
};

function sides(l, r) {
  $('bk').innerHTML = `<div class="side l">${l}</div><div class="side r">${r}</div>`;
}

function tabs() {
  const pills = CATS.map((c, k) => `<button type="button" class="${!shut && bookIdx === k ? 'on' : ''}" onclick="book(${k})">${c.name}</button>`).join('')
    + `<button type="button" class="${!shut && bookIdx === CATS.length ? 'on' : ''}" onclick="book(${CATS.length})">Tasting</button>`;
  $('ch').innerHTML = `<button type="button" class="ch-nav prev" onclick="book(bookIdx-1)" aria-label="Previous page">←</button>`
    + `<div class="ch-pills">${pills}</div>`
    + `<button type="button" class="ch-nav next" onclick="book(bookIdx+1)" aria-label="Next page">→</button>`;
}

function book(j) {
  if (busy) return;
  const maxPage = CATS.length + 1;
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

// Initialize book open at Chapter 01
$('bk').className = 'book';
sides(cov(0), pg(0));
tabs();

// Full View-Only Menu List (Search + Category Filter, Half & Full Pricing, NO cart)
function renderQrList() {
  const q = $('qr-q').value.trim().toLowerCase();
  $('qr-cats').innerHTML = [
    `<button type="button" class="${qrCat < 0 ? 'on' : ''}" onclick="qrCat=-1;renderQrList()"><img src="${I.allIcon}" alt="" class="cat-ic" width="16" height="16">All (${M.length})</button>`,
    ...CATS.map((c, j) => `<button type="button" class="${qrCat === j ? 'on' : ''}" onclick="qrCat=${j};renderQrList()"><img src="${c.icon}" alt="" class="cat-ic" width="16" height="16">${c.name}</button>`)
  ].join('');

  const items = M.filter(m =>
    (qrCat < 0 || m.c === qrCat) &&
    (m.n.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || CATS[m.c].name.toLowerCase().includes(q))
  );

  $('qr-list').innerHTML = items.length ? items.map(m => `
    <article class="qr-item">
      <img src="${m.img}" alt="${m.n}" width="72" height="72" loading="lazy">
      <div class="qr-item-body">
        <h3>
          <img src="${I.vegMark}" alt="Vegetarian" class="veg-ic" width="14" height="14">
          <span>${m.n}</span>
          ${m.badge ? `<mark>${m.badge}</mark>` : ''}
        </h3>
        <p>${m.desc}</p>
        <div class="qr-item-foot">${formatBookPrice(m)}</div>
      </div>
    </article>`).join('')
    : '<p style="padding:24px 0;text-align:center">No dishes match your search. Try paneer, burger, momos, dosa or cold coffee.</p>';
}

$('qr-q').oninput = renderQrList;
renderQrList();

if (location.protocol.startsWith('http')) {
  $('qr-url-text').textContent = `${location.origin}/qrcode`;
}
