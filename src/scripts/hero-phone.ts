// Click-to-run live demo phone on / and business-type pages.
// Initial load shows a lightweight WebP preview facade (0-KB iframe overhead).
// On click, mounts a scaled 375px <iframe> of the selected demo right inside the phone.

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
  const tabBar = root.querySelector<HTMLElement>('.hero__tab-bar');
  const panel = root.querySelector<HTMLElement>('[data-hero-panel]');
  const status = root.querySelector<HTMLElement>('[data-phone-status]');

  if (!screen || !facade || !stage || !viewport) return;

  const syncBar = (tab: HTMLButtonElement | null) => {
    if (!tabBar || !tab) return;
    tabBar.style.setProperty('--tx', `${tab.offsetLeft}px`);
    tabBar.style.setProperty('--ty', `${tab.offsetTop + tab.offsetHeight + 3}px`);
    tabBar.style.setProperty('--tw', `${tab.offsetWidth}px`);
    tabBar.classList.add('is-ready');
  };

  const thumbEl = facade.querySelector<HTMLImageElement>('[data-pl-thumb]');
  const tabEl = facade.querySelector<HTMLElement>('[data-pl-tab]');
  const headlineEl = facade.querySelector<HTMLElement>('[data-pl-headline]');
  const taglineEl = facade.querySelector<HTMLElement>('[data-pl-tagline]');
  const liveNameEl = stage.querySelector<HTMLElement>('[data-pl-live-name]');

  let active = tabs[0] ?? null;
  let iframe: HTMLIFrameElement | null = null;
  let running = false;

  const currentMeta = () => ({
    id: active?.dataset.id || root.dataset.defaultId || 'angara',
    tab: active?.dataset.tab || root.dataset.defaultTab || 'ANGARA',
    name: active?.dataset.name || root.dataset.defaultName || 'Demo',
    href: active?.dataset.href || root.dataset.defaultHref || '',
    slug: active?.dataset.slug || root.dataset.defaultSlug || '',
    thumb: active?.dataset.thumb || '',
    headline: active?.dataset.headline || '',
    tagline: active?.dataset.tagline || '',
    bg: active?.dataset.bg || '#0B0908',
    fg: active?.dataset.fg || '',
  });

  const syncScale = () => {
    const w = viewport.clientWidth || 266;
    const h = viewport.clientHeight || 460;
    const scale = w / 375;
    viewport.style.setProperty('--phone-scale', scale.toFixed(4));
    viewport.style.setProperty('--iframe-h', `${Math.ceil(h / scale)}px`);
  };

  const applyFacade = () => {
    const m = currentMeta();
    screen.style.setProperty('--p-bg', m.bg);
    if (m.fg) screen.style.setProperty('--p-fg', m.fg);
    if (thumbEl && m.thumb) {
      thumbEl.srcset = `${m.thumb} 375w, ${m.thumb.replace(/\.webp$/, '@2x.webp')} 750w`;
      thumbEl.src = m.thumb;
      thumbEl.alt = `Preview of ${m.name}`;
    }
    if (tabEl) tabEl.textContent = m.tab;
    if (headlineEl && m.headline) headlineEl.textContent = m.headline;
    if (taglineEl && m.tagline) taglineEl.textContent = m.tagline;
    if (liveNameEl) liveNameEl.textContent = m.tab;
    if (runBtn) runBtn.dataset.track = `hero-run-${m.id}`;
    if (fullLink && m.href) fullLink.href = m.href;
    if (wantLink && m.slug) wantLink.href = `/demo?type=${m.slug}`;
  };

  const mountLive = () => {
    const m = currentMeta();
    if (!m.href) return;
    running = true;
    facade.hidden = true;
    stage.hidden = false;
    if (liveNameEl) liveNameEl.textContent = m.tab;
    syncScale();
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.setAttribute('loading', 'eager');
      viewport.replaceChildren(iframe);
    }
    iframe.title = `Live interactive sample: ${m.name}`;
    if (iframe.getAttribute('src') !== m.href) iframe.src = m.href;
    track('hero-demo-live', { demo: m.id });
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

  runBtn?.addEventListener('click', mountLive);
  stopBtn?.addEventListener('click', stopLive);
  window.addEventListener('resize', () => {
    if (running) syncScale();
    syncBar(active);
  }, { passive: true });

  syncBar(active);

  let timer: number | undefined;
  let mountTimer: number | undefined;
  const selectTab = (tab: HTMLButtonElement, fromKey = false) => {
    if (tab === active) {
      if (!running) mountLive();
      return;
    }
    active = tab;
    tabs.forEach((b) => {
      const on = b === tab;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    syncBar(tab);
    if (tab.id) panel?.setAttribute('aria-labelledby', tab.id);
    if (status) {
      const label = tab.textContent?.trim() || '';
      const brand = tab.dataset.tab || '';
      status.textContent = label && label !== brand ? `Showing ${brand}, a ${label.toLowerCase()} sample.` : `Showing ${brand}.`;
    }
    if (running) {
      applyFacade();
      window.clearTimeout(mountTimer);
      // Arrow keys can pass several tabs quickly; only load the sample the visitor stops on.
      if (fromKey) mountTimer = window.setTimeout(mountLive, 400);
      else mountLive();
      return;
    }
    if (reduced()) {
      applyFacade();
      return;
    }
    window.clearTimeout(timer);
    facade.classList.add('is-swapping');
    timer = window.setTimeout(() => {
      applyFacade();
      facade.classList.remove('is-swapping');
    }, 130);
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      if (nextIdx >= 0) {
        e.preventDefault();
        const target = tabs[nextIdx];
        selectTab(target, true);
        target.focus();
      }
    });
  });
}

document.querySelectorAll<HTMLElement>('[data-hero-phone]').forEach(init);
