// Hero embers: a few warm brass motes drifting up behind the phone.
// Adapted from the numanx-design motion kit (motion-ultra.js, canvas.particles kind=dust).
// Desktop only, never with reduced motion or Save-Data, starts after the page is idle,
// and stops drawing whenever the hero is off-screen or the tab is hidden.

const hero = document.querySelector<HTMLElement>('[data-hero]');
const wide = matchMedia('(min-width: 960px) and (prefers-reduced-motion: no-preference) and (hover: hover)');
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

function start(stage: HTMLElement) {
  const cv = document.createElement('canvas');
  cv.dataset.embers = '';
  cv.setAttribute('aria-hidden', 'true');
  stage.prepend(cv);
  const ctx = cv.getContext('2d');
  if (!ctx) return;

  // One pre-rendered glow sprite, reused for every mote (cheaper than a gradient per frame).
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 32;
  const sctx = sprite.getContext('2d')!;
  const g = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(246, 214, 150, 1)');
  g.addColorStop(0.35, 'rgba(212, 163, 89, 0.55)');
  g.addColorStop(1, 'rgba(212, 163, 89, 0)');
  sctx.fillStyle = g;
  sctx.fillRect(0, 0, 32, 32);

  type Mote = { x: number; y: number; r: number; vy: number; a: number; tw: number; al: number };
  let W = 0, H = 0, motes: Mote[] = [], raf = 0, onScreen = true;

  const make = (y?: number): Mote => ({
    x: W * 0.42 + Math.random() * W * 0.58,
    y: y ?? Math.random() * H,
    r: 2 + Math.random() * 4.5,
    vy: 0.12 + Math.random() * 0.32,
    a: Math.random() * Math.PI * 2,
    tw: 0.006 + Math.random() * 0.012,
    al: 0.18 + Math.random() * 0.5,
  });

  const size = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    motes = Array.from({ length: Math.round(Math.min(42, (W * H) / 26000)) }, () => make());
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.a += m.tw;
      m.y -= m.vy;
      m.x += Math.sin(m.a) * 0.18;
      if (m.y < -20) motes[i] = make(H + 20);
      // fade in near the bottom, out near the top, and twinkle
      const edge = Math.min(1, m.y / (H * 0.25), (H - m.y) / (H * 0.2));
      ctx.globalAlpha = Math.max(0, m.al * edge * (0.65 + 0.35 * Math.sin(m.a * 3)));
      const d = m.r * 2;
      ctx.drawImage(sprite, m.x - m.r, m.y - m.r, d, d);
    }
    raf = requestAnimationFrame(draw);
  };

  const sync = () => {
    cancelAnimationFrame(raf);
    if (onScreen && !document.hidden && wide.matches) raf = requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, W, H);
  };

  size();
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); }).observe(stage);
  document.addEventListener('visibilitychange', sync);
  wide.addEventListener('change', sync);
  cv.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 1600, easing: 'ease-out' });
  sync();
}

if (hero && wide.matches && !saveData && (navigator.hardwareConcurrency ?? 4) > 2) {
  const go = () => start(hero);
  if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 2500 });
  else setTimeout(go, 1200);
}
