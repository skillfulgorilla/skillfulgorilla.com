// The page turn shared by the home hero and the About photo: clicking a folded corner peels
// the front away along a diagonal fold to reveal what's behind it.

type Pt = [number, number];

// Keep the part of a polygon on one side of the fold line x + y = d.
const clip = (poly: Pt[], d: number, keep: 'before' | 'after'): Pt[] => {
  const inside = ([x, y]: Pt) => (keep === 'before' ? x + y <= d : x + y >= d);
  const out: Pt[] = [];
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length];
    if (inside(a)) out.push(a);
    if (inside(a) !== inside(b)) {
      const t = (d - a[0] - a[1]) / (b[0] - a[0] + b[1] - a[1]);
      out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
    }
  });
  return out;
};

const toPath = (poly: Pt[]) =>
  poly.length ? `polygon(${poly.map(([x, y]) => `${x}px ${y}px`).join(',')})` : 'polygon(0 0)';

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Parts {
  root: HTMLElement;
  front: HTMLElement;
  wrap: HTMLElement;
  flap: HTMLElement;
  curl: HTMLElement;
}

export function pageTurn({ root, front, wrap, flap, curl }: Parts) {
  const reduce = reduceMotion();
  let frame = 0;

  // d is the fold line's position: W + H is untouched, 0 is fully turned.
  const draw = (d: number) => {
    const { width: w, height: h } = root.getBoundingClientRect();
    const rect: Pt[] = [[0, 0], [w, 0], [w, h], [0, h]];
    front.style.clipPath = toPath(clip(rect, d, 'before'));
    flap.style.clipPath = toPath(clip(rect, d, 'after'));
    // Reflect across x + y = d, so the turned part lies back over the page.
    wrap.style.transform = `matrix(0, -1, -1, 0, ${d}, ${d})`;
    // Back of the paper: a crease shadow at the fold, brighter across the middle,
    // darker towards the lifted edge. Stops sit along the 135deg axis, at (x + y) / √2.
    const f = d / Math.SQRT2;
    flap.style.background = `linear-gradient(135deg, #b9b09e ${f}px, #f6f1e6 ${f + 18}px, #fffdf8 ${f + 70}px, #e2dacb ${f + 260}px)`;
  };

  const turn = (from: number, to: number, done?: () => void) => {
    const start = performance.now();
    const duration = reduce ? 0 : 1400;
    wrap.classList.remove('hidden');
    cancelAnimationFrame(frame);
    const step = () => {
      const p = duration ? Math.min(Math.max((performance.now() - start) / duration, 0), 1) : 1;
      draw(from + (to - from) * ease(p));
      if (p < 1) frame = requestAnimationFrame(step);
      else done?.();
    };
    frame = requestAnimationFrame(step);
  };

  // Start and end at the static curl, so the hand-off is seamless.
  const curlLine = () => {
    const { width: w, height: h } = root.getBoundingClientRect();
    return w + h - curl.offsetWidth;
  };

  return {
    open(done?: () => void) {
      const d0 = curlLine();
      curl.hidden = true;
      turn(d0, -40, () => {
        wrap.classList.add('hidden');
        front.inert = true;
        done?.();
      });
    },
    close(done?: () => void) {
      front.inert = false;
      turn(-40, curlLine(), () => {
        wrap.classList.add('hidden');
        front.style.clipPath = '';
        curl.hidden = false;
        done?.();
      });
    },
  };
}

// Every few seconds the corner gives a quick double hop, so it invites a click. Three goes,
// then it settles. Stepped per frame (rather than a CSS animation) so it stays in sync with the page.
export function hopCorner(curl: HTMLElement, { every = 4000, times = 3 } = {}) {
  if (reduceMotion()) return;
  const corner = curl.firstElementChild as HTMLElement;
  const hop = (t: number) => 1 + 0.28 * Math.abs(Math.sin(t * Math.PI * 2)) * (t < 0.5 ? 1 : 0.5);
  let hops = 0;
  const timer = setInterval(() => {
    if (curl.hidden || curl.matches(':hover')) return;
    if (++hops >= times) clearInterval(timer);
    const start = performance.now();
    const step = () => {
      const t = Math.min((performance.now() - start) / 900, 1);
      corner.style.transform = t < 1 ? `scale(${hop(t)})` : '';
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, every);
}
