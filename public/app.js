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

async function setupBibTeX(link) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'arrow-link bib-copy';
  button.title = `Copy BibTeX for ${link.dataset.paper}`;
  button.setAttribute('aria-live', 'polite');
  button.textContent = 'BibTeX';
  button.disabled = true;
  link.replaceWith(button);

  // Load before the click so the clipboard write stays inside the user gesture.
  let citation;
  try {
    const response = await fetch(link.href);
    if (!response.ok) throw new Error('Citation unavailable');
    citation = await response.text();
    if (!citation.trimStart().startsWith('@')) throw new Error('Invalid citation');
  } catch {
    button.replaceWith(link);
    return;
  }

  let resetTimer;
  let fallback;
  button.disabled = false;
  button.addEventListener('click', async () => {
    clearTimeout(resetTimer);
    button.textContent = 'BibTeX';
    button.classList.remove('copied');
    try {
      await navigator.clipboard.writeText(citation);
    } catch {
      if (!fallback) {
        fallback = document.createElement('label');
        fallback.className = 'bib-manual';
        fallback.textContent = 'Copy this BibTeX citation manually:';
        const field = document.createElement('textarea');
        field.readOnly = true;
        field.value = citation;
        fallback.append(field);
      }
      button.parentElement.after(fallback);
      fallback.control.focus();
      fallback.control.select();
      return;
    }

    fallback?.remove();
    button.textContent = 'Copied ✓';
    button.classList.add('copied');
    resetTimer = setTimeout(() => {
      button.textContent = 'BibTeX';
      button.classList.remove('copied');
    }, 2000);
  });
}

document.querySelectorAll('.pub-links a[data-paper]').forEach(setupBibTeX);

function updateClock() {
  const now = new Date();
  document.querySelector('#year').textContent = now.getFullYear();
  document.querySelector('#local-time').textContent = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Taipei', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(now);
}
updateClock();
setInterval(updateClock, 60000);
