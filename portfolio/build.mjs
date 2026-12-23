import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import { DATA } from './src/data.ts';

const source = fileURLToPath(new URL('.', import.meta.url));
const site = fileURLToPath(new URL('..', import.meta.url));
const output = join(source, 'dist');

await build({
  root: source,
  configFile: false,
  publicDir: false,
  build: {
    outDir: output,
    emptyOutDir: true,
    assetsDir: 'assets/portfolio',
  },
});

await cp(join(output, 'assets/portfolio'), join(site, 'assets/portfolio'), { recursive: true });

const origin = 'https://gzvs.github.io';
const template = await readFile(join(output, 'index.html'), 'utf8');
const { fullName, role, github, linkedin, portraitSrc } = DATA.meta;
const person = {
  '@type': 'Person', name: fullName, jobTitle: role, url: origin + '/',
  image: origin + portraitSrc, sameAs: [github, linkedin]
};
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const projectPath = project => '/projects/' + project.id + '/';
const withSchema = (html, schema) => html.replace('</head>', () =>
  '  <meta name="twitter:card" content="summary_large_image">\n' +
  '  <script type="application/ld+json">' +
  JSON.stringify({ '@context': 'https://schema.org', ...schema }).replaceAll('<', '\\u003c') +
  '</script>\n</head>');

const directory = DATA.projects.map(p => `<a href="${projectPath(p)}">${escape(p.name)}</a>`).join(' · ');
await writeFile(join(site, 'index.html'), withSchema(template, person)
  .replace('</noscript>', `<nav aria-label="Projects">${directory}</nav></noscript>`));

for (const project of DATA.projects) {
  const path = projectPath(project);
  const url = origin + path;
  const image = origin + (project.screenshot?.src ?? project.iconSrc ?? portraitSrc);
  const title = escape(project.name + ' — ' + fullName);
  const description = escape(project.summary);
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta property="og:title" content=")[^"]*/, '$1' + title)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, '$1' + description)
    .replace(/(<meta property="og:image" content=")[^"]*/, '$1' + image)
    .replaceAll('"' + origin + '/"', '"' + url + '"')
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript>
      <section class="sec"><h1>${escape(project.name)}</h1>
        <p>${escape(project.description)}</p><a href="/">All projects</a>
      </section></noscript>`);
  await mkdir(join(site, path), { recursive: true });
  await writeFile(join(site, path, 'index.html'), withSchema(html, {
    '@type': 'SoftwareApplication', name: project.name, description: project.description,
    url, image, author: person, operatingSystem: project.platform, screenshot: project.screenshot && image
  }));
}

const sitemapPath = join(site, 'sitemap.xml');
const sitemap = (await readFile(sitemapPath, 'utf8')).replace(/^  <url><loc>https:\/\/gzvs\.github\.io\/projects\/.*\n/gm, '');
const entries = DATA.projects.map(p => `  <url><loc>${origin}${projectPath(p)}</loc></url>`).join('\n');
await writeFile(sitemapPath, sitemap.replace('</urlset>', entries + '\n</urlset>'));
