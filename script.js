// Анимация счётчиков в hero
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  const start = performance.now();

  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
    const val = target * eased;
    el.textContent = val.toFixed(decimals).replace('.', ',') + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

window.addEventListener('load', () => {
  document.querySelectorAll('.stat__num').forEach(animateCounter);
});

// Появление при скролле + запуск полосок динамики
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.section, .perf, .order, .bar').forEach((el) => {
  if (!el.classList.contains('bar')) el.classList.add('reveal');
  io.observe(el);
});

// Кнопки "В корзину"
document.querySelectorAll('.buy-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const original = btn.textContent;
    btn.textContent = 'Добавлено ✓';
    btn.classList.add('added');
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove('added');
    }, 1800);
  });
});

// Кнопка "Поделиться" — копирование ссылки на сайт
const shareBtn = document.getElementById('shareBtn');
const toast = document.getElementById('copyToast');

function showToast() {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}

shareBtn.addEventListener('click', async () => {
  const url = window.location.href;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
    } else {
      fallbackCopy(url);
    }
    showToast();
  } catch (e) {
    fallbackCopy(url);
    showToast();
  }
});

// Форма заказа
const form = document.getElementById('orderForm');
const msg = document.getElementById('orderMsg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.querySelector('input[type="text"]').value.trim();
  msg.textContent = `Спасибо, ${name || 'гость'}! Ваша заявка на Aspark Owl принята — менеджер свяжется с вами.`;
  form.reset();
});
