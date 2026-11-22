/* Isometric canvas art: the footer wordmark. The geometry comes from the
   live Framer component's own five-row voxel alphabet, laid out for
   "clockout": 69 cubes across 38 columns. Each entry is { x: column,
   y: height } in two-unit cube rows; a cube's depth is -x, which keeps the
   word upright in the 30° projection. No font rasterisation or asset. */

const COS30 = Math.cos(Math.PI / 6);

type Block = { x: number; y: number };

// c l o c k o u t, top row first. The reference component generates these
// from its glyphs; this explicit map is the same 69-block result.
const BLOCKS: Block[] = [
  { x: 1, y: 8 },
  { x: 2, y: 8 },
  { x: 0, y: 6 },
  { x: 0, y: 4 },
  { x: 0, y: 2 },
  { x: 1, y: 0 },
  { x: 2, y: 0 },
  { x: 5, y: 8 },
  { x: 6, y: 8 },
  { x: 6, y: 6 },
  { x: 6, y: 4 },
  { x: 6, y: 2 },
  { x: 6, y: 0 },
  { x: 7, y: 0 },
  { x: 10, y: 8 },
  { x: 11, y: 8 },
  { x: 9, y: 6 },
  { x: 12, y: 6 },
  { x: 9, y: 4 },
  { x: 12, y: 4 },
  { x: 9, y: 2 },
  { x: 12, y: 2 },
  { x: 10, y: 0 },
  { x: 11, y: 0 },
  { x: 15, y: 8 },
  { x: 16, y: 8 },
  { x: 14, y: 6 },
  { x: 14, y: 4 },
  { x: 14, y: 2 },
  { x: 15, y: 0 },
  { x: 16, y: 0 },
  { x: 19, y: 8 },
  { x: 22, y: 8 },
  { x: 19, y: 6 },
  { x: 21, y: 6 },
  { x: 19, y: 4 },
  { x: 20, y: 4 },
  { x: 19, y: 2 },
  { x: 21, y: 2 },
  { x: 19, y: 0 },
  { x: 22, y: 0 },
  { x: 25, y: 8 },
  { x: 26, y: 8 },
  { x: 24, y: 6 },
  { x: 27, y: 6 },
  { x: 24, y: 4 },
  { x: 27, y: 4 },
  { x: 24, y: 2 },
  { x: 27, y: 2 },
  { x: 25, y: 0 },
  { x: 26, y: 0 },
  { x: 29, y: 8 },
  { x: 32, y: 8 },
  { x: 29, y: 6 },
  { x: 32, y: 6 },
  { x: 29, y: 4 },
  { x: 32, y: 4 },
  { x: 29, y: 2 },
  { x: 32, y: 2 },
  { x: 30, y: 0 },
  { x: 31, y: 0 },
  { x: 35, y: 8 },
  { x: 34, y: 6 },
  { x: 35, y: 6 },
  { x: 36, y: 6 },
  { x: 35, y: 4 },
  { x: 35, y: 2 },
  { x: 35, y: 0 },
  { x: 36, y: 0 },
];

// The reference's fit uses the full 38-column advance minus the trailing
// cell, then centres that span in the canvas and sits it just above the edge.
const COLUMNS = 37;
const CUBE = 2;
const MAX_LIFT = 0.22 * CUBE;

const COLORS = {
  faceTop: '#FFFFFF',
  faceLeft: '#F0F0EE',
  faceRight: '#DFDFDB',
  ink: '#0B0B0D',
  accentTop: '#5767FF',
  accent: '#2337FF',
  accentSide: '#1322C4',
};

export function mountWordmark(canvas: HTMLCanvasElement) {
  type Tile = Block & { lift: number; target: number };

  const tiles: Tile[] = BLOCKS.map((block) => ({ ...block, lift: 0, target: 0 }));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let ctx: CanvasRenderingContext2D | null = null;
  let width = 0;
  let height = 0;
  let scale = 1;
  let left = 0;
  let baseline = 0;
  let pointer: [number, number] | null = null;
  let raf = 0;
  let lastFrame = 0;

  function project(x: number, y: number, z: number): [number, number] {
    return [
      left + (x - y) * scale * COS30,
      baseline + (x + y) * scale * 0.5 - z * scale,
    ];
  }

  function face(points: [number, number][], fill: string) {
    if (!ctx) return;
    ctx.beginPath();
    points.forEach(([px, py], i) => (i ? ctx!.lineTo(px, py) : ctx!.moveTo(px, py)));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.stroke();
  }

  function draw() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = COLORS.ink;
    ctx.lineJoin = 'round';

    // The reference draws bottom rows first; lifting a cube can move it past
    // its neighbour, so sort on the final height each frame.
    const ordered = [...tiles].sort((a, b) => a.y + a.lift - (b.y + b.lift));

    for (const tile of ordered) {
      const h = tile.y + tile.lift;
      const x = tile.x;
      const y = -x;
      const hovered = !reduced.matches && tile.lift > MAX_LIFT * 0.35;

      // The cube is two height units tall, so its top face is at h + 2.
      const top: [number, number][] = [
        project(x, y, h + 2),
        project(x + 1, y, h + 2),
        project(x + 1, y + 1, h + 2),
        project(x, y + 1, h + 2),
      ];
      const leftFace: [number, number][] = [
        project(x, y + 1, h + 2),
        project(x + 1, y + 1, h + 2),
        project(x + 1, y + 1, h),
        project(x, y + 1, h),
      ];
      const rightFace: [number, number][] = [
        project(x + 1, y, h + 2),
        project(x + 1, y + 1, h + 2),
        project(x + 1, y + 1, h),
        project(x + 1, y, h),
      ];

      face(leftFace, hovered ? COLORS.accent : COLORS.faceLeft);
      face(rightFace, hovered ? COLORS.accentSide : COLORS.faceRight);
      face(top, hovered ? COLORS.accentTop : COLORS.faceTop);
    }
  }

  function setTargets() {
    for (const tile of tiles) {
      if (!pointer || reduced.matches) {
        tile.target = 0;
        continue;
      }

      // Inverse-project the pointer onto the word plane. One horizontal cell
      // is one column; one vertical cell is one two-unit cube row.
      const pointerColumn = (pointer[0] - left) / (2 * scale * COS30);
      const pointerHeight = (baseline - pointer[1]) / scale;
      const dx = pointerColumn - (tile.x + 0.5);
      const dy = (pointerHeight - (tile.y + 1)) / CUBE;
      const distance = Math.hypot(dx, dy);
      const falloff = Math.max(0, 1 - distance / 1.6);

      tile.target = falloff * MAX_LIFT;
    }
  }

  function animate(now: number) {
    raf = 0;
    if (!ctx) return;
    if (!lastFrame) lastFrame = now;
    const elapsed = Math.min(64, now - lastFrame) / 1000;
    lastFrame = now;
    let moving = false;

    for (const tile of tiles) {
      if (reduced.matches) {
        tile.lift = 0;
        tile.target = 0;
        continue;
      }
      const diff = tile.target - tile.lift;
      if (Math.abs(diff) > 0.002) {
        tile.lift += diff * Math.min(1, elapsed * 12);
        moving = true;
      } else {
        tile.lift = tile.target;
      }
    }

    draw();
    if (moving) raf = requestAnimationFrame(animate);
  }

  function start() {
    if (raf) return;
    if (reduced.matches) {
      for (const tile of tiles) {
        tile.lift = 0;
        tile.target = 0;
      }
      draw();
      return;
    }
    lastFrame = 0;
    raf = requestAnimationFrame(animate);
  }

  function fit() {
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    if (!nextWidth || !nextHeight) return;

    width = nextWidth;
    height = nextHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));

    ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    scale = Math.min(
      width / (COLUMNS * 2 * COS30 + 0.1),
      height / 12.6,
    );
    left = (width - COLUMNS * 2 * scale * COS30) / 2 + scale * COS30;
    baseline = height - 1.25 * scale;
  }

  function onPointerMove(event: PointerEvent) {
    if (reduced.matches) return;
    const rect = canvas.getBoundingClientRect();
    pointer = [event.clientX - rect.left, event.clientY - rect.top];
    setTargets();
    start();
  }

  function onPointerLeave() {
    pointer = null;
    setTargets();
    start();
  }

  function onMotionChange() {
    if (reduced.matches) {
      cancelAnimationFrame(raf);
      raf = 0;
      for (const tile of tiles) {
        tile.lift = 0;
        tile.target = 0;
      }
      draw();
      return;
    }
    setTargets();
    start();
  }

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  reduced.addEventListener?.('change', onMotionChange);

  const observer = new ResizeObserver(() => {
    fit();
    setTargets();
    draw();
  });
  observer.observe(canvas);

  fit();
  setTargets();
  draw();
}
