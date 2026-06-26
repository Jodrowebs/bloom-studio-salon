/* ═══════════════════════════════════════════════
   BLOOM STUDIO — JavaScript
   ═══════════════════════════════════════════════ */

/* ── Navbar ── */
const navbar = document.getElementById('navbar');
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  backTop.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });

/* ── Mobile nav ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (open) {
    spans[0].style.cssText = 'transform:rotate(45deg) translate(5px,5px)';
    spans[1].style.cssText = 'opacity:0';
    spans[2].style.cssText = 'transform:rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => s.style.cssText = '');
  }
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => s.style.cssText = '');
  });
});

/* ── Fade-in on scroll ── */
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 70);
      fadeObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
fadeEls.forEach(el => fadeObs.observe(el));

/* ── Services tabs ── */
const tabBtns = document.querySelectorAll('.tab-btn');
const svcCards = document.querySelectorAll('.svc-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    svcCards.forEach(card => {
      const match = cat === 'todos' || card.dataset.cat === cat;
      card.classList.toggle('hidden', !match);
    });
  });
});

/* ── Gallery filter ── */
const gfBtns = document.querySelectorAll('.gf-btn');
const galItems = document.querySelectorAll('.gal-item');

gfBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    gfBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const g = btn.dataset.g;
    galItems.forEach(item => {
      const match = g === 'todos' || item.dataset.g === g;
      item.classList.toggle('g-hidden', !match);
    });
  });
});

/* ── Date min ── */
const dateInput = document.getElementById('dateInput');
if (dateInput) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.min = tomorrow.toISOString().split('T')[0];
}

/* ── Booking form ── */
const bookingForm    = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('bookingSuccess');

bookingForm.addEventListener('submit', e => {
  e.preventDefault();
  const required = bookingForm.querySelectorAll('[required]');
  let valid = true;
  required.forEach(f => {
    f.style.borderColor = '';
    if (!f.value.trim()) { f.style.borderColor = '#e05252'; valid = false; }
  });
  if (!valid) return;
  const btn = bookingForm.querySelector('button[type="submit"]');
  btn.textContent = '🌸 Enviando...';
  btn.disabled = true;
  setTimeout(() => {
    bookingForm.hidden = true;
    bookingSuccess.hidden = false;
  }, 900);
});

/* ── Back to top ── */
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
