import { DATA, type ProjectItem } from "./data";
import { esc, svgBitmapText } from "./renderers";

const defaultProject = DATA.projects.find(project => project.id === "gitloom") ?? DATA.projects[0];
const projects = [defaultProject, ...DATA.projects.filter(project => project !== defaultProject)];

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
  const repository = project.id === "gitloom" ? project.links[0]?.href : undefined;
  const screenshot = project.screenshot ?? screenshots[project.id];
  const preview = screenshot
    ? `<img data-preview="${esc(project.id)}" src="${esc(screenshot.src)}" width="${screenshot.width}" height="${screenshot.height}" alt="${esc(screenshot.alt)}">`
    : `<div class="midnight-project-emblem">
        ${project.iconSrc
          ? `<img src="${esc(project.iconSrc)}" alt="" width="68" height="68">`
          : `<span aria-hidden="true">${esc(project.monogram ?? project.name.slice(0, 2))}</span>`}
        <p>${esc(project.highlights[0])}</p>
      </div>`;
  return `
    <p class="midnight-project-tag">${esc(project.platform.replace(" Desktop", ""))} · ${esc(project.status)}</p>
    <h2 id="midnight-project-title">${esc(project.name)}</h2>
    <p class="midnight-project-summary">${esc(project.id === "gitloom"
      ? "Inspect commits, compare branches and export reports in a native, offline Git workspace."
      : project.summary)}</p>
    <div class="midnight-project-preview">${preview}</div>
    <a class="midnight-project-link" href="${esc(repository ?? `#/projects/${project.id}`)}"${repository ? ' target="_blank" rel="noopener noreferrer"' : ""}>View ${esc(project.name)} <span aria-hidden="true">${repository ? "↗" : "→"}</span></a>
  `;
}

export function renderMidnightShowcase() {
  const { brand, email, fullName, github, role } = DATA.meta;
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

        <aside class="midnight-sidebar" aria-label="Projects">
          <div class="midnight-brand" role="img" aria-label="${esc(brand)}">${svgBitmapText(brand, 5, "currentColor", { fluid: true, ariaHidden: true, bold: true })}</div>
          <div class="midnight-picker" role="group" aria-label="Select a project">
            ${projects.map(project => `<button type="button" data-midnight-project="${project.id}" aria-controls="midnight-project" aria-pressed="${project === defaultProject}">${esc(project.name)}</button>`).join("")}
          </div>
          <a class="midnight-github" href="${esc(github)}" target="_blank" rel="noopener noreferrer">GitHub profile <span aria-hidden="true">↗</span></a>
        </aside>

        <article class="midnight-project" id="midnight-project" aria-labelledby="midnight-project-title" aria-live="polite">
          ${projectCard(defaultProject)}
        </article>
      </div>
    </section>
  `;
}

export function bindMidnightShowcase(main: HTMLElement) {
  const card = main.querySelector<HTMLElement>("#midnight-project")!;
  const buttons = main.querySelectorAll<HTMLButtonElement>("[data-midnight-project]");

  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      const project = projects.find(item => item.id === button.dataset.midnightProject);
      if (!project) return;

      for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
      card.innerHTML = projectCard(project);
    });
  }
}
