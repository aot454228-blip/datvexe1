function handleLogin() {
  const phone    = document.getElementById('phone').value.trim();
  const password = document.getElementById('password').value;

  if (!phone || !password) {
    alert('Vui lòng nhập đầy đủ số điện thoại và mật khẩu!');
    return;
  }

  alert('Đăng nhập thành công! ✅');
  window.location.href = 'index.html';
}