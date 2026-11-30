import { copyFile, cp } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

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
await copyFile(join(output, 'index.html'), join(site, 'index.html'));
