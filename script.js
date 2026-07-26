// ============================================
// Mobile nav toggle
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============================================
// Terminal boot / typing effect
// ============================================
const typedLineEl = document.getElementById('typedLine');
const outputEl = document.getElementById('terminalOutput');

const bootCommand = 'whoami';
const outputLines = [
  { key: 'name',    value: 'Archana Thapa' },
  { key: 'role',    value: 'BCS (Hons) Network Technology & Cybersecurity' },
  { key: 'status',  value: 'available for internships' },
  { key: 'focus',   value: 'recon / vuln assessment / soc / databases' }
];

function typeText(el, text, speed, callback) {
  let i = 0;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    el.textContent = text;
    if (callback) callback();
    return;
  }

  const interval = setInterval(() => {
    el.textContent = text.slice(0, i + 1);
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      if (callback) callback();
    }
  }, speed);
}

function revealOutput() {
  outputLines.forEach((line, index) => {
    const lineEl = document.createElement('span');
    lineEl.className = 'line';
    lineEl.style.animationDelay = `${index * 0.12}s`;
    lineEl.innerHTML = `<span class="key">${line.key}:</span> ${line.value}`;
    outputEl.appendChild(lineEl);
  });
}

if (typedLineEl) {
  typeText(typedLineEl, bootCommand, 90, () => {
    setTimeout(revealOutput, 200);
  });
}

// ============================================
// Project filter (dynamic, no page reload)
// ============================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const filterEmpty = document.getElementById('filterEmpty');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let visibleCount = 0;

    projectCards.forEach(card => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !matches);
      if (matches) visibleCount++;
    });

    filterEmpty.hidden = visibleCount !== 0;
  });
});

// ============================================
// Smooth scroll (native CSS handles most of this,
// this adds an offset for the sticky header)
// ============================================
const headerHeight = () => document.querySelector('.site-header').offsetHeight;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight() - 12;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});