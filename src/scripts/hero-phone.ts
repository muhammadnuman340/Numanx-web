// Click-to-run live demo phone in the home hero.
// Initial load is a 0-KB static facade (zero Lighthouse impact).
// On click, mounts a scaled 375px <iframe> of ANGARA / ZAFRAAN / SAFA / Sukoon right inside the phone.

import { track } from './track';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function init(root: HTMLElement) {
  const screen = root.querySelector<HTMLElement>('[data-phone-screen]');
  const facade = root.querySelector<HTMLElement>('[data-phone-facade]');
  const stage = root.querySelector<HTMLElement>('[data-phone-stage]');
  const viewport = root.querySelector<HTMLElement>('[data-phone-viewport]');
  const runBtn = root.querySelector<HTMLButtonElement>('[data-run-demo]');
  const stopBtn = root.querySelector<HTMLButtonElement>('[data-stop-demo]');
  const fullLink = root.querySelector<HTMLAnchorElement>('[data-phone-full]');
  const wantLink = root.querySelector<HTMLAnchorElement>('[data-phone-want]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-demo-tab]'));

  if (!screen || !facade || !stage || !viewport || !tabs.length) return;

  const tabEl = facade.querySelector<HTMLElement>('[data-pl-tab]');
  const kickerEl = facade.querySelector<HTMLElement>('[data-pl-kicker]');
  const headlineEl = facade.querySelector<HTMLElement>('[data-pl-headline]');
  const taglineEl = facade.querySelector<HTMLElement>('[data-pl-tagline]');
  const listEl = facade.querySelector<HTMLUListElement>('[data-pl-list]');
  const liveNameEl = stage.querySelector<HTMLElement>('[data-pl-live-name]');

  let active = tabs[0];
  let iframe: HTMLIFrameElement | null = null;
  let running = false;

  const syncScale = () => {
    const w = viewport.clientWidth || 266;
    const h = viewport.clientHeight || 460;
    const scale = w / 375;
    viewport.style.setProperty('--phone-scale', scale.toFixed(4));
    viewport.style.setProperty('--iframe-h', `${Math.ceil(h / scale)}px`);
  };

  const applyTheme = (t: HTMLButtonElement) => {
    screen.style.setProperty('--p-bg', t.dataset.bg || '#0B0908');
    screen.style.setProperty('--p-fg', t.dataset.fg || '#F5EFE6');
    screen.style.setProperty('--p-accent', t.dataset.accent || '#D4A359');
    screen.style.setProperty('--p-muted', t.dataset.muted || '#A99C8E');
    screen.style.setProperty('--p-panel', t.dataset.panel || '#1A1513');
  };

  const applyFacade = (t: HTMLButtonElement) => {
    applyTheme(t);
    if (tabEl) tabEl.textContent = t.dataset.tab || '';
    if (kickerEl) kickerEl.textContent = t.dataset.kicker || '';
    if (headlineEl) headlineEl.textContent = t.dataset.headline || '';
    if (taglineEl) taglineEl.textContent = t.dataset.tagline || '';
    if (liveNameEl) liveNameEl.textContent = t.dataset.tab || '';
    if (runBtn) runBtn.dataset.track = `hero-run-${t.dataset.id}`;
    if (fullLink && t.dataset.href) fullLink.href = t.dataset.href;
    if (wantLink && t.dataset.slug) wantLink.href = `/demo?type=${t.dataset.slug}`;
    if (listEl) {
      const items = (t.dataset.highlights || '').split('|').filter(Boolean);
      listEl.replaceChildren(
        ...items.map((text) => {
          const li = document.createElement('li');
          const s = document.createElement('span');
          s.textContent = text;
          const c = document.createElement('span');
          c.className = 'pl__chev';
          c.textContent = '›';
          li.append(s, c);
          return li;
        }),
      );
    }
  };

  const mountLive = (t: HTMLButtonElement) => {
    const href = t.dataset.href;
    if (!href) return;
    running = true;
    facade.hidden = true;
    stage.hidden = false;
    if (liveNameEl) liveNameEl.textContent = t.dataset.tab || '';
    syncScale();
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.setAttribute('loading', 'eager');
      viewport.replaceChildren(iframe);
    }
    iframe.title = `Live interactive sample: ${t.dataset.name || t.dataset.tab}`;
    if (iframe.getAttribute('src') !== href) iframe.src = href;
    track('hero-demo-live', { demo: t.dataset.id });
  };

  const stopLive = () => {
    running = false;
    stage.hidden = true;
    facade.hidden = false;
    if (iframe) {
      iframe.remove();
      iframe = null;
    }
  };

  runBtn?.addEventListener('click', () => mountLive(active));
  stopBtn?.addEventListener('click', stopLive);
  window.addEventListener('resize', () => { if (running) syncScale(); }, { passive: true });

  let timer: number | undefined;
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab === active) {
        if (!running) mountLive(tab);
        return;
      }
      active = tab;
      tabs.forEach((b) => b.setAttribute('aria-selected', String(b === tab)));
      if (running) {
        applyFacade(tab);
        mountLive(tab);
        return;
      }
      if (reduced()) {
        applyFacade(tab);
        return;
      }
      window.clearTimeout(timer);
      facade.classList.add('is-swapping');
      timer = window.setTimeout(() => {
        applyFacade(tab);
        facade.classList.remove('is-swapping');
      }, 130);
    });
  });
}

document.querySelectorAll<HTMLElement>('[data-hero-phone]').forEach(init);
