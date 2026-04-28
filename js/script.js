// 1. CHUYỂN TAB
function setTab(btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const tabId = btn.getAttribute('data-tab');
  document.getElementById(`panel-${tabId}`).classList.add('active');
}

// 2. XỬ LÝ MỘT CHIỀU / KHỨ HỒI
function handleTripType(type, radio) {
  const returnWrap = document.getElementById(`${type}-return-wrap`);
  const returnInput = document.getElementById(`${type}-return`);
  if (radio.value === 'round') {
    returnWrap.style.opacity = '1';
    returnInput.disabled = false;
  } else {
    returnWrap.style.opacity = '0.38';
    returnInput.disabled = true;
    returnInput.value = '';
  }
}

// 3. ĐẢO CHIỀU ĐIỂM ĐI - ĐẾN
function swapLocations(type) {
  const originInput = document.getElementById(`${type}-origin`);
  const destInput = document.getElementById(`${type}-dest`);
  const temp = originInput.value;
  originInput.value = destInput.value;
  destInput.value = temp;
}

// 4. CẬP NHẬT NGÀY VỀ TỐI THIỂU
function updateReturnMin(type) {
  const departDate = document.getElementById(`${type}-depart`).value;
  const returnInput = document.getElementById(`${type}-return`);
  if (departDate) {
    returnInput.min = departDate;
    // Nếu ngày về đang nhỏ hơn ngày đi thì reset
    if (returnInput.value && returnInput.value < departDate) {
      returnInput.value = '';
    }
  }
}

// 5. ẨN/HIỆN POPUP CHỌN HÀNH KHÁCH
function togglePopup(popupId) {
  const popup = document.getElementById(popupId);
  const isOpen = popup.classList.contains('show');
  // Đóng tất cả popup đang mở trước
  document.querySelectorAll('.dropdown-popup.show').forEach(p => p.classList.remove('show'));
  if (!isOpen) popup.classList.add('show');
}

// Đóng popup khi click ra ngoài
document.addEventListener('click', function(e) {
  if (!e.target.closest('.wrap-rel')) {
    document.querySelectorAll('.dropdown-popup.show').forEach(p => p.classList.remove('show'));
  }
});

// 6. TĂNG GIẢM SỐ LƯỢNG HÀNH KHÁCH
const paxData = {
  bus:    { adult: 1 },
  flight: { adult: 1, child: 0, infant: 0 },
  train:  { adult: 1, child: 0, senior: 0, student: 0, policy: 0 }
};

// Tên hiển thị tiếng Việt cho từng loại hành khách tàu hỏa
const trainPaxLabels = {
  adult: 'Người lớn', child: 'Trẻ em',
  senior: 'Người cao tuổi', student: 'Sinh viên', policy: 'ĐVCĐ'
};

function changePax(type, category, delta) {
  const data = paxData[type];
  const minCount = (category === 'adult') ? 1 : 0;
  const newCount = data[category] + delta;
  if (newCount < minCount) return;

  data[category] = newCount;
  document.getElementById(`${type}-${category}-val`).textContent = newCount;

  const minusBtn = document.getElementById(`${type}-${category}-minus`);
  if (minusBtn) minusBtn.disabled = (newCount === minCount);

  updatePaxLabel(type);
}

function updatePaxLabel(type) {
  const data = paxData[type];
  const total = Object.values(data).reduce((sum, val) => sum + val, 0);

  // Cập nhật label tổng
  const labelEl = document.getElementById(`${type}-pax-label`);
  if (labelEl) labelEl.textContent = `${total} Hành khách`;

  // BUG FIX: Cập nhật pax summary tags cho tàu hỏa
  if (type === 'train') {
    const summary = document.getElementById('train-pax-summary');
    if (!summary) return;
    summary.innerHTML = '';
    Object.entries(data).forEach(([key, val]) => {
      if (val <= 0) return;
      const tag = document.createElement('span');
      tag.className = 'pax-tag';
      tag.textContent = `👤 ${val} ${trainPaxLabels[key]}`;
      summary.appendChild(tag);
    });
  }
}

// 7. NÚT TÌM VÉ — BUG FIX: validate + highlight lỗi thay vì dùng alert
function setFieldError(inputEl, show) {
  if (!inputEl) return;
  if (show) {
    inputEl.style.borderColor = '#EF4444';
    inputEl.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.12)';
  } else {
    inputEl.style.borderColor = '';
    inputEl.style.boxShadow = '';
  }
}

function showSearchError(inputEl, message) {
  setFieldError(inputEl, true);
  // Hiện tooltip lỗi nhỏ dưới field
  let errEl = inputEl.parentElement.querySelector('.search-field-err');
  if (!errEl) {
    errEl = document.createElement('div');
    errEl.className = 'search-field-err';
    errEl.style.cssText = 'font-size:11px;color:#EF4444;margin-top:4px;';
    inputEl.parentElement.appendChild(errEl);
  }
  errEl.textContent = message;
  // Tự xóa khi user bắt đầu gõ
  inputEl.addEventListener('input', () => {
    setFieldError(inputEl, false);
    if (errEl) errEl.textContent = '';
  }, { once: true });
}

function doSearch(type) {
  const originEl = document.getElementById(`${type}-origin`);
  const destEl   = document.getElementById(`${type}-dest`);
  const departEl = document.getElementById(`${type}-depart`);

  // Reset lỗi cũ
  [originEl, destEl, departEl].forEach(el => setFieldError(el, false));
  document.querySelectorAll('.search-field-err').forEach(e => e.textContent = '');

  let valid = true;
  if (!originEl.value.trim()) { showSearchError(originEl, 'Vui lòng chọn điểm đi'); valid = false; }
  if (!destEl.value.trim())   { showSearchError(destEl,   'Vui lòng chọn điểm đến'); valid = false; }
  if (!departEl.value)        { showSearchError(departEl, 'Vui lòng chọn ngày đi'); valid = false; }
  if (originEl.value.trim() && destEl.value.trim() &&
      originEl.value.trim().toLowerCase() === destEl.value.trim().toLowerCase()) {
    showSearchError(destEl, 'Điểm đến phải khác điểm đi'); valid = false;
  }
  if (!valid) return;

  // Loading state
  const btn = document.querySelector(`#panel-${type} .search-btn`);
  const originalText = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '⏳ Đang tìm...';
  btn.style.opacity = '0.75';

  // Giả lập gọi API (thay bằng điều hướng thật sau)
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = originalText;
    btn.style.opacity = '';
    alert(`Tìm vé ${type}: ${originEl.value} → ${destEl.value} | Ngày: ${departEl.value}`);
  }, 1200);
}

// 8. BUG FIX: Set min date = hôm nay + prefill ngày đi cho tất cả tab
function initDates() {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  ['bus', 'flight', 'train'].forEach(type => {
    const dep = document.getElementById(`${type}-depart`);
    const ret = document.getElementById(`${type}-return`);
    if (dep) { dep.min = today; dep.value = today; }
    if (ret) { ret.min = tomorrow; }
  });
}

// 9. AUTOCOMPLETE + DROPDOWN TỈNH THÀNH
const cities = [
  "Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Hải Phòng", "Cần Thơ",
  "An Giang", "Bà Rịa - Vũng Tàu", "Bắc Giang", "Bắc Kạn", "Bạc Liêu",
  "Bắc Ninh", "Bến Tre", "Bình Định", "Bình Dương", "Bình Phước",
  "Bình Thuận", "Cà Mau", "Cao Bằng", "Đắk Lắk", "Đắk Nông",
  "Điện Biên", "Đồng Nai", "Đồng Tháp", "Gia Lai", "Hà Giang",
  "Hà Nam", "Hà Tĩnh", "Hải Dương", "Hậu Giang", "Hòa Bình",
  "Hưng Yên", "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu",
  "Lâm Đồng", "Lạng Sơn", "Lào Cai", "Long An", "Nam Định",
  "Nghệ An", "Ninh Bình", "Ninh Thuận", "Phú Thọ", "Phú Yên",
  "Quảng Bình", "Quảng Nam", "Quảng Ngãi", "Quảng Ninh", "Quảng Trị",
  "Sóc Trăng", "Sơn La", "Tây Ninh", "Thái Bình", "Thái Nguyên",
  "Thanh Hóa", "Thừa Thiên Huế", "Tiền Giang", "Trà Vinh",
  "Tuyên Quang", "Vĩnh Long", "Vĩnh Phúc", "Yên Bái",
  "Đà Lạt", "Nha Trang", "Sa Pa", "Phú Quốc"
];

function removeAccents(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
}

const locationInputIds = [
  'bus-origin', 'bus-dest',
  'flight-origin', 'flight-dest',
  'train-origin', 'train-dest'
];

locationInputIds.forEach(id => {
  const input = document.getElementById(id);
  if (!input) return;

  const wrap = input.parentElement;
  wrap.style.position = 'relative';

  input.classList.add('has-arrow');
  const arrow = document.createElement('span');
  arrow.className = 'dropdown-arrow-icon';
  arrow.innerHTML = '▼';
  wrap.appendChild(arrow);

  const list = document.createElement('ul');
  list.className = 'suggestion-list';
  wrap.appendChild(list);

  const showList = (items) => {
    list.innerHTML = '';
    if (items.length === 0) {
      list.classList.remove('show');
      wrap.classList.remove('open');
      return;
    }
    items.forEach(item => {
      const li = document.createElement('li');
      li.className = 'suggestion-item';
      li.textContent = item;
      li.onmousedown = function(e) {
        e.preventDefault();
        input.value = item;
        // Xóa highlight lỗi khi user chọn xong
        setFieldError(input, false);
        const errEl = wrap.querySelector('.search-field-err');
        if (errEl) errEl.textContent = '';
        list.classList.remove('show');
        wrap.classList.remove('open');
      };
      list.appendChild(li);
    });
    list.classList.add('show');
    wrap.classList.add('open');
  };

  input.addEventListener('input', function() {
    const val = this.value.trim();
    if (!val) { showList(cities); return; }
    const searchVal = removeAccents(val.toLowerCase());
    const matches = cities.filter(city => removeAccents(city.toLowerCase()).includes(searchVal));
    showList(matches);
  });

  input.addEventListener('click', function() {
    if (this.value.trim() === '') {
      showList(cities);
    } else {
      this.dispatchEvent(new Event('input'));
    }
  });

  input.addEventListener('blur', function() {
    setTimeout(() => {
      list.classList.remove('show');
      wrap.classList.remove('open');
    }, 150);
  });
});

// Scroll animation
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('js-ready');
  initDates();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
});