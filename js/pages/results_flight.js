// ══════════════════════════════════════════
//  VéXe – script_flight.js  (Máy bay)
// ══════════════════════════════════════════

// ── FLIGHT DATA ────────────────────────────
const flights = [
  {
    id: 1,
    airline: 'Vietnam Airlines',
    logo: '🇻🇳',
    code: 'VN-123',
    class: 'economy',
    classLabel: 'Phổ thông',
    rating: 4.7, reviews: 3200,
    depTime: '06:00', arrTime: '08:10',
    depIATA: 'HAN', arrIATA: 'SGN',
    depCity: 'Hà Nội', arrCity: 'TP.HCM',
    duration: '2h10',
    stops: 0, stopsLabel: 'Bay thẳng',
    origPrice: 1800000, price: 1290000,
    saleTag: '-28%', seatsLeft: 3,
    amenities: ['Hành lý 23kg', 'Bữa ăn', 'WiFi', 'USB'],
    aircraft: 'Airbus A321',
    policy: ['Hoàn vé 80% trước 24h', 'Đổi chuyến 1 lần miễn phí'],
  },
  {
    id: 2,
    airline: 'VietJet Air',
    logo: '🔴',
    code: 'VJ-456',
    class: 'economy',
    classLabel: 'Phổ thông',
    rating: 4.3, reviews: 5100,
    depTime: '07:30', arrTime: '09:45',
    depIATA: 'HAN', arrIATA: 'SGN',
    depCity: 'Hà Nội', arrCity: 'TP.HCM',
    duration: '2h15',
    stops: 0, stopsLabel: 'Bay thẳng',
    origPrice: null, price: 890000,
    saleTag: null, seatsLeft: 18,
    amenities: ['Hành lý 7kg', 'Mua đồ ăn'],
    aircraft: 'Airbus A320',
    policy: ['Không hoàn tiền', 'Đổi chuyến phụ thu'],
  },
  {
    id: 3,
    airline: 'Bamboo Airways',
    logo: '🎋',
    code: 'QH-789',
    class: 'business',
    classLabel: 'Thương gia',
    rating: 4.8, reviews: 1450,
    depTime: '09:00', arrTime: '11:05',
    depIATA: 'HAN', arrIATA: 'SGN',
    depCity: 'Hà Nội', arrCity: 'TP.HCM',
    duration: '2h05',
    stops: 0, stopsLabel: 'Bay thẳng',
    origPrice: 5500000, price: 4200000,
    saleTag: '-24%', seatsLeft: 2,
    amenities: ['Hành lý 30kg', 'Bữa ăn cao cấp', 'WiFi', 'Phòng chờ'],
    aircraft: 'Boeing 787',
    policy: ['Hoàn vé 100% trước 48h', 'Đổi chuyến miễn phí', 'Lounge access'],
  },
  {
    id: 4,
    airline: 'VietJet Air',
    logo: '🔴',
    code: 'VJ-201',
    class: 'economy',
    classLabel: 'Phổ thông',
    rating: 4.2, reviews: 4300,
    depTime: '13:00', arrTime: '16:20',
    depIATA: 'HAN', arrIATA: 'SGN',
    depCity: 'Hà Nội', arrCity: 'TP.HCM',
    duration: '3h20',
    stops: 1, stopsLabel: '1 điểm dừng (Đà Nẵng)',
    origPrice: 700000, price: 520000,
    saleTag: '-26%', seatsLeft: 25,
    amenities: ['Hành lý 7kg'],
    aircraft: 'Airbus A320',
    policy: ['Không hoàn tiền'],
  },
  {
    id: 5,
    airline: 'Vietnam Airlines',
    logo: '🇻🇳',
    code: 'VN-567',
    class: 'economy',
    classLabel: 'Phổ thông Linh hoạt',
    rating: 4.6, reviews: 2800,
    depTime: '17:45', arrTime: '19:55',
    depIATA: 'HAN', arrIATA: 'SGN',
    depCity: 'Hà Nội', arrCity: 'TP.HCM',
    duration: '2h10',
    stops: 0, stopsLabel: 'Bay thẳng',
    origPrice: null, price: 1650000,
    saleTag: null, seatsLeft: 11,
    amenities: ['Hành lý 23kg', 'Bữa ăn', 'WiFi'],
    aircraft: 'Airbus A350',
    policy: ['Hoàn vé 80% trước 24h', 'Đổi chuyến 1 lần miễn phí'],
  },
  {
    id: 6,
    airline: 'Bamboo Airways',
    logo: '🎋',
    code: 'QH-321',
    class: 'economy',
    classLabel: 'Phổ thông',
    rating: 4.5, reviews: 1200,
    depTime: '20:30', arrTime: '22:40',
    depIATA: 'HAN', arrIATA: 'SGN',
    depCity: 'Hà Nội', arrCity: 'TP.HCM',
    duration: '2h10',
    stops: 0, stopsLabel: 'Bay thẳng',
    origPrice: 1200000, price: 980000,
    saleTag: '-18%', seatsLeft: 7,
    amenities: ['Hành lý 20kg', 'Bữa ăn nhẹ', 'USB'],
    aircraft: 'Airbus A321',
    policy: ['Hoàn vé 60% trước 12h'],
  },
];

let currentFlights = [...flights];

// ── HELPERS ────────────────────────────────
function getParams() {
  const p = new URLSearchParams(window.location.search);
  return {
    origin: p.get('origin') || 'Hà Nội',
    dest:   p.get('dest')   || 'TP. Hồ Chí Minh',
    date:   p.get('date')   || new Date().toISOString().split('T')[0],
  };
}
function formatDate(dateStr) {
  const d = new Date(dateStr);
  const days = ['CN','Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7'];
  return { day: days[d.getDay()], date: d.toLocaleDateString('vi-VN') };
}
function formatPrice(n) { return n.toLocaleString('vi-VN') + 'đ'; }
function amenityIcon(a) {
  const map = { 'Hành lý 7kg':'🧳','Hành lý 20kg':'🧳','Hành lý 23kg':'🧳','Hành lý 30kg':'🧳','Bữa ăn':'🍱','Bữa ăn nhẹ':'🥐','Bữa ăn cao cấp':'🍽️','WiFi':'📶','USB':'🔌','Mua đồ ăn':'🛒','Phòng chờ':'🛋️','Lounge access':'🛋️' };
  return map[a] || '✓';
}

// ── PAGE INIT ──────────────────────────────
function initPage() {
  const { origin, dest, date } = getParams();
  document.getElementById('hs-origin').textContent = origin;
  document.getElementById('hs-dest').textContent   = dest;
  document.getElementById('hs-date').textContent   = new Date(date).toLocaleDateString('vi-VN');
  document.getElementById('bc-route').textContent  = `${origin} → ${dest}`;
  document.getElementById('routeLabel').textContent = ` · ${origin} → ${dest}`;
  buildDateTabs(date);
  renderFlights(currentFlights);
}

// ── DATE TABS ──────────────────────────────
function buildDateTabs(baseDate) {
  const container = document.getElementById('dateTabs');
  const prices = [890000, 750000, 890000, 1100000, 1290000, 980000, 860000];
  for (let i = -1; i <= 5; i++) {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + i);
    const { day, date } = formatDate(d.toISOString().split('T')[0]);
    const tab = document.createElement('button');
    tab.className = 'date-tab' + (i === 0 ? ' active' : '');
    tab.innerHTML = `
      <div class="date-tab-day">${i === 0 ? 'Hôm nay' : i === 1 ? 'Ngày mai' : day}</div>
      <div class="date-tab-date">${date}</div>
      <div class="date-tab-price">${formatPrice(prices[i + 1])}</div>`;
    tab.onclick = () => {
      document.querySelectorAll('.date-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    };
    container.appendChild(tab);
  }
}

// ── RENDER FLIGHTS ─────────────────────────
function stopsClass(n) { return n === 0 ? 'direct' : n === 1 ? 'one' : 'two'; }

function renderFlights(list) {
  const container = document.getElementById('flightList');
  document.getElementById('totalCount').textContent = list.length;
  if (list.length === 0) {
    container.innerHTML = `<div style="background:white;border-radius:14px;padding:60px;text-align:center;">
      <div style="font-size:48px">✈️</div>
      <div style="font-size:16px;font-weight:700;margin-top:12px;">Không tìm thấy chuyến bay phù hợp</div>
      <div style="color:#8B9AB5;font-size:14px;margin-top:6px;">Hãy thử thay đổi bộ lọc hoặc chọn ngày khác</div>
    </div>`;
    return;
  }

  container.innerHTML = list.map((f, idx) => `
    <div class="flight-card" style="animation-delay:${idx * 0.06}s">
      <div class="flight-card-top">

        <div class="airline-info">
          <div class="airline-meta">
            <div class="airline-logo">${f.logo}</div>
            <div>
              <div class="airline-name">${f.airline}</div>
              <div class="airline-code">${f.code}</div>
            </div>
          </div>
          <span class="flight-class-badge ${f.class === 'business' ? 'business' : ''}">${f.classLabel}</span>
          <div class="airline-rating">
            <span class="star">★</span>
            <strong style="color:var(--text-dark)">${f.rating}</strong>
            <span>(${f.reviews.toLocaleString()})</span>
          </div>
        </div>

        <div class="flight-route">
          <div class="route-point">
            <div class="route-iata">${f.depIATA}</div>
            <div class="route-time">${f.depTime}</div>
            <div class="route-city">${f.depCity}</div>
          </div>
          <div class="flight-middle">
            <div class="flight-duration">⏱ ${f.duration}</div>
            <div class="flight-line-wrap">
              <div class="flight-line-bar"></div>
              <span class="plane-icon">✈</span>
            </div>
            <span class="flight-stops ${stopsClass(f.stops)}">${f.stopsLabel}</span>
          </div>
          <div class="route-point">
            <div class="route-iata">${f.arrIATA}</div>
            <div class="route-time">${f.arrTime}</div>
            <div class="route-city">${f.arrCity}</div>
          </div>
        </div>

        <div class="flight-cta">
          <div class="flight-price">
            ${f.origPrice ? `<div class="price-orig">${formatPrice(f.origPrice)}</div>` : ''}
            <div class="price-main ${f.origPrice ? 'sale' : ''}">${formatPrice(f.price)}</div>
            <div class="price-unit">/ khách</div>
          </div>
          <div class="seats-left ${f.seatsLeft <= 5 ? 'few' : 'ok'}">
            ${f.seatsLeft <= 5 ? '🔥' : '✅'} Còn ${f.seatsLeft} chỗ
          </div>
          <button class="btn-book" onclick="bookFlight(${f.id})">Đặt vé →</button>
        </div>

      </div>

      <div class="flight-card-bottom">
        ${f.amenities.slice(0, 4).map(a => `
          <div class="amenity"><span class="amenity-icon">${amenityIcon(a)}</span>${a}</div>`).join('')}
        ${f.saleTag ? `<div class="sale-tag">⚡ ${f.saleTag}</div>` : ''}
        <button class="btn-detail" onclick="toggleDetail(${f.id}, this)">Chi tiết ▾</button>
      </div>

      <div class="flight-detail" id="detail-${f.id}">
        <div class="detail-grid">
          <div><div class="detail-label">Loại máy bay</div><div class="detail-val">${f.aircraft}</div></div>
          <div><div class="detail-label">Điểm dừng</div><div class="detail-val">${f.stopsLabel}</div></div>
          <div><div class="detail-label">Thời gian bay</div><div class="detail-val">${f.duration}</div></div>
          <div><div class="detail-label">Đánh giá</div><div class="detail-val">★ ${f.rating} / 5</div></div>
        </div>
        <div class="policy-row">
          ${f.policy.map(p => `<div class="policy-tag">✓ ${p}</div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function toggleDetail(id, btn) {
  const panel = document.getElementById(`detail-${id}`);
  const open  = panel.classList.toggle('open');
  btn.innerHTML = open ? 'Thu gọn ▴' : 'Chi tiết ▾';
}

// ── SORT ───────────────────────────────────
function sortBy(key, btn) {
  document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const sorted = [...currentFlights].sort((a, b) => {
    if (key === 'price')  return a.price - b.price;
    if (key === 'time')   return a.depTime.localeCompare(b.depTime);
    if (key === 'rating') return b.rating - a.rating;
    if (key === 'duration') return a.duration.localeCompare(b.duration);
  });
  renderFlights(sorted);
}

// ── FILTERS ────────────────────────────────
function updatePrice(val) {
  document.getElementById('priceLabel').textContent = parseInt(val).toLocaleString('vi-VN') + 'đ';
  currentFlights = flights.filter(f => f.price <= parseInt(val));
  renderFlights(currentFlights);
}
function toggleChip(chip) { chip.classList.toggle('selected'); }
function toggleStop(chip) {
  document.querySelectorAll('.stop-chip').forEach(c => c.classList.remove('selected'));
  chip.classList.add('selected');
}
function resetFilters() {
  document.getElementById('priceRange').value = 6000000;
  document.getElementById('priceLabel').textContent = '6.000.000đ';
  document.querySelectorAll('.time-chip').forEach(c => c.classList.add('selected'));
  document.querySelectorAll('.filter-opt input').forEach(cb => cb.checked = true);
  document.querySelectorAll('.stop-chip').forEach((c, i) => { i === 0 ? c.classList.add('selected') : c.classList.remove('selected'); });
  currentFlights = [...flights];
  renderFlights(currentFlights);
}

// ── BOOKING ────────────────────────────────
function bookFlight(id) { openDrawer(id); }
function goBack() { window.location.href = 'index.html'; }

// ══════════════════════════════════════════
//  DRAWER
// ══════════════════════════════════════════
let drState = {
  flight: null, step: 1,
  selClass: 0,
  pax: { adult: 1, child: 0, infant: 0 },
  selPay: 0, voucherApplied: false, discount: 0,
  form: { lastName: '', firstName: '', phone: '', email: '' }
};

const CLASS_DATA = [
  { label: 'Phổ thông', icon: '💺', multiplier: 1.0 },
  { label: 'Phổ thông+', icon: '🪑', multiplier: 1.4 },
  { label: 'Thương gia', icon: '🛋️', multiplier: 2.8 },
];
const PAY_DATA = [
  { label: 'MoMo',     sub: 'Ví điện tử MoMo',       bg: '#F05DAA', color: 'white' },
  { label: 'ZaloPay',  sub: 'Ví điện tử ZaloPay',    bg: '#0068FF', color: 'white' },
  { label: 'VNPay',    sub: 'Thanh toán qua VNPay',  bg: '#CF2127', color: 'white' },
  { label: 'ATM/Visa', sub: 'Thẻ ngân hàng nội địa', bg: '#1A1A2E', color: 'white' },
];

function calcTotal() {
  if (!drState.flight) return 0;
  const base = drState.flight.price * Math.round(CLASS_DATA[drState.selClass].multiplier * 10) / 10;
  const paxCount = drState.pax.adult + drState.pax.child * 0.75 + drState.pax.infant * 0.1;
  return Math.max(0, Math.round(base * paxCount) - drState.discount);
}

function openDrawer(flightId) {
  const flight = flights.find(f => f.id === flightId);
  drState.flight = flight; drState.step = 1; drState.selClass = 0;
  drState.pax = { adult: 1, child: 0, infant: 0 };
  drState.selPay = 0; drState.voucherApplied = false; drState.discount = 0;

  document.getElementById('dr-flight-info').textContent = `${flight.airline} · ${flight.code}`;
  document.getElementById('dr-flight-name').textContent = `${flight.depIATA} → ${flight.arrIATA} · ${flight.depTime}`;

  document.getElementById('drawerOverlay').classList.add('open');
  document.getElementById('drawerPanel').classList.add('open');
  document.body.style.overflow = 'hidden';

  drRenderStep(1); drUpdateStepBar(1); drUpdateFooter();
}

function closeDrawer() {
  document.getElementById('drawerOverlay').classList.remove('open');
  document.getElementById('drawerPanel').classList.remove('open');
  document.body.style.overflow = '';
}

function drUpdateStepBar(n) {
  ['dsc1','dsc2','dsc3'].forEach((id, i) => {
    const el  = document.getElementById(id);
    const lbl = document.getElementById('dsl' + (i + 1));
    if (i + 1 < n)       { el.className = 'dr-step-circle done';     el.textContent = '✓'; }
    else if (i + 1 === n) { el.className = 'dr-step-circle active';   el.textContent = i + 1; }
    else                   { el.className = 'dr-step-circle inactive'; el.textContent = i + 1; }
    lbl.className = 'dr-step-label' + (i + 1 === n ? ' active' : '');
  });
  ['dln1','dln2'].forEach((id, i) => {
    document.getElementById(id).className = 'dr-step-line' + (i + 1 < n ? ' done' : '');
  });
}

function drUpdateFooter() {
  const total = calcTotal();
  const paxCount = drState.pax.adult + drState.pax.child + drState.pax.infant;
  document.getElementById('drPriceBig').textContent = formatPrice(total);
  document.getElementById('drPriceSub').textContent = `${paxCount} hành khách · ${CLASS_DATA[drState.selClass].label}`;
  document.getElementById('btnDrBack').style.display = drState.step > 1 ? '' : 'none';
  const nextBtn = document.getElementById('btnDrNext');
  nextBtn.textContent = drState.step === 3 ? '✓ Xác nhận đặt vé' : 'Tiếp theo →';
}

function drNext() {
  if (drState.step === 1)      drGoStep(2);
  else if (drState.step === 2) { if (!drValidateStep2()) return; drGoStep(3); }
  else if (drState.step === 3) drRenderSuccess();
}
function drBack() { if (drState.step > 1) drGoStep(drState.step - 1); }
function drGoStep(n) {
  drState.step = n; drUpdateStepBar(n); drRenderStep(n); drUpdateFooter();
  document.getElementById('drBody').scrollTop = 0;
}
function drRenderStep(n) {
  if (n === 1) drRenderClassPax();
  if (n === 2) drRenderInfo();
  if (n === 3) drRenderPayment();
}

// STEP 1: Class + Passengers
function drRenderClassPax() {
  const classHtml = CLASS_DATA.map((c, i) => `
    <div class="class-card ${drState.selClass === i ? 'selected' : ''}" onclick="drSelectClass(${i})">
      <div class="class-icon">${c.icon}</div>
      <div class="class-name">${c.label}</div>
      <div class="class-price">×${c.multiplier}</div>
    </div>`).join('');

  const paxHtml = [
    { key: 'adult',  label: 'Người lớn',  sub: 'Từ 12 tuổi trở lên' },
    { key: 'child',  label: 'Trẻ em',     sub: '2–11 tuổi (75%)' },
    { key: 'infant', label: 'Em bé',      sub: 'Dưới 2 tuổi (10%)' },
  ].map(p => `
    <div class="pax-row">
      <div class="pax-info">
        <div class="pax-label">${p.label}</div>
        <div class="pax-sub">${p.sub}</div>
      </div>
      <div class="pax-control">
        <button class="pax-btn" onclick="changePax('${p.key}',-1)">−</button>
        <div class="pax-count" id="pax-${p.key}">${drState.pax[p.key]}</div>
        <button class="pax-btn" onclick="changePax('${p.key}',1)">+</button>
      </div>
    </div>`).join('');

  document.getElementById('drBody').innerHTML = `
    <div class="dr-section-title">✈️ Hạng ghế</div>
    <div class="class-cards">${classHtml}</div>
    <div class="dr-section-title">👥 Hành khách</div>
    <div>${paxHtml}</div>`;
}

function drSelectClass(i) { drState.selClass = i; drRenderClassPax(); drUpdateFooter(); }
function changePax(key, delta) {
  const next = drState.pax[key] + delta;
  if (key === 'adult' && next < 1) return;
  if (next < 0) return;
  drState.pax[key] = next;
  document.getElementById(`pax-${key}`).textContent = next;
  drUpdateFooter();
}

// STEP 2: Info
function drRenderInfo() {
  const f = drState.form;
  document.getElementById('drBody').innerHTML = `
    <div class="dr-section-title">👤 Hành khách chính</div>
    <div class="dr-form-row">
      <div class="dr-form-group">
        <div class="dr-label">Họ</div>
        <input class="dr-input" id="drLastName" placeholder="Nguyễn" value="${f.lastName}" oninput="drState.form.lastName=this.value">
        <div class="dr-err" id="errLN">Vui lòng nhập họ</div>
      </div>
      <div class="dr-form-group">
        <div class="dr-label">Tên</div>
        <input class="dr-input" id="drFirstName" placeholder="Văn A" value="${f.firstName}" oninput="drState.form.firstName=this.value">
        <div class="dr-err" id="errFN">Vui lòng nhập tên</div>
      </div>
    </div>
    <div class="dr-form-group">
      <div class="dr-label">Số điện thoại</div>
      <input class="dr-input" id="drPhone" placeholder="09x xxx xxxx" value="${f.phone}" oninput="drState.form.phone=this.value">
      <div class="dr-err" id="errPhone">Số điện thoại không hợp lệ</div>
    </div>
    <div class="dr-form-group">
      <div class="dr-label">Email nhận vé</div>
      <input class="dr-input" id="drEmail" placeholder="email@example.com" value="${f.email}" oninput="drState.form.email=this.value">
      <div class="dr-err" id="errEmail">Email không hợp lệ</div>
    </div>
    <div class="dr-section-title" style="margin-top:8px;">🎫 Mã giảm giá</div>
    <div class="voucher-wrap">
      <input class="voucher-input" id="voucherInput" placeholder="VD: VEXE100K" value="${drState.voucherApplied ? 'VEXE100K' : ''}">
      <button class="btn-voucher" onclick="applyVoucher()">Áp dụng</button>
    </div>
    <div class="voucher-success" id="voucherSuccess" style="${drState.voucherApplied ? 'display:block' : ''}">
      ✅ Đã giảm 100.000đ từ mã VEXE100K!
    </div>`;
}

function applyVoucher() {
  const val = document.getElementById('voucherInput').value.trim().toUpperCase();
  if (val === 'VEXE100K') {
    drState.voucherApplied = true; drState.discount = 100000;
    document.getElementById('voucherSuccess').style.display = 'block';
    drUpdateFooter();
  } else {
    const inp = document.getElementById('voucherInput');
    inp.classList.add('has-error');
    setTimeout(() => inp?.classList.remove('has-error'), 1500);
  }
}

function drValidateStep2() {
  const f = drState.form; let ok = true;
  const showErr = (errId, inpId) => { document.getElementById(errId).style.display='block'; document.getElementById(inpId)?.classList.add('has-error'); ok=false; };
  if (!f.lastName.trim())  showErr('errLN','drLastName');
  if (!f.firstName.trim()) showErr('errFN','drFirstName');
  if (!/^0[3-9]\d{8}$/.test(f.phone.replace(/\s/g,''))) showErr('errPhone','drPhone');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) showErr('errEmail','drEmail');
  return ok;
}

// STEP 3: Payment
function drRenderPayment() {
  const f = drState.flight;
  const total = calcTotal();
  const paxCount = drState.pax.adult + drState.pax.child + drState.pax.infant;
  const classLabel = CLASS_DATA[drState.selClass].label;

  const payHtml = PAY_DATA.map((p, i) => `
    <div class="pay-method ${drState.selPay === i ? 'selected' : ''}" onclick="drSelectPay(${i})">
      <div class="pay-icon" style="background:${p.bg};color:${p.color};">${p.label.substring(0,4)}</div>
      <div><div class="pay-method-name">${p.label}</div><div class="pay-method-sub">${p.sub}</div></div>
      <div class="pay-radio">${drState.selPay === i ? '<div class="pay-radio-dot"></div>' : ''}</div>
    </div>`).join('');

  document.getElementById('drBody').innerHTML = `
    <div class="dr-section-title">📋 Tóm tắt</div>
    <div class="order-summary">
      <div class="order-header">
        <div class="order-company">${f.airline}</div>
        <div class="order-badge">${classLabel}</div>
      </div>
      <div class="order-body">
        <div class="order-row"><span class="order-key">Chuyến bay</span><span class="order-val">${f.depIATA} → ${f.arrIATA} · ${f.code}</span></div>
        <div class="order-row"><span class="order-key">Giờ bay</span><span class="order-val">${f.depTime} → ${f.arrTime} (${f.duration})</span></div>
        <div class="order-row"><span class="order-key">Hành khách</span><span class="order-val">${paxCount} người · ${classLabel}</span></div>
        <div class="order-row"><span class="order-key">Máy bay</span><span class="order-val">${f.aircraft}</span></div>
        ${drState.voucherApplied ? `<div class="order-row"><span class="order-key" style="color:#16A34A;">Giảm giá</span><span class="order-val" style="color:#16A34A;">-${formatPrice(drState.discount)}</span></div>` : ''}
      </div>
      <div class="order-total">
        <div class="order-total-label">Tổng thanh toán</div>
        <div class="order-total-price">${formatPrice(total)}</div>
      </div>
    </div>
    <div class="dr-section-title">💳 Phương thức thanh toán</div>
    <div class="pay-methods">${payHtml}</div>`;
}

function drSelectPay(i) { drState.selPay = i; drRenderPayment(); }

// SUCCESS
function drRenderSuccess() {
  const f = drState.flight;
  const total = calcTotal();
  const code = 'VX' + Math.random().toString(36).substring(2, 8).toUpperCase();
  const payMethod = PAY_DATA[drState.selPay].label;
  const qr = Array(36).fill(0).map(() => Math.random() > 0.45 ? 1 : 0);

  document.getElementById('drFooter').innerHTML = `
    <button class="btn-download" onclick="closeDrawer()">← Về trang kết quả</button>`;

  document.getElementById('drBody').innerHTML = `
    <div class="success-screen">
      <div class="success-check">✓</div>
      <div class="success-title">Đặt vé thành công!</div>
      <div class="success-sub">Vé điện tử đã gửi về email của bạn 📧</div>
      <div class="e-ticket">
        <div class="e-ticket-header">
          <div class="e-ticket-logo">Vé<span>Xe</span></div>
          <div class="e-ticket-code">Mã vé: ${code}</div>
        </div>
        <div class="e-ticket-body">
          <div class="e-ticket-route">
            <div class="e-ticket-iata">${f.depIATA}</div>
            <div class="e-ticket-arrow">✈</div>
            <div class="e-ticket-iata">${f.arrIATA}</div>
          </div>
          <div class="e-ticket-rows">
            <div class="e-ticket-row"><span class="e-ticket-key">Hãng bay</span><span class="e-ticket-val">${f.airline} · ${f.code}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Giờ bay</span><span class="e-ticket-val">${f.depTime} → ${f.arrTime}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Ngày bay</span><span class="e-ticket-val">${new Date().toLocaleDateString('vi-VN')}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Máy bay</span><span class="e-ticket-val">${f.aircraft}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Thanh toán</span><span class="e-ticket-val">${payMethod}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Tổng</span><span class="e-ticket-val" style="color:var(--navy);">${formatPrice(total)}</span></div>
          </div>
          <div class="e-ticket-divider">
            <div class="qr-placeholder">
              ${qr.map(c => `<div class="qr-cell" style="background:${c ? 'var(--text-dark)' : 'transparent'};"></div>`).join('')}
            </div>
          </div>
          <div style="text-align:center;font-size:11px;color:var(--gray);margin-top:6px;">Xuất trình QR tại quầy check-in</div>
        </div>
      </div>
      <button class="btn-download">📥 Tải vé PDF</button>
    </div>`;
  drUpdateStepBar(4);
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
initPage();