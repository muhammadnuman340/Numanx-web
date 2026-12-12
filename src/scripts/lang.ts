// Bilingual display toggle: defaults to English + Urdu, since most visitors read Urdu.
// One tap switches to English only (data-lang="en") and remembers the choice in localStorage.

import { track } from './track';

const KEY = 'nx_lang';

function isBilingual(): boolean {
  return document.documentElement.dataset.lang !== 'en';
}

function syncButtons(bi: boolean) {
  document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(bi));
    btn.setAttribute(
      'aria-label',
      bi ? 'Urdu translations on. Switch to English only' : 'English only. Turn on Urdu translations',
    );
    btn.setAttribute('title', bi ? 'Switch to English only' : 'Add Urdu translations');
  });
}

function setMode(bi: boolean) {
  if (bi) {
    delete document.documentElement.dataset.lang;
  } else {
    document.documentElement.dataset.lang = 'en';
  }
  try {
    localStorage.setItem(KEY, bi ? 'bi' : 'en');
  } catch {
    /* private mode: preference stays for this page load */
  }
  syncButtons(bi);
  track('lang-toggle', { mode: bi ? 'bi' : 'en' });
}

syncButtons(isBilingual());

document.querySelectorAll<HTMLButtonElement>('[data-lang-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setMode(!isBilingual());
  });
});
