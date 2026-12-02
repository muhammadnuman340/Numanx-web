// Interactive preview switcher for the home-page hero phone mockup.
// Progressive enhancement: default state is rendered in static HTML.

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function init(root: HTMLElement) {
  const screen = root.querySelector<HTMLElement>('.phone__screen');
  const logoEl = root.querySelector<HTMLElement>('.ps__logo');
  const nameEl = root.querySelector<HTMLElement>('.ps__name');
  const titleEl = root.querySelector<HTMLElement>('.ps__title');
  const tagEl = root.querySelector<HTMLElement>('.ps__tag');
  const btnEl = root.querySelector<HTMLElement>('.ps__btn');
  const listEl = root.querySelector<HTMLUListElement>('.ps__list');
  const linkEl = root.querySelector<HTMLAnchorElement>('[data-phone-link]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-phone-tab]'));
  if (!screen || !tabs.length) return;

  const apply = (tab: HTMLButtonElement) => {
    const label = tab.dataset.label || '';
    const tagline = tab.dataset.tagline || '';
    const cta = tab.dataset.cta || '';
    const sections = (tab.dataset.sections || '').split('|').filter(Boolean);
    const slug = tab.dataset.slug || '';
    const noun = tab.dataset.noun || 'business';

    if (logoEl) logoEl.textContent = label.split(' ').map((w) => w[0]).join('').slice(0, 2);
    if (nameEl) nameEl.textContent = label;
    if (titleEl) titleEl.textContent = label;
    if (tagEl) tagEl.textContent = tagline;
    if (btnEl) btnEl.textContent = cta;
    if (listEl) {
      listEl.replaceChildren(
        ...sections.map((s) => {
          const li = document.createElement('li');
          const t = document.createElement('span');
          t.textContent = s;
          const c = document.createElement('span');
          c.className = 'ps__chev';
          c.textContent = '›';
          li.append(t, c);
          return li;
        }),
      );
    }
    if (linkEl && slug) {
      linkEl.href = `/${slug}`;
      linkEl.textContent = `See ${noun} websites →`;
    }
  };

  let timer: number | undefined;
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.getAttribute('aria-selected') === 'true') return;
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));

      if (reduced()) {
        apply(tab);
        return;
      }
      window.clearTimeout(timer);
      screen.classList.add('is-swapping');
      timer = window.setTimeout(() => {
        apply(tab);
        screen.classList.remove('is-swapping');
      }, 130);
    });
  });
}

document.querySelectorAll<HTMLElement>('[data-hero-phone]').forEach(init);
