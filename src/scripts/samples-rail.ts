// Showcase swipe row on phones: keeps the "1 / 5" counter and its bars in step with the card
// that sits at the snap edge. The row itself is CSS scroll-snap and scrolls without this script;
// the counter stays hidden until this runs, so it is never wrong.

const rail = document.querySelector<HTMLElement>('[data-rail]');
const meta = document.querySelector<HTMLElement>('[data-rail-meta]');

if (rail && meta) {
  const items = [...rail.children] as HTMLElement[];
  const current = meta.querySelector<HTMLElement>('[data-rail-current]')!;
  const bars = [...meta.querySelectorAll<HTMLElement>('.live-rail__bars i')];
  let shown = 0;
  let raf = 0;

  const update = () => {
    raf = 0;
    const start = rail.getBoundingClientRect().left + (parseFloat(getComputedStyle(rail).scrollPaddingInlineStart) || 0);
    let index = 0;
    let best = Infinity;
    items.forEach((el, i) => {
      const d = Math.abs(el.getBoundingClientRect().left - start);
      if (d < best) { best = d; index = i; }
    });
    // The last card cannot reach the snap edge: at the end of the row, it is the current one.
    if (rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2) index = items.length - 1;
    if (index === shown) return;
    shown = index;
    current.textContent = String(index + 1);
    bars.forEach((b, i) => b.classList.toggle('is-on', i === index));
  };

  rail.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });

  // Keyboard: the browser scrolls a focused link only just into view and scroll-snap then pulls the
  // row back to the old card, leaving the link off screen. Bring the whole card to the snap edge instead.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  rail.addEventListener('focusin', (e) => {
    if (rail.scrollWidth <= rail.clientWidth) return; // tablet and desktop: not a swipe row
    const card = (e.target as HTMLElement).closest('li');
    if (!card) return;
    const pad = parseFloat(getComputedStyle(rail).scrollPaddingInlineStart) || 0;
    const left = rail.scrollLeft + card.getBoundingClientRect().left - rail.getBoundingClientRect().left - pad;
    rail.scrollTo({ left, behavior: reduce.matches ? 'auto' : 'smooth' });
  });
  meta.hidden = false;
  update();
}
