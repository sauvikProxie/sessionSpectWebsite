// Lightweight scroll-motion toolkit (no dependencies).
// Every effect is skipped when the user prefers reduced motion.

const isBrowser = typeof window !== 'undefined';
export const reducedMotion = () => isBrowser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- shared rAF scroll loop ---------- */
const subscribers = new Set();
let ticking = false;
const run = () => {
  ticking = false;
  for (const fn of subscribers) fn();
};
const schedule = () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(run);
  }
};

/** Call `fn` on every scroll/resize frame. Returns an unsubscribe function. */
export function onScrollFrame(fn) {
  if (!isBrowser) return () => {};
  if (subscribers.size === 0) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }
  subscribers.add(fn);
  fn();
  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    }
  };
}

/* ---------- reveal on enter ---------- */
let io;
const watched = new Map(); // observed element -> element that receives .in
const getObserver = () =>
  (io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          watched.get(e.target)?.classList.add('in');
          watched.delete(e.target);
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  ));

/**
 * use:reveal={{ variant: 'up' | 'fade' | 'scale' | 'clip' | 'left' | 'words', delay: ms }}
 * Styling lives in app.css (.reveal-*).
 */
export function reveal(node, { variant = 'up', delay = 0 } = {}) {
  node.classList.add('reveal', `reveal-${variant}`);
  node.style.setProperty('--delay', `${delay}ms`);
  if (reducedMotion()) {
    node.classList.add('in');
    return;
  }
  // A fully clipped element never "intersects", so clip reveals watch their parent.
  const target = variant === 'clip' ? node.parentElement : node;
  watched.set(target, node);
  getObserver().observe(target);
  return {
    destroy() {
      watched.delete(target);
      io?.unobserve(target);
    }
  };
}

/* ---------- parallax ---------- */
const desktop = isBrowser ? window.matchMedia('(min-width: 1200px)') : null;

/**
 * use:parallax={{ speed: 0.1, scale: 1, desktopOnly: false }}
 * Translates the node relative to its parent's position in the viewport.
 * Positive speed moves slower than the page, negative moves faster.
 */
export function parallax(node, { speed = 0.1, scale = 1, desktopOnly = false } = {}) {
  if (reducedMotion()) return;
  const target = node.parentElement;
  const stop = onScrollFrame(() => {
    if (desktopOnly && !desktop.matches) {
      node.style.transform = '';
      return;
    }
    const r = target.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < -200 || r.top > vh + 200) return;
    const offset = r.top + r.height / 2 - vh / 2;
    node.style.transform = `translate3d(0, ${(offset * speed).toFixed(2)}px, 0) scale(${scale})`;
  });
  return { destroy: stop };
}

/**
 * use:progress={{ start: 0.85, end: 0.5 }}
 * Sets --p (0 → 1) on the node: 0 when its top reaches `start` of the viewport,
 * 1 when its bottom reaches `end` of the viewport.
 */
export function progress(node, { start = 0.85, end = 0.5 } = {}) {
  if (reducedMotion()) {
    node.style.setProperty('--p', '1');
    return;
  }
  const stop = onScrollFrame(() => {
    const r = node.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = (vh * start - r.top) / (vh * (start - end) + r.height);
    node.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
  });
  return { destroy: stop };
}

/** use:countUp={{ to: 100, suffix: '%', duration: 1600 }} */
export function countUp(node, { to, suffix = '', duration = 1600 } = {}) {
  const set = (v) => (node.textContent = `${Math.round(v)}${suffix}`);
  if (reducedMotion()) return set(to);
  set(0);
  const obs = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / duration);
        set(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    { threshold: 0.6 }
  );
  obs.observe(node);
  return { destroy: () => obs.disconnect() };
}
