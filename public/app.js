const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

function syncThemeControls() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  themeToggle.title = `Switch to ${next} mode`;
  themeToggle.setAttribute('aria-label', themeToggle.title);
  themeColor.content = getComputedStyle(root).getPropertyValue('--paper').trim();
}

syncThemeControls();
themeToggle.hidden = false;
themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  syncThemeControls();
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {
    // The toggle still works for this visit if storage is unavailable.
  }
});

const header = document.querySelector('.site-header');
const sections = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'), link => ({
  link,
  section: document.querySelector(link.hash),
}));
let currentLink;

function highlightSection() {
  const readingLine = header.getBoundingClientRect().bottom + 32;
  const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 1;
  let active;
  for (const { link, section } of sections) {
    if (atEnd || section.getBoundingClientRect().top <= readingLine) active = link;
  }
  if (active === currentLink) return;
  currentLink?.removeAttribute('aria-current');
  active?.setAttribute('aria-current', 'location');
  currentLink = active;
}

highlightSection();
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
window.addEventListener('pageshow', highlightSection);

function updateClock() {
  const now = new Date();
  document.querySelector('#year').textContent = now.getFullYear();
  document.querySelector('#local-time').textContent = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Taipei', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(now);
}
updateClock();
setInterval(updateClock, 60000);
