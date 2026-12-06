// Premium motion layer. Patterns adapted from the numanx-design motion kit
// (motion.js / motion-ultra.js): magnetic CTA, image mask reveal, gentle 3D tilt.
// Everything is progressive: without JS or with reduced motion, content is
// fully visible and static. Mouse-only effects never run on touch screens.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---- Mask reveal: [data-mask] media opens from an inset frame when scrolled into view ----
const masks = document.querySelectorAll<HTMLElement>('[data-mask]');
if (masks.length) {
  if (reduce || !('IntersectionObserver' in window)) {
    masks.forEach((m) => m.classList.add('is-visible'));
  } else {
    document.documentElement.classList.add('nx-masks');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    );
    masks.forEach((m) => io.observe(m));
  }
}

if (!reduce && finePointer) {
  // ---- Magnetic: the hero CTA leans a few pixels toward the cursor ----
  document.querySelectorAll<HTMLElement>('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      el.style.translate = `${(dx * 8).toFixed(1)}px ${(dy * 6).toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => (el.style.translate = ''));
  });

  // ---- Tilt: showcase screenshots turn slightly toward the cursor (max 4deg) ----
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--rx', `${(-y * 4).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`);
        el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
    });
  });
}
