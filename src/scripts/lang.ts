// Bilingual display toggle: switches between default English + Urdu and English-only.
// Stored in localStorage so the preference sticks across pages and reloads.

import { track } from './track';

const KEY = 'nx_lang';

function getMode(): 'bi' | 'en' {
  return document.documentElement.dataset.lang === 'en' ? 'en' : 'bi';
}

function syncButtons(mode: 'bi' | 'en') {
  document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
    const enOnly = mode === 'en';
    btn.setAttribute('aria-pressed', String(enOnly));
    btn.setAttribute(
      'aria-label',
      enOnly ? 'English only active. Switch to English and Urdu' : 'English and Urdu active. Switch to English only',
    );
    btn.setAttribute('title', enOnly ? 'Show Urdu + English' : 'Switch to English only');
  });
}

function setMode(mode: 'bi' | 'en') {
  if (mode === 'en') {
    document.documentElement.dataset.lang = 'en';
  } else {
    delete document.documentElement.dataset.lang;
  }
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    /* private mode: preference stays for this page load */
  }
  syncButtons(mode);
  track('lang-toggle', { mode });
}

syncButtons(getMode());

document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setMode(getMode() === 'en' ? 'bi' : 'en');
  });
});
