// register.js — Logic trang đăng ký VéXe

function goStep2() {
  clearErrors();
  let ok = true;
  const lastName  = document.getElementById('lastName');
  const firstName = document.getElementById('firstName');
  const email     = document.getElementById('email');
  const phone     = document.getElementById('phone');
  if (!lastName.value.trim())  { showError(lastName,  'errLastName');  ok = false; }
  if (!firstName.value.trim()) { showError(firstName, 'errFirstName'); ok = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { showError(email, 'errEmail'); ok = false; }
  const digits = phone.value.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 11) { showError(phone, 'errPhone'); ok = false; }
  if (!ok) return;
  document.getElementById('step1').style.display = 'none';
  document.getElementById('step2').style.display = 'block';
  setStep(2);
}

function goStep3() {
  clearErrors();
  let ok = true;
  const pwd     = document.getElementById('password');
  const confirm = document.getElementById('confirmPwd');
  const terms   = document.getElementById('terms');
  if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(pwd.value)) { showError(pwd, 'errPwd'); ok = false; }
  if (pwd.value !== confirm.value) { showError(confirm, 'errConfirm'); ok = false; }
  if (!terms.checked) { document.getElementById('errTerms').style.display = 'block'; ok = false; }
  if (!ok) return;
  document.getElementById('step2').style.display = 'none';
  document.getElementById('step3').style.display = 'block';
  setStep(3);
  document.getElementById('voucherCode').textContent = 'VEXE' + Math.random().toString(36).substring(2,6).toUpperCase();
}

function goBack() {
  document.getElementById('step2').style.display = 'none';
  document.getElementById('step1').style.display = 'block';
  setStep(1);
}

function setStep(n) {
  ['s1','s2','s3'].forEach((id, i) => {
    const el = document.getElementById(id);
    el.className = 'step ' + (i+1 < n ? 'done' : i+1 === n ? 'active' : 'inactive');
  });
  ['l1','l2'].forEach((id, i) => {
    document.getElementById(id).className = 'step-line' + (i+1 < n ? ' done' : '');
  });
  ['lb1','lb2','lb3'].forEach((id, i) => {
    document.getElementById(id).className = i+1 === n ? 'active-label' : '';
  });
}

function showError(input, errId) {
  if (input) input.classList.add('error');
  const el = document.getElementById(errId);
  if (el) el.style.display = 'block';
}

function clearErrors() {
  document.querySelectorAll('.error-msg').forEach(e => e.style.display = 'none');
  document.querySelectorAll('input.error').forEach(e => e.classList.remove('error'));
}

function checkStrength(val) {
  const fill  = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  if (!val) { fill.style.width = '0%'; label.textContent = 'Nhập mật khẩu để kiểm tra độ mạnh'; return; }
  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/\d/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;
  const levels = [
    { w:'20%',  bg:'#ef4444', text:'😟 Yếu' },
    { w:'45%',  bg:'#f97316', text:'😐 Trung bình' },
    { w:'70%',  bg:'#facc15', text:'🙂 Khá mạnh' },
    { w:'100%', bg:'#22c55e', text:'💪 Mạnh!' },
  ];
  const lv = levels[Math.min(score - 1, 3)] || levels[0];
  fill.style.width = lv.w;
  fill.style.background = lv.bg;
  label.textContent = lv.text;
}

function togglePwd(id, btn) {
  const input = document.getElementById(id);
  input.type = input.type === 'password' ? 'text' : 'password';
  btn.textContent = input.type === 'password' ? '👁️' : '🙈';
}