// Free demo form → WhatsApp message. No backend.
// On submit: validate, build the message, open wa.me in a new tab, go to /thank-you.
// The full message is kept in sessionStorage so /thank-you can resend it if the
// browser blocked the new tab.

import { site } from '../data/site';
import { getSource, withSource } from './wa';
import { track } from './track';

const LAST_KEY = 'nx_last_demo_msg';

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
  const phone = value(form, 'phone');
  if (phone) lines.push(`Callback number: ${phone}`);
  const extra = value(form, 'extra');
  if (extra) lines.push(`Anything else: ${extra}`);
  lines.push('', `(Sent from the demo form on ${form.dataset.page || location.pathname})`);
  return withSource(lines.join('\n'), getSource());
}

function init(form: HTMLFormElement) {
  // Pre-select the business type when arriving from a business page: /demo?type=restaurants
  const type = new URLSearchParams(location.search).get('type');
  const select = form.querySelector<HTMLSelectElement>('select[name="type"]');
  if (type && select) {
    const match = Array.from(select.options).find((o) => o.dataset.slug === type);
    if (match) select.value = match.value;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const message = buildMessage(form);
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
    try {
      sessionStorage.setItem(LAST_KEY, message);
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
