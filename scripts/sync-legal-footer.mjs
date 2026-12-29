import { readFile, writeFile } from 'node:fs/promises';

const preview = await readFile('.local-preview/public/index.html', 'utf8');
const rootFile = 'index.html';
const root = await readFile(rootFile, 'utf8');
const match = preview.match(/<nav class="legal-nav"[\s\S]*?<\/nav>/);
if (!match) throw new Error('Grouped legal navigation not found in local preview.');
const updated = root.replace(/<nav class="legal-nav"[\s\S]*?<\/nav>/, match[0]);
if (updated === root) throw new Error('Legal navigation not found in public homepage.');
await writeFile(rootFile, updated, 'utf8');
