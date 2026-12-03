import { DATA } from "./data";
import { bindMidnightShowcase, renderMidnightShowcase } from "./midnight";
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
    ${renderMidnightShowcase()}

    <div class="glass-flow">
      <section class="glass-panel glass-identity" id="hero" aria-label="Animated GZVS logo">
        <figure>
          <button type="button" class="glass-logo-button" id="hero-morph" aria-label="Change the animated GZVS logo">
            <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
          </button>
          <figcaption class="hero-caption t-micro">
            <span id="hero-cycle-caption">${esc(c.heroCycle[0].caption)}</span>
            <span>${esc(DATA.meta.motto)}</span>
          </figcaption>
        </figure>
      </section>

      <section class="glass-panel" id="projects-home" aria-labelledby="projects-home-title">
        <header class="glass-heading">
          <div>
            <h2 id="projects-home-title">Projects</h2>
            <p>Native apps and browser extensions for macOS, Windows, and Chrome.</p>
          </div>
          <a class="glass-link" href="#/projects">Browse projects <span aria-hidden="true">→</span></a>
        </header>
        <div class="projects-preview-grid" id="projects-preview-grid"></div>
      </section>

      <section class="glass-panel" id="pillars" aria-labelledby="stack-home-title">
        <header class="glass-heading">
          <div>
            <h2 id="stack-home-title">Stack</h2>
            <p>Enterprise ERP, cloud, data, and AI agents.</p>
          </div>
          <a class="glass-link" href="#/stack">Explore ${DATA.skills.length} technologies <span aria-hidden="true">→</span></a>
        </header>
        <div class="grid tracks-grid" id="tracks-grid"></div>
      </section>

      <section class="glass-panel" id="studies-home" aria-labelledby="studies-home-title">
        <header class="glass-heading">
          <div>
            <h2 id="studies-home-title">Studies</h2>
            <p>Degrees, intensive development programs, and professional certifications.</p>
          </div>
          <a class="glass-link" href="#/studies">View credentials <span aria-hidden="true">→</span></a>
        </header>
        <div class="glass-studies" id="studies-cols"></div>
      </section>

      <section class="glass-panel" id="interests-home" aria-labelledby="interests-home-title">
        <header class="glass-heading">
          <div>
            <h2 id="interests-home-title">Interests</h2>
            <p>Native development, security tools, and original music as Georgie ZaXX.</p>
          </div>
          <a class="glass-link" href="#/interests">Explore interests <span aria-hidden="true">→</span></a>
        </header>
        <div class="glass-interests">
          ${DATA.interests.map(interest => `
            <article class="glass-tile glass-interest">
              <p class="glass-kicker">${esc(interest.category)}</p>
              <h3>${esc(interest.label)}</h3>
              <p>${esc(interest.description)}</p>
              ${interest.link ? `<a class="glass-link" href="${esc(interest.link.href)}" target="_blank" rel="noopener noreferrer">${esc(interest.link.label)} <span aria-hidden="true">↗</span></a>` : ""}
            </article>
          `).join("")}
        </div>
      </section>

      <section class="glass-panel" id="github-activity" aria-labelledby="github-activity-title">
        <header class="glass-heading">
          <div>
            <h2 id="github-activity-title">GitHub activity</h2>
            <p>Commit frequency across public repositories, fetched from GitHub.</p>
          </div>
          <a class="glass-link" href="${esc(DATA.meta.github)}" target="_blank" rel="noopener noreferrer">GitHub profile <span aria-hidden="true">↗</span></a>
        </header>
        <div class="gh-heatmap-shell" id="github-heatmap-wrap"></div>
      </section>

      <section class="glass-panel" id="about" aria-labelledby="about-title">
        <header class="glass-heading">
          <div>
            <h2 id="about-title">About</h2>
            <p>${esc(c.aboutLead)}</p>
          </div>
          <a class="glass-link" href="mailto:${esc(DATA.meta.email)}">Get in touch <span aria-hidden="true">→</span></a>
        </header>
        <div class="about-paras">
          <p>${esc(c.aboutP1)}</p>
          <p>${esc(c.aboutP2)}</p>
        </div>
        <dl class="glass-facts" id="numbers">
          <div><dt>Projects</dt><dd>${DATA.projects.length}</dd></div>
          <div><dt>Technologies</dt><dd>${DATA.skills.length}</dd></div>
          <div><dt>Credentials</dt><dd>${DATA.credentials.length}</dd></div>
          <div><dt>Local time in Greece</dt><dd><time id="clock-wrap"></time></dd></div>
        </dl>
      </section>

      <section class="glass-panel glass-playground" aria-labelledby="playground-title">
        <header class="glass-heading">
          <div>
            <h2 id="playground-title">Playground</h2>
            <p>Explore the portfolio as a pixel grid, recolour a weave, or make your own card.</p>
          </div>
          <a class="glass-link" href="#/card">Make a pixel card <span aria-hidden="true">→</span></a>
        </header>
        <details id="matrix">
          <summary>Engineering matrix</summary>
          <div id="home-matrix-wrap"></div>
        </details>
        <details id="poster">
          <summary>Interactive pixel weaves</summary>
          <div class="poster-wall-wrap" id="poster-wall"></div>
        </details>
      </section>
    </div>
  `;

  bindMidnightShowcase(main);

  // L1 Hero Particle Canvas
  initHeroCanvas(
    document.getElementById("hero-canvas") as HTMLCanvasElement,
    document.getElementById("hero-morph") as HTMLButtonElement,
    document.getElementById("hero-cycle-caption")!,
    () => state.motionOn,
    fn => state.routeCleanup.push(fn)
  );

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

  initAthensClock();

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

function initAthensClock() {
  const clock = document.getElementById("clock-wrap")!;
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Athens",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  const update = () => {
    clock.textContent = formatter.format(new Date());
    clock.setAttribute("datetime", clock.textContent);
  };
  update();
  const timer = window.setInterval(update, 1000);
  state.routeCleanup.push(() => window.clearInterval(timer));
}

function initStudiesHomeSection() {
  const groups = [
    { kind: "degree", title: "Degrees" },
    { kind: "bootcamp", title: "Bootcamps" },
    { kind: "cert", title: "Certifications" }
  ];
  document.getElementById("studies-cols")!.innerHTML = groups.map(group => `
    <article class="glass-tile glass-study">
      <h3>${group.title}</h3>
      <ul>
        ${DATA.credentials.filter(item => item.kind === group.kind)
          .sort((a, b) => b.yearSort - a.yearSort)
          .map(item => `<li><span class="glass-kicker">${esc(item.date)}</span><strong>${esc(item.title)}</strong><span>${esc(item.org)}</span></li>`)
          .join("")}
      </ul>
    </article>
  `).join("");
}

function initProjectsPreview() {
  const grid = document.getElementById("projects-preview-grid")!;
  grid.innerHTML = DATA.projects
    .map(
      p => `
      <figure class="project-card glass-tile">
        <a class="project-card-link" href="#/projects/${esc(p.id)}">
          <canvas class="portrait-canvas" data-pid="${esc(p.id)}" aria-hidden="true"></canvas>
          <figcaption class="project-card-figcap">
            <p class="glass-kicker">${esc(p.platform)}</p>
            <h3 class="t-lead project-card-name">${esc(p.name)}</h3>
            <p class="project-card-meta">${esc(p.summary)}</p>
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
    .map(n => `<a class="nav-link t-micro u-anim" href="${esc(n.href)}">${esc(n.label)}</a>`)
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
  const year = new Date().getFullYear();
  footer.innerHTML = `
    <div class="glass-footer">
      <div>
        <a class="glass-footer-brand" href="#/" aria-label="GZVS home">${svgBitmapText(DATA.meta.brand, 4, "currentColor", { ariaHidden: true, bold: true })}</a>
        <p>${esc(DATA.meta.fullName)}</p>
        <p class="glass-kicker">${esc(DATA.meta.motto)}</p>
      </div>
      <nav aria-label="Footer">
        ${DATA.nav.map(item => `<a href="${esc(item.href)}">${esc(item.label)}</a>`).join("")}
      </nav>
      <div class="glass-footer-contact">
        <a href="mailto:${esc(DATA.meta.email)}">${esc(DATA.meta.email)}</a>
        <a href="${esc(DATA.meta.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href="${esc(DATA.meta.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a href="${esc(DATA.meta.spotify)}" target="_blank" rel="noopener noreferrer">Georgie ZaXX ↗</a>
      </div>
      <small>© ${year} ${esc(DATA.meta.fullName)}</small>
    </div>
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
    menuEl.classList.add("is-open");
    document.documentElement.classList.add("menu-open");
    openBtn.setAttribute("aria-expanded", "true");
    background.forEach(el => { el.inert = true; });
    closeBtn.focus();
  });
  closeBtn.addEventListener("click", () => closeMenu(true));
  menuEl.addEventListener("click", e => {
    const link = (e.target as Element).closest("a");
    if (link) closeMenu(link.hash === window.location.hash);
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

  const showTopButton = () => topBtn.classList.toggle("is-visible", window.scrollY >= window.innerHeight * 0.8);
  window.addEventListener("scroll", showTopButton, { passive: true });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") hideTip();
  });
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
  const isHomeAnchor = !pathPart.startsWith("/") && DATA.nav.some(item => item.href === "#" + pathPart)
    || ["about", "hero", "numbers", "poster", "matrix"].includes(pathPart);
  if (isHomeAnchor) return { view: "home", key: "home:" + pathPart, anchor: pathPart };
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
    projects: "#projects-home",
    project: "#projects-home",
    stack: "#pillars",
    studies: "#studies-home",
    interests: "#interests-home",
    card: "#/card"
  };
  const target = route.anchor ? "#" + route.anchor : mapHref[route.view];
  document.querySelectorAll("#header-nav a, #menu-nav a").forEach(a => {
    if (a.getAttribute("href") === target) a.setAttribute("aria-current", route.anchor ? "location" : "page");
    else a.removeAttribute("aria-current");
  });
}

let currentRoute: ParsedRoute | undefined;
const routeHelpers: RouteHelpers = { state, saveCard, copyText };

function mountRoute(route: ParsedRoute, initial = false) {
  const main = document.getElementById("main")!;
  const reuseHome = currentRoute?.view === "home" && route.view === "home";
  currentRoute = route;

  hideTip();
  if (!reuseHome) {
    for (const cleanup of state.routeCleanup.splice(0).reverse()) cleanup();

    if (route.view === "home") renderHome(main);
    else if (route.view === "projects") renderProjects(main, routeHelpers);
    else if (route.view === "project" && route.param) renderProjectDetail(main, route.param, routeHelpers);
    else if (route.view === "stack") renderStack(main, route.queryDomain || null, routeHelpers);
    else if (route.view === "studies") renderStudies(main, routeHelpers);
    else if (route.view === "interests") renderInterests(main, routeHelpers);
    else if (route.view === "card") renderCardMaker(main, routeHelpers);
    else renderNotFound(main);
  }

  updateActiveNav(route);
  const anchor = route.anchor ? document.getElementById(route.anchor) : null;
  if (anchor) {
    if (anchor instanceof HTMLDetailsElement) anchor.open = true;
    anchor.scrollIntoView({ behavior: "instant" });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  if (!initial) {
    const heading = anchor
      ? anchor.querySelector<HTMLElement>("h2, summary") ?? anchor
      : main.querySelector<HTMLElement>("h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initChrome();
  initTrail();
  mountRoute(parseRoute(window.location.hash), true);

  window.addEventListener("hashchange", () => {
    const next = parseRoute(window.location.hash);
    if (next.key !== currentRoute?.key) mountRoute(next);
  });
});
