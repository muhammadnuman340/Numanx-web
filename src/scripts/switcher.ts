// Hero switcher: business type x package -> a real sample in the phone.
// Also rewrites the hero's main button and WhatsApp button for the choice, and remembers the
// business type for the visit so the demo form can pre-select it.

import { withSource } from './wa';
import { track } from './track';

interface D {
  id: string; tier: string; slugs: string[]; name: string; kind: string; place: string;
  href: string; phone: string; ext: boolean;
}
interface Data {
  page: string;
  fixed: boolean;
  whatsapp: string;
  types: Record<string, { noun: string; label: string }>;
  tiers: Record<string, { name: string; nameUr: string }>;
  demos: D[];
}

const TYPE_KEY = 'nx_type';
const TIER_KEY = 'nx_tier';
const store = (() => {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
})();

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

document.querySelectorAll<HTMLElement>('[data-switcher]').forEach((root) => {
  const data: Data = JSON.parse(root.querySelector('[data-sw-data]')!.textContent || '{}');
  const typeChips = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-sw-type]'));
  const tierChips = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-sw-tier]'));
  const more = root.querySelector<HTMLButtonElement>('[data-sw-more]');
  const img = root.querySelector<HTMLImageElement>('[data-sw-img]')!;
  const none = root.querySelector<HTMLElement>('[data-sw-none]')!;
  const noneTitle = root.querySelector<HTMLElement>('[data-sw-none-title]')!;
  const noneLink = root.querySelector<HTMLAnchorElement>('[data-sw-none-link]')!;
  const caption = root.querySelector<HTMLElement>('[data-sw-caption-text]')!;
  const captionBox = root.querySelector<HTMLElement>('[data-sw-caption]')!;
  const open = root.querySelector<HTMLAnchorElement>('[data-sw-open]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-sw-next]')!;
  const count = root.querySelector<HTMLElement>('[data-sw-count]')!;
  const all = root.querySelector<HTMLAnchorElement>('[data-sw-all]')!;
  // The hero's own buttons, outside the switcher.
  const hero = root.closest('section') ?? document;
  const demoBtn = hero.querySelector<HTMLAnchorElement>('[data-track="demo-hero"]');
  const demoLabel = demoBtn?.querySelector<HTMLElement>('[data-demo-label]');
  const waBtn = hero.querySelector<HTMLAnchorElement>('[data-track="wa-hero"]');

  const state = { type: root.dataset.type!, tier: root.dataset.tier!, index: 0 };
  let touched = false;

  // Business pages fix the type. On the home page, a type chosen earlier in the visit wins.
  if (!data.fixed) {
    const saved = store?.getItem(TYPE_KEY);
    if (saved && data.types[saved]) {
      state.type = saved;
      touched = true;
    }
  }

  const matches = () => data.demos.filter((d) => d.tier === state.tier && d.slugs.includes(state.type));

  function updateButtons() {
    if (!touched) return;
    const t = data.types[state.type];
    const tier = data.tiers[state.tier];
    if (demoBtn && demoLabel) {
      demoLabel.textContent = `Get a free ${tier.name} demo for your ${t.noun}`;
      demoBtn.href = `/demo?type=${state.type}&tier=${state.tier}`;
    }
    if (waBtn) {
      const text = `Hi Numan, I saw your ${data.page}. I want a free demo for my ${t.noun} (${tier.name} package). (from the top button)`;
      waBtn.href = `https://wa.me/${data.whatsapp}?text=${encodeURIComponent(withSource(text))}`;
    }
  }

  function render() {
    const list = matches();
    if (state.index >= list.length) state.index = 0;
    const d = list[state.index];
    const tier = data.tiers[state.tier];
    const t = data.types[state.type];

    typeChips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.swType === state.type)));
    tierChips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.swTier === state.tier)));

    if (d) {
      none.hidden = true;
      img.hidden = false;
      if (img.getAttribute('src') !== d.phone) {
        img.classList.add('is-loading');
        img.src = d.phone;
      }
      img.alt = `Sample: ${d.name}, a ${tier.name} package website for a ${d.kind.toLowerCase()}`;
      caption.innerHTML = `<b>${esc(d.name)}</b> · ${esc(d.kind)}, ${esc(d.place)}`;
      captionBox.hidden = false;
      open.hidden = false;
      open.href = d.href;
      next.hidden = list.length < 2;
      count.textContent = `(${state.index + 1} of ${list.length})`;
    } else {
      img.hidden = true;
      none.hidden = false;
      noneTitle.textContent = `No ${tier.name} sample for a ${t.noun} yet.`;
      noneLink.href = `/demo?type=${state.type}&tier=${state.tier}`;
      captionBox.hidden = true;
      open.hidden = true;
      next.hidden = true;
    }
    all.href = `/work?tier=${state.tier}&type=${state.type}`;
    updateButtons();
  }

  img.addEventListener('load', () => img.classList.remove('is-loading'));

  function choose(kind: 'type' | 'tier', value: string) {
    state[kind] = value;
    state.index = 0;
    touched = true;
    if (kind === 'type') store?.setItem(TYPE_KEY, value);
    store?.setItem(TIER_KEY, state.tier);
    render();
    track('hero-switcher', { type: state.type, tier: state.tier, found: matches().length });
  }

  const asButton = (el: HTMLElement, fn: () => void) => {
    el.setAttribute('role', 'button');
    el.addEventListener('click', (e) => {
      e.preventDefault();
      fn();
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === ' ') {
        e.preventDefault();
        fn();
      }
    });
  };
  typeChips.forEach((c) => asButton(c, () => choose('type', c.dataset.swType!)));
  tierChips.forEach((c) => asButton(c, () => choose('tier', c.dataset.swTier!)));

  next.addEventListener('click', () => {
    state.index = (state.index + 1) % Math.max(1, matches().length);
    render();
  });

  // Six chips show; the rest open with "More".
  if (more) {
    root.dataset.collapsed = '';
    more.hidden = false;
    more.addEventListener('click', () => {
      const opening = root.hasAttribute('data-collapsed');
      root.toggleAttribute('data-collapsed', !opening);
      more.setAttribute('aria-expanded', String(opening));
      more.hidden = opening;
    });
  }

  render();
});
