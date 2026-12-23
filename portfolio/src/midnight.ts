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

export function renderMidnightShowcase() {
  const { email, fullName, role } = DATA.meta;
  return `
    <section class="midnight-showcase" data-surface="ink" aria-label="Profile and featured projects">
      <div class="midnight-layout">
        <section class="midnight-profile" aria-labelledby="midnight-profile-name">
          <div class="midnight-profile-copy">
            <p class="midnight-profile-role">${esc(role)}</p>
            <h1 id="midnight-profile-name">${esc(fullName)}</h1>
            <p class="midnight-profile-specialty">I connect Dynamics 365 Finance &amp; Operations with Azure data pipelines and build tools that make agent decisions easier to inspect.</p>
            <div class="midnight-profile-actions">
              <a class="midnight-project-link" href="#projects-home">Explore my projects <span aria-hidden="true">↓</span></a>
              <a class="midnight-contact" href="mailto:${esc(email)}">Get in touch</a>
            </div>
          </div>
          <div class="midnight-profile-media">
            <figure class="midnight-portrait">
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
        </section>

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
