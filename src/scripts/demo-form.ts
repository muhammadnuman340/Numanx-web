// Free demo form → WhatsApp message. No backend.
// On submit: validate, build the message, open wa.me in a new tab, go to /thank-you.
// The full message is kept in sessionStorage so /thank-you can resend it if the
// browser blocked the new tab.

import { site } from '../data/site';
import { getSource, withSource } from './wa';
import { track } from './track';

const LAST_KEY = 'nx_last_demo_msg';
const DRAFT_KEY = 'nx_demo_draft';
const DRAFT_FIELDS = ['business', 'type', 'area', 'logo', 'phone', 'extra'];

// Keep typed answers for this tab, so leaving #demo (or a reload) doesn't lose them.
function saveDraft(form: HTMLFormElement) {
  const data: Record<string, string> = {};
  DRAFT_FIELDS.forEach((n) => { data[n] = value(form, n); });
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  } catch {
    /* private mode: no draft */
  }
}

function restoreDraft(form: HTMLFormElement) {
  let data: Record<string, string> = {};
  try {
    data = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}');
  } catch {
    return;
  }
  DRAFT_FIELDS.forEach((n) => {
    const v = data[n];
    if (!v) return;
    const el = form.elements.namedItem(n);
    if (el instanceof RadioNodeList) {
      el.forEach((r) => { if ((r as HTMLInputElement).value === v) (r as HTMLInputElement).checked = true; });
    } else if (el && 'value' in el && !(el as HTMLInputElement).value) {
      (el as HTMLInputElement).value = v;
    }
  });
}

// Inline errors under each field (English + Urdu) instead of the browser's own tooltips.
function fieldFor(form: HTMLFormElement, name: string): HTMLElement | null {
  const el = form.elements.namedItem(name);
  if (el instanceof RadioNodeList) return (el[0] as HTMLElement | undefined)?.closest('fieldset') ?? null;
  return (el as HTMLElement | null) ?? null;
}

function showErrors(form: HTMLFormElement): boolean {
  let first: HTMLElement | null = null;
  for (const err of Array.from(form.querySelectorAll<HTMLElement>('[data-error-for]'))) {
    const name = err.dataset.errorFor || '';
    const target = fieldFor(form, name);
    const ok = value(form, name) !== '';
    err.hidden = ok;
    if (!target) continue;
    if (ok) {
      target.removeAttribute('aria-invalid');
      continue;
    }
    target.setAttribute('aria-invalid', 'true');
    const ids = new Set((target.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
    ids.add(err.id);
    target.setAttribute('aria-describedby', [...ids].join(' '));
    if (!first) first = target;
  }
  if (!first) return true;
  const focusable: HTMLElement | null = first.matches('fieldset') ? first.querySelector<HTMLElement>('input') : first;
  focusable?.focus();
  return false;
}

function value(form: HTMLFormElement, name: string) {
  const el = form.elements.namedItem(name) as HTMLInputElement | RadioNodeList | null;
  return (el && 'value' in el ? el.value : '').trim();
}

function buildMessage(form: HTMLFormElement) {
  const lines = [
    'Hi Numan, I want a FREE demo website.',
    '',
    `Business name: ${value(form, 'business')}`,
    `Business type: ${value(form, 'type')}`,
    `City / Area: ${value(form, 'area')}`,
    `Have a logo: ${value(form, 'logo') || 'Not sure'}`,
  ];
  const tier = chosenTier();
  if (tier) lines.push(`Package I'm looking at: ${tier}`);
  const phone = value(form, 'phone');
  if (phone) lines.push(`Callback number: ${phone}`);
  const extra = value(form, 'extra');
  if (extra) lines.push(`Anything else: ${extra}`);
  lines.push('', `(Sent from the demo form on ${form.dataset.page || location.pathname})`);
  return withSource(lines.join('\n'), getSource());
}

function stored(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

// The package picked in the hero switcher (?tier= or remembered for the visit), if any.
const TIERS: Record<string, string> = { starter: 'Starter', business: 'Business', signature: 'Signature' };
function chosenTier(): string | null {
  const t = new URLSearchParams(location.search).get('tier') || stored('nx_tier');
  return t && TIERS[t] ? TIERS[t] : null;
}

function init(form: HTMLFormElement) {
  // Pre-select the business type: from the link (/demo?type=restaurants), or the type picked
  // in the hero switcher earlier in this visit.
  const type = new URLSearchParams(location.search).get('type') || stored('nx_type');
  const select = form.querySelector<HTMLSelectElement>('select[name="type"]');
  if (type && select) {
    const match = Array.from(select.options).find((o) => o.dataset.slug === type);
    if (match) select.value = match.value;
  }

  restoreDraft(form);
  form.addEventListener('input', () => saveDraft(form));
  form.addEventListener('change', () => {
    saveDraft(form);
    // Clear an error as soon as its field is filled.
    if (form.querySelector('[data-error-for]:not([hidden])')) {
      form.querySelectorAll<HTMLElement>('[data-error-for]:not([hidden])').forEach((err) => {
        const name = err.dataset.errorFor || '';
        if (value(form, name) !== '') {
          err.hidden = true;
          fieldFor(form, name)?.removeAttribute('aria-invalid');
        }
      });
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!showErrors(form)) return;

    const message = buildMessage(form);
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
    try {
      sessionStorage.setItem(LAST_KEY, message);
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      /* private mode: thank-you page falls back to a generic message */
    }

    track('demo-form-submit', { type: value(form, 'type'), area: value(form, 'area') });

    // No 'noopener' feature string: with it, window.open always returns null and we
    // couldn't tell a blocked tab from an opened one. Cut the opener by hand instead.
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    // Opened or blocked, the visitor lands on /thank-you, which has a resend button.
    const next = `/thank-you${win ? '' : '?blocked=1'}`;
    window.location.assign(next);
  });
}

document.querySelectorAll<HTMLFormElement>('form[data-demo-form]').forEach(init);
