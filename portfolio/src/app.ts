import { DATA } from "./data";
import { initGithubHeatmap } from "./githubHeatmap";
import {
  buildDossierMatrix,
  esc,
  initHeroCanvas,
  initPosterWall,
  initRasterMediaCanvas,
  initTrackPanels,
  makeRng,
  motion,
  svgBitmapText,
  TRACK_COLORS,
  TRAIL_COLORS
} from "./renderers";
import {
  defaultCardGrid,
  renderCardMaker,
  renderInterests,
  renderNotFound,
  renderProjectDetail,
  renderProjects,
  renderStack,
  renderStudies,
  type AppState,
  type RouteHelpers
} from "./routes";

function storageGet<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function storageSet(key: string, val: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage errors
  }
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let motionEnabled = storageGet("gzvs.motion", true);

const savedCard = storageGet<{ grid?: string; name?: string }>("gzvs.card", {});
const state: AppState = {
  motionOn: motionEnabled && !reducedMotion.matches,
  projectsFilter: { platform: "all", track: "" },
  stackFilter: {
    query: "",
    domains: [],
    coreOnly: false,
    sortCol: "name",
    sortDir: "asc",
    openId: null
  },
  studiesFilter: { kind: "all", view: "cards" },
  selectedInterest: "mac-dev",
  card: {
    grid:
      typeof savedCard.grid === "string" && savedCard.grid.length === 256
        ? savedCard.grid
        : defaultCardGrid(),
    name: typeof savedCard.name === "string" ? savedCard.name : "Georgios Zacharidis"
  },
  routeCleanup: []
};

function saveCard() {
  storageSet("gzvs.card", state.card);
}

function copyText(text: string, btn: HTMLElement, defaultLabel: string) {
  const span = btn.querySelector("span") || btn;
  const flash = (msg: string) => {
    span.textContent = msg;
    window.setTimeout(() => {
      span.textContent = defaultLabel;
    }, 2200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => flash(`Copied: ${text}`))
      .catch(() => {
        if (text.includes("@")) window.location.href = `mailto:${text}`;
        else flash(`ID: ${text}`);
      });
  } else if (text.includes("@")) {
    window.location.href = `mailto:${text}`;
  } else {
    flash(`ID: ${text}`);
  }
}

function setMotionState(on: boolean) {
  motionEnabled = on;
  storageSet("gzvs.motion", motionEnabled);
  syncMotionState();
}

function syncMotionState() {
  state.motionOn = motionEnabled && !reducedMotion.matches;
  document.documentElement.classList.toggle("motion-on", state.motionOn);
  const label = state.motionOn ? "(Motion: on)" : "(Motion: off)";
  ["motion-toggle-desktop", "motion-toggle-mobile"].forEach(id => {
    const btn = document.getElementById(id) as HTMLButtonElement;
    btn.textContent = label;
    btn.setAttribute("aria-pressed", String(state.motionOn));
    btn.disabled = reducedMotion.matches;
  });
  window.dispatchEvent(new CustomEvent("gzvs:motionchange", { detail: { on: state.motionOn } }));
}

// Tooltip controller
let tipTimer = 0;
function positionTip(rect: DOMRect) {
  const tipEl = document.getElementById("tip");
  if (!tipEl) return;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  tipEl.classList.add("is-visible");
  const tw = tipEl.offsetWidth;
  const th = tipEl.offsetHeight;
  let left = rect.right + 8;
  let top = rect.top - th - 8;
  if (left + tw > vw - 8) left = Math.max(8, rect.left - tw - 8);
  if (top < 8) top = Math.min(vh - th - 8, rect.bottom + 8);
  tipEl.style.left = `${Math.round(left)}px`;
  tipEl.style.top = `${Math.round(top)}px`;
}

function showTip(rect: DOMRect, text: string, immediate: boolean) {
  const tipEl = document.getElementById("tip");
  if (!tipEl || !text) return;
  window.clearTimeout(tipTimer);
  const run = () => {
    tipEl.textContent = text;
    positionTip(rect);
  };
  if (immediate) run();
  else tipTimer = window.setTimeout(run, 100);
}

function hideTip() {
  window.clearTimeout(tipTimer);
  const tipEl = document.getElementById("tip");
  if (tipEl) tipEl.classList.remove("is-visible");
}

// Diagonal Pixel Wipe transition
let wipeActive = false;
function playWipe(onFull?: () => void) {
  const wipeCanvas = document.getElementById("wipe-canvas") as HTMLCanvasElement | null;
  if (!state.motionOn || wipeActive || !wipeCanvas) {
    if (onFull) onFull();
    return;
  }
  const ctx = wipeCanvas.getContext("2d");
  if (!ctx) {
    if (onFull) onFull();
    return;
  }
  wipeActive = true;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  wipeCanvas.width = Math.round(w * dpr);
  wipeCanvas.height = Math.round(h * dpr);
  wipeCanvas.classList.add("is-active");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cell = w >= 768 ? 48 : 32;
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const maxDiag = cols + rows - 2 || 1;
  const start = performance.now();
  let swapped = false;

  function step(now: number) {
    const elapsed = now - start;
    ctx!.clearRect(0, 0, w, h);
    if (elapsed < 240) {
      const prog = elapsed / 240;
      const limit = prog * (maxDiag + 1);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (c + r <= limit) {
            ctx!.fillStyle = TRACK_COLORS[(c + r) % 4];
            ctx!.fillRect(c * cell, r * cell, cell, cell);
          }
        }
      }
    } else {
      if (!swapped) {
        swapped = true;
        if (onFull) onFull();
      }
      const prog = Math.min(1, (elapsed - 240) / 240);
      const limit = prog * (maxDiag + 1);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (c + r > limit) {
            ctx!.fillStyle = TRACK_COLORS[(c + r) % 4];
            ctx!.fillRect(c * cell, r * cell, cell, cell);
          }
        }
      }
      if (prog >= 1) {
        wipeCanvas!.classList.remove("is-active");
        wipeActive = false;
        motion.remove(step);
      }
    }
  }
  motion.add(step);
}

// Pixel Trail on fine pointers (sodium & paper surfaces)
function initTrail() {
  if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;
  const trailCanvas = document.getElementById("trail-canvas") as HTMLCanvasElement | null;
  if (!trailCanvas) return;

  let trailCells: Array<{ gx: number; gy: number; born: number; color: string }> = [];
  let trailRunning = false;
  let trailColorIdx = 0;
  let lastTrailCellKey = "";

  function sizeTrailCanvas() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    trailCanvas!.width = Math.round(w * dpr);
    trailCanvas!.height = Math.round(h * dpr);
    const ctx = trailCanvas!.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function tickTrail(now: number) {
    const ctx = trailCanvas!.getContext("2d");
    if (!ctx) {
      trailRunning = false;
      motion.remove(tickTrail);
      return;
    }
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    if (!state.motionOn) {
      trailCells = [];
      trailRunning = false;
      motion.remove(tickTrail);
      return;
    }
    const alive: typeof trailCells = [];
    for (const c of trailCells) {
      const age = now - c.born;
      if (age >= 420) continue;
      alive.push(c);
      ctx.fillStyle = c.color;
      if (age < 140) ctx.fillRect(c.gx * 16, c.gy * 16, 16, 16);
      else if (age < 280) ctx.fillRect(c.gx * 16 + 4, c.gy * 16 + 4, 8, 8);
      else ctx.fillRect(c.gx * 16 + 6, c.gy * 16 + 6, 4, 4);
    }
    trailCells = alive;
    if (trailCells.length === 0) {
      trailRunning = false;
      motion.remove(tickTrail);
    }
  }

  sizeTrailCanvas();
  window.addEventListener("resize", sizeTrailCanvas, { passive: true });
  window.addEventListener(
    "pointermove",
    e => {
      if (!state.motionOn || document.documentElement.classList.contains("menu-open")) return;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const surfEl = el && el.closest ? el.closest("[data-surface]") : null;
      const surf = surfEl ? surfEl.getAttribute("data-surface") : "sodium";
      if (surf === "ink") return;
      const gx = Math.floor(e.clientX / 16);
      const gy = Math.floor(e.clientY / 16);
      const key = `${gx},${gy}`;
      if (key === lastTrailCellKey) return;
      lastTrailCellKey = key;
      const color = TRAIL_COLORS[trailColorIdx % TRAIL_COLORS.length];
      trailColorIdx++;
      trailCells.push({ gx, gy, born: performance.now(), color });
      if (trailCells.length > 14) trailCells.shift();
      if (!trailRunning) {
        trailRunning = true;
        motion.add(tickTrail);
      }
    },
    { passive: true }
  );
}

// Landing Page (#/) — 8 Sections
function renderHome(main: HTMLElement) {
  document.title = DATA.copy.homeTitle;
  const c = DATA.copy;

  main.innerHTML = `
    <section class="hero-sec" id="hero" data-surface="sodium">
      <h1 class="visually-hidden">${esc(c.heroH1)}</h1>
      <div class="grid" style="padding-inline:0;">
        <div class="hero-top-address t-lead reveal-text">
          ${c.heroAddress.map(l => `<div>${esc(l)}</div>`).join("")}
        </div>
        <div class="hero-top-date t-micro tnum">${esc(c.heroDate)}</div>
      </div>

      <figure class="hero-display-wrap">
        <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
        <div class="grid hero-sub-row" style="padding-inline:0;">
          <figcaption class="hero-caption t-micro">
            <span id="hero-cycle-caption">${esc(c.heroCycle[0].caption)}</span>
            <span>Dynamics 365 F&amp;O · Azure · C# · AI Agents</span>
          </figcaption>
        </div>
      </figure>

      <div class="grid hero-bottom-row" style="padding-inline:0;">
        <div class="hero-split-wrap t-lead reveal-text">
          ${c.heroSplit
            .map(line => {
              const onlyR = !line.left && line.right ? " only-right" : "";
              return `<div class="split-line${onlyR}"><span>${esc(line.left)}</span><span class="frag-right">${esc(line.right)}</span></div>`;
            })
            .join("")}
        </div>
        <div class="hero-final-wrap">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;">
            <a class="btn-primary t-small" href="#/projects"><span>View projects</span></a>
            <button type="button" class="btn-text t-small u-anim" id="hero-copy-email">(${esc(DATA.meta.email)})</button>
          </div>
          <div style="display:flex;align-items:center;gap:16px;" class="t-micro">
            <a class="u-anim" href="${esc(DATA.meta.linkedin)}" target="_blank" rel="noopener noreferrer">(LinkedIn ↗)</a>
            <a class="u-anim" href="${esc(DATA.meta.github)}" target="_blank" rel="noopener noreferrer">(GitHub ↗)</a>
            <a class="u-anim" href="${esc(DATA.meta.spotify)}" target="_blank" rel="noopener noreferrer">(Spotify ↗)</a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec" id="about" data-surface="sodium">
      <div class="grid about-layout">
        <div class="about-portrait-col">
          <p class="t-micro" style="margin-bottom:12px;">(About · Portrait)</p>
          <figure>
            <canvas class="portrait-canvas" id="home-portrait-canvas" role="img" aria-label="Portrait of Georgios Zacharidis with the GZVS logo and motto VS stands for Virtutem Sequere"></canvas>
            <div class="scrubber-wrap">
              <div class="scrubber-head">
                <label class="t-micro" for="home-res-scrubber">Pixel resolution</label>
                <output class="t-micro tnum" id="home-res-output" for="home-res-scrubber">Original</output>
              </div>
              <input class="scrubber-input" type="range" id="home-res-scrubber" min="0" max="3" step="1" value="3">
              <div class="scrubber-controls-row">
                <span class="t-micro">${esc(DATA.meta.motto)}</span>
                <button type="button" class="chip-toggle t-micro" id="home-quant-btn" aria-pressed="false">(4-colour raster)</button>
              </div>
            </div>
          </figure>
        </div>

        <div class="about-copy-col">
          <p class="t-micro" style="margin-bottom:12px;">(Dossier)</p>
          <h2 class="t-h2 reveal-text">${esc(c.aboutLead)}</h2>
          <div class="about-paras">
            <p class="t-body reveal-text">${esc(c.aboutP1)}</p>
            <p class="t-body reveal-text">${esc(c.aboutP2)}</p>
          </div>
          <div class="about-links-row t-micro">
            <a class="btn-text u-anim" href="#/stack">(Browse 31 technologies)</a>
            <a class="btn-text u-anim" href="#/studies">(View degrees &amp; certifications)</a>
            <a class="btn-text u-anim" href="#/interests">(Interests &amp; Georgie ZaXX)</a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec" id="numbers" data-surface="ink">
      <h2 class="visually-hidden">Engineering summary numbers and local time in Greece</h2>
      <div class="grid">
        <p class="col-1-3 t-micro">(In numbers)</p>
      </div>
      <div class="grid stats-grid-row">
        <div class="stats-items" id="stats-items"></div>
      </div>
      <div class="grid countdown-block">
        <div class="col-full">
          <p class="t-micro">(Greece local time · Europe/Athens)</p>
          <div id="clock-wrap"></div>
        </div>
      </div>
    </section>

    <section class="sec" id="pillars" data-surface="ink">
      <div class="grid">
        <p class="col-1-3 t-micro">(Core stack)</p>
        <h2 class="col-5-12 t-h2 t-paper reveal-text">${esc(c.tracksLead)}</h2>
      </div>
      <div class="grid tracks-grid" id="tracks-grid"></div>
    </section>

    <section class="sec" id="studies-home" data-surface="paper">
      <div class="grid">
        <p class="col-1-3 t-micro">(Studies &amp; credentials)</p>
        <h2 class="col-5-12 t-h2 reveal-text">${esc(c.studiesLead)}</h2>
      </div>
      <div class="grid days-cols" id="studies-cols"></div>
    </section>

    <section class="sec" id="projects-home" data-surface="sodium">
      <div class="grid">
        <p class="col-1-3 t-micro">(Selected projects)</p>
        <h2 class="col-5-12 t-h2 reveal-text">${esc(c.projectsLead)}</h2>
        <div class="col-full projects-preview-grid" id="projects-preview-grid"></div>
        <div class="col-full projects-footer-link">
          <a class="btn-text t-micro u-anim" href="#/projects">(Open full projects index)</a>
          <a class="btn-text t-micro u-anim" href="${esc(DATA.meta.github)}" target="_blank" rel="noopener noreferrer">(github.com/gzvs ↗)</a>
        </div>
      </div>
    </section>

    <section class="sec" id="github-activity" data-surface="ink">
      <div class="grid">
        <p class="col-1-3 t-micro">(GitHub activity)</p>
        <h2 class="col-5-12 t-h2 t-paper reveal-text">Recent commit frequency pulled live from the GitHub REST API.</h2>
        <div class="col-full gh-heatmap-shell" id="github-heatmap-wrap"></div>
      </div>
    </section>

    <section class="sec" id="poster" data-surface="paper">
      <div class="grid">
        <div class="poster-head-left t-small">
          ${c.posterLeftHead.map(l => `<div>${esc(l)}</div>`).join("")}
        </div>
        <h2 class="poster-head-right t-h2">
          ${c.posterRightHead.map(l => `<div>${esc(l)}</div>`).join("")}
        </h2>
      </div>
      <div class="grid">
        <figure class="col-full">
          <div class="poster-wall-wrap" id="poster-wall"></div>
          <figcaption class="poster-caption t-micro">(Press any pixel weave tile to cycle palettes. Explore <a class="u-anim" href="#/interests">Interests &amp; Georgie ZaXX</a> or draw your own <a class="u-anim" href="#/card">GZVS Pixel Card</a>.)</figcaption>
        </figure>
      </div>
    </section>

    <section class="sec" id="matrix" data-surface="sodium">
      <div class="grid">
        <p class="col-1-3 t-micro">(Engineering matrix)</p>
        <h2 class="col-5-12 t-h2 reveal-text">44 cells: every skill, project and credential on one grid.</h2>
        <div class="col-full" id="home-matrix-wrap"></div>
        <div class="col-full passes-cta-row">
          <button type="button" class="btn-primary t-small" id="bottom-copy-email"><span>Copy ${esc(DATA.meta.email)}</span></button>
          <a class="btn-text t-small u-anim" href="mailto:${esc(DATA.meta.email)}">(Open mail client)</a>
          <a class="btn-text t-small u-anim" href="#/card">(Make a GZVS pixel card)</a>
        </div>
      </div>
    </section>
  `;

  // Wire copy email buttons
  const heroCopyBtn = document.getElementById("hero-copy-email")!;
  heroCopyBtn.addEventListener("click", () =>
    copyText(DATA.meta.email, heroCopyBtn, `(${DATA.meta.email})`)
  );
  const bottomCopyBtn = document.getElementById("bottom-copy-email")!;
  bottomCopyBtn.addEventListener("click", () =>
    copyText(DATA.meta.email, bottomCopyBtn, `Copy ${DATA.meta.email}`)
  );

  // L1 Hero Particle Canvas
  initHeroCanvas(
    document.getElementById("hero-canvas") as HTMLCanvasElement,
    document.getElementById("hero-cycle-caption")!,
    () => state.motionOn,
    fn => state.routeCleanup.push(fn)
  );

  // Fit hero split lines
  const splitWrap = main.querySelector(".hero-split-wrap");
  const fitHeroSplitLines = () => {
    if (!splitWrap) return;
    const lines = Array.from(splitWrap.querySelectorAll<HTMLElement>(".split-line"));
    if (window.innerWidth < 768) {
      lines.forEach(ln => ln.classList.remove("is-stacked"));
      return;
    }
    const wrapW = splitWrap.clientWidth;
    lines.forEach(ln => {
      ln.classList.remove("is-stacked");
      const spans = ln.querySelectorAll("span");
      if (spans.length < 2) return;
      const lw = spans[0].textContent ? spans[0].getBoundingClientRect().width : 0;
      const rw = spans[1].textContent ? spans[1].getBoundingClientRect().width : 0;
      if (lw > 0 && rw > 0 && lw + rw + 32 > wrapW) {
        ln.classList.add("is-stacked");
      }
    });
  };
  fitHeroSplitLines();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeroSplitLines);
  const splitRo = new ResizeObserver(fitHeroSplitLines);
  if (splitWrap) splitRo.observe(splitWrap);
  state.routeCleanup.push(() => splitRo.disconnect());

  // L2 Interactive Portrait Canvas
  const portraitResSteps = [16, 32, 64, 0];
  const portraitResLabels = ["16 × 16", "32 × 32", "64 × 64", "Original"];
  let portraitQuantized = false;
  const portraitCtrl = initRasterMediaCanvas(
    document.getElementById("home-portrait-canvas") as HTMLCanvasElement,
    {
      id: "georgios-portrait",
      imgSrc: DATA.meta.portraitSrc,
      pal: [DATA.tokens.sodium, DATA.tokens.blue, DATA.tokens.ink, DATA.tokens.paper],
      initialResolution: 0,
      initialQuantized: false,
      getMotionOn: () => state.motionOn,
      registerCleanup: fn => state.routeCleanup.push(fn),
      enableHoverSwap: false
    }
  );
  const homeScrubber = document.getElementById("home-res-scrubber") as HTMLInputElement;
  const homeResOut = document.getElementById("home-res-output")!;
  const homeQuantBtn = document.getElementById("home-quant-btn")!;
  homeScrubber.addEventListener("input", () => {
    const idx = Number(homeScrubber.value);
    homeResOut.textContent = portraitResLabels[idx] || "Original";
    portraitCtrl.setResolution(portraitResSteps[idx]);
  });
  homeQuantBtn.addEventListener("click", () => {
    portraitQuantized = !portraitQuantized;
    homeQuantBtn.setAttribute("aria-pressed", portraitQuantized ? "true" : "false");
    portraitCtrl.setQuantized(portraitQuantized);
    if (portraitQuantized && Number(homeScrubber.value) === 3) {
      homeScrubber.value = "1";
      homeResOut.textContent = "32 × 32";
      portraitCtrl.setResolution(32);
    }
  });

  // L3 Stats + Live Athens Local Clock
  initStatsAndClock();

  // L4 Track Panels
  initTrackPanels(
    document.getElementById("tracks-grid")!,
    () => state.motionOn,
    route => {
      window.location.hash = route;
    },
    fn => state.routeCleanup.push(fn)
  );

  // L5 Studies 3-Column Section
  initStudiesHomeSection();

  // L6 Selected Projects Preview
  initProjectsPreview();

  // L6.5 GitHub Contributions Activity Heatmap
  initGithubHeatmap(document.getElementById("github-heatmap-wrap")!, {
    username: "gzvs",
    getMotionOn: () => state.motionOn,
    showTip,
    hideTip,
    registerCleanup: fn => state.routeCleanup.push(fn)
  });

  // L7 Poster Wall
  initPosterWall(
    document.getElementById("poster-wall")!,
    () => state.motionOn,
    fn => state.routeCleanup.push(fn)
  );

  // L8 Dossier Matrix Grid
  buildDossierMatrix(document.getElementById("home-matrix-wrap")!, {
    getMotionOn: () => state.motionOn,
    showTip,
    hideTip,
    onNavigate: hash => {
      window.location.hash = hash;
    },
    registerCleanup: fn => state.routeCleanup.push(fn)
  });
}

function initStatsAndClock() {
  const statsWrap = document.getElementById("stats-items")!;
  const statsData = [
    { val: DATA.projects.length, label: "software projects" },
    { val: DATA.skills.length, label: "core technologies" },
    { val: DATA.credentials.filter(c => c.kind === "cert").length, label: "certifications" },
    { val: DATA.credentials.filter(c => c.kind !== "cert").length, label: "degrees & bootcamps" },
    { val: DATA.interests.length, label: "creative focuses" }
  ];

  statsWrap.innerHTML = statsData
    .map(
      (s, idx) => `
      <div class="stat-item" data-sidx="${idx}">
        <div class="stat-glyph">${svgBitmapText(String(s.val).padStart(2, "0"), 10, DATA.tokens.sodium, { className: "stat-svg", ariaHidden: true, bold: true })}</div>
        <p class="t-small t-sodium stat-label">${esc(s.label)}</p>
      </div>
    `
    )
    .join("");

  if (state.motionOn) {
    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            io.disconnect();
            statsData.forEach((s, idx) => {
              const box = statsWrap.querySelector(`[data-sidx="${idx}"] .stat-glyph`);
              if (!box) return;
              window.setTimeout(() => {
                let step = 0;
                const timer = window.setInterval(() => {
                  step++;
                  const cur = step >= 10 ? s.val : Math.round((s.val * step) / 10);
                  box.innerHTML = svgBitmapText(String(cur).padStart(2, "0"), 10, DATA.tokens.sodium, {
                    className: "stat-svg",
                    ariaHidden: true,
                    bold: true
                  });
                  if (step >= 10) window.clearInterval(timer);
                }, 80);
              }, idx * 70);
            });
          }
        }
      },
      { threshold: 0.4 }
    );
    io.observe(statsWrap);
    state.routeCleanup.push(() => io.disconnect());
  }

  // Live Greece (Europe/Athens) bitmap clock
  const clockWrap = document.getElementById("clock-wrap")!;
  let clockTimer = 0;

  function clockCellH() {
    const w = window.innerWidth;
    if (w >= 1440) return 11;
    if (w >= 1024) return 9;
    if (w >= 768) return 7;
    if (w >= 390) return 5.5;
    return 4.5;
  }

  function renderClock() {
    const now = new Date();
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Athens",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const parts = fmt.formatToParts(now);
    const hh = parts.find(p => p.type === "hour")?.value || "00";
    const mm = parts.find(p => p.type === "minute")?.value || "00";
    const ss = parts.find(p => p.type === "second")?.value || "00";
    const ch = clockCellH();
    const sepGap = Math.max(4, Math.floor(ch * 0.7));

    clockWrap.innerHTML = `
      <div class="countdown-row">
        <div class="cd-pair">
          <div class="cd-group">
            ${svgBitmapText(hh, ch, DATA.tokens.sodium, { ariaHidden: true, bold: true })}
            <span class="t-micro cd-group-label">hours</span>
          </div>
          <div style="margin:0 ${sepGap}px;">${svgBitmapText(":", ch, DATA.tokens.sodium, { ariaHidden: true, bold: true })}</div>
          <div class="cd-group">
            ${svgBitmapText(mm, ch, DATA.tokens.sodium, { ariaHidden: true, bold: true })}
            <span class="t-micro cd-group-label">minutes</span>
          </div>
          <div style="margin:0 ${sepGap}px;">${svgBitmapText(":", ch, DATA.tokens.sodium, { ariaHidden: true, bold: true })}</div>
          <div class="cd-group">
            ${svgBitmapText(ss, ch, DATA.tokens.sodium, { ariaHidden: true, bold: true })}
            <span class="t-micro cd-group-label">seconds</span>
          </div>
        </div>
      </div>
    `;
    const msToNext = 1000 - (Date.now() % 1000) + 15;
    clockTimer = window.setTimeout(renderClock, msToNext);
  }

  renderClock();
  const onResize = () => {
    window.clearTimeout(clockTimer);
    renderClock();
  };
  window.addEventListener("resize", onResize, { passive: true });
  state.routeCleanup.push(() => {
    window.clearTimeout(clockTimer);
    window.removeEventListener("resize", onResize);
  });
}

function initStudiesHomeSection() {
  const wrap = document.getElementById("studies-cols")!;
  wrap.innerHTML = DATA.studyColumns
    .map(col => {
      const items = DATA.credentials
        .filter(c => c.column === col.id)
        .sort((a, b) => b.yearSort - a.yearSort);
      return `
        <div class="day-col">
          ${svgBitmapText(col.num, 7, DATA.tokens.ink, { className: "day-num-svg", ariaHidden: true, bold: true })}
          <h3 class="t-lead">${esc(col.title)}</h3>
          <p class="t-micro day-doors">${esc(col.sub)}</p>
          <div class="day-session-list">
            ${items
              .map(
                item => `
              <a class="day-session-row" href="#/studies" data-track="${esc(item.track)}">
                <div class="t-micro tnum">${esc(item.date)} · ${esc(item.kindLabel)}</div>
                <div class="t-small day-session-title">${esc(item.title)}</div>
                <div class="t-micro day-session-meta">
                  <span>${esc(item.org)}</span>
                  ${item.credentialId ? `<span>· ID ${esc(item.credentialId)}</span>` : ""}
                </div>
              </a>
            `
              )
              .join("")}
          </div>
          <div class="day-col-footer">
            <a class="btn-text t-micro u-anim" href="#/studies">(All credentials)</a>
          </div>
        </div>
      `;
    })
    .join("");
}

function initProjectsPreview() {
  const grid = document.getElementById("projects-preview-grid")!;
  grid.innerHTML = DATA.projects
    .map(
      p => `
      <figure class="project-card">
        <a class="project-card-link" href="#/projects/${esc(p.id)}">
          <canvas class="portrait-canvas" data-pid="${esc(p.id)}" role="img" aria-label="Raster emblem for ${esc(p.name)}"></canvas>
          <figcaption class="project-card-figcap">
            <p class="t-micro">${esc(p.platform)}</p>
            <h3 class="t-lead project-card-name">${esc(p.name)}</h3>
            <p class="t-micro project-card-meta">${esc(p.summary)}</p>
          </figcaption>
        </a>
      </figure>
    `
    )
    .join("");

  DATA.projects.forEach(p => {
    const canvas = grid.querySelector<HTMLCanvasElement>(`canvas[data-pid="${p.id}"]`);
    if (canvas) {
      initRasterMediaCanvas(canvas, {
        id: p.id,
        imgSrc: p.iconSrc,
        project: p,
        pal: p.pal,
        initialResolution: 32,
        initialQuantized: !p.iconSrc,
        getMotionOn: () => state.motionOn,
        registerCleanup: fn => state.routeCleanup.push(fn)
      });
    }
  });
}

// Chrome (Header, Mobile Menu, Footer)
function initChrome() {
  const logoLink = document.getElementById("header-logo-link")!;
  logoLink.innerHTML = svgBitmapText(DATA.meta.brand, 3, "currentColor", {
    perCell: true,
    className: "logo-svg",
    ariaHidden: true,
    bold: true
  });

  if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    let jitterTimer = 0;
    logoLink.addEventListener("mouseenter", () => {
      if (!state.motionOn) return;
      const rects = Array.from(logoLink.querySelectorAll("rect"));
      const dirs = [[5, 0], [-5, 0], [0, 4], [0, -4], [5, 4], [-5, -4]];
      const rng = makeRng(Date.now());
      let step = 0;
      window.clearInterval(jitterTimer);
      const apply = () => {
        step++;
        if (step > 3) {
          rects.forEach(r => {
            r.setAttribute("x", String(Number(r.dataset.gx) * 5));
            r.setAttribute("y", String(Number(r.dataset.gy) * 4));
          });
          window.clearInterval(jitterTimer);
          return;
        }
        rects.forEach(r => {
          const bx = Number(r.dataset.gx) * 5;
          const by = Number(r.dataset.gy) * 4;
          if (step === 3) {
            r.setAttribute("x", String(bx));
            r.setAttribute("y", String(by));
          } else {
            const d = dirs[Math.floor(rng() * dirs.length)];
            r.setAttribute("x", String(bx + d[0]));
            r.setAttribute("y", String(by + d[1]));
          }
        });
      };
      apply();
      jitterTimer = window.setInterval(apply, 60);
    });
  }

  const headerNav = document.getElementById("header-nav")!;
  headerNav.innerHTML = DATA.nav
    .map(n => `<a class="nav-link t-micro u-anim" href="${esc(n.href)}">(${esc(n.label)})</a>`)
    .join("");

  const menuNav = document.getElementById("menu-nav")!;
  menuNav.innerHTML = DATA.nav
    .map(n => `<a class="t-h1" href="${esc(n.href)}">${esc(n.label)}</a>`)
    .join("");

  const headerContactBtn = document.getElementById("header-contact-btn");
  if (headerContactBtn) {
    headerContactBtn.addEventListener("click", () =>
      copyText(DATA.meta.email, headerContactBtn, "Get in touch")
    );
  }
  const menuContactBtn = document.getElementById("menu-contact-btn");
  if (menuContactBtn) {
    menuContactBtn.addEventListener("click", () =>
      copyText(DATA.meta.email, menuContactBtn, `Copy ${DATA.meta.email}`)
    );
  }

  // Footer
  const footer = document.getElementById("site-footer")!;
  const stairCells = 96;
  let stairRects = "";
  for (let i = 0; i < stairCells; i++) {
    const col = TRACK_COLORS[Math.floor(i / 4) % 4];
    stairRects += `<rect x="${i}" y="0" width="1" height="1" fill="${col}"/>`;
  }
  const year = new Date().getFullYear();
  footer.innerHTML = `
    <div class="grid">
      <div class="col-full">
        ${svgBitmapText(DATA.meta.brand, 10, DATA.tokens.sodium, { fluid: true, className: "footer-logo-svg", ariaHidden: true, bold: true })}
      </div>
    </div>
    <div class="grid footer-cols">
      <div class="footer-block">
        <p class="t-micro footer-block-head">(Who)</p>
        <p class="t-small">${esc(DATA.meta.fullName)}<br>${esc(DATA.meta.role)}<br>${esc(DATA.meta.location)}<br>${esc(DATA.meta.motto)}</p>
      </div>
      <div class="footer-block">
        <p class="t-micro footer-block-head">(Contact &amp; Links)</p>
        <ul class="footer-nav-list">
          <li><a class="btn-text t-small u-anim" href="mailto:${esc(DATA.meta.email)}">${esc(DATA.meta.email)}</a></li>
          <li><a class="btn-text t-small u-anim" href="${esc(DATA.meta.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          <li><a class="btn-text t-small u-anim" href="${esc(DATA.meta.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
          <li><a class="btn-text t-small u-anim" href="${esc(DATA.meta.spotify)}" target="_blank" rel="noopener noreferrer">Georgie ZaXX on Spotify ↗</a></li>
        </ul>
      </div>
      <div class="footer-block">
        <p class="t-micro footer-block-head">(Sections)</p>
        <ul class="footer-nav-list">
          <li><a class="btn-text t-small u-anim" href="#/">(Front page)</a></li>
          ${DATA.nav.map(n => `<li><a class="btn-text t-small u-anim" href="${esc(n.href)}">(${esc(n.label)})</a></li>`).join("")}
        </ul>
      </div>
      <div class="footer-block">
        <p class="t-micro footer-block-head">(Colophon)</p>
        <p class="t-small">${esc(DATA.copy.colophon)}</p>
      </div>
    </div>
    <div class="grid footer-bottom">
      <p class="footer-honesty t-small">© ${year} ${esc(DATA.meta.fullName)} (gzvs). All rights reserved.</p>
      <p class="footer-ver t-micro">gzvs.github.io</p>
    </div>
    <svg class="footer-staircase" viewBox="0 0 ${stairCells} 1" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">${stairRects}</svg>
  `;

  document.getElementById("motion-toggle-desktop")!.addEventListener("click", () => setMotionState(!state.motionOn));
  document.getElementById("motion-toggle-mobile")!.addEventListener("click", () => setMotionState(!state.motionOn));
  reducedMotion.addEventListener("change", syncMotionState);
  syncMotionState();

  document.querySelector(".skip-link")!.addEventListener("click", event => {
    event.preventDefault();
    document.getElementById("main")!.focus();
  });

  // Mobile Menu
  const menuEl = document.getElementById("menu")!;
  const openBtn = document.getElementById("menu-open-btn")!;
  const closeBtn = document.getElementById("menu-close-btn")!;
  const background = document.querySelectorAll<HTMLElement>(".skip-link, #site-header, #main, #site-footer, #top-btn");

  function closeMenu(returnFocus: boolean) {
    menuEl.classList.remove("is-open");
    document.documentElement.classList.remove("menu-open");
    openBtn.setAttribute("aria-expanded", "false");
    background.forEach(el => { el.inert = false; });
    if (returnFocus) openBtn.focus();
  }

  openBtn.addEventListener("click", () => {
    playWipe(() => {
      menuEl.classList.add("is-open");
      document.documentElement.classList.add("menu-open");
      openBtn.setAttribute("aria-expanded", "true");
      background.forEach(el => { el.inert = true; });
      closeBtn.focus();
    });
  });
  closeBtn.addEventListener("click", () => closeMenu(true));
  menuEl.addEventListener("click", e => {
    if ((e.target as Element).closest("a")) closeMenu(false);
  });
  menuEl.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu(true);
    } else if (e.key === "Tab") {
      const controls = Array.from(menuEl.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      const edge = e.shiftKey ? controls[0] : controls.at(-1);
      const next = e.shiftKey ? controls.at(-1) : controls[0];
      if (document.activeElement === edge) {
        e.preventDefault();
        next?.focus();
      }
    }
  });

  // Top button
  const topBtn = document.getElementById("top-btn")!;
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: state.motionOn ? "smooth" : "auto" });
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") hideTip();
  });
}

// Scroll Surface + Stepped Reveal Observers
let surfaceHeaderIO: IntersectionObserver | null = null;
let revealIO: IntersectionObserver | null = null;

function setupObservers() {
  if (surfaceHeaderIO) surfaceHeaderIO.disconnect();
  if (revealIO) revealIO.disconnect();

  const header = document.getElementById("site-header")!;
  const topBtn = document.getElementById("top-btn")!;

  const surfaceEls = Array.from(document.querySelectorAll("[data-surface]")).filter(
    el => el.id !== "site-header" && el.id !== "menu" && el.id !== "top-btn"
  );

  const setHeaderSurface = (surf: string | null) => {
    if (surf) header.setAttribute("data-surface", surf);
  };
  const setBottomSurface = (surf: string | null) => {
    if (surf) topBtn.setAttribute("data-surface", surf);
  };

  const syncSurfacesAtScroll = () => {
    const hh = header.getBoundingClientRect().height || 64;
    const topY = hh + 4;
    const botY = window.innerHeight - 20;
    for (const el of surfaceEls) {
      const r = el.getBoundingClientRect();
      if (r.top <= topY && r.bottom >= topY) setHeaderSurface(el.getAttribute("data-surface"));
      if (r.top <= botY && r.bottom >= botY) setBottomSurface(el.getAttribute("data-surface"));
    }
    topBtn.classList.toggle("is-visible", window.scrollY >= window.innerHeight * 0.8);
  };

  surfaceHeaderIO = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setHeaderSurface(entry.target.getAttribute("data-surface"));
      }
    },
    { rootMargin: "-65px 0px -88% 0px" }
  );
  surfaceEls.forEach(el => surfaceHeaderIO!.observe(el));

  window.addEventListener("scroll", syncSurfacesAtScroll, { passive: true });
  state.routeCleanup.push(() => window.removeEventListener("scroll", syncSurfacesAtScroll));
  syncSurfacesAtScroll();

  const revealEls = Array.from(document.querySelectorAll(".reveal-text, .reveal-block"));
  if (!state.motionOn) {
    revealEls.forEach(el => {
      el.classList.remove("is-pending");
      el.classList.add("is-shown");
    });
  } else {
    revealEls.forEach(el => el.classList.add("is-pending"));
    revealIO = new IntersectionObserver(
      entries => {
        let batch = 0;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = Math.min(batch, 6) * 40;
            batch++;
            window.setTimeout(() => {
              el.classList.remove("is-pending");
              el.classList.add("is-shown");
            }, delay);
            revealIO!.unobserve(el);
          }
        }
      },
      { threshold: 0.1 }
    );
    revealEls.forEach(el => revealIO!.observe(el));
  }
}

// Hash Router
interface ParsedRoute {
  view: "home" | "projects" | "project" | "stack" | "studies" | "interests" | "card" | "404";
  param?: string;
  queryDomain?: string | null;
  key: string;
  anchor?: string;
}

function parseRoute(hash: string): ParsedRoute {
  const clean = (hash || "#/").replace(/^#/, "");
  const [pathPart, queryPart] = clean.split("?");
  const params = new URLSearchParams(queryPart || "");
  const queryDomain = params.get("domain");

  if (pathPart === "" || pathPart === "/" || pathPart === "main") return { view: "home", key: "home" };
  if (pathPart === "about") return { view: "home", key: "home:about", anchor: "about" };
  if (pathPart === "tech-knowledge") return { view: "stack", key: "stack:" };
  if (DATA.projects.some(project => project.id === pathPart)) {
    return { view: "project", param: pathPart, key: "project:" + pathPart };
  }
  const parts = pathPart.split("/").filter(Boolean);
  if (parts[0] === "projects" && parts.length === 1) return { view: "projects", key: "projects" };
  if (parts[0] === "projects" && parts.length === 2) return { view: "project", param: parts[1], key: "project:" + parts[1] };
  if (parts[0] === "stack" && parts.length === 1) return { view: "stack", queryDomain, key: "stack:" + (queryDomain || "") };
  if (parts[0] === "studies" && parts.length === 1) return { view: "studies", key: "studies" };
  if (parts[0] === "interests" && parts.length === 1) return { view: "interests", key: "interests" };
  if (parts[0] === "card" && parts.length === 1) return { view: "card", key: "card" };
  return { view: "404", key: "404" };
}

function updateActiveNav(route: ParsedRoute) {
  const mapHref: Record<string, string> = {
    projects: "#/projects",
    project: "#/projects",
    stack: "#/stack",
    studies: "#/studies",
    interests: "#/interests",
    card: "#/card"
  };
  const target = mapHref[route.view] || "";
  document.querySelectorAll("#header-nav a, #menu-nav a").forEach(a => {
    if (a.getAttribute("href") === target) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

let currentRouteKey: string | null = null;
let routeRevision = 0;
const routeHelpers: RouteHelpers = { state, saveCard, copyText };

function mountRoute(route: ParsedRoute, skipWipe: boolean) {
  const main = document.getElementById("main")!;
  const revision = ++routeRevision;
  const doSwap = () => {
    if (revision !== routeRevision) return;

    while (state.routeCleanup.length > 0) {
      const fn = state.routeCleanup.pop();
      try {
        if (fn) fn();
      } catch {
        // Ignore cleanup errors
      }
    }
    hideTip();

    if (route.view === "home") renderHome(main);
    else if (route.view === "projects") renderProjects(main, routeHelpers);
    else if (route.view === "project" && route.param) renderProjectDetail(main, route.param, routeHelpers);
    else if (route.view === "stack") renderStack(main, route.queryDomain || null, routeHelpers);
    else if (route.view === "studies") renderStudies(main, routeHelpers);
    else if (route.view === "interests") renderInterests(main, routeHelpers);
    else if (route.view === "card") renderCardMaker(main, routeHelpers);
    else renderNotFound(main);

    updateActiveNav(route);
    setupObservers();
    const anchor = route.anchor ? document.getElementById(route.anchor) : null;
    if (anchor) anchor.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });

    if (!skipWipe) {
      const heading = (anchor || main).querySelector<HTMLElement>("h1, h2");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  };

  if (skipWipe) doSwap();
  else playWipe(doSwap);
}

document.addEventListener("DOMContentLoaded", () => {
  initChrome();
  initTrail();
  const initial = parseRoute(window.location.hash);
  currentRouteKey = initial.key;
  mountRoute(initial, true);

  window.addEventListener("hashchange", () => {
    const next = parseRoute(window.location.hash);
    if (next.key === currentRouteKey) return;
    currentRouteKey = next.key;
    mountRoute(next, false);
  });
});
