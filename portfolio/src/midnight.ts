import { DATA, type ProjectItem } from "./data";
import { esc } from "./renderers";

const featuredIds = ["gitloom", "cloudless", "spartan-shield"];

function cardsFor(ids: string[]) {
  return ids.flatMap(id => DATA.projects.filter(project => project.id === id)).map(projectCard).join("");
}

function projectCard(project: ProjectItem) {
  const titleId = `showcase-${esc(project.id)}-title`;
  const screenshot = project.screenshot;
  const preview = screenshot
    ? `<img loading="lazy" decoding="async" src="${esc(screenshot.src)}" width="${screenshot.width}" height="${screenshot.height}" alt="${esc(screenshot.alt)}">`
    : `<div class="midnight-project-emblem" aria-hidden="true">
        ${project.iconSrc
          ? `<img loading="lazy" src="${esc(project.iconSrc)}" alt="" width="68" height="68">`
          : `<span>${esc(project.monogram ?? project.name.slice(0, 2))}</span>`}
      </div>`;
  return `
    <article class="midnight-project${featuredIds.includes(project.id) ? " showcase-card-featured" : ""}" aria-labelledby="${titleId}">
      <div class="midnight-project-preview">${preview}</div>
      <p class="midnight-project-tag">${esc(project.platform)} · ${esc(project.status)}</p>
      <h3 id="${titleId}">${esc(project.name)}</h3>
      <p class="midnight-project-summary">${esc(project.summary)}</p>
      <a class="midnight-project-link" href="/projects/${esc(project.id)}/">View ${esc(project.name)} <span aria-hidden="true">→</span></a>
    </article>
  `;
}

function desktopProjects() {
  const links = [
    ["ergon", "Sales orders and stock checks"],
    ["agentdna", "Visual builder for rule-based agents"],
    ["gitloom", "Git review workspace for macOS"],
  ];
  return links.map(([id, caption]) => {
    const project = DATA.projects.find(item => item.id === id);
    if (!project?.screenshot) return "";
    return `<a href="/projects/${id}/">
      <div class="desktop-shot"><img src="${esc(project.screenshot.src)}" alt=""></div>
      <strong>${esc(project.name)} <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M3 19 18 4M4 4h14v14"/></svg></strong>
      ${esc(caption)}
    </a>`;
  }).join("");
}

export function renderMidnightShowcase() {
  const { email, fullName, role } = DATA.meta;
  return `
    <section class="midnight-showcase" data-surface="ink" aria-label="Profile and featured projects">
      <div class="midnight-layout">
        <div class="desktop">
          <section class="bio-window" aria-labelledby="midnight-profile-name">
            <div class="titlebar">About Me</div>
            <div class="bio-body">
              <div class="bio-media">
                <figure class="bio-photo">
                  <canvas class="portrait-canvas" id="home-portrait-canvas" role="img" aria-label="Portrait of Georgios Zacharidis with the GZVS logo and motto VS stands for Virtutem Sequere"></canvas>
                </figure>
                <details class="midnight-effects">
                  <summary>Portrait effects</summary>
                  <div class="scrubber-wrap">
                    <div class="scrubber-head">
                      <label class="t-micro" for="home-res-scrubber">Pixel resolution</label>
                      <output class="t-micro tnum" id="home-res-output" for="home-res-scrubber">Original</output>
                    </div>
                    <input class="scrubber-input" type="range" id="home-res-scrubber" min="0" max="3" step="1" value="3">
                    <button type="button" class="chip-toggle t-micro" id="home-quant-btn" aria-pressed="false">4-colour raster</button>
                  </div>
    </details>
              </div>
              <div>
                <h1 id="midnight-profile-name">Hello, I'm ${esc(fullName)}.</h1>
                <p class="bio-role">${esc(role)}</p>
                <p>I connect Dynamics 365 Finance &amp; Operations with Azure data pipelines and build tools that make agent decisions easier to inspect.</p>
              </div>
            </div>
          </section>
          <nav class="shortcuts" aria-label="Desktop shortcuts">
            <a href="#/stack"><svg viewBox="0 0 100 80"><path d="M5 8H40L49 17H94V73H5Z" fill="#ffb951" stroke="#111020" stroke-width="3"/><path d="M6 27H94V73H6Z" fill="#ffe47a" stroke="#111020" stroke-width="3"/><path d="M40 40v9m18-9v9M37 54q12 13 24 0" fill="none" stroke="#111020" stroke-width="4"/></svg><span>My Stack</span></a>
            <a href="mailto:${esc(email)}"><svg viewBox="0 0 100 70"><g fill="#fff9eb" stroke="#141121" stroke-width="3"><path d="M5 5H95V65H5Z"/><path d="M5 65L50 30L95 65Z" fill="#ffa8ba"/><path d="M5 5L50 43L95 5Z"/></g></svg><span>Contact Me</span></a>
          </nav>
          <section class="work-window" aria-labelledby="selected-title">
            <h2 class="titlebar" id="selected-title">Selected Projects</h2>
            <div class="desktop-projects">${desktopProjects()}</div>
          </section>
          <a class="explore" href="#projects-home">Explore my projects ↓</a>
        </div>

        <section class="project-showcase" id="experience" aria-labelledby="experience-title">
          <header class="glass-heading">
            <div>
              <h2 id="experience-title">Enterprise experience</h2>
              <p>I extend Dynamics 365 F&amp;O with X++, connect systems through OData and REST APIs, and build data pipelines in Azure Synapse.</p>
              <p>Two personal projects explore problems I encounter in ERP work. How much stock is missing? When should a quote go to a manager?</p>
            </div>
          </header>
          <div class="showcase-grid experience-grid">${cardsFor(["ergon", "agentdna"])}</div>
        </section>

        <section class="project-showcase" id="projects-home" aria-labelledby="projects-home-title">
          <header class="glass-heading">
            <div>
              <h2 id="projects-home-title">Featured projects</h2>
              <p>Desktop apps, browser extensions, and local AI tools.</p>
            </div>
            <a class="glass-link" href="#/projects">All ${DATA.projects.length} projects <span aria-hidden="true">→</span></a>
          </header>
          <div class="showcase-grid">
            ${cardsFor(featuredIds)}
          </div>
        </section>
      </div>
    </section>
  `;
}
