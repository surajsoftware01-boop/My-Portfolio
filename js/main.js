// Theme toggle
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    root.setAttribute('data-theme', 'light');
  } else {
    root.setAttribute('data-theme', 'dark');
  }

  function updateIcon() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    btn.textContent = isLight ? '🌙' : '☀️';
    btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateIcon();
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateIcon();
      });
    }
  });
})();

// Mobile menu
const menuBtn = document.getElementById('menu');
const links = document.querySelector('.links');

if (menuBtn && links) {
  const closeMenu = () => {
    links.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = 'Menu';
  };

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.textContent = open ? 'Close' : 'Menu';
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMenu);
  });

  // Close when tapping outside
  document.addEventListener('click', (e) => {
    if (!links.classList.contains('open')) return;
    if (links.contains(e.target) || menuBtn.contains(e.target)) return;
    closeMenu();
  });

  // Close on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 720) closeMenu();
  });
}

const yr = document.getElementById('yr');
if (yr) yr.textContent = new Date().getFullYear();

// Scroll animation
document.documentElement.classList.add('js');
const io = new IntersectionObserver(items => {
  items.forEach(i => {
    if (i.isIntersecting) {
      i.target.classList.add('show');
      io.unobserve(i.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Gallery zoom
const box = document.getElementById('box');
if (box) {
  document.querySelectorAll('.gallery img').forEach(img => {
    img.addEventListener('click', () => {
      box.firstElementChild.src = img.src;
      box.showModal();
    });
  });
  box.addEventListener('click', () => box.close());
}

// Contact form → FormSubmit → surajsoftware01@gmail.com
const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const status = document.getElementById('status');
    const btn = form.querySelector('button[type="submit"]');
    status.textContent = 'Sending…';
    status.style.color = '';
    if (btn) btn.disabled = true;
    try {
      const data = new FormData(form);
      const r = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      if (!r.ok) throw new Error('send failed');
      form.reset();
      status.textContent = 'Thank you! Your message has been sent.';
      status.style.color = '#22c55e';
    } catch {
      status.textContent = 'Could not send. Please email surajsoftware01@gmail.com directly.';
      status.style.color = '#ef4444';
    } finally {
      if (btn) btn.disabled = false;
    }
  });
}
