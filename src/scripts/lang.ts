// Language modes: English + Urdu (default), Urdu only, English only.
// The mode lives on <html data-lang="ur|en"> (no attribute = both) and is remembered in
// localStorage. Base.astro sets it before the page paints, so there is no flash.
//
// How text follows the mode (see global.css, "Language modes"):
//   [lang="ur"]         Urdu text. Hidden in English-only mode (unless data-keep-ur).
//   [data-en]           English text that has an Urdu twin. Hidden in Urdu-only mode.
//   [data-ur-only]      Urdu that only shows in Urdu-only mode (e.g. inside a heading).
//   [data-bi-only]      Shows only in English + Urdu mode (the small Urdu line under a heading).
// English with no Urdu twin stays visible in Urdu-only mode. `npm run qa` lists those strings.

import { track } from './track';

type Mode = 'bi' | 'ur' | 'en';
const KEY = 'nx_lang';
const SUMMARY: Record<Mode, string> = {
  bi: 'Language: English and Urdu. Change language',
  ur: 'Language: Urdu only. Change language',
  en: 'Language: English only. Change language',
};

function current(): Mode {
  const v = document.documentElement.dataset.lang;
  return v === 'ur' || v === 'en' ? v : 'bi';
}

export function applyMode(mode: Mode) {
  const html = document.documentElement;
  if (mode === 'bi') delete html.dataset.lang;
  else html.dataset.lang = mode;
  // Only the direction changes. <html lang> stays "en": every Urdu string carries its own
  // lang="ur", and a page-wide lang="ur" would restyle English fallback text as Urdu.
  html.setAttribute('dir', mode === 'ur' ? 'rtl' : 'ltr');
  document.querySelectorAll<HTMLButtonElement>('[data-lang-set]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.langSet === mode));
  });
  document.querySelectorAll<HTMLElement>('[data-lang-summary]').forEach((s) => s.setAttribute('aria-label', SUMMARY[mode]));
}

function setMode(mode: Mode) {
  applyMode(mode);
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
  track('lang-mode', { mode });
}

applyMode(current());

document.querySelectorAll<HTMLButtonElement>('[data-lang-set]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setMode(btn.dataset.langSet as Mode);
    btn.closest('details')?.removeAttribute('open');
  });
});

// Close the language menu on Escape or a click outside it.
document.addEventListener('click', (e) => {
  document.querySelectorAll<HTMLDetailsElement>('[data-lang-menu][open]').forEach((d) => {
    if (!d.contains(e.target as Node)) d.removeAttribute('open');
  });
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  document.querySelectorAll<HTMLDetailsElement>('[data-lang-menu][open]').forEach((d) => {
    d.removeAttribute('open');
    d.querySelector('summary')?.focus();
  });
});
