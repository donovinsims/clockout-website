/* Isometric canvas art: the footer wordmark. It draws CLOCKOUT from the same
   cube geometry as the rest of the site, then stays still. */

const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;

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
  s: number,
  top = '#FFFFFF',
  left = '#F0F0EE',
  right = '#DFDFDB'
) {
  const p = project(x, y, 0, s);
  const o = project(x + 1, y, 0, s);
  const q = project(x, y + 1, 0, s);
  const t = project(x + 1, y + 1, 0, s);
  const oy = project(x + 1, y, -1, s);
  const qy = project(x, y + 1, -1, s);
  const ty = project(x + 1, y + 1, -1, s);
  face(ctx, [[p.px, p.py], [o.px, o.py], [t.px, t.py], [q.px, q.py]], top);
  face(ctx, [[q.px, q.py], [t.px, t.py], [ty.px, ty.py], [qy.px, qy.py]], left);
  face(ctx, [[o.px, o.py], [t.px, t.py], [ty.px, ty.py], [oy.px, oy.py]], right);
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

export function mountWordmark(canvas: HTMLCanvasElement) {
  type Tile = { x: number; y: number };
  let cubes: Tile[] = [];
  let s = 8;
  let w = 0;
  let h = 0;
  let ox = 0;
  let oy = 0;
  let scale = 1;
  let ctx: CanvasRenderingContext2D | undefined;

  function draw() {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    /* The projected lattice can be wider than the canvas at narrow widths;
       scale the finished word about its centre so no letter is cut off. */
    ctx.translate(w / 2, h / 2);
    ctx.scale(scale, scale);
    ctx.translate(-w / 2 + ox, -h / 2 + oy);
    for (const c of cubes) drawCube(ctx, c.x, c.y, s);
    ctx.restore();
  }

  function build() {
    const size = fit(canvas);
    ctx = size.ctx;
    w = size.w;
    h = size.h;
    if (!w || !h) return;

    const inset = Math.max(6, Math.min(18, w * 0.014));
    s = Math.max(4, w / 100);
    const word = 'CLOCKOUT';
    const target = w - inset * 2;

    const off = document.createElement('canvas');
    off.width = Math.max(1, Math.round(w));
    off.height = Math.max(1, Math.round(h));
    const octx = off.getContext('2d')!;
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillStyle = '#000';

    const fontFor = (fontSize: number) => {
      octx.font = `700 ${fontSize}px "Inter Tight", system-ui, sans-serif`;
      return octx.measureText(word).width;
    };
    const paint = (fontSize: number) => {
      octx.clearRect(0, 0, off.width, off.height);
      octx.font = `700 ${fontSize}px "Inter Tight", system-ui, sans-serif`;
      octx.fillText(word, w / 2, h / 2 - s * 0.5);
      return octx.getImageData(0, 0, off.width, off.height);
    };

    // Fit the whole word before rasterising it. A fixed 80px trial is wider
    // than a phone canvas, so measuring that clipped raster lost the C and T.
    const trial = 80;
    const trialWidth = fontFor(trial);
    // Scale up to the canvas as well as down: the 80px trial is too small for
    // the desktop footer, while the height cap keeps it inside a phone canvas.
    const maxFont = Math.min(400, (h - inset * 2) / 0.72);
    const fontSize = trialWidth ? Math.min(maxFont, (target / trialWidth) * trial) : maxFont;
    const image = paint(fontSize);

    // Sample the rasterised word on the isometric tile lattice: each lit tile
    // becomes a cube whose top face is a rhombus, so the word reads left to right.
    const reach = Math.ceil((w + h) / (COS30 * s)) + 2;
    const found: Tile[] = [];
    for (let x = -reach; x <= reach; x++) {
      for (let y = -reach; y <= reach; y++) {
        const px = w / 2 + (x - y) * COS30 * s;
        const py = h / 2 + (x + y) * SIN30 * s;
        if (px < 0 || py < 0 || px >= w || py >= h) continue;
        const alpha = image.data[(Math.round(py) * image.width + Math.round(px)) * 4 + 3];
        if (alpha >= 120) found.push({ x, y });
      }
    }

    if (!found.length) {
      cubes = [];
      return;
    }

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const c of found) {
      const px = (c.x - c.y) * COS30 * s;
      const py = (c.x + c.y) * SIN30 * s;
      minX = Math.min(minX, px - COS30 * s);
      maxX = Math.max(maxX, px + COS30 * s);
      minY = Math.min(minY, py - SIN30 * s);
      maxY = Math.max(maxY, py + SIN30 * s + s);
    }
    const wordWidth = maxX - minX;
    const wordHeight = maxY - minY;
    scale = Math.min(1, (w - inset * 2) / wordWidth, (h - inset * 2) / wordHeight);
    ox = (w - wordWidth) / 2 - minX;
    oy = (h - wordHeight) / 2 - minY;
    cubes = found.sort((a, b) => a.x + a.y - (b.x + b.y) || a.x - a.y - (b.x - b.y));
  }

  build();
  draw();

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      build();
      draw();
    });
  }

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      build();
      draw();
    }, 180);
  });
}
