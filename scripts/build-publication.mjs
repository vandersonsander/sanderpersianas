import { cp, mkdir, realpath, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDirectory = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const outputDirectory = join(projectDirectory, 'dist');
const publicPaths = [
  'index.html',
  'assets/styles.css',
  'assets/quote-form.js',
  'assets/fonts',
  'assets/images',
];

await mkdir(outputDirectory, { recursive: true });
if (await realpath(outputDirectory) !== outputDirectory) {
  throw new Error('The publication directory must be inside the project.');
}

await rm(outputDirectory, { recursive: true });
await mkdir(join(outputDirectory, 'assets'), { recursive: true });

await Promise.all(publicPaths.map((entry) => cp(
  join(projectDirectory, entry),
  join(outputDirectory, entry),
  { recursive: true },
)));

console.log('Publication files ready in dist/');
