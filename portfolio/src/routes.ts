import { DATA, type ProjectItem } from "./data";
import {
  esc,
  initRasterMediaCanvas,
  layoutGlyphLines,
  makeRng,
  normText,
  svgBitmapText,
  svgPixelIcon,
  TRAIL_COLORS
} from "./renderers";

export interface AppState {
  motionOn: boolean;
  projectsFilter: { platform: "all" | ProjectItem["platformGroup"]; track: string };
  stackFilter: {
    query: string;
    domains: string[];
    coreOnly: boolean;
    sortCol: "name" | "domain" | "core";
    sortDir: "asc" | "desc";
    openId: string | null;
  };
  studiesFilter: { kind: "all" | "degree" | "bootcamp" | "cert"; view: "cards" | "table" };
  selectedInterest: string;
  card: { grid: string; name: string };
  routeCleanup: Array<() => void>;
}

export interface RouteHelpers {
  state: AppState;
  saveCard: () => void;
  copyText: (text: string, btn: HTMLElement, defaultLabel: string) => void;
}

const BADGE_PALETTE = [
  { id: "0", name: "ink", hex: DATA.tokens.ink },
  { id: "1", name: "paper", hex: DATA.tokens.paper },
  { id: "2", name: "mist blue", hex: DATA.tokens.sodium },
  { id: "3", name: "blue", hex: DATA.tokens.blue },
  { id: "4", name: "dusty blue", hex: DATA.tokens.pink },
  { id: "5", name: "green", hex: DATA.tokens.green },
  { id: "6", name: "lavender", hex: DATA.tokens.lavender },
  { id: "7", name: "coral", hex: DATA.tokens.coral },
  { id: "8", name: "gold", hex: DATA.tokens.gold }
];

export function defaultCardGrid(): string {
  // 16x16 pixel "VS" emblem on paper ('1') in blue ('3') & ink ('0')
  const art = [
    "1111111111111111",
    "1000000000000001",
    "1011111111111101",
    "1013111311333101",
    "1013111313111101",
    "1013111313111101",
    "1013111311331101",
    "1011313111113101",
    "1011313111113101",
    "1011131113331101",
    "1011111111111101",
    "1014444444444101",
    "1011111111111101",
    "1000000000000001",
    "1111111111111111",
    "1111111111111111"
  ];
  return art.join("");
}

function highlightMatch(text: string, query: string): string {
  if (!query.trim()) return esc(text);
  const normQ = normText(query.trim());
  const normT = normText(text);
  const idx = normT.indexOf(normQ);
  if (idx === -1) return esc(text);
  const end = idx + normQ.length;
  return `${esc(text.slice(0, idx))}<mark>${esc(text.slice(idx, end))}</mark>${esc(text.slice(end))}`;
}

// Route: Projects Index (#/projects)
export function renderProjects(main: HTMLElement, h: RouteHelpers) {
  document.title = "Projects" + DATA.copy.siteTitleSuffix;
  const { state } = h;

  main.innerHTML = `
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full glass-route-heading">
          <h1 class="t-h1" tabindex="-1">Projects</h1>
          <p class="t-body" style="margin-top:16px;">Hover any emblem to swap its raster palette, or open a project to inspect the full architecture, highlights and store links.</p>
          <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
            <div class="seg-group" role="group" aria-label="Filter projects by platform" id="proj-plat-group">
              ${(["all", "macos", "chrome", "windows", "web"] as const)
                .map(p => {
                  const labels = { all: "All", macos: "macOS", chrome: "Chrome", windows: "Windows", web: "Local web" };
                  return `<button type="button" class="chip-toggle t-small" data-plat="${p}" aria-pressed="${state.projectsFilter.platform === p ? "true" : "false"}">(${labels[p]})</button>`;
                })
                .join("")}
            </div>
          </div>
        </div>
        <div class="col-full" id="proj-grid-wrap"></div>
      </div>
    </section>
  `;

  const gridWrap = document.getElementById("proj-grid-wrap")!;
  const platBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("#proj-plat-group .chip-toggle"));

  function drawList() {
    const list = DATA.projects.filter(p =>
      state.projectsFilter.platform === "all" ? true : p.platformGroup === state.projectsFilter.platform
    );

    gridWrap.innerHTML = `<div class="projects-index-grid">
      ${list
        .map(p => {
          return `<figure class="project-card" data-pid="${esc(p.id)}">
            <a class="project-card-link" href="#/projects/${esc(p.id)}">
              <canvas class="portrait-canvas" data-pid="${esc(p.id)}" role="img" aria-label="Raster emblem for ${esc(p.name)}"></canvas>
            </a>
            <figcaption class="project-card-figcap">
              <p class="t-micro">${esc(p.platform)} · ${esc(p.status)}</p>
              <h2 class="t-lead project-card-name"><a class="u-anim" href="#/projects/${esc(p.id)}">${esc(p.name)}</a></h2>
              <p class="t-small project-card-desc">${esc(p.description)}</p>
              <div class="project-card-actions">
                <a class="btn-text t-micro u-anim" href="#/projects/${esc(p.id)}">(Inspect)</a>
                ${p.links
                  .map(
                    l =>
                      `<a class="btn-text t-micro u-anim" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">(${esc(l.label)} ↗)</a>`
                  )
                  .join("")}
              </div>
            </figcaption>
          </figure>`;
        })
        .join("")}
    </div>`;

    list.forEach(p => {
      const canvas = gridWrap.querySelector<HTMLCanvasElement>(`canvas[data-pid="${p.id}"]`);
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

  platBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      state.projectsFilter.platform = btn.dataset.plat as AppState["projectsFilter"]["platform"];
      platBtns.forEach(b => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      drawList();
    });
  });

  drawList();
}

// Route: Project Detail (#/projects/<id>)
export function renderProjectDetail(main: HTMLElement, id: string, h: RouteHelpers) {
  const { state } = h;
  const idx = DATA.projects.findIndex(p => p.id === id);
  if (idx === -1) {
    renderNotFound(main);
    return;
  }
  const proj: ProjectItem = DATA.projects[idx];
  const prevP = DATA.projects[(idx - 1 + DATA.projects.length) % DATA.projects.length];
  const nextP = DATA.projects[(idx + 1) % DATA.projects.length];
  const resSteps = proj.iconSrc ? [8, 16, 32, 64, 0] : [8, 16, 32];
  const resLabels = proj.iconSrc ? ["8 × 8", "16 × 16", "32 × 32", "64 × 64", "Original"] : ["8 × 8", "16 × 16", "32 × 32"];
  const defaultStepIdx = proj.iconSrc ? 4 : 2;
  let quantized = !proj.iconSrc;

  document.title = proj.name + DATA.copy.siteTitleSuffix;
  main.innerHTML = `
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-1-5">
          <figure>
            <canvas class="portrait-canvas" id="detail-proj-canvas" role="img" aria-label="Visual emblem of ${esc(proj.name)}"></canvas>
            <div class="scrubber-wrap">
              <div class="scrubber-head">
                <label class="t-micro" for="proj-res-scrubber">Resolution</label>
                <output class="t-micro tnum" id="proj-res-output" for="proj-res-scrubber">${resLabels[defaultStepIdx]}</output>
              </div>
              <input class="scrubber-input" type="range" id="proj-res-scrubber" min="0" max="${resSteps.length - 1}" step="1" value="${defaultStepIdx}">
              ${
                proj.iconSrc
                  ? `<div class="scrubber-controls-row">
                      <span class="t-micro">Palette mode</span>
                      <button type="button" class="chip-toggle t-micro" id="proj-quant-btn" aria-pressed="false">(4-colour raster)</button>
                    </div>`
                  : ""
              }
            </div>
            <figcaption class="t-micro" style="margin-top:8px;">(Scrub resolution to inspect how the icon reduces onto the pixel grid.)</figcaption>
          </figure>
        </div>

        <div class="col-7-12">
          <p class="t-micro"><a class="u-anim" href="#/projects">← All projects</a></p>
          <h1 class="t-h1" tabindex="-1" style="margin-top:8px;">${esc(proj.name)}</h1>
          <p class="t-lead" style="margin-top:16px;">${esc(proj.platform)} · ${esc(proj.status)}</p>
          <p class="t-body" style="margin-top:24px;">${esc(proj.description)}</p>
          ${proj.screenshot ? `<figure class="project-detail-screenshot">
            <img src="${esc(proj.screenshot.src)}" width="${proj.screenshot.width}" height="${proj.screenshot.height}" alt="${esc(proj.screenshot.alt)}">
            <figcaption class="t-micro">${esc(proj.screenshot.caption)}</figcaption>
          </figure>` : ""}

          <h2 class="t-micro" style="margin-top:40px;">(Key capabilities)</h2>
          <ul class="access-list t-body">
            ${proj.highlights.map(item => `<li>${esc(item)}</li>`).join("")}
          </ul>

          <div class="passes-cta-row" style="margin-top:36px;">
            ${
              proj.links.length > 0
                ? proj.links
                    .map((l, i) =>
                      i === 0
                        ? `<a class="btn-primary t-small" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer"><span>${esc(l.label)} ↗</span></a>`
                        : `<a class="btn-text t-small u-anim" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">(${esc(l.label)} ↗)</a>`
                    )
                    .join("")
                : `<span class="t-small fw-600">Status: ${esc(proj.status)} — local-first macOS build</span>`
            }
          </div>

          <div class="speaker-prev-next">
            <a class="btn-text t-small u-anim" href="#/projects/${esc(prevP.id)}">(Previous: ${esc(prevP.name)})</a>
            <a class="btn-text t-small u-anim" href="#/projects/${esc(nextP.id)}">(Next: ${esc(nextP.name)})</a>
          </div>
        </div>
      </div>
    </section>
  `;

  const ctrl = initRasterMediaCanvas(document.getElementById("detail-proj-canvas") as HTMLCanvasElement, {
    id: proj.id,
    imgSrc: proj.iconSrc,
    project: proj,
    pal: proj.pal,
    initialResolution: resSteps[defaultStepIdx],
    initialQuantized: quantized,
    getMotionOn: () => state.motionOn,
    registerCleanup: fn => state.routeCleanup.push(fn)
  });

  const scrubber = document.getElementById("proj-res-scrubber") as HTMLInputElement;
  const out = document.getElementById("proj-res-output")!;
  scrubber.addEventListener("input", () => {
    const v = Number(scrubber.value);
    out.textContent = resLabels[v] || "32 × 32";
    ctrl.setResolution(resSteps[v]);
  });

  const quantBtn = document.getElementById("proj-quant-btn");
  if (quantBtn) {
    quantBtn.addEventListener("click", () => {
      quantized = !quantized;
      quantBtn.setAttribute("aria-pressed", quantized ? "true" : "false");
      ctrl.setQuantized(quantized);
    });
  }
}

// Route: Tech Stack (#/stack)
export function renderStack(main: HTMLElement, queryDomain: string | null, h: RouteHelpers) {
  document.title = "Tech Knowledge" + DATA.copy.siteTitleSuffix;
  const { state } = h;
  if (queryDomain && ["erp", "lang", "ai"].includes(queryDomain)) {
    state.stackFilter.domains = [queryDomain];
  }

  main.innerHTML = `
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full glass-route-heading">
          <h1 class="t-h1" tabindex="-1">Technology stack</h1>
          <p class="t-body" style="margin-top:16px;">Search by language, cloud service or AI agent tool. Press any row to inspect how it is applied in enterprise and personal work.</p>
        </div>
      </div>

      <div class="route-controls">
        <div class="grid">
          <div class="col-full route-controls-inner">
            <div class="field-group">
              <label class="visually-hidden" for="stack-search">Search technologies</label>
              <input class="text-input" type="search" id="stack-search" placeholder="Search technologies" value="${esc(state.stackFilter.query)}">
            </div>
            <div class="track-toggles-wrap" id="stack-domain-toggles">
              ${DATA.tracks
                .filter(t => t.id !== "apps")
                .map(t => {
                  const pressed = state.stackFilter.domains.includes(t.id);
                  return `<button type="button" class="chip-toggle t-small" data-track="${esc(t.id)}" aria-pressed="${pressed ? "true" : "false"}">
                    <svg width="10" height="10" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="0" width="10" height="10" fill="${DATA.tokens.ink}"/><rect x="1" y="1" width="8" height="8" fill="${t.chipBg}"/></svg>
                    (${esc(t.label)})
                  </button>`;
                })
                .join("")}
            </div>
            <button type="button" class="chip-toggle t-small" id="stack-core-btn" aria-pressed="${state.stackFilter.coreOnly ? "true" : "false"}">(Daily core only)</button>
            <button type="button" class="btn-text t-micro u-anim" id="stack-reset-btn">(Reset)</button>
          </div>
        </div>
      </div>

      <div class="grid">
        <p class="col-full t-micro" style="margin-top:16px;" id="stack-count" aria-live="polite"></p>
        <div class="col-full" id="stack-table-wrap"></div>
      </div>
    </section>
  `;

  const searchInput = document.getElementById("stack-search") as HTMLInputElement;
  const domainBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("#stack-domain-toggles .chip-toggle"));
  const coreBtn = document.getElementById("stack-core-btn")!;
  const resetBtn = document.getElementById("stack-reset-btn")!;
  const countEl = document.getElementById("stack-count")!;
  const wrapEl = document.getElementById("stack-table-wrap")!;

  function renderTable() {
    const q = normText(state.stackFilter.query.trim());
    let rows = DATA.skills.filter(s => {
      if (state.stackFilter.domains.length > 0 && !state.stackFilter.domains.includes(s.domain)) return false;
      if (state.stackFilter.coreOnly && !s.core) return false;
      if (q) {
        const hay = normText(`${s.name} ${s.domainLabel} ${s.focus} ${s.detail}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const dir = state.stackFilter.sortDir === "asc" ? 1 : -1;
    rows = rows.slice().sort((a, b) => {
      if (state.stackFilter.sortCol === "name") return a.name.localeCompare(b.name) * dir;
      if (state.stackFilter.sortCol === "domain") return a.domainLabel.localeCompare(b.domainLabel) * dir;
      return ((b.core ? 1 : 0) - (a.core ? 1 : 0)) * dir;
    });

    countEl.textContent = `${rows.length} of ${DATA.skills.length} technologies shown`;

    if (rows.length === 0) {
      wrapEl.innerHTML = `<p class="t-lead" style="margin-top:32px;">No technologies match your current filters.</p>`;
      return;
    }

    const sortArrow = (col: string) =>
      state.stackFilter.sortCol === col
        ? svgPixelIcon(state.stackFilter.sortDir === "asc" ? "tri-up" : "tri-down", 10)
        : "";

    wrapEl.innerHTML = `
      <table class="data-table responsive-table">
        <caption class="visually-hidden">Technical knowledge inventory</caption>
        <thead>
          <tr>
            <th class="t-micro"><button type="button" class="sort-btn" data-sort="name">Technology ${sortArrow("name")}</button></th>
            <th class="t-micro"><button type="button" class="sort-btn" data-sort="domain">Domain ${sortArrow("domain")}</button></th>
            <th class="t-micro">Focus</th>
            <th class="t-micro"><button type="button" class="sort-btn" data-sort="core">Cadence ${sortArrow("core")}</button></th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(s => {
              const isOpen = state.stackFilter.openId === s.id;
              return `
                <tr class="talk-row" data-track="${esc(s.domain)}" data-sid="${esc(s.id)}" tabindex="0" aria-expanded="${isOpen ? "true" : "false"}">
                  <td data-label="Technology" class="t-small fw-600">${highlightMatch(s.name, state.stackFilter.query)}</td>
                  <td data-label="Domain" class="t-small">${highlightMatch(s.domainLabel, state.stackFilter.query)}</td>
                  <td data-label="Focus" class="t-small">${highlightMatch(s.focus, state.stackFilter.query)}</td>
                  <td data-label="Cadence" class="t-micro">${s.core ? "Daily core" : "Active stack"}</td>
                </tr>
                ${
                  isOpen
                    ? `<tr class="talk-expand-row">
                        <td colspan="4">
                          <p class="t-body">${highlightMatch(s.detail, state.stackFilter.query)}</p>
                        </td>
                      </tr>`
                    : ""
                }
              `;
            })
            .join("")}
        </tbody>
      </table>
    `;

    wrapEl.querySelectorAll<HTMLButtonElement>("[data-sort]").forEach(btn => {
      btn.addEventListener("click", () => {
        const col = btn.dataset.sort as AppState["stackFilter"]["sortCol"];
        if (state.stackFilter.sortCol === col) {
          state.stackFilter.sortDir = state.stackFilter.sortDir === "asc" ? "desc" : "asc";
        } else {
          state.stackFilter.sortCol = col;
          state.stackFilter.sortDir = "asc";
        }
        renderTable();
      });
    });

    wrapEl.querySelectorAll<HTMLTableRowElement>(".talk-row").forEach(row => {
      const toggle = () => {
        const sid = row.dataset.sid || null;
        state.stackFilter.openId = state.stackFilter.openId === sid ? null : sid;
        renderTable();
      };
      row.addEventListener("click", toggle);
      row.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  searchInput.addEventListener("input", () => {
    state.stackFilter.query = searchInput.value;
    renderTable();
  });

  domainBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const tid = btn.dataset.track!;
      const idx = state.stackFilter.domains.indexOf(tid);
      if (idx === -1) state.stackFilter.domains.push(tid);
      else state.stackFilter.domains.splice(idx, 1);
      btn.setAttribute("aria-pressed", idx === -1 ? "true" : "false");
      renderTable();
    });
  });

  coreBtn.addEventListener("click", () => {
    state.stackFilter.coreOnly = !state.stackFilter.coreOnly;
    coreBtn.setAttribute("aria-pressed", state.stackFilter.coreOnly ? "true" : "false");
    renderTable();
  });

  resetBtn.addEventListener("click", () => {
    state.stackFilter.query = "";
    state.stackFilter.domains = [];
    state.stackFilter.coreOnly = false;
    state.stackFilter.openId = null;
    searchInput.value = "";
    domainBtns.forEach(b => b.setAttribute("aria-pressed", "false"));
    coreBtn.setAttribute("aria-pressed", "false");
    renderTable();
  });

  renderTable();
}

// Route: Studies & Certifications (#/studies)
export function renderStudies(main: HTMLElement, h: RouteHelpers) {
  document.title = "Studies & Certifications" + DATA.copy.siteTitleSuffix;
  const { state, copyText } = h;

  main.innerHTML = `
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full glass-route-heading">
          <h1 class="t-h1" tabindex="-1">Studies &amp; credentials</h1>
          <p class="t-body" style="margin-top:16px;">Academic degrees in Information Technology and Management Information Systems, intensive C# and Java bootcamps, and verified Microsoft certifications.</p>
        </div>
      </div>

      <div class="route-controls">
        <div class="grid">
          <div class="col-full route-controls-inner">
            <div class="seg-group" role="group" aria-label="Filter credential type" id="study-kind-group">
              ${(["all", "degree", "bootcamp", "cert"] as const)
                .map(k => {
                  const labels: Record<string, string> = { all: "All", degree: "Degrees", bootcamp: "Bootcamps", cert: "Certifications" };
                  return `<button type="button" class="chip-toggle t-small" data-kind="${k}" aria-pressed="${state.studiesFilter.kind === k ? "true" : "false"}">(${labels[k]})</button>`;
                })
                .join("")}
            </div>
            <div class="seg-group" role="group" aria-label="Display layout" id="study-view-group">
              <button type="button" class="chip-toggle t-small" data-view="cards" aria-pressed="${state.studiesFilter.view === "cards" ? "true" : "false"}">(Columns)</button>
              <button type="button" class="chip-toggle t-small" data-view="table" aria-pressed="${state.studiesFilter.view === "table" ? "true" : "false"}">(Table)</button>
            </div>
          </div>
        </div>
      </div>

      <div class="grid">
        <div class="col-full" id="studies-body" style="margin-top:24px;"></div>
      </div>
    </section>
  `;

  const kindBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("#study-kind-group .chip-toggle"));
  const viewBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("#study-view-group .chip-toggle"));
  const bodyEl = document.getElementById("studies-body")!;

  function renderBody() {
    const filtered = DATA.credentials
      .filter(c => (state.studiesFilter.kind === "all" ? true : c.kind === state.studiesFilter.kind))
      .sort((a, b) => b.yearSort - a.yearSort);

    if (state.studiesFilter.view === "table") {
      bodyEl.innerHTML = `
        <table class="data-table responsive-table">
          <caption class="t-micro">${filtered.length} verified records</caption>
          <thead>
            <tr>
              <th class="t-micro">Date</th>
              <th class="t-micro">Type</th>
              <th class="t-micro">Title</th>
              <th class="t-micro">Institution</th>
              <th class="t-micro">Credential ID</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map(
                c => `
                <tr class="talk-row" data-track="${esc(c.track)}">
                  <td data-label="Date" class="t-small tnum">${esc(c.date)}</td>
                  <td data-label="Type" class="t-small">${esc(c.kindLabel)}</td>
                  <td data-label="Title" class="t-small fw-600">${esc(c.title)}${c.focus ? `<div class="t-micro" style="margin-top:4px;font-weight:400;">Focus: ${esc(c.focus)}</div>` : ""}</td>
                  <td data-label="Institution" class="t-small">${esc(c.org)}</td>
                  <td data-label="Credential ID" class="t-micro tnum">
                    ${
                      c.credentialId
                        ? `<button type="button" class="btn-text t-micro u-anim" data-copy="${esc(c.credentialId)}">(${esc(c.credentialId)})</button>`
                        : "—"
                    }
                  </td>
                </tr>
              `
              )
              .join("")}
          </tbody>
        </table>
      `;
    } else {
      bodyEl.innerHTML = `
        <div class="day-session-list">
          ${filtered
            .map(
              c => `
              <div class="day-session-row" data-track="${esc(c.track)}" style="padding-block:20px;">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:baseline;">
                  <div>
                    <div class="t-micro tnum">${esc(c.date)} · ${esc(c.kindLabel)}</div>
                    <h2 class="t-lead" style="margin-top:6px;">${esc(c.title)}</h2>
                    <p class="t-small" style="margin-top:6px;">${esc(c.org)}${c.focus ? ` · Focus: ${esc(c.focus)}` : ""}</p>
                  </div>
                  ${
                    c.credentialId
                      ? `<button type="button" class="chip-toggle t-micro" data-copy="${esc(c.credentialId)}">(Copy ID: ${esc(c.credentialId)})</button>`
                      : ""
                  }
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    }

    bodyEl.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach(btn => {
      const val = btn.dataset.copy || "";
      const original = btn.textContent || "";
      btn.addEventListener("click", () => copyText(val, btn, original));
    });
  }

  kindBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      state.studiesFilter.kind = btn.dataset.kind as AppState["studiesFilter"]["kind"];
      kindBtns.forEach(b => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      renderBody();
    });
  });

  viewBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      state.studiesFilter.view = btn.dataset.view as AppState["studiesFilter"]["view"];
      viewBtns.forEach(b => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      renderBody();
    });
  });

  renderBody();
}

// Route: Interests & Creative Focus (#/interests) — Interactive 2D Pixel Grid Map
export function renderInterests(main: HTMLElement, h: RouteHelpers) {
  document.title = "Interests & Creative Focus" + DATA.copy.siteTitleSuffix;
  const { state } = h;

  main.innerHTML = `
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full glass-route-heading">
          <h1 class="t-h1" tabindex="-1">Interests &amp; creative work</h1>
          <p class="t-body" style="margin-top:16px;">Native platforms, security-oriented tools, and original songwriting with AI as Georgie ZaXX on Spotify. Select any block on the grid or list to inspect.</p>
        </div>
      </div>

      <div class="grid venue-grid">
        <div class="col-1-8">
          <svg class="venue-svg" id="interest-map-svg" viewBox="0 0 40 24" shape-rendering="crispEdges" role="group" aria-label="Interactive pixel map of creative and engineering interests"></svg>
          <p class="t-micro" style="margin-top:8px;">(Map: five focus areas beyond enterprise ERP. Click any zone to focus.)</p>
        </div>
        <div class="col-9-12">
          <div class="venue-room-list" id="interest-list">
            ${DATA.interests
              .map(
                it => `
                <button type="button" class="venue-room-btn t-small" data-iid="${esc(it.id)}" aria-pressed="${state.selectedInterest === it.id ? "true" : "false"}">
                  <span class="fw-600">${esc(it.label)}</span>
                  <span class="t-micro">${esc(it.category)}</span>
                </button>
              `
              )
              .join("")}
          </div>
          <div class="venue-details" id="interest-detail" aria-live="polite"></div>
        </div>
      </div>
    </section>
  `;

  const svg = document.getElementById("interest-map-svg")!;
  const detailEl = document.getElementById("interest-detail")!;
  const listBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("#interest-list .venue-room-btn"));

  function drawMap() {
    let out = `<rect x="0" y="0" width="40" height="24" fill="${DATA.tokens.paper}"/>`;
    DATA.interests.forEach(it => {
      const p = it.plan;
      const active = state.selectedInterest === it.id;
      out += `<g class="venue-room-shape" data-iid="${esc(it.id)}" tabindex="0" role="button" aria-label="${esc(it.label)}">
        <rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="${p.fill}" stroke="${DATA.tokens.ink}" stroke-width="${active ? "0.45" : "0.18"}"/>
        ${active ? `<rect x="${p.x + 0.45}" y="${p.y + 0.45}" width="${p.w - 0.9}" height="${p.h - 0.9}" fill="none" stroke="${p.text}" stroke-width="0.22"/>` : ""}
        <text x="${p.x + 0.9}" y="${p.y + 2.2}" font-family="Inter Tight, sans-serif" font-size="1.4" font-weight="600" fill="${p.text}">${esc(it.shortLabel)}</text>
        <text x="${p.x + 0.9}" y="${p.y + 3.8}" font-family="Inter Tight, sans-serif" font-size="0.95" font-weight="500" fill="${p.text}" opacity="0.85">${esc(it.category)}</text>
      </g>`;
    });
    svg.innerHTML = out;

    svg.querySelectorAll<SVGGElement>(".venue-room-shape").forEach(g => {
      const pick = () => {
        state.selectedInterest = g.dataset.iid!;
        sync();
      };
      g.addEventListener("click", pick);
      g.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
    });
  }

  function sync() {
    const cur = DATA.interests.find(i => i.id === state.selectedInterest) || DATA.interests[0];
    listBtns.forEach(b => b.setAttribute("aria-pressed", b.dataset.iid === cur.id ? "true" : "false"));
    detailEl.innerHTML = `
      <p class="t-micro">(${esc(cur.category)})</p>
      <h2 class="t-lead" style="margin-top:6px;">${esc(cur.label)}</h2>
      <p class="t-small" style="margin-top:12px;">${esc(cur.description)}</p>
      <ul class="access-list t-small">
        ${cur.highlights.map(item => `<li>${esc(item)}</li>`).join("")}
      </ul>
      ${
        cur.link
          ? `<div style="margin-top:20px;"><a class="btn-primary btn-sm t-small" href="${esc(cur.link.href)}" target="_blank" rel="noopener noreferrer"><span>${esc(cur.link.label)} ↗</span></a></div>`
          : ""
      }
    `;
    drawMap();
  }

  listBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      state.selectedInterest = btn.dataset.iid!;
      sync();
    });
  });

  sync();
}

// Route: Pixel Card Maker (#/card)
export function renderCardMaker(main: HTMLElement, h: RouteHelpers) {
  document.title = "GZVS Pixel Card" + DATA.copy.siteTitleSuffix;
  const { state, saveCard } = h;

  main.innerHTML = `
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full glass-route-heading">
          <h1 class="t-h1" tabindex="-1">Make a GZVS pixel card.</h1>
          <p class="t-body" style="margin-top:16px;">Draw a 16 × 16 pixel emblem, set your name or greeting, and download a crisp 320 × 480 printable SVG card.</p>
        </div>
      </div>

      <div class="grid badge-layout">
        <div class="col-1-6">
          <canvas class="badge-editor-canvas" id="badge-canvas" tabindex="0" role="img" aria-label="16 by 16 pixel drawing grid. Use arrow keys to move, Space to paint."></canvas>
          <p class="t-micro badge-status" id="badge-status" aria-live="polite">Row 1, column 1, paper.</p>
          <div class="palette-group" role="radiogroup" aria-label="Card colour palette" id="badge-palette">
            ${BADGE_PALETTE.map(
              (c, idx) => `
              <button type="button" class="palette-swatch" role="radio" aria-checked="${idx === 3 ? "true" : "false"}" aria-label="${idx + 1}: ${esc(c.name)}" data-col="${esc(c.id)}" style="background-color:${c.hex};"></button>
            `
            ).join("")}
          </div>
          <div class="badge-tools" id="badge-tools">
            <button type="button" class="chip-toggle t-small" data-tool="pen" aria-pressed="true">(Pen)</button>
            <button type="button" class="chip-toggle t-small" data-tool="erase" aria-pressed="false">(Erase)</button>
            <button type="button" class="chip-toggle t-small" data-tool="fill" aria-pressed="false">(Fill)</button>
            <button type="button" class="chip-toggle t-small" data-tool="mirror" aria-pressed="false">(Mirror)</button>
            <button type="button" class="chip-toggle t-small" id="badge-random">(Random)</button>
            <button type="button" class="chip-toggle t-small" id="badge-reset">(VS Emblem)</button>
            <button type="button" class="chip-toggle t-small" id="badge-clear">(Clear)</button>
            <button type="button" class="chip-toggle t-small" id="badge-undo">(Undo)</button>
          </div>
        </div>
        <div class="col-8-12">
          <figure>
            <svg class="badge-preview-svg" id="badge-preview" viewBox="0 0 320 480" shape-rendering="crispEdges" role="img" aria-label="Pixel card for ${esc(state.card.name)}"></svg>
            <figcaption class="t-micro" style="margin-top:8px;">(Preview: 320 × 480 printable SVG card.)</figcaption>
          </figure>
          <div class="field-group badge-name-field">
            <label class="t-micro" for="badge-name-input">Label on card</label>
            <input class="text-input" type="text" id="badge-name-input" maxlength="22" value="${esc(state.card.name)}">
          </div>
          <div class="badge-dl-wrap">
            <button type="button" class="btn-primary t-small" id="badge-dl-btn"><span>Download SVG</span></button>
          </div>
        </div>
      </div>
    </section>
  `;

  const canvas = document.getElementById("badge-canvas") as HTMLCanvasElement;
  const statusEl = document.getElementById("badge-status")!;
  const previewSvg = document.getElementById("badge-preview") as unknown as SVGSVGElement;
  const nameInput = document.getElementById("badge-name-input") as HTMLInputElement;
  const paletteBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("#badge-palette .palette-swatch"));
  const toolBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("#badge-tools [data-tool]"));

  let grid = state.card.grid.split("");
  const history: string[] = [];
  let currentColor = "3";
  let mode: "pen" | "erase" | "fill" = "pen";
  let mirror = false;
  let keyR = 0;
  let keyC = 0;
  let canvasFocused = false;
  let painting = false;
  let paintModeOverride: string | null = null;

  function pushHistory() {
    history.push(grid.join(""));
    if (history.length > 20) history.shift();
  }

  function persist() {
    state.card.grid = grid.join("");
    saveCard();
  }

  function drawEditor() {
    const rect = canvas.getBoundingClientRect();
    const maxPx = Math.min(rect.width || 320, 560);
    const cell = Math.max(12, Math.floor(maxPx / 16));
    const size = cell * 16;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(size * dpr)) {
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = DATA.tokens.ink;
    ctx.fillRect(0, 0, size, size);

    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < 16; c++) {
        const palId = grid[r * 16 + c];
        const palObj = BADGE_PALETTE[Number(palId)] || BADGE_PALETTE[1];
        ctx.fillStyle = palObj.hex;
        ctx.fillRect(c * cell + 1, r * cell + 1, cell - 1, cell - 1);
      }
    }

    if (canvasFocused) {
      ctx.strokeStyle = DATA.tokens.sodium;
      ctx.lineWidth = 2;
      ctx.strokeRect(keyC * cell + 2, keyR * cell + 2, cell - 4, cell - 4);
    }
  }

  function updateStatus() {
    const palId = grid[keyR * 16 + keyC];
    const palObj = BADGE_PALETTE[Number(palId)] || BADGE_PALETTE[1];
    statusEl.textContent = `Row ${keyR + 1}, column ${keyC + 1}, ${palObj.name}.`;
  }

  function drawPreview() {
    const logoLayout = layoutGlyphLines([DATA.meta.brand], 2, true);
    let logoRects = "";
    const lCellH = 2.4;
    const lCellW = lCellH * 1.25;
    const lx0 = 16;
    const ly0 = Math.round((48 - 9 * lCellH) / 2);
    for (const cell of logoLayout.cells) {
      logoRects += `<rect x="${(lx0 + cell.x * lCellW).toFixed(2)}" y="${(ly0 + cell.y * lCellH).toFixed(2)}" width="${lCellW}" height="${lCellH}" fill="${DATA.tokens.sodium}"/>`;
    }

    const spriteSize = 16 * 15;
    const sx0 = (320 - spriteSize) / 2;
    const sy0 = 68;
    let spriteRects = "";
    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < 16; c++) {
        const palId = grid[r * 16 + c];
        const palObj = BADGE_PALETTE[Number(palId)] || BADGE_PALETTE[1];
        spriteRects += `<rect x="${sx0 + c * 15}" y="${sy0 + r * 15}" width="15" height="15" fill="${palObj.hex}"/>`;
      }
    }

    let stripRects = "";
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 16; i++) {
        stripRects += `<rect x="${i * 20}" y="${432 + row * 24}" width="20" height="24" fill="${TRAIL_COLORS[(i + row * 3) % TRAIL_COLORS.length]}"/>`;
      }
    }

    const cardLabel = state.card.name || "Georgios Zacharidis";
    previewSvg.setAttribute("aria-label", `Pixel card for ${cardLabel}`);
    previewSvg.innerHTML = `
      <rect x="0" y="0" width="320" height="480" fill="${DATA.tokens.sodium}"/>
      <rect x="0" y="0" width="320" height="48" fill="${DATA.tokens.ink}"/>
      ${logoRects}
      <text x="304" y="29" text-anchor="end" font-family="Inter Tight, Helvetica Neue, Arial, sans-serif" font-size="11" font-weight="500" fill="${DATA.tokens.sodium}">VIRTUTEM SEQUERE</text>
      ${spriteRects}
      <text x="16" y="356" font-family="Inter Tight, Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="600" fill="${DATA.tokens.ink}">${esc(cardLabel)}</text>
      <text x="16" y="388" font-family="Inter Tight, Helvetica Neue, Arial, sans-serif" font-size="13" font-weight="500" fill="${DATA.tokens.ink}">gzvs.github.io · Greece</text>
      ${stripRects}
    `;
  }

  function paintAt(r: number, c: number, colorId: string) {
    if (r < 0 || r >= 16 || c < 0 || c >= 16) return;
    grid[r * 16 + c] = colorId;
    if (mirror) grid[r * 16 + (15 - c)] = colorId;
  }

  function floodFill(r: number, c: number, newCol: string) {
    const target = grid[r * 16 + c];
    if (target === newCol) return;
    const queue: Array<[number, number]> = [[r, c]];
    const seen = new Set<number>();
    while (queue.length > 0) {
      const [cr, cc] = queue.shift()!;
      const k = cr * 16 + cc;
      if (cr < 0 || cr >= 16 || cc < 0 || cc >= 16 || seen.has(k) || grid[k] !== target) continue;
      seen.add(k);
      grid[k] = newCol;
      queue.push([cr - 1, cc], [cr + 1, cc], [cr, cc - 1], [cr, cc + 1]);
    }
  }

  function coordsFromEvent(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    const c = Math.min(15, Math.max(0, Math.floor(((e.clientX - rect.left) / rect.width) * 16)));
    const r = Math.min(15, Math.max(0, Math.floor(((e.clientY - rect.top) / rect.height) * 16)));
    return { r, c };
  }

  canvas.addEventListener("contextmenu", e => e.preventDefault());
  canvas.addEventListener("pointerdown", e => {
    e.preventDefault();
    canvas.focus();
    const { r, c } = coordsFromEvent(e);
    keyR = r;
    keyC = c;
    pushHistory();
    if (e.button === 2) {
      painting = true;
      paintModeOverride = "1";
      paintAt(r, c, "1");
    } else if (mode === "fill") {
      floodFill(r, c, currentColor);
    } else {
      painting = true;
      paintModeOverride = mode === "erase" ? "1" : currentColor;
      paintAt(r, c, paintModeOverride);
    }
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture failure
    }
    persist();
    drawEditor();
    drawPreview();
    updateStatus();
  });

  canvas.addEventListener("pointermove", e => {
    if (!painting || !paintModeOverride) return;
    const { r, c } = coordsFromEvent(e);
    keyR = r;
    keyC = c;
    paintAt(r, c, paintModeOverride);
    persist();
    drawEditor();
    drawPreview();
    updateStatus();
  });

  const stopPaint = () => {
    painting = false;
    paintModeOverride = null;
  };
  canvas.addEventListener("pointerup", stopPaint);
  canvas.addEventListener("pointercancel", stopPaint);

  canvas.addEventListener("focus", () => {
    canvasFocused = true;
    drawEditor();
    updateStatus();
  });
  canvas.addEventListener("blur", () => {
    canvasFocused = false;
    drawEditor();
  });

  function selectColor(colId: string) {
    currentColor = colId;
    paletteBtns.forEach(b => b.setAttribute("aria-checked", b.dataset.col === colId ? "true" : "false"));
  }

  canvas.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") keyC = Math.min(15, keyC + 1);
    else if (e.key === "ArrowLeft") keyC = Math.max(0, keyC - 1);
    else if (e.key === "ArrowDown") keyR = Math.min(15, keyR + 1);
    else if (e.key === "ArrowUp") keyR = Math.max(0, keyR - 1);
    else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      pushHistory();
      if (mode === "fill") floodFill(keyR, keyC, currentColor);
      else paintAt(keyR, keyC, mode === "erase" ? "1" : currentColor);
      persist();
      drawPreview();
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      pushHistory();
      paintAt(keyR, keyC, "1");
      persist();
      drawPreview();
    } else if (e.key >= "1" && e.key <= "9") {
      selectColor(String(Number(e.key) - 1));
    } else return;
    e.preventDefault();
    drawEditor();
    updateStatus();
  });

  paletteBtns.forEach(btn => btn.addEventListener("click", () => selectColor(btn.dataset.col!)));

  toolBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.tool!;
      if (t === "mirror") {
        mirror = !mirror;
        btn.setAttribute("aria-pressed", mirror ? "true" : "false");
        return;
      }
      mode = t as "pen" | "erase" | "fill";
      toolBtns.forEach(b => {
        if (b.dataset.tool !== "mirror") {
          b.setAttribute("aria-pressed", b.dataset.tool === mode ? "true" : "false");
        }
      });
    });
  });

  document.getElementById("badge-random")!.addEventListener("click", () => {
    pushHistory();
    const rng = makeRng(Date.now());
    const accent = String(3 + Math.floor(rng() * 6));
    const g = new Array(256).fill("1");
    for (let r = 2; r <= 13; r++) {
      for (let c = 0; c < 8; c++) {
        if (rng() < 0.42) {
          g[r * 16 + c] = accent;
          g[r * 16 + (15 - c)] = accent;
        }
      }
    }
    grid = g;
    persist();
    drawEditor();
    drawPreview();
    updateStatus();
  });

  document.getElementById("badge-reset")!.addEventListener("click", () => {
    pushHistory();
    grid = defaultCardGrid().split("");
    persist();
    drawEditor();
    drawPreview();
    updateStatus();
  });

  document.getElementById("badge-clear")!.addEventListener("click", () => {
    pushHistory();
    grid = new Array(256).fill("1");
    persist();
    drawEditor();
    drawPreview();
    updateStatus();
  });

  const doUndo = () => {
    if (history.length === 0) return;
    grid = history.pop()!.split("");
    persist();
    drawEditor();
    drawPreview();
    updateStatus();
  };
  document.getElementById("badge-undo")!.addEventListener("click", doUndo);

  const onKeyUndo = (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      doUndo();
    }
  };
  document.addEventListener("keydown", onKeyUndo);

  nameInput.addEventListener("input", () => {
    state.card.name = nameInput.value.slice(0, 22);
    saveCard();
    drawPreview();
  });

  document.getElementById("badge-dl-btn")!.addEventListener("click", () => {
    const ser = new XMLSerializer();
    const clone = previewSvg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", "320");
    clone.setAttribute("height", "480");
    const svgText = `<?xml version="1.0" encoding="UTF-8"?>\n` + ser.serializeToString(clone);
    const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = "gzvs-pixel-card.svg";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  });

  const ro = new ResizeObserver(drawEditor);
  ro.observe(canvas);
  state.routeCleanup.push(() => {
    ro.disconnect();
    document.removeEventListener("keydown", onKeyUndo);
  });

  drawEditor();
  drawPreview();
  updateStatus();
}

export function renderNotFound(main: HTMLElement) {
  document.title = "Not found" + DATA.copy.siteTitleSuffix;
  const ch = window.innerWidth >= 768 ? 16 : 8;
  main.innerHTML = `
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full">
          ${svgBitmapText("404", ch, DATA.tokens.sodium, { className: "notfound-bitmap", ariaHidden: true, bold: true })}
          <h1 class="t-h1" tabindex="-1">Nothing at this address.</h1>
          <div style="margin-top:32px;">
            <a class="btn-text t-lead u-anim" href="#/">(Back to the front page)</a>
          </div>
        </div>
      </div>
    </section>
  `;
}
