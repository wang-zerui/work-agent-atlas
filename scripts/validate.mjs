import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const required = ['index.html', 'styles.css', 'app.js', 'data/papers.js', 'data/always-on.js', 'research/always-on-agents-review.md', '.nojekyll'];
for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) throw new Error(`Missing ${file}`);
}

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/papers.js'), 'utf8'), context);
const papers = context.window.ATLAS_DATA?.papers || [];
vm.runInNewContext(fs.readFileSync(path.join(root, 'data/always-on.js'), 'utf8'), context);
const alwaysData = context.window.ALWAYS_ON_DATA;
const alwaysPapers = alwaysData?.papers || [];
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
if (papers.length < 90) throw new Error(`Expected at least 90 papers, got ${papers.length}`);
if (new Set(papers.map((p) => p.url)).size !== papers.length) throw new Error('Duplicate paper URLs found');
for (const paper of papers) {
  if (!/^https:\/\//.test(paper.url)) throw new Error(`Invalid URL for ${paper.title}`);
  if (![2025, 2026].includes(paper.year)) throw new Error(`Out-of-scope year for ${paper.title}`);
}
if (alwaysPapers.length < 30) throw new Error(`Expected at least 30 always-on papers, got ${alwaysPapers.length}`);
if (new Set(alwaysPapers.map((p) => p.url)).size !== alwaysPapers.length) throw new Error('Duplicate always-on paper URLs found');
const validStatuses = new Set(['conference', 'workshop', 'preprint']);
const topicKeys = new Set(Object.keys(alwaysData.topics || {}));
for (const paper of alwaysPapers) {
  if (!/^https:\/\//.test(paper.url)) throw new Error(`Invalid always-on URL for ${paper.title}`);
  if (![2025, 2026].includes(paper.year)) throw new Error(`Out-of-scope always-on year for ${paper.title}`);
  if (!validStatuses.has(paper.status)) throw new Error(`Invalid evidence status for ${paper.title}`);
  if (!paper.topics?.length || paper.topics.some((topic) => !topicKeys.has(topic))) throw new Error(`Invalid topic for ${paper.title}`);
}
if (!html.includes('id="work-aipc"')) throw new Error('Missing Work AI PC column');
if (!html.includes('id="always-on"')) throw new Error('Missing Always-on research column');
if (!html.includes('data/always-on.js')) throw new Error('Always-on data is not loaded');
const paperIds = new Set(papers.map((paper) => paper.id));
const featuredIds = [...html.matchAll(/data-paper-id="([^"]+)"/g)].map((match) => match[1]);
for (const id of featuredIds) {
  if (!paperIds.has(id)) throw new Error(`Unknown featured paper ID ${id}`);
}
console.log(`Validated ${papers.length} atlas papers, ${alwaysPapers.length} always-on papers, ${featuredIds.length} Work AI PC links, and ${required.length} site assets.`);
