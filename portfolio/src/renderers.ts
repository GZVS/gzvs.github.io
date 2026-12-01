import { DATA, type ProjectItem } from "./data";

export const TRACK_COLORS = [
  DATA.tokens.blue,
  DATA.tokens.pink,
  DATA.tokens.lavender,
  DATA.tokens.green
];

export const TRAIL_COLORS = [
  DATA.tokens.blue,
  DATA.tokens.pink,
  DATA.tokens.green,
  DATA.tokens.lavender,
  DATA.tokens.coral,
  DATA.tokens.mint
];

export function esc(str: string | number | undefined): string {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function normText(str: string): string {
  return String(str)
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function makeRng(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function cubicBezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  return function (t: number) {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let u = t;
    for (let i = 0; i < 12; i++) {
      u = (lo + hi) * 0.5;
      const mu = 1 - u;
      const x = 3 * mu * mu * u * x1 + 3 * mu * u * u * x2 + u * u * u;
      if (x < t) lo = u;
      else hi = u;
    }
    const mu = 1 - u;
    return 3 * mu * mu * u * y1 + 3 * mu * u * u * y2 + u * u * u;
  };
}

export const easeMorph = cubicBezier(0.7, 0, 0.3, 1);
export const easeAssemble = cubicBezier(0.2, 0, 0, 1);

export type FrameFn = (now: number) => void;

export const motion = (() => {
  const subs = new Set<FrameFn>();
  let rafId = 0;

  function tick(now: number) {
    rafId = 0;
    if (document.visibilityState === "hidden" || subs.size === 0) return;
    for (const fn of Array.from(subs)) {
      try {
        fn(now);
      } catch {
        subs.delete(fn);
      }
    }
    if (subs.size > 0) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function ensure() {
    if (!rafId && subs.size > 0 && document.visibilityState !== "hidden") {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else {
      ensure();
    }
  });

  return {
    add(fn: FrameFn) {
      subs.add(fn);
      ensure();
    },
    remove(fn: FrameFn) {
      subs.delete(fn);
      if (subs.size === 0 && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }
  };
})();

export function layoutGlyphLines(lines: string[], gapRows = 2, useBold = false) {
  const set = useBold ? DATA.glyphsBold : DATA.glyphs;
  let maxCols = 0;
  const cells: Array<{ x: number; y: number }> = [];
  let rowOffset = 0;
  for (let l = 0; l < lines.length; l++) {
    const str = lines[l].toUpperCase();
    let colOffset = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      const g = set[ch] || set[" "];
      const w = g[0].length;
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < w; c++) {
          if (g[r][c] === "#") {
            cells.push({ x: colOffset + c, y: rowOffset + r });
          }
        }
      }
      colOffset += w + (i < str.length - 1 ? 1 : 0);
    }
    if (colOffset > maxCols) maxCols = colOffset;
    rowOffset += 9 + (l < lines.length - 1 ? gapRows : 0);
  }
  return { cols: maxCols, rows: rowOffset, cells };
}

export function svgBitmapText(
  str: string | string[],
  cellH: number,
  fill: string,
  opts?: { perCell?: boolean; fluid?: boolean; className?: string; ariaHidden?: boolean; bold?: boolean }
): string {
  const o = opts || {};
  const layout = layoutGlyphLines(Array.isArray(str) ? str : [str], 2, Boolean(o.bold));
  const vbW = Math.max(1, layout.cols * 5);
  const vbH = Math.max(1, layout.rows * 4);
  const color = fill || "currentColor";
  let rects = "";
  if (o.perCell) {
    for (let i = 0; i < layout.cells.length; i++) {
      const cell = layout.cells[i];
      rects += `<rect x="${cell.x * 5}" y="${cell.y * 4}" width="5" height="4" data-gx="${cell.x}" data-gy="${cell.y}"/>`;
    }
  } else {
    const rowMap = new Map<number, number[]>();
    for (let i = 0; i < layout.cells.length; i++) {
      const cell = layout.cells[i];
      if (!rowMap.has(cell.y)) rowMap.set(cell.y, []);
      rowMap.get(cell.y)!.push(cell.x);
    }
    rowMap.forEach((xs, y) => {
      xs.sort((a, b) => a - b);
      let start = xs[0];
      let prev = xs[0];
      for (let k = 1; k <= xs.length; k++) {
        if (k < xs.length && xs[k] === prev + 1) {
          prev = xs[k];
        } else {
          const span = prev - start + 1;
          rects += `<rect x="${start * 5}" y="${y * 4}" width="${span * 5}" height="4.04"/>`;
          if (k < xs.length) {
            start = xs[k];
            prev = xs[k];
          }
        }
      }
    });
  }
  const wAttr = o.fluid
    ? `width="100%"`
    : `width="${layout.cols * cellH * 1.25}" height="${layout.rows * cellH}"`;
  const cls = o.className ? ` class="${esc(o.className)}"` : "";
  const aria = o.ariaHidden ? ` aria-hidden="true"` : "";
  return `<svg${cls} viewBox="0 0 ${vbW} ${vbH}" ${wAttr} shape-rendering="crispEdges" fill="${color}"${aria}>${rects}</svg>`;
}

export function svgPixelIcon(name: string, size = 15): string {
  const grids: Record<string, string[]> = {
    plus: ["..#..", "..#..", "#####", "..#..", "..#.."],
    minus: [".....", ".....", "#####", ".....", "....."],
    check: ["....#", "...#.", "#.#..", ".#...", "....."],
    "arrow-right": ["..#..", "...#.", "#####", "...#.", "..#.."],
    "tri-up": ["..#..", ".###.", "#####", ".....", "....."],
    "tri-down": [".....", ".....", "#####", ".###.", "..#.."],
    copy: ["####.", "#..#.", "#.###", "###.#", "..###"]
  };
  const g = grids[name] || grids.plus;
  let rects = "";
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      if (g[y][x] === "#") {
        rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
      }
    }
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 5 5" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${rects}</svg>`;
}

// Weave math shared by Track Panels & Poster Wall
export function getWeaveFn(kind: "plus" | "cross" | "tartan" | "basket") {
  if (kind === "plus") {
    return (x: number, y: number, phase: number) => {
      const px = (x + phase) % 6;
      const py = (y + phase) % 6;
      const inA = (px === 1 && py <= 2) || (py === 1 && px <= 2);
      const inB = (px === 4 && py >= 3) || (py === 4 && px >= 3);
      return inA || inB ? 1 : 0;
    };
  }
  if (kind === "cross") {
    return (x: number, y: number, phase: number) => {
      const px = (x + phase) % 4;
      const py = (y + phase) % 4;
      return px === 1 || py === 1 ? 1 : 0;
    };
  }
  if (kind === "tartan") {
    return (x: number, y: number, phase: number) => {
      const px = (x + phase) % 4;
      const py = (y + phase) % 4;
      return (px < 2) !== (py < 2) || (px === 1 && py === 1) ? 1 : 0;
    };
  }
  return (x: number, y: number, phase: number) => {
    const px = (x + phase) % 4;
    const py = (y + phase) % 4;
    const block = (Math.floor((x + phase) / 4) + Math.floor((y + phase) / 4)) % 2 === 0;
    return block ? (py % 2 === 0 ? 1 : 0) : px % 2 === 0 ? 1 : 0;
  };
}

// Hero Particle Canvas
export function initHeroCanvas(
  canvas: HTMLCanvasElement,
  captionEl: HTMLElement,
  getMotionOn: () => boolean,
  registerCleanup: (fn: () => void) => void
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  interface Particle {
    sx: number;
    sy: number;
    tx: number;
    ty: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    delay: number;
    color: string;
    sparkle: boolean;
  }

  let cssW = 0;
  let cssH = 0;
  let dpr = 1;
  let isMobile = window.innerWidth < 768;
  let cycleIdx = 0;
  let particles: Particle[] = [];
  let morphStart = 0;
  let morphDuration = 1100;
  let isAssembling = true;
  let holdTimer = 0;
  let inView = true;
  let running = false;
  let pointerX = -9999;
  let pointerY = -9999;

  function getTargetLayout(idx: number) {
    const item = DATA.copy.heroCycle[idx];
    const lines = isMobile ? item.mobile : [item.desktop];
    const layout = layoutGlyphLines(lines, 2, true);
    const totalCols = isMobile ? 22 : Math.max(38, layout.cols + 2);
    const totalRows = isMobile ? 20 : 9;
    const padX = Math.max(0, Math.floor((totalCols - layout.cols) / 2));
    return {
      totalCols,
      totalRows,
      cells: layout.cells.map(c => ({ x: c.x + padX, y: c.y }))
    };
  }

  function sizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    isMobile = window.innerWidth < 768;
    cssW = rect.width;
    cssH = rect.height;
    if (cssW <= 0 || cssH <= 0) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function buildParticlesForTarget(idx: number, assembleFromRandom: boolean) {
    const t = getTargetLayout(idx);
    const rng = makeRng(hashStr("hero-" + idx + "-" + Date.now()));
    const newParticles: Particle[] = [];
    const targetCells = t.cells;
    const oldParticles = particles;

    if (assembleFromRandom || oldParticles.length === 0) {
      for (let i = 0; i < targetCells.length; i++) {
        const tc = targetCells[i];
        newParticles.push({
          sx: assembleFromRandom ? rng() * t.totalCols : tc.x,
          sy: assembleFromRandom ? rng() * t.totalRows : tc.y,
          tx: tc.x,
          ty: tc.y,
          x: tc.x,
          y: tc.y,
          vx: 0,
          vy: 0,
          delay: assembleFromRandom ? rng() * 380 : 0,
          color: DATA.tokens.ink,
          sparkle: false
        });
      }
      isAssembling = assembleFromRandom;
      morphDuration = 1100;
    } else {
      const count = Math.max(oldParticles.length, targetCells.length);
      for (let i = 0; i < count; i++) {
        const src = oldParticles[i % oldParticles.length];
        const dst = targetCells[i % targetCells.length];
        const isSparkle = rng() < 0.14;
        newParticles.push({
          sx: src.x,
          sy: src.y,
          tx: dst.x,
          ty: dst.y,
          x: src.x,
          y: src.y,
          vx: 0,
          vy: 0,
          delay: (dst.x / t.totalCols) * 280,
          color: isSparkle ? TRACK_COLORS[Math.floor(rng() * 4)] : DATA.tokens.ink,
          sparkle: isSparkle
        });
      }
      isAssembling = false;
      morphDuration = 850;
    }
    particles = newParticles;
    morphStart = performance.now();
    captionEl.textContent = DATA.copy.heroCycle[idx].caption;
  }

  function drawStatic() {
    sizeCanvas();
    if (cssW <= 0) return;
    const t = getTargetLayout(0);
    const cellW = cssW / t.totalCols;
    const cellH = Math.min(cssH / t.totalRows, cellW / 1.2);
    const oy = Math.max(0, (cssH - cellH * t.totalRows) / 2);
    ctx!.fillStyle = DATA.tokens.sodium;
    ctx!.fillRect(0, 0, cssW, cssH);
    ctx!.fillStyle = DATA.tokens.ink;
    for (let i = 0; i < t.cells.length; i++) {
      const c = t.cells[i];
      const x0 = Math.round(c.x * cellW * dpr) / dpr;
      const y0 = Math.round((oy + c.y * cellH) * dpr) / dpr;
      const x1 = Math.round((c.x + 1) * cellW * dpr) / dpr;
      const y1 = Math.round((oy + (c.y + 1) * cellH) * dpr) / dpr;
      ctx!.fillRect(x0, y0, x1 - x0, y1 - y0);
    }
    captionEl.textContent = DATA.copy.heroCycle[0].caption;
  }

  function step(now: number) {
    if (!getMotionOn()) {
      running = false;
      motion.remove(step);
      drawStatic();
      return;
    }
    if (cssW <= 0) sizeCanvas();
    if (cssW <= 0) return;

    const t = getTargetLayout(cycleIdx);
    const cellW = cssW / t.totalCols;
    const cellH = Math.min(cssH / t.totalRows, cellW / 1.2);
    const oy = Math.max(0, (cssH - cellH * t.totalRows) / 2);
    const elapsed = now - morphStart;
    const easeFn = isAssembling ? easeAssemble : easeMorph;
    const repelRadius = cellW * 3;
    const maxDisp = 1.5;

    ctx!.fillStyle = DATA.tokens.sodium;
    ctx!.fillRect(0, 0, cssW, cssH);

    const buckets = new Map<string, Particle[]>();
    buckets.set(DATA.tokens.ink, []);
    let allSettled = pointerX < -5000;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const localT = Math.min(1, Math.max(0, (elapsed - p.delay) / morphDuration));
      const e = easeFn(localT);
      const baseX = p.sx + (p.tx - p.sx) * e;
      const baseY = p.sy + (p.ty - p.sy) * e;

      let targetDx = 0;
      let targetDy = 0;
      if (pointerX > -5000) {
        const px = (baseX + 0.5) * cellW;
        const py = oy + (baseY + 0.5) * cellH;
        const dx = px - pointerX;
        const dy = py - pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.001 && dist < repelRadius) {
          const push = (1 - dist / repelRadius) * maxDisp;
          targetDx = (dx / dist) * push;
          targetDy = (dy / dist) * push;
        }
      }
      if (localT >= 1 && pointerX < -5000) {
        p.vx = 0;
        p.vy = 0;
        p.x = p.tx;
        p.y = p.ty;
      } else {
        allSettled = false;
        p.vx = (p.vx + (targetDx - (p.x - baseX)) * 0.12) * 0.8;
        p.vy = (p.vy + (targetDy - (p.y - baseY)) * 0.12) * 0.8;
        p.x = baseX + (p.x - baseX) + p.vx;
        p.y = baseY + (p.y - baseY) + p.vy;
      }

      const col = p.sparkle && elapsed < 400 ? p.color : DATA.tokens.ink;
      if (!buckets.has(col)) buckets.set(col, []);
      buckets.get(col)!.push(p);
    }

    if (allSettled && elapsed >= 400) {
      ctx!.fillStyle = DATA.tokens.ink;
      const rowMap = new Map<number, number[]>();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!rowMap.has(p.ty)) rowMap.set(p.ty, []);
        rowMap.get(p.ty)!.push(p.tx);
      }
      rowMap.forEach((xs, y) => {
        xs.sort((a, b) => a - b);
        let start = xs[0];
        let prev = xs[0];
        const y0 = Math.round((oy + y * cellH) * dpr) / dpr;
        const y1 = Math.round((oy + (y + 1) * cellH) * dpr) / dpr;
        for (let k = 1; k <= xs.length; k++) {
          if (k < xs.length && (xs[k] === prev + 1 || xs[k] === prev)) {
            prev = xs[k];
          } else {
            const x0 = Math.round(start * cellW * dpr) / dpr;
            const x1 = Math.round((prev + 1) * cellW * dpr) / dpr;
            ctx!.fillRect(x0, y0, x1 - x0, y1 - y0);
            if (k < xs.length) {
              start = xs[k];
              prev = xs[k];
            }
          }
        }
      });
    } else {
      buckets.forEach((list, col) => {
        ctx!.fillStyle = col;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const x0 = Math.round(p.x * cellW * dpr) / dpr;
          const y0 = Math.round((oy + p.y * cellH) * dpr) / dpr;
          const x1 = Math.round((p.x + 1) * cellW * dpr) / dpr;
          const y1 = Math.round((oy + (p.y + 1) * cellH) * dpr) / dpr;
          ctx!.fillRect(x0, y0, x1 - x0, y1 - y0);
        }
      });
    }
  }

  function scheduleNext() {
    window.clearTimeout(holdTimer);
    if (!getMotionOn() || !inView) return;
    holdTimer = window.setTimeout(() => {
      if (!getMotionOn() || !inView || document.hidden) return;
      cycleIdx = (cycleIdx + 1) % DATA.copy.heroCycle.length;
      buildParticlesForTarget(cycleIdx, false);
      scheduleNext();
    }, 3400 + morphDuration);
  }

  function startLoop() {
    if (!getMotionOn()) {
      drawStatic();
      return;
    }
    if (!running) {
      running = true;
      motion.add(step);
    }
    scheduleNext();
  }

  function stopLoop() {
    window.clearTimeout(holdTimer);
    if (running) {
      running = false;
      motion.remove(step);
    }
  }

  sizeCanvas();
  if (getMotionOn()) {
    buildParticlesForTarget(0, true);
    startLoop();
  } else {
    drawStatic();
  }

  canvas.addEventListener("click", () => {
    cycleIdx = (cycleIdx + 1) % DATA.copy.heroCycle.length;
    if (!getMotionOn()) {
      const t = getTargetLayout(cycleIdx);
      const cellW = cssW / t.totalCols;
      const cellH = Math.min(cssH / t.totalRows, cellW / 1.2);
      const oy = Math.max(0, (cssH - cellH * t.totalRows) / 2);
      ctx.fillStyle = DATA.tokens.sodium;
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.fillStyle = DATA.tokens.ink;
      for (const c of t.cells) {
        ctx.fillRect(c.x * cellW, oy + c.y * cellH, cellW, cellH);
      }
      captionEl.textContent = DATA.copy.heroCycle[cycleIdx].caption;
      return;
    }
    buildParticlesForTarget(cycleIdx, false);
    scheduleNext();
  });

  if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    canvas.addEventListener(
      "pointermove",
      e => {
        const r = canvas.getBoundingClientRect();
        pointerX = e.clientX - r.left;
        pointerY = e.clientY - r.top;
      },
      { passive: true }
    );
    canvas.addEventListener("pointerleave", () => {
      pointerX = -9999;
      pointerY = -9999;
    });
  }

  const io = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        inView = entry.intersectionRatio >= 0.1;
        if (inView && getMotionOn()) startLoop();
        else stopLoop();
      }
    },
    { threshold: [0, 0.1] }
  );
  io.observe(canvas);

  let rTimer = 0;
  const ro = new ResizeObserver(() => {
    window.clearTimeout(rTimer);
    rTimer = window.setTimeout(() => {
      const wasMob = isMobile;
      sizeCanvas();
      if (!getMotionOn()) drawStatic();
      else if (wasMob !== isMobile) buildParticlesForTarget(cycleIdx, false);
    }, 150);
  });
  ro.observe(canvas);

  const onMotionChange = () => {
    if (getMotionOn()) {
      cycleIdx = 0;
      buildParticlesForTarget(0, true);
      startLoop();
    } else {
      stopLoop();
      drawStatic();
    }
  };
  window.addEventListener("gzvs:motionchange", onMotionChange);

  registerCleanup(() => {
    stopLoop();
    io.disconnect();
    ro.disconnect();
    window.clearTimeout(rTimer);
    window.removeEventListener("gzvs:motionchange", onMotionChange);
  });
}

// Generate 32x32 pixel art emblem for projects without external icon (NeuroTalos, Edge Music Player)
function buildMonogramEmblemGrid(project: ProjectItem): string[] {
  const rows: string[] = [];
  const isEdge = project.id === "edge-music-player";

  for (let y = 0; y < 32; y++) {
    let row = "";
    for (let x = 0; x < 32; x++) {
      if (isEdge) {
        // Crisp geometric vinyl/play disc emblem
        const dx = x - 15.5;
        const dy = y - 15.5;
        const dist = Math.hypot(dx, dy);
        if (dist > 13.2) {
          row += "0";
        } else if (dist > 11.4) {
          row += "2";
        } else if (dist > 9.5) {
          row += "1";
        } else {
          // Play triangle inside
          const inTri =
            x >= 12 &&
            x <= 22 &&
            Math.abs(y - 15.5) <= (22 - x) * 0.62;
          if (inTri) row += "3";
          else if ((x + y) % 4 === 0 && dist > 6) row += "2";
          else row += "1";
        }
      } else {
        // NeuroTalos geometric shield + neural matrix + NT
        const border = x === 2 || x === 29 || y === 2 || y === 29;
        const inner = x >= 4 && x <= 27 && y >= 4 && y <= 27;
        if (!inner && !border) {
          row += "0";
        } else if (border) {
          row += "1";
        } else {
          // Checkered node frame + solid core
          const dx = Math.abs(x - 15.5);
          const dy = Math.abs(y - 15.5);
          if (dx > 9 && dy > 9) row += "2";
          else if (x === 15 || x === 16 || y === 15 || y === 16) row += "2";
          else row += "1";
        }
      }
    }
    rows.push(row);
  }

  if (!isEdge && project.monogram) {
    // Stamp bold 7x9 monogram centered in 32x32
    const layout = layoutGlyphLines([project.monogram], 1, true);
    const ox = Math.floor((32 - layout.cols) / 2);
    const oy = Math.floor((32 - layout.rows) / 2);
    const grid = rows.map(r => r.split(""));
    for (let r = oy - 2; r <= oy + layout.rows + 1; r++) {
      for (let c = ox - 2; c <= ox + layout.cols + 1; c++) {
        if (r >= 4 && r <= 27 && c >= 4 && c <= 27) grid[r][c] = "1";
      }
    }
    for (const cell of layout.cells) {
      const gx = ox + cell.x;
      const gy = oy + cell.y;
      if (gy >= 0 && gy < 32 && gx >= 0 && gx < 32) {
        grid[gy][gx] = "3";
      }
    }
    return grid.map(r => r.join(""));
  }

  return rows;
}

export interface RasterCanvasController {
  setResolution: (res: number) => void; // 8, 16, 32, 64, 0 (original)
  setQuantized: (q: boolean) => void;
}

// Unified Photo / Icon / Monogram Interactive Raster Canvas
export function initRasterMediaCanvas(
  canvas: HTMLCanvasElement,
  opts: {
    id: string;
    imgSrc?: string;
    project?: ProjectItem;
    pal: [string, string, string, string];
    initialResolution: number; // 0 = original photo, 8/16/32/64 = pixel grid
    initialQuantized: boolean;
    getMotionOn: () => boolean;
    registerCleanup: (fn: () => void) => void;
    enableHoverSwap?: boolean;
  }
): RasterCanvasController {
  let resolution = opts.initialResolution;
  let quantized = opts.initialQuantized;
  let img: HTMLImageElement | null = null;
  let imgLoaded = false;
  let swapped = false;
  let waveDir = 0;
  let waveStart = 0;
  let animActive = false;
  let lastSize = 0;

  const fallbackGrid = opts.project ? buildMonogramEmblemGrid(opts.project) : null;
  const offscreen = document.createElement("canvas");
  const offCtx = offscreen.getContext("2d", { willReadFrequently: true });

  function sizeCanvas(): boolean {
    const rect = canvas.getBoundingClientRect();
    const cssSize = Math.round(rect.width);
    if (cssSize <= 0 || cssSize === lastSize) return cssSize > 0;
    lastSize = cssSize;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssSize * dpr);
    canvas.height = Math.round(cssSize * dpr);
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return true;
  }

  function drawFrame(now: number) {
    const ctx = canvas.getContext("2d");
    if (!ctx || lastSize <= 0) return;
    const size = lastSize;

    let waveElapsed = -1;
    let waveDone = true;
    if (waveDir !== 0) {
      waveElapsed = now - waveStart;
      if (waveElapsed < 320) waveDone = false;
      else {
        swapped = waveDir === 1;
        waveDir = 0;
      }
    }

    // Mode 1: Original photographic / crisp icon image (resolution === 0 and not quantized)
    if (imgLoaded && img && resolution === 0 && !quantized) {
      ctx.fillStyle = opts.pal[0];
      ctx.fillRect(0, 0, size, size);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, 0, 0, size, size);
      if (swapped) {
        ctx.save();
        ctx.globalCompositeOperation = "difference";
        ctx.fillStyle = "rgba(107, 181, 162, 0.16)";
        ctx.fillRect(0, 0, size, size);
        ctx.restore();
      }
      if (waveDone) {
        animActive = false;
        motion.remove(drawFrame);
      }
      return;
    }

    // Mode 2: Pixelated image (from real photo or icon)
    const gridN = resolution === 0 ? 64 : resolution;
    const cell = size / gridN;

    if (imgLoaded && img && offCtx) {
      offscreen.width = gridN;
      offscreen.height = gridN;
      offCtx.clearRect(0, 0, gridN, gridN);
      offCtx.fillStyle = opts.pal[0];
      offCtx.fillRect(0, 0, gridN, gridN);
      offCtx.drawImage(img, 0, 0, gridN, gridN);
      const data = offCtx.getImageData(0, 0, gridN, gridN).data;

      ctx.fillStyle = opts.pal[0];
      ctx.fillRect(0, 0, size, size);

      for (let y = 0; y < gridN; y++) {
        for (let x = 0; x < gridN; x++) {
          const i = (y * gridN + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];

          if (quantized) {
            let idx = 0;
            if (a < 40) {
              idx = 0;
            } else {
              const lum = 0.299 * r + 0.587 * g + 0.114 * b;
              if (lum < 68) idx = 2; // dark ink
              else if (lum < 142) idx = 1; // secondary accent
              else if (lum < 210) idx = 0; // primary background/mid
              else idx = 3; // highlight paper
            }
            let isSwapped = swapped;
            if (waveDir !== 0) {
              const threshold = ((x + y) / (gridN * 2)) * 320;
              isSwapped = waveDir === 1 ? waveElapsed >= threshold : waveElapsed < threshold;
            }
            if (isSwapped && (idx === 0 || idx === 1)) {
              idx = idx === 0 ? 1 : 0;
            }
            ctx.fillStyle = opts.pal[idx];
          } else {
            ctx.fillStyle = a < 20 ? opts.pal[0] : `rgb(${r},${g},${b})`;
          }
          ctx.fillRect(Math.floor(x * cell), Math.floor(y * cell), Math.ceil(cell), Math.ceil(cell));
        }
      }
    } else if (fallbackGrid) {
      // Mode 3: 32x32 procedural monogram emblem pooled to gridN
      const srcN = 32;
      const bSize = Math.max(1, Math.floor(srcN / Math.min(32, gridN)));
      const steps = Math.floor(srcN / bSize);
      const stepPx = size / steps;

      ctx.fillStyle = opts.pal[0];
      ctx.fillRect(0, 0, size, size);

      for (let by = 0; by < steps; by++) {
        for (let bx = 0; bx < steps; bx++) {
          const counts = [0, 0, 0, 0];
          for (let dy = 0; dy < bSize; dy++) {
            const row = fallbackGrid[by * bSize + dy];
            for (let dx = 0; dx < bSize; dx++) {
              counts[Number(row[bx * bSize + dx]) || 0]++;
            }
          }
          let idx = 0;
          let best = -1;
          for (let c = 0; c < 4; c++) {
            if (counts[c] > best) {
              best = counts[c];
              idx = c;
            }
          }
          let isSwapped = swapped;
          if (waveDir !== 0) {
            const threshold = ((bx + by) / (steps * 2)) * 320;
            isSwapped = waveDir === 1 ? waveElapsed >= threshold : waveElapsed < threshold;
          }
          if (isSwapped && (idx === 0 || idx === 1)) {
            idx = idx === 0 ? 1 : 0;
          }
          ctx.fillStyle = opts.pal[idx];
          ctx.fillRect(
            Math.floor(bx * stepPx),
            Math.floor(by * stepPx),
            Math.ceil(stepPx),
            Math.ceil(stepPx)
          );
        }
      }
    }

    if (waveDone) {
      animActive = false;
      motion.remove(drawFrame);
    }
  }

  function startAnim() {
    if (!animActive) {
      animActive = true;
      motion.add(drawFrame);
    }
  }

  function renderImmediate() {
    if (sizeCanvas()) drawFrame(performance.now());
  }

  if (opts.imgSrc) {
    img = new Image();
    img.referrerPolicy = "no-referrer";
    img.onload = () => {
      imgLoaded = true;
      renderImmediate();
    };
    img.onerror = () => {
      imgLoaded = false;
      renderImmediate();
    };
    img.src = opts.imgSrc;
  }

  let rTimer = 0;
  const ro = new ResizeObserver(() => {
    window.clearTimeout(rTimer);
    rTimer = window.setTimeout(() => {
      const prev = lastSize;
      sizeCanvas();
      if (lastSize !== prev) drawFrame(performance.now());
    }, 120);
  });
  ro.observe(canvas);

  if (opts.enableHoverSwap !== false && window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    const hoverTarget = canvas.closest("a") || canvas;
    const triggerSwap = (toSwapped: boolean) => {
      if (!opts.getMotionOn()) {
        swapped = toSwapped;
        waveDir = 0;
        drawFrame(performance.now());
        return;
      }
      waveDir = toSwapped ? 1 : -1;
      waveStart = performance.now();
      startAnim();
    };
    hoverTarget.addEventListener("mouseenter", () => triggerSwap(true));
    hoverTarget.addEventListener("mouseleave", () => triggerSwap(false));
    hoverTarget.addEventListener("focusin", () => triggerSwap(true));
    hoverTarget.addEventListener("focusout", () => triggerSwap(false));
  }

  opts.registerCleanup(() => {
    ro.disconnect();
    window.clearTimeout(rTimer);
    motion.remove(drawFrame);
  });

  window.requestAnimationFrame(renderImmediate);

  return {
    setResolution(res: number) {
      resolution = res;
      drawFrame(performance.now());
    },
    setQuantized(q: boolean) {
      quantized = q;
      drawFrame(performance.now());
    }
  };
}

// L4 Animated Pixel-Weave Practice Pillar Cards
export function initTrackPanels(
  grid: HTMLElement,
  getMotionOn: () => boolean,
  onSelectTrack: (route: string) => void,
  registerCleanup: (fn: () => void) => void
) {
  const counts: Record<string, string> = {
    erp: `${DATA.skills.filter(s => s.domain === "erp").length} technologies`,
    lang: `${DATA.skills.filter(s => s.domain === "lang").length} technologies`,
    ai: `${DATA.skills.filter(s => s.domain === "ai").length} tools & protocols`,
    apps: `${DATA.projects.length} software projects`
  };

  grid.innerHTML = DATA.tracks
    .map(t => {
      const aria = `${t.label}: ${counts[t.id]}. Open details.`;
      return `
        <div class="track-fig">
          <button type="button" class="track-panel-btn" data-track="${esc(t.id)}" style="--track-band:${t.band}" aria-label="${esc(aria)}">
            <svg class="track-panel-svg" viewBox="0 0 80 72" shape-rendering="crispEdges" aria-hidden="true"></svg>
            <div class="track-card-body">
              <div>
                <p class="track-card-title">${esc(t.label)}</p>
                <p class="t-small track-card-desc">${esc(t.desc)}</p>
              </div>
              <div class="track-card-foot">
                <span class="t-micro">${esc(counts[t.id])}</span>
                <svg class="track-card-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/>
                </svg>
              </div>
            </div>
          </button>
        </div>
      `;
    })
    .join("");

  const controllers: Array<() => void> = [];
  DATA.tracks.forEach(t => {
    const btn = grid.querySelector<HTMLButtonElement>(`.track-panel-btn[data-track="${t.id}"]`);
    if (!btn) return;
    const svg = btn.querySelector<SVGSVGElement>(".track-panel-svg")!;
    const weave = getWeaveFn(t.weaveType);
    const cell = 4;
    const cols = 20;
    const rows = 18;
    let busy = false;
    let animTimer = 0;

    function drawGrid(phase: number) {
      let out = `<rect x="0" y="0" width="${cols * cell}" height="${rows * cell}" fill="${t.colA}"/>`;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (weave(x, y, phase) === 1) {
            out += `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" fill="${t.colB}"/>`;
          }
        }
      }
      svg.innerHTML = out;
    }

    drawGrid(0);

    function play() {
      if (!getMotionOn() || busy) return;
      busy = true;
      let step = 0;
      animTimer = window.setInterval(() => {
        step++;
        drawGrid(step % 6);
        if (step >= 6) {
          window.clearInterval(animTimer);
          drawGrid(0);
          busy = false;
        }
      }, 90);
    }

    btn.addEventListener("mouseenter", play);
    btn.addEventListener("focus", play);
    btn.addEventListener("click", () => onSelectTrack(t.targetRoute));

    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            io.disconnect();
            play();
          }
        }
      },
      { threshold: 0.4 }
    );
    io.observe(btn);

    registerCleanup(() => {
      io.disconnect();
      window.clearInterval(animTimer);
    });
    controllers.push(play);
  });

  const idleTimer = window.setInterval(() => {
    if (!getMotionOn() || document.hidden) return;
    const fn = controllers[Math.floor(Math.random() * controllers.length)];
    if (fn) fn();
  }, 6000);
  registerCleanup(() => window.clearInterval(idleTimer));
}

// L7 Interactive 6-Module Pixel Weave Poster Wall (Ref C)
export function initPosterWall(
  wall: HTMLElement,
  getMotionOn: () => boolean,
  registerCleanup: (fn: () => void) => void
) {
  const CHIPS_LEFT = {
    tl: [
      { text: "GZVS · GEORGIOS ZACHARIDIS", indent: 0 },
      { text: "Senior Solutions Engineer", indent: 1 },
      { text: "Enterprise ERP, Cloud & AI", indent: 0 },
      { text: "Based in Greece", indent: 2 }
    ],
    mr: [
      { text: "DAILY ENTERPRISE STACK", indent: 1 },
      { text: "Dynamics 365 F&O · X++ · OData", indent: 0 },
      { text: "Azure · Synapse · C# · .NET · SQL", indent: 2 },
      { text: "PowerPlatform · Logic Apps", indent: 1 }
    ],
    bl: [
      { text: "MOTTO · VIRTUTEM SEQUERE", indent: 1 },
      { text: "MSc MIS · University of Macedonia", indent: 0 },
      { text: "BS IT · TEI Kavalas", indent: 2 },
      { text: "Microsoft Certified Azure & D365", indent: 1 }
    ]
  };

  const CHIPS_RIGHT = {
    tl: [
      { text: "AI AGENTS & TOOLING", indent: 0 },
      { text: "MCP (Model Context Protocol)", indent: 1 },
      { text: "Copilot & Copilot Agents", indent: 0 },
      { text: "Claude Code · Codex · Antigravity", indent: 2 },
      { text: "Visual Studio · VS Code · Git", indent: 1 }
    ],
    mr: [
      { text: "SHIPPED & ACTIVE SOFTWARE", indent: 1 },
      { text: "NeuroTalos · GitLoom (macOS)", indent: 0 },
      { text: "Spartan Shield · Crimson Pulse", indent: 2 },
      { text: "Edge Music Player (Windows C#)", indent: 1 }
    ],
    bl: [
      { text: "BEYOND ENTERPRISE", indent: 1 },
      { text: "macOS, Windows, iOS & Security", indent: 0 },
      { text: "Songwriting & AI Composition", indent: 2 },
      { text: "Georgie ZaXX on Spotify", indent: 1 }
    ]
  };

  const chipsHTML = (data: typeof CHIPS_LEFT) => `
    <div class="poster-chips-layer" aria-hidden="true">
      <div class="chip-group chip-group-tl">
        ${data.tl.map(c => `<span class="poster-chip-line t-small chip-indent-${c.indent}">${esc(c.text)}</span>`).join("")}
      </div>
      <div class="chip-group chip-group-mr">
        ${data.mr.map(c => `<span class="poster-chip-line t-small chip-rindent-${c.indent}">${esc(c.text)}</span>`).join("")}
      </div>
      <div class="chip-group chip-group-bl">
        ${data.bl.map(c => `<span class="poster-chip-line t-small chip-indent-${c.indent}">${esc(c.text)}</span>`).join("")}
      </div>
    </div>
  `;

  wall.innerHTML = `
    <div class="poster-stack poster-stack-left" id="poster-left">
      <button type="button" class="poster-mod" id="mod-m1" aria-label="Cycle palette: Plus weave"></button>
      <button type="button" class="poster-mod" id="mod-m3" aria-label="Cycle palette: Basket weave"></button>
      <button type="button" class="poster-mod" id="mod-m4" aria-label="Cycle palette: Tartan weave"></button>
      ${chipsHTML(CHIPS_LEFT)}
    </div>
    <div class="poster-stack poster-stack-right" id="poster-right">
      <button type="button" class="poster-mod" id="mod-m6" aria-label="Cycle palette: Tartan weave top"></button>
      <button type="button" class="poster-mod" id="mod-m2" aria-label="Cycle palette: Cross weave"></button>
      <button type="button" class="poster-mod" id="mod-m5" aria-label="Cycle palette: Basket weave side"></button>
      ${chipsHTML(CHIPS_RIGHT)}
    </div>
  `;

  const syncU = () => {
    const left = document.getElementById("poster-left");
    if (left) {
      const w = left.getBoundingClientRect().width;
      wall.style.setProperty("--poster-u", `${Math.round(w / 8)}px`);
    }
  };
  syncU();
  window.addEventListener("resize", syncU, { passive: true });
  registerCleanup(() => window.removeEventListener("resize", syncU));

  const PALETTES: Array<[string, string]> = [
    ["#F5F0E7", "#FF5A36"],
    ["#2370E8", "#18B47E"],
    ["#F5B700", "#FF5A36"],
    ["#F5F0E7", "#2370E8"],
    ["#18B47E", "#F5B700"],
    ["#A98BF7", "#FF5A36"]
  ];

  const MODULES = [
    { id: "mod-m1", cols: 20, rows: 25, paletteIdx: 0, weave: getWeaveFn("plus"), solidMask: (_x: number, y: number) => (y < 7 ? 0 : -1) },
    { id: "mod-m2", cols: 20, rows: 25, paletteIdx: 1, weave: getWeaveFn("cross"), solidMask: (x: number, _y: number) => (x >= 13 ? 1 : -1) },
    { id: "mod-m3", cols: 20, rows: 20, paletteIdx: 2, weave: getWeaveFn("basket"), solidMask: (_x: number, y: number) => (y >= 13 ? 0 : -1) },
    { id: "mod-m4", cols: 20, rows: 20, paletteIdx: 3, weave: getWeaveFn("tartan"), solidMask: (_x: number, y: number) => (y >= 16 ? 1 : -1) },
    { id: "mod-m5", cols: 20, rows: 20, paletteIdx: 4, weave: getWeaveFn("basket"), solidMask: (x: number, _y: number) => (x < 4 ? 0 : -1) },
    { id: "mod-m6", cols: 20, rows: 20, paletteIdx: 5, weave: getWeaveFn("tartan"), solidMask: (_x: number, y: number) => (y < 4 ? 0 : -1) }
  ];

  MODULES.forEach(mod => {
    const btn = document.getElementById(mod.id);
    if (!btn) return;
    const cell = 4;
    const w = mod.cols * cell;
    const h = mod.rows * cell;
    let palIdx = mod.paletteIdx;
    let phase = 0;
    let timer = 0;

    const draw = () => {
      const [colA, colB] = PALETTES[palIdx];
      let rects = `<rect x="0" y="0" width="${w}" height="${h}" fill="${colA}"/>`;
      for (let y = 0; y < mod.rows; y++) {
        for (let x = 0; x < mod.cols; x++) {
          const mask = mod.solidMask(x, y);
          const tone = mask !== -1 ? mask : mod.weave(x, y, phase);
          if (tone === 1) {
            rects += `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" fill="${colB}"/>`;
          }
        }
      }
      btn.innerHTML = `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
    };

    draw();

    btn.addEventListener("click", () => {
      palIdx = (palIdx + 1) % PALETTES.length;
      if (!getMotionOn()) {
        phase = (phase + 1) % 6;
        draw();
        return;
      }
      window.clearInterval(timer);
      let steps = 0;
      draw();
      timer = window.setInterval(() => {
        phase = (phase + 1) % 6;
        draw();
        steps++;
        if (steps >= 4) window.clearInterval(timer);
      }, 70);
    });

    btn.addEventListener("mouseenter", () => {
      if (!getMotionOn()) return;
      window.clearInterval(timer);
      let steps = 0;
      timer = window.setInterval(() => {
        phase = (phase + 1) % 6;
        draw();
        steps++;
        if (steps >= 3) window.clearInterval(timer);
      }, 85);
    });

    registerCleanup(() => window.clearInterval(timer));
  });
}

// L8 Interactive Dossier Matrix Grid (44 real items: 31 technologies + 5 projects + 8 credentials)
export function buildDossierMatrix(
  container: HTMLElement,
  opts: {
    getMotionOn: () => boolean;
    showTip: (rect: DOMRect, text: string, immediate: boolean) => void;
    hideTip: () => void;
    onNavigate: (hash: string) => void;
    registerCleanup: (fn: () => void) => void;
  }
) {
  interface CellMeta {
    idx: number;
    color: string;
    label: string;
    route: string;
  }

  const cellsMeta: CellMeta[] = [];
  DATA.skills.forEach(s => {
    const color =
      s.domain === "erp"
        ? DATA.tokens.blue
        : s.domain === "lang"
        ? DATA.tokens.green
        : DATA.tokens.gold;
    cellsMeta.push({
      idx: cellsMeta.length,
      color,
      label: `${s.name} · ${s.domainLabel}${s.core ? " (Core)" : ""}`,
      route: `#/stack?domain=${s.domain}`
    });
  });
  DATA.projects.forEach(p => {
    cellsMeta.push({
      idx: cellsMeta.length,
      color: DATA.tokens.lavender,
      label: `Project: ${p.name} · ${p.platform}`,
      route: `#/projects/${p.id}`
    });
  });
  DATA.credentials.forEach(c => {
    cellsMeta.push({
      idx: cellsMeta.length,
      color: DATA.tokens.ink,
      label: `${c.title} · ${c.org} (${c.date})`,
      route: "#/studies"
    });
  });

  const total = cellsMeta.length; // 44
  const isMobile = window.innerWidth < 768;
  const cols = isMobile ? 11 : 22;
  const rows = Math.ceil(total / cols);
  const gap = window.innerWidth >= 1024 ? 3 : 2;
  const cell = 16;
  const step = cell + gap;
  const vbW = cols * step - gap;
  const vbH = rows * step - gap;

  let rects = "";
  for (let i = 0; i < total; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const x = c * step;
    const y = r * step;
    rects += `<rect data-ci="${i}" x="${x + 0.5}" y="${y + 0.5}" width="${cell - 1}" height="${cell - 1}" fill="${DATA.tokens.sodium}" stroke="${DATA.tokens.ink}" stroke-width="1"/>`;
  }

  container.innerHTML = `
    <figure class="capacity-fig">
      <div class="capacity-svg-wrap" tabindex="0" role="img" aria-label="Engineering matrix: ${total} cells covering 31 technologies, 5 projects, and 8 studies and certifications. Use arrow keys or hover to inspect, press Enter to open.">
        <svg class="capacity-svg" viewBox="0 0 ${vbW} ${vbH}" shape-rendering="crispEdges" aria-hidden="true">${rects}<rect id="cap-focus-ring" x="0" y="0" width="${cell}" height="${cell}" fill="none" stroke="${DATA.tokens.paper}" stroke-width="2" visibility="hidden"/></svg>
      </div>
      <figcaption class="t-micro" style="margin-top:8px;">(Fig. 1 — ${total} cells: one per technology, software project, degree and certification. Hover or press any cell.)</figcaption>
      <ul class="capacity-legend t-micro">
        <li class="legend-item"><span class="legend-swatch" style="background:${DATA.tokens.blue}"></span>ERP &amp; Cloud, 10</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${DATA.tokens.green}"></span>Languages &amp; Data, 13</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${DATA.tokens.gold}"></span>AI &amp; Tooling, 8</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${DATA.tokens.lavender}"></span>Shipped Projects, 5</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${DATA.tokens.ink}"></span>Studies &amp; Certs, 8</li>
      </ul>
    </figure>
  `;

  const svg = container.querySelector<SVGSVGElement>(".capacity-svg")!;
  const wrap = container.querySelector<HTMLElement>(".capacity-svg-wrap")!;
  const focusRing = svg.querySelector<SVGRectElement>("#cap-focus-ring")!;
  const rectEls = Array.from(svg.querySelectorAll<SVGRectElement>("rect[data-ci]"));
  let filledCount = 0;

  function paintCell(i: number) {
    const m = cellsMeta[i];
    const el = rectEls[i];
    if (!el || !m) return;
    el.setAttribute("fill", m.color);
    el.setAttribute("stroke", DATA.tokens.ink);
    el.setAttribute("stroke-width", "1");
  }

  function fillImmediate() {
    filledCount = total;
    for (let i = 0; i < total; i++) paintCell(i);
  }

  let fillAnimRunning = false;
  function tickFill() {
    const nextEnd = Math.min(total, filledCount + 2);
    for (let i = filledCount; i < nextEnd; i++) {
      filledCount = i + 1;
      paintCell(i);
    }
    if (filledCount >= total) {
      fillAnimRunning = false;
      motion.remove(tickFill);
    }
  }

  if (!opts.getMotionOn()) {
    fillImmediate();
  } else {
    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            io.disconnect();
            if (!opts.getMotionOn()) {
              fillImmediate();
            } else if (!fillAnimRunning) {
              fillAnimRunning = true;
              motion.add(tickFill);
            }
          }
        }
      },
      { threshold: 0.3 }
    );
    io.observe(svg);
    opts.registerCleanup(() => {
      io.disconnect();
      motion.remove(tickFill);
    });
  }

  svg.addEventListener("pointermove", e => {
    const target = e.target as Element | null;
    const rectEl = target?.closest("rect[data-ci]") as SVGRectElement | null;
    if (!rectEl) {
      opts.hideTip();
      return;
    }
    const idx = Number(rectEl.dataset.ci);
    opts.showTip(rectEl.getBoundingClientRect(), cellsMeta[idx].label, false);
  });
  svg.addEventListener("pointerleave", opts.hideTip);
  svg.addEventListener("click", e => {
    const target = e.target as Element | null;
    const rectEl = target?.closest("rect[data-ci]") as SVGRectElement | null;
    if (!rectEl) return;
    const idx = Number(rectEl.dataset.ci);
    opts.hideTip();
    opts.onNavigate(cellsMeta[idx].route);
  });

  let keyIdx = 0;
  const showKeyCell = () => {
    const c = keyIdx % cols;
    const r = Math.floor(keyIdx / cols);
    focusRing.setAttribute("x", String(c * step));
    focusRing.setAttribute("y", String(r * step));
    focusRing.setAttribute("visibility", "visible");
    opts.showTip(rectEls[keyIdx].getBoundingClientRect(), cellsMeta[keyIdx].label, true);
  };

  wrap.addEventListener("focus", showKeyCell);
  wrap.addEventListener("blur", () => {
    focusRing.setAttribute("visibility", "hidden");
    opts.hideTip();
  });
  wrap.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") keyIdx = Math.min(total - 1, keyIdx + 1);
    else if (e.key === "ArrowLeft") keyIdx = Math.max(0, keyIdx - 1);
    else if (e.key === "ArrowDown") keyIdx = Math.min(total - 1, keyIdx + cols);
    else if (e.key === "ArrowUp") keyIdx = Math.max(0, keyIdx - cols);
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      opts.hideTip();
      opts.onNavigate(cellsMeta[keyIdx].route);
      return;
    } else return;
    e.preventDefault();
    showKeyCell();
  });
}
