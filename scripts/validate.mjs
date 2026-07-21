import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const required = ['index.html', 'styles.css', 'app.js', 'data/papers.js', '.nojekyll'];
for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) throw new Error(`Missing ${file}`);
}

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/papers.js'), 'utf8'), context);
const papers = context.window.ATLAS_DATA?.papers || [];
if (papers.length < 90) throw new Error(`Expected at least 90 papers, got ${papers.length}`);
if (new Set(papers.map((p) => p.url)).size !== papers.length) throw new Error('Duplicate paper URLs found');
for (const paper of papers) {
  if (!/^https:\/\//.test(paper.url)) throw new Error(`Invalid URL for ${paper.title}`);
  if (![2025, 2026].includes(paper.year)) throw new Error(`Out-of-scope year for ${paper.title}`);
}
console.log(`Validated ${papers.length} unique papers and ${required.length} site assets.`);
