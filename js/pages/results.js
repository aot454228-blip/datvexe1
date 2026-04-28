// ══════════════════════════════════════════
//  VéXe – script.js
// ══════════════════════════════════════════

// ── TRIP DATA ──────────────────────────────
const trips = [
  {
    id: 1,
    company: 'Phương Trang',
    logo: '🚌',
    type: 'limousine',
    typeLabel: 'Limousine',
    rating: 4.8,
    reviews: 1243,
    depTime: '07:00',
    arrTime: '20:30',
    duration: '13.5h',
    origin: 'Hà Nội',
    dest: 'TP. Hồ Chí Minh',
    origPrice: 450000,
    price: 350000,
    saleTag: '-22%',
    seats: 4,
    amenities: ['WiFi', 'Điều hòa', 'Sạc USB', 'Nước lọc'],
    pickups: [
      { time: '06:30', place: 'Giáp Bát, Hoàng Mai' },
      { time: '07:00', place: 'Nước Ngầm, Hoàng Mai' },
    ],
    policy: ['Hủy miễn phí trước 24h', 'Xuất hóa đơn VAT'],
  },
  {
    id: 2,
    company: 'Thành Bưởi',
    logo: '🚍',
    type: 'sleeper',
    typeLabel: 'Giường nằm',
    rating: 4.6,
    reviews: 876,
    depTime: '19:00',
    arrTime: '09:00+1',
    duration: '14h',
    origin: 'Hà Nội',
    dest: 'TP. Hồ Chí Minh',
    origPrice: null,
    price: 320000,
    saleTag: null,
    seats: 12,
    amenities: ['WiFi', 'Điều hòa', 'Chăn gối', 'Toilet'],
    pickups: [
      { time: '18:30', place: 'Bến xe Mỹ Đình' },
      { time: '19:00', place: 'Bến xe Giáp Bát' },
    ],
    policy: ['Hủy miễn phí trước 12h'],
  },
  {
    id: 3,
    company: 'Hoàng Long',
    logo: '🚎',
    type: 'sleeper',
    typeLabel: 'Giường nằm',
    rating: 4.5,
    reviews: 654,
    depTime: '22:00',
    arrTime: '13:30+1',
    duration: '15.5h',
    origin: 'Hà Nội',
    dest: 'TP. Hồ Chí Minh',
    origPrice: 400000,
    price: 290000,
    saleTag: '-28%',
    seats: 2,
    amenities: ['Điều hòa', 'Chăn gối'],
    pickups: [
      { time: '21:30', place: 'Bến xe Nước Ngầm' },
      { time: '22:00', place: 'Bến xe Giáp Bát' },
    ],
    policy: ['Không hoàn tiền'],
  },
  {
    id: 4,
    company: 'Phương Trang',
    logo: '🚌',
    type: 'limousine',
    typeLabel: 'Limousine',
    rating: 4.9,
    reviews: 2100,
    depTime: '08:00',
    arrTime: '21:00',
    duration: '13h',
    origin: 'Hà Nội',
    dest: 'TP. Hồ Chí Minh',
    origPrice: null,
    price: 450000,
    saleTag: null,
    seats: 18,
    amenities: ['WiFi', 'Điều hòa', 'Sạc USB', 'Nước lọc', 'Đón tại nhà'],
    pickups: [
      { time: '07:30', place: 'Cầu Giấy (đón tại nhà)' },
      { time: '08:00', place: 'Hàng Xanh, Bình Thạnh' },
    ],
    policy: ['Hủy miễn phí trước 48h', 'Xuất hóa đơn VAT', 'Đổi vé miễn phí 1 lần'],
  },
  {
    id: 5,
    company: 'Kumho Samco',
    logo: '🚐',
    type: 'seat',
    typeLabel: 'Ghế ngồi',
    rating: 4.3,
    reviews: 321,
    depTime: '06:00',
    arrTime: '20:30',
    duration: '14.5h',
    origin: 'Hà Nội',
    dest: 'TP. Hồ Chí Minh',
    origPrice: 300000,
    price: 220000,
    saleTag: '-27%',
    seats: 30,
    amenities: ['Điều hòa'],
    pickups: [
      { time: '05:30', place: 'Bến xe Mỹ Đình' },
      { time: '06:00', place: 'Bến xe Giáp Bát' },
    ],
    policy: ['Hủy miễn phí trước 6h'],
  },
  {
    id: 6,
    company: 'Thành Bưởi',
    logo: '🚍',
    type: 'sleeper',
    typeLabel: 'Giường nằm',
    rating: 4.7,
    reviews: 512,
    depTime: '20:30',
    arrTime: '11:30+1',
    duration: '15h',
    origin: 'Hà Nội',
    dest: 'TP. Hồ Chí Minh',
    origPrice: 380000,
    price: 310000,
    saleTag: '-18%',
    seats: 6,
    amenities: ['WiFi', 'Điều hòa', 'Chăn gối', 'Sạc USB'],
    pickups: [
      { time: '20:00', place: 'Bến xe Mỹ Đình' },
    ],
    policy: ['Hủy miễn phí trước 24h'],
  },
];

let currentTrips = [...trips];

// ── HELPERS ───────────────────────────────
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

function formatPrice(n) {
  return n.toLocaleString('vi-VN') + 'đ';
}

function amenityIcon(a) {
  const map = {
    'WiFi': '📶',
    'Điều hòa': '❄️',
    'Sạc USB': '🔌',
    'Nước lọc': '💧',
    'Chăn gối': '🛏️',
    'Toilet': '🚽',
    'Đón tại nhà': '🏠'
  };
  return map[a] || '✓';
}

// ── PAGE INIT ─────────────────────────────
function initPage() {
  const { origin, dest, date } = getParams();

  document.getElementById('hs-origin').textContent = origin;
  document.getElementById('hs-dest').textContent   = dest;
  document.getElementById('hs-date').textContent   = new Date(date).toLocaleDateString('vi-VN');
  document.getElementById('bc-route').textContent  = `${origin} → ${dest}`;
  document.getElementById('routeLabel').textContent = ` · ${origin} → ${dest}`;

  buildDateTabs(date);
  renderTrips(currentTrips);
}

// ── DATE TABS ─────────────────────────────
function buildDateTabs(baseDate) {
  const container = document.getElementById('dateTabs');
  const prices = [350000, 290000, 310000, 350000, 390000, 400000, 420000];

  for (let i = -1; i <= 5; i++) {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + i);
    const { day, date } = formatDate(d.toISOString().split('T')[0]);
    const tab = document.createElement('button');
    tab.className = 'date-tab' + (i === 0 ? ' active' : '');
    tab.innerHTML = `
      <div class="date-tab-day">${i === 0 ? 'Hôm nay' : i === 1 ? 'Ngày mai' : day}</div>
      <div class="date-tab-date">${date}</div>
      <div class="date-tab-price">${formatPrice(prices[i + 1])}</div>
    `;
    tab.onclick = () => {
      document.querySelectorAll('.date-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    };
    container.appendChild(tab);
  }
}

// ── RENDER TRIPS ──────────────────────────
function renderTrips(list) {
  const container = document.getElementById('tripList');
  document.getElementById('totalCount').textContent = list.length;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="loading-state">
        <div style="font-size:48px">😕</div>
        <div style="font-size:16px;font-weight:700;color:var(--text-dark)">Không tìm thấy chuyến xe phù hợp</div>
        <div style="color:var(--gray);font-size:14px">Hãy thử thay đổi bộ lọc hoặc chọn ngày khác</div>
      </div>`;
    return;
  }

  container.innerHTML = list.map((t, idx) => `
    <div class="trip-card" style="animation-delay:${idx * 0.06}s">
      <div class="trip-card-top">
        <div class="bus-info">
          <div class="bus-meta">
            <div class="bus-logo">${t.logo}</div>
            <div>
              <div class="bus-name">${t.company}</div>
              <span class="bus-type-badge ${t.type}">${t.typeLabel}</span>
            </div>
          </div>
          <div class="bus-rating">
            <span class="star">★</span>
            <strong style="color:var(--text-dark)">${t.rating}</strong>
            <span>(${t.reviews} đánh giá)</span>
          </div>
        </div>

        <div class="trip-times">
          <div class="time-point">
            <div class="time-big">${t.depTime}</div>
            <div class="time-city">${t.origin}</div>
          </div>
          <div class="trip-line">
            <div class="duration-badge">⏱ ${t.duration}</div>
            <div class="trip-line-bar"></div>
          </div>
          <div class="time-point">
            <div class="time-big">${t.arrTime}</div>
            <div class="time-city">${t.dest}</div>
          </div>
        </div>

        <div class="trip-cta">
          <div class="trip-price">
            ${t.origPrice ? `<div class="price-orig">${formatPrice(t.origPrice)}</div>` : ''}
            <div class="price-main ${t.origPrice ? 'sale' : ''}">${formatPrice(t.price)}</div>
            <div class="price-unit">/ vé</div>
          </div>
          <div class="seat-left ${t.seats <= 5 ? 'few' : 'ok'}">
            ${t.seats <= 5 ? '🔥' : '✅'} Còn ${t.seats} ghế
          </div>
          <button class="btn-book" onclick="bookTrip(${t.id})">Đặt vé →</button>
        </div>
      </div>

      <div class="trip-card-bottom">
        ${t.amenities.slice(0, 4).map(a => `
          <div class="amenity">
            <span class="amenity-icon">${amenityIcon(a)}</span> ${a}
          </div>`).join('')}
        ${t.saleTag ? `<div class="sale-tag">⚡ Flash Sale ${t.saleTag}</div>` : ''}
        <button class="btn-detail" onclick="toggleDetail(${t.id}, this)">
          Chi tiết ▾
        </button>
      </div>

      <div class="trip-detail" id="detail-${t.id}">
        <div class="detail-grid">
          <div class="detail-item">
            <div class="detail-label">Điểm đón</div>
            <div class="detail-val">${t.pickups.length} điểm đón</div>
          </div>
          <div class="detail-item">
            <div class="detail-label">Loại xe</div>
            <div class="detail-val">${t.typeLabel}</div>
          </div>
          <div class="detail-item">
            <div class="detail-label">Thời gian</div>
            <div class="detail-val">${t.duration}</div>
          </div>
          <div class="detail-item">
            <div class="detail-label">Đánh giá</div>
            <div class="detail-val">★ ${t.rating} / 5</div>
          </div>
        </div>

        <div class="pickup-section">
          <div class="pickup-title">📍 Điểm đón khách</div>
          <div class="pickup-list">
            ${t.pickups.map(p => `
              <div class="pickup-item">
                <div class="pickup-dot"></div>
                <span class="pickup-time">${p.time}</span>
                <span>${p.place}</span>
              </div>`).join('')}
          </div>
        </div>

        <div class="policy-row">
          ${t.policy.map(p => `<div class="policy-tag">✓ ${p}</div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function toggleDetail(id, btn) {
  const panel = document.getElementById(`detail-${id}`);
  const open = panel.classList.toggle('open');
  btn.innerHTML = open ? 'Thu gọn ▴' : 'Chi tiết ▾';
}

// ── SORT ──────────────────────────────────
function sortBy(key, btn) {
  document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const sorted = [...currentTrips].sort((a, b) => {
    if (key === 'price')  return a.price - b.price;
    if (key === 'time')   return a.depTime.localeCompare(b.depTime);
    if (key === 'rating') return b.rating - a.rating;
  });
  renderTrips(sorted);
}

// ── FILTERS ───────────────────────────────
function updatePrice(val) {
  document.getElementById('priceLabel').textContent = parseInt(val).toLocaleString('vi-VN') + 'đ';
  currentTrips = trips.filter(t => t.price <= parseInt(val));
  renderTrips(currentTrips);
}

function toggleChip(chip) {
  chip.classList.toggle('selected');
}

function resetFilters() {
  document.getElementById('priceRange').value = 800000;
  document.getElementById('priceLabel').textContent = '800.000đ';
  document.querySelectorAll('.time-chip').forEach(c => c.classList.add('selected'));
  document.querySelectorAll('.filter-opt input').forEach(cb => cb.checked = true);
  currentTrips = [...trips];
  renderTrips(currentTrips);
}

// ── BOOKING ───────────────────────────────
function bookTrip(id) {
  openDrawer(id);
}

function goBack() {
  window.location.href = 'index.html';
}

// ══════════════════════════════════════════
//  DRAWER
// ══════════════════════════════════════════

let drState = {
  trip: null,
  step: 1,
  selSeats: [],
  selPickup: 0,
  selPay: 0,
  voucherApplied: false,
  discount: 0,
  form: { lastName: '', firstName: '', phone: '', email: '' }
};

const TAKEN_SEATS  = [2, 5, 9, 14, 19, 23, 27, 3, 31];
const SEAT_LABELS  = (() => {
  const cols = ['A', 'B', 'C', 'D'];
  const labels = [];
  for (let r = 1; r <= 8; r++) cols.forEach(c => labels.push(c + r));
  return labels;
})();

const PICKUPS_DATA = [
  { time: '06:30', place: 'Giáp Bát, Hoàng Mai, Hà Nội' },
  { time: '07:00', place: 'Nước Ngầm, Hoàng Mai, Hà Nội' },
  { time: '07:20', place: 'Bến xe Giáp Bát, Hà Nội' },
];

const PAY_DATA = [
  { id: 'momo',  label: 'MoMo',     sub: 'Ví điện tử MoMo',       bg: '#F05DAA', color: 'white' },
  { id: 'zalo',  label: 'ZaloPay',  sub: 'Ví điện tử ZaloPay',    bg: '#0068FF', color: 'white' },
  { id: 'vnpay', label: 'VNPay',    sub: 'Thanh toán qua VNPay',  bg: '#CF2127', color: 'white' },
  { id: 'card',  label: 'ATM/Visa', sub: 'Thẻ ngân hàng nội địa', bg: '#1A1A2E', color: 'white' },
];

// ── OPEN / CLOSE DRAWER ───────────────────
function openDrawer(tripId) {
  const trip = trips.find(t => t.id === tripId);
  drState.trip          = trip;
  drState.step          = 1;
  drState.selSeats      = [];
  drState.selPickup     = 0;
  drState.selPay        = 0;
  drState.voucherApplied = false;
  drState.discount      = 0;

  document.getElementById('dr-trip-info').textContent = `${trip.company} · ${trip.typeLabel}`;
  document.getElementById('dr-trip-name').textContent = `${trip.origin} → ${trip.dest}`;

  document.getElementById('drawerOverlay').classList.add('open');
  document.getElementById('drawerPanel').classList.add('open');
  document.body.style.overflow = 'hidden';

  drRenderStep(1);
  drUpdateStepBar(1);
  drUpdateFooter();
}

function closeDrawer() {
  document.getElementById('drawerOverlay').classList.remove('open');
  document.getElementById('drawerPanel').classList.remove('open');
  document.body.style.overflow = '';
}

// ── STEP BAR ──────────────────────────────
function drUpdateStepBar(n) {
  ['dsc1', 'dsc2', 'dsc3'].forEach((id, i) => {
    const el  = document.getElementById(id);
    const lbl = document.getElementById('dsl' + (i + 1));
    if (i + 1 < n)      { el.className = 'dr-step-circle done';     el.textContent = '✓'; }
    else if (i + 1 === n) { el.className = 'dr-step-circle active'; el.textContent = i + 1; }
    else                  { el.className = 'dr-step-circle inactive'; el.textContent = i + 1; }
    lbl.className = 'dr-step-label' + (i + 1 === n ? ' active' : '');
  });
  ['dln1', 'dln2'].forEach((id, i) => {
    document.getElementById(id).className = 'dr-step-line' + (i + 1 < n ? ' done' : '');
  });
}

// ── FOOTER ────────────────────────────────
function drUpdateFooter() {
  const { trip, selSeats, voucherApplied, discount } = drState;
  const base  = trip ? trip.price * selSeats.length : 0;
  const total = Math.max(0, base - discount);

  document.getElementById('drPriceBig').textContent = total.toLocaleString('vi-VN') + 'đ';
  document.getElementById('drPriceSub').textContent =
    selSeats.length === 0
      ? 'Chưa chọn ghế'
      : `${selSeats.length} ghế · ${voucherApplied
          ? 'Đã giảm ' + discount.toLocaleString('vi-VN') + 'đ'
          : trip.price.toLocaleString('vi-VN') + 'đ/ghế'}`;

  document.getElementById('btnDrBack').style.display = drState.step > 1 ? '' : 'none';
  const nextBtn = document.getElementById('btnDrNext');
  nextBtn.textContent = drState.step === 3 ? '✓ Xác nhận đặt vé' : 'Tiếp theo →';
  nextBtn.disabled    = (drState.step === 1 && selSeats.length === 0);
}

// ── NAVIGATION ────────────────────────────
function drNext() {
  if (drState.step === 1) {
    if (drState.selSeats.length === 0) return;
    drGoStep(2);
  } else if (drState.step === 2) {
    if (!drValidateStep2()) return;
    drGoStep(3);
  } else if (drState.step === 3) {
    drRenderSuccess();
  }
}

function drBack() {
  if (drState.step > 1) drGoStep(drState.step - 1);
}

function drGoStep(n) {
  if (n < drState.step || drState.selSeats.length > 0) {
    drState.step = n;
    drUpdateStepBar(n);
    drRenderStep(n);
    drUpdateFooter();
    document.getElementById('drBody').scrollTop = 0;
  }
}

function drRenderStep(n) {
  if (n === 1) drRenderSeat();
  if (n === 2) drRenderInfo();
  if (n === 3) drRenderPayment();
}

// ── STEP 1: SEAT MAP ──────────────────────
function drRenderSeat() {
  let html = '';

  ['Tầng dưới', 'Tầng trên'].forEach((floor, fi) => {
    html += `<div class="dr-section-title">🚌 ${floor}</div>
             <div class="bus-exterior">
               <div class="bus-floor-label">${floor} · 16 ghế</div>
               <div class="bus-aisle">`;

    for (let i = fi * 16 + 1; i <= fi * 16 + 16; i++) {
      const col   = (i - 1) % 4;
      if (col === 2) html += `<div class="aisle-gap">—</div>`;
      const taken = TAKEN_SEATS.includes(i);
      const sel   = drState.selSeats.includes(i);
      html += `<div class="seat-btn ${taken ? 'taken' : sel ? 'selected' : ''}"
                    onclick="drToggleSeat(${i})">${SEAT_LABELS[i - 1] || i}</div>`;
    }

    html += `</div></div>`;
  });

  html += `<div class="seat-legend">
    <div class="seat-legend-item">
      <div class="seat-legend-dot" style="background:var(--navy);border-color:var(--navy);"></div>Đã chọn
    </div>
    <div class="seat-legend-item">
      <div class="seat-legend-dot" style="background:var(--off-white);border:1.5px solid var(--gray-light);"></div>Còn trống
    </div>
    <div class="seat-legend-item">
      <div class="seat-legend-dot" style="background:var(--gray-light);opacity:0.55;"></div>Đã bán
    </div>
  </div>`;

  document.getElementById('drBody').innerHTML = html;
}

function drToggleSeat(i) {
  if (TAKEN_SEATS.includes(i)) return;
  const idx = drState.selSeats.indexOf(i);
  if (idx >= 0) drState.selSeats.splice(idx, 1);
  else          drState.selSeats.push(i);
  drRenderSeat();
  drUpdateFooter();
}

// ── STEP 2: INFO + PICKUP ─────────────────
function drRenderInfo() {
  const f = drState.form;

  const pickupHtml = PICKUPS_DATA.map((p, i) => `
    <div class="pickup-card ${drState.selPickup === i ? 'selected' : ''}" onclick="drSelectPickup(${i})">
      <div class="pickup-radio">
        ${drState.selPickup === i ? '<div class="pickup-radio-inner"></div>' : ''}
      </div>
      <div class="pickup-time-tag">${p.time}</div>
      <div class="pickup-place">${p.place}</div>
    </div>`).join('');

  document.getElementById('drBody').innerHTML = `
    <div class="dr-section-title">👤 Thông tin hành khách</div>
    <div class="dr-form-row">
      <div class="dr-form-group">
        <div class="dr-label">Họ</div>
        <input class="dr-input" id="drLastName" placeholder="Nguyễn" value="${f.lastName}"
               oninput="drState.form.lastName=this.value">
        <div class="dr-err" id="errLN">Vui lòng nhập họ</div>
      </div>
      <div class="dr-form-group">
        <div class="dr-label">Tên</div>
        <input class="dr-input" id="drFirstName" placeholder="Văn A" value="${f.firstName}"
               oninput="drState.form.firstName=this.value">
        <div class="dr-err" id="errFN">Vui lòng nhập tên</div>
      </div>
    </div>
    <div class="dr-form-group">
      <div class="dr-label">Số điện thoại</div>
      <input class="dr-input" id="drPhone" placeholder="09x xxx xxxx" value="${f.phone}"
             oninput="drState.form.phone=this.value">
      <div class="dr-err" id="errPhone">Số điện thoại không hợp lệ</div>
    </div>
    <div class="dr-form-group">
      <div class="dr-label">Email nhận vé</div>
      <input class="dr-input" id="drEmail" placeholder="email@example.com" value="${f.email}"
             oninput="drState.form.email=this.value">
      <div class="dr-err" id="errEmail">Email không hợp lệ</div>
    </div>

    <div class="dr-section-title" style="margin-top:8px;">📍 Điểm đón</div>
    <div class="pickup-cards">${pickupHtml}</div>

    <div class="dr-section-title" style="margin-top:20px;">🎫 Mã giảm giá</div>
    <div class="voucher-wrap">
      <input class="voucher-input" id="voucherInput" placeholder="VD: VEXE50K"
             value="${drState.voucherApplied ? 'VEXE50K' : ''}">
      <button class="btn-voucher" onclick="applyVoucher()">Áp dụng</button>
    </div>
    <div class="voucher-success" id="voucherSuccess"
         style="${drState.voucherApplied ? 'display:block' : ''}">
      ✅ Đã giảm 50.000đ từ mã VEXE50K!
    </div>`;
}

function drSelectPickup(i) {
  drState.selPickup = i;
  drRenderInfo();
}

function applyVoucher() {
  const val = document.getElementById('voucherInput').value.trim().toUpperCase();
  if (val === 'VEXE50K') {
    drState.voucherApplied = true;
    drState.discount       = 50000;
    document.getElementById('voucherSuccess').style.display = 'block';
    drUpdateFooter();
  } else {
    const inp = document.getElementById('voucherInput');
    inp.classList.add('has-error');
    setTimeout(() => inp?.classList.remove('has-error'), 1500);
  }
}

function drValidateStep2() {
  const f = drState.form;
  let ok = true;

  const showErr = (errId, inpId) => {
    document.getElementById(errId).style.display = 'block';
    document.getElementById(inpId)?.classList.add('has-error');
    ok = false;
  };

  if (!f.lastName.trim())  showErr('errLN',    'drLastName');
  if (!f.firstName.trim()) showErr('errFN',    'drFirstName');
  if (!/^0[3-9]\d{8}$/.test(f.phone.replace(/\s/g, ''))) showErr('errPhone', 'drPhone');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) showErr('errEmail', 'drEmail');

  return ok;
}

// ── STEP 3: PAYMENT ───────────────────────
function drRenderPayment() {
  const { trip, selSeats, selPay, voucherApplied, discount } = drState;
  const base    = trip.price * selSeats.length;
  const total   = Math.max(0, base - discount);
  const seatNames = selSeats.map(s => SEAT_LABELS[s - 1]).join(', ');
  const pickup    = PICKUPS_DATA[drState.selPickup];

  const payHtml = PAY_DATA.map((p, i) => `
    <div class="pay-method ${selPay === i ? 'selected' : ''}" onclick="drSelectPay(${i})">
      <div class="pay-icon" style="background:${p.bg};color:${p.color};">${p.label.substring(0, 4)}</div>
      <div>
        <div class="pay-method-name">${p.label}</div>
        <div class="pay-method-sub">${p.sub}</div>
      </div>
      <div class="pay-radio">${selPay === i ? '<div class="pay-radio-dot"></div>' : ''}</div>
    </div>`).join('');

  document.getElementById('drBody').innerHTML = `
    <div class="dr-section-title">📋 Tóm tắt đơn hàng</div>
    <div class="order-summary">
      <div class="order-header">
        <div class="order-company">${trip.company}</div>
        <div class="order-type-badge">${trip.typeLabel}</div>
      </div>
      <div class="order-body">
        <div class="order-row"><span class="order-key">Tuyến đường</span><span class="order-val">${trip.origin} → ${trip.dest}</span></div>
        <div class="order-row"><span class="order-key">Giờ khởi hành</span><span class="order-val">${trip.depTime} → ${trip.arrTime}</span></div>
        <div class="order-row"><span class="order-key">Ghế đã chọn</span><span class="order-val">${seatNames}</span></div>
        <div class="order-row"><span class="order-key">Điểm đón</span><span class="order-val" style="max-width:200px;">${pickup.time} · ${pickup.place}</span></div>
        <div class="order-row"><span class="order-key">Giá gốc</span><span class="order-val">${base.toLocaleString('vi-VN')}đ</span></div>
        ${voucherApplied ? `
        <div class="order-row">
          <span class="order-key" style="color:#16A34A;">Giảm giá (VEXE50K)</span>
          <span class="order-val" style="color:#16A34A;">-${discount.toLocaleString('vi-VN')}đ</span>
        </div>` : ''}
      </div>
      <div class="order-total">
        <div class="order-total-label">Tổng thanh toán</div>
        <div class="order-total-price">${total.toLocaleString('vi-VN')}đ</div>
      </div>
    </div>

    <div class="dr-section-title">💳 Phương thức thanh toán</div>
    <div class="pay-methods">${payHtml}</div>`;
}

function drSelectPay(i) {
  drState.selPay = i;
  drRenderPayment();
}

// ── SUCCESS SCREEN ────────────────────────
function drRenderSuccess() {
  const { trip, selSeats, selPay, discount } = drState;
  const total     = Math.max(0, trip.price * selSeats.length - discount);
  const seatNames = selSeats.map(s => SEAT_LABELS[s - 1]).join(', ');
  const code      = 'VX' + Math.random().toString(36).substring(2, 8).toUpperCase();
  const payMethod = PAY_DATA[selPay].label;
  const qr        = Array(36).fill(0).map(() => Math.random() > 0.45 ? 1 : 0);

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
            <div class="e-ticket-city">${trip.origin.split(' ')[0]}</div>
            <div class="e-ticket-arrow">→</div>
            <div class="e-ticket-city">${trip.dest.split(' ')[0]}</div>
          </div>
          <div class="e-ticket-rows">
            <div class="e-ticket-row"><span class="e-ticket-key">Nhà xe</span><span class="e-ticket-val">${trip.company} · ${trip.typeLabel}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Giờ đi</span><span class="e-ticket-val">${trip.depTime} · ${new Date().toLocaleDateString('vi-VN')}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Ghế</span><span class="e-ticket-val">${seatNames}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Thanh toán</span><span class="e-ticket-val">${payMethod}</span></div>
            <div class="e-ticket-row"><span class="e-ticket-key">Tổng</span><span class="e-ticket-val" style="color:var(--navy);">${total.toLocaleString('vi-VN')}đ</span></div>
          </div>
          <div class="e-ticket-divider">
            <div class="qr-placeholder">
              ${qr.map(c => `<div class="qr-cell" style="background:${c ? 'var(--text-dark)' : 'transparent'};"></div>`).join('')}
            </div>
          </div>
          <div style="text-align:center;font-size:11px;color:var(--gray);margin-top:6px;">Xuất trình mã QR khi lên xe</div>
        </div>
      </div>

      <button class="btn-download">📥 Tải vé PDF</button>
    </div>`;

  drUpdateStepBar(4);
}

// ── KEYBOARD SHORTCUT ─────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeDrawer();
});

// ── BOOT ──────────────────────────────────
initPage();