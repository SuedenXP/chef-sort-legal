import { readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'dist');
const settings = JSON.parse(await readFile(resolve(root, 'site.config.json'), 'utf8'));
if (typeof settings.silvesterBingoBanner !== 'boolean') {
  throw new Error('site.config.json: silvesterBingoBanner must be true or false.');
}

await mkdir(output, { recursive: true });
// Explicit public allowlist: never publish project files, credentials or originals.
for (const name of [
  'index.html', 'style.css', 'language.js', 'app-ads.txt', 'site-assets', 'play', 'datenschutz',
  'datenschutz-website', 'impressum', 'terms', 'daten-loeschen', 'delete-data',
  'my-trading-train'
]) {
  await cp(resolve(root, name), resolve(output, name), { recursive: true });
}

let html = await readFile(resolve(root, 'index.html'), 'utf8');
const christmasDownloads = /\s*<aside class="letter-download" id="weihnachtsvorlagen"[\s\S]*?<\/aside>/;
html = html.replace(christmasDownloads, '');
const banner = /<!-- download-banner:start -->[\s\S]*?<!-- download-banner:end -->/g;
const bannerCount = [...html.matchAll(banner)].length;
if (bannerCount > 1 || (settings.silvesterBingoBanner && !bannerCount)) {
  throw new Error('Expected exactly one download banner when enabled.');
}
if (!settings.silvesterBingoBanner) {
  html = html.replace(banner, '');
  // Remove only seasonal build copies, including those left by a previous build.
  for (const file of [
    'downloads/silvester-bingo.pdf',
    'downloads/silvester-familienbingo.pdf',
    'reise/a/bilder/blatt-silvester-bingo.webp',
    'reise/a/bilder/blatt-silvester-familienbingo.webp',
    'silvester-promotion.js',
    'silvester-promotion.css'
  ]) {
    await rm(resolve(output, 'site-assets', file), { force: true });
  }
}
await writeFile(resolve(output, 'index.html'), html);
console.log(`Public website prepared; New Year's Eve bingo banner ${settings.silvesterBingoBanner ? 'enabled' : 'disabled'}.`);
