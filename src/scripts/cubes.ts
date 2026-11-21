/* Isometric canvas art: the footer wordmark and the homepage monolith.
   Both are decorative, pause off-screen, and render a still frame when the
   visitor asks for reduced motion. */

const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;

type Cube = { x: number; y: number; z: number; tone: 0 | 1 | 2 | 3; lift: number };

function project(x: number, y: number, z: number, s: number) {
  return { px: (x - y) * COS30 * s, py: (x + y) * SIN30 * s - z * s };
}

function face(ctx: CanvasRenderingContext2D, pts: number[][], fill: string, stroke = '#0B0B0D') {
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawCube(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  z: number,
  s: number,
  lift: number,
  top: string,
  left = '#F0F0EE',
  right = '#DFDFDB'
) {
  const p = project(x, y, z, s);
  const o = project(x + 1, y, z, s);
  const q = project(x, y + 1, z, s);
  const t = project(x + 1, y + 1, z, s);
  const oy = project(x + 1, y, z - 1, s);
  const qy = project(x, y + 1, z - 1, s);
  const ty = project(x + 1, y + 1, z - 1, s);
  const dy = -lift;
  // top
  face(ctx, [[p.px, p.py + dy], [o.px, o.py + dy], [t.px, t.py + dy], [q.px, q.py + dy]], top);
  // left
  face(ctx, [[q.px, q.py + dy], [t.px, t.py + dy], [ty.px, ty.py + dy], [qy.px, qy.py + dy]], left);
  // right
  face(ctx, [[o.px, o.py + dy], [t.px, t.py + dy], [ty.px, ty.py + dy], [oy.px, oy.py + dy]], right);
}

function fit(canvas: HTMLCanvasElement) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(rect.width * dpr));
  canvas.height = Math.max(1, Math.round(rect.height * dpr));
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: rect.width, h: rect.height };
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- footer wordmark ---------------- */

export function mountWordmark(canvas: HTMLCanvasElement) {
  let cubes: Cube[] = [];
  let s = 10;
  let w = 0;
  let h = 0;
  let ctx: CanvasRenderingContext2D;
  let pointer = { x: -999, y: -999 };
  let still = reduced();

  function build() {
    const size = fit(canvas);
    ctx = size.ctx;
    w = size.w;
    h = size.h;
    if (!w || !h) return;

    const off = document.createElement('canvas');
    const sample = 2;
    off.width = Math.round(w / sample);
    off.height = Math.round(h / sample);
    const octx = off.getContext('2d')!;
    const fontSize = Math.min(off.height * 0.62, off.width / 5.6);
    octx.fillStyle = '#000';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.font = `700 ${fontSize}px "Inter Tight", system-ui, sans-serif`;
    octx.fillText('CLOCKOUT', off.width / 2, off.height / 2);
    const data = octx.getImageData(0, 0, off.width, off.height).data;

    const step = Math.max(4, Math.round(fontSize / 9));
    cubes = [];
    for (let gy = 0; gy < off.height; gy += step) {
      for (let gx = 0; gx < off.width; gx += step) {
        const alpha = data[(gy * off.width + gx) * 4 + 3];
        if (alpha < 120) continue;
        cubes.push({ x: gx / step, y: gy / step, z: 0, tone: 0, lift: 0 });
      }
    }

    const spanX = Math.max(...cubes.map((c) => c.x - c.y), 1) - Math.min(...cubes.map((c) => c.x - c.y), 0);
    const spanY = Math.max(...cubes.map((c) => c.x + c.y), 1);
    s = Math.min(w / (spanX * COS30 * 2 + 2), h / (spanY * SIN30 + 2));
    s = Math.max(3, s);
    const mid = project(0, 0, 0, s);
    const minX = Math.min(...cubes.map((c) => project(c.x, c.y, 0, s).px));
    const maxX = Math.max(...cubes.map((c) => project(c.x + 1, c.y + 1, 0, s).px));
    const minY = Math.min(...cubes.map((c) => project(c.x, c.y, 0, s).py));
    const maxY = Math.max(...cubes.map((c) => project(c.x + 1, c.y + 1, -1, s).py));
    canvas.dataset.offset = JSON.stringify([
      (w - (maxX - minX)) / 2 - minX,
      (h - (maxY - minY)) / 2 - minY,
      mid.px,
    ]);
  }

  function render(t: number) {
    if (!ctx) return;
    const [ox, oy] = JSON.parse(canvas.dataset.offset || '[0,0,0]');
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(ox, oy);
    for (const c of cubes) {
      const p = project(c.x, c.y, 0, s);
      const dx = p.px - pointer.x + w / 2;
      const dy = p.py - pointer.y + h / 2;
      const near = Math.max(0, 1 - Math.hypot(dx, dy) / (s * 9));
      const wave = still ? 0 : Math.sin(t / 700 + (c.x + c.y) * 0.28) * 1.5;
      const lift = still ? 0 : near * 7 + wave;
      const blue = near > 0.55;
      drawCube(ctx, c.x, c.y, 1, s, lift, blue ? '#5767FF' : '#FFFFFF', blue ? '#2337FF' : '#F0F0EE', blue ? '#1322C4' : '#DFDFDB');
    }
    ctx.restore();
  }

  let raf = 0;
  let visible = true;
  function loop(t: number) {
    render(t);
    if (!still && visible) raf = requestAnimationFrame(loop);
  }
  function start() {
    cancelAnimationFrame(raf);
    render(performance.now());
    if (!still) raf = requestAnimationFrame(loop);
  }

  build();
  start();

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  canvas.addEventListener('pointerleave', () => {
    pointer = { x: -999, y: -999 };
  });

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !still) start();
        else cancelAnimationFrame(raf);
      })
    : null;
  io?.observe(canvas);

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      build();
      start();
    }, 180);
  });
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', (e) => {
    still = e.matches;
    start();
  });
}

/* ---------------- homepage monolith ---------------- */

export function mountMonolith(canvas: HTMLCanvasElement) {
  let ctx: CanvasRenderingContext2D;
  let w = 0;
  let h = 0;
  let s = 26;
  let still = reduced();
  let pointer = { x: 0, y: 0 };
  let ox = 0;
  let oy = 0;

  const layers = [
    { z: 0, cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], tone: 'white' },
    { z: 1, cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [2, 2]], tone: 'white' },
    { z: 2, cells: [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1]], tone: 'blue' },
    { z: 3, cells: [[0, 0], [1, 0], [2, 0], [1, 1]], tone: 'white' },
    { z: 4, cells: [[0, 0], [1, 0], [2, 0]], tone: 'white' },
    { z: 5, cells: [[1, 0]], tone: 'blue' },
  ] as const;

  function build() {
    const size = fit(canvas);
    ctx = size.ctx;
    w = size.w;
    h = size.h;
    s = Math.max(12, Math.min(w, h) / 13);
    ox = w / 2 + s * 0.5;
    oy = h / 2 - s * 1.6;
  }

  function render(t: number) {
    if (!ctx || !w) return;
    ctx.clearRect(0, 0, w, h);
    const bob = still ? 0 : Math.sin(t / 2600) * 4;
    const tilt = still ? 0 : (pointer.x / Math.max(w, 1) - 0.5) * 6;
    ctx.save();
    ctx.translate(ox + tilt, oy + bob);
    for (const layer of layers) {
      for (const [x, y] of layer.cells) {
        const blue = layer.tone === 'blue';
        drawCube(
          ctx,
          x,
          y,
          layer.z * 1.0 + 0.999,
          s,
          0,
          blue ? '#5767FF' : '#FFFFFF',
          blue ? '#2337FF' : '#F0F0EE',
          blue ? '#1322C4' : '#DFDFDB'
        );
      }
    }
    ctx.restore();
  }

  let raf = 0;
  let visible = true;
  function loop(t: number) {
    render(t);
    if (!still && visible) raf = requestAnimationFrame(loop);
  }
  function start() {
    cancelAnimationFrame(raf);
    render(performance.now());
    if (!still) raf = requestAnimationFrame(loop);
  }

  build();
  start();

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
  });

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !still) start();
        else cancelAnimationFrame(raf);
      })
    : null;
  io?.observe(canvas);

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      build();
      start();
    }, 180);
  });
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', (e) => {
    still = e.matches;
    start();
  });
}
