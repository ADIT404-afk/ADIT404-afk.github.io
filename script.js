// Modal: buka lewat data-modal, tutup lewat tombol, klik luar, atau Escape
let lastTrigger = null;

function openModal(id, trigger) {
  const m = document.getElementById(id);
  if (!m) return;
  lastTrigger = trigger || null;
  m.classList.add('aktif');
  const close = m.querySelector('.modal-close');
  if (close) close.focus();
}

function closeModals() {
  document.querySelectorAll('.modal.aktif').forEach(m => m.classList.remove('aktif'));
  if (lastTrigger) lastTrigger.focus();
}

document.querySelectorAll('[data-modal]').forEach(el => {
  el.addEventListener('click', () => openModal(el.dataset.modal, el));
});

document.querySelectorAll('.modal').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) closeModals(); });
});

document.querySelectorAll('.modal-close').forEach(b => b.addEventListener('click', closeModals));

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });

// Efek ngetik di halaman depan (dimatikan kalau user pilih reduced motion)
const typingEl = document.getElementById('typing-text');
if (typingEl) {
  const full = typingEl.dataset.text;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typingEl.textContent = full;
  } else {
    typingEl.textContent = '';
    let i = 0;
    (function type() {
      if (i < full.length) {
        typingEl.textContent += full[i++];
        setTimeout(type, 60);
      }
    })();
  }
}
