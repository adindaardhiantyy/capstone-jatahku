/* =========================================================
   JatahKu — toast.js
   Notifikasi kecil (toast) yang muncul sebentar lalu hilang
   sendiri, pengganti alert() bawaan browser.
   Pemakaian: showToast('Pengeluaran berhasil disimpan.')
              showToast('Gagal menyimpan.', 'error')
   ========================================================= */

const DURATION = { success: 3500, error: 6000 };

// Wadah semua toast, dibuat sekali saat toast pertama muncul
function getStack() {
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    document.body.append(stack);
  }
  return stack;
}

export function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  // Pembaca layar membacakan toast; error dibacakan lebih dulu (role alert)
  toast.setAttribute('role', type === 'error' ? 'alert' : 'status');

  const icon = document.createElement('span');
  icon.className = 'toast__icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = type === 'error' ? '!' : '✓';

  const text = document.createElement('p');
  text.className = 'toast__text';
  text.textContent = message;

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'toast__close';
  close.setAttribute('aria-label', 'Tutup notifikasi');
  close.textContent = '×';

  toast.append(icon, text, close);
  getStack().append(toast);

  let removed = false;
  function remove() {
    if (removed) return;
    removed = true;
    toast.remove();
  }

  function dismiss() {
    clearTimeout(timer);
    toast.classList.add('is-leaving');
    toast.addEventListener('animationend', remove, { once: true });
    setTimeout(remove, 400); // cadangan kalau animasi dimatikan di perangkat
  }

  close.addEventListener('click', dismiss);
  const timer = setTimeout(dismiss, DURATION[type] || DURATION.success);
  return toast;
}
