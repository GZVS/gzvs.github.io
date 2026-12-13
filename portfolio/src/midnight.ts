import { DATA, type ProjectItem } from "./data";
import { esc } from "./renderers";

const featuredIds = ["minimmr", "gitloom", "cloudless"];
const projects = [
  ...featuredIds.flatMap(id => DATA.projects.filter(project => project.id === id)),
  ...DATA.projects.filter(project => !featuredIds.includes(project.id))
];

const screenshots: Partial<Record<string, { src: string; width: number; height: number; alt: string }>> = {
  gitloom: {
    src: "/assets/gitloom-review-workspace.webp",
    width: 920,
    height: 582,
    alt: "GitLoom Review Workspace with repository history, branch comparisons and release notes"
  },
  cloudless: {
    src: "/assets/cloudless-workspace.jpg",
    width: 1280,
    height: 720,
    alt: "Cloudless running Phi-4 locally, with the conversation and model library visible"
  },
  neurotalos: {
    src: "/assets/neurotalos-time-machine.webp",
    width: 1440,
    height: 900,
    alt: "NeuroTalos Iris Time Machine showing a before-and-after comparison of saved assessments"
  }
};

function projectCard(project: ProjectItem) {
  const titleId = `showcase-${esc(project.id)}-title`;
  const screenshot = project.screenshot ?? screenshots[project.id];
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
      <a class="midnight-project-link" href="#/projects/${esc(project.id)}">View ${esc(project.name)} <span aria-hidden="true">→</span></a>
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
            <p class="midnight-profile-specialty">I build solutions for Dynamics 365 F&amp;O, develop data pipelines in Azure Synapse, and build tools around AI agents.</p>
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

        <section class="project-showcase" id="projects-home" aria-labelledby="projects-home-title">
          <header class="glass-heading">
            <div>
              <h2 id="projects-home-title">Project showcase</h2>
              <p>Desktop apps, browser extensions, and local AI tools.</p>
            </div>
            <a class="glass-link" href="#/projects">Browse and filter projects <span aria-hidden="true">→</span></a>
          </header>
          <div class="showcase-grid">
            ${projects.map(projectCard).join("")}
          </div>
        </section>
      </div>
    </section>
  `;
}
