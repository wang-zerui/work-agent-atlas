# Work Agent Atlas

A product-oriented map of 2025–2026 research relevant to Claude Cowork, Codex Work, ChatGPT Work, WorkBuddy, computer-use agents, long-running workflows, proactive and always-on agents, and multi-model collaboration.

## What is included

- 89 venue-verified work-agent papers from the source review
- 7 focused multi-model / multi-agent collaboration papers
- 37 cross-venue papers on long-running, persistent, proactive, event-driven, ambient, lifelong, and always-on agents
- Evidence-status labels separating archival conferences, workshops, and preprints
- Search, year/venue/family filters, dark theme, paper detail drawer
- Capability map, topic taxonomy, full research synthesis, collaboration taxonomy, and practical reading roadmap

## Local development

```bash
npm run build
npm run serve
```

Open <http://localhost:4173>.

## Data refresh

The committed dataset is deployable by itself. To refresh it from the sibling research artifact, run:

```bash
npm run data -- ../work-agent-research/icml-iclr-reading-list.md
```

Commit the regenerated `data/papers.js` so GitHub Pages remains dependency-free.

## Deployment

The repository contains a GitHub Actions workflow for Pages. Configure the repository Pages source to **GitHub Actions**, then push to `main` or `master`.

## Method

The main atlas contains only ICML / ICLR 2025–2026 main-conference papers. The separate Always-on & Proactive Agents column expands to cross-venue 2025–2026 work and visibly distinguishes conference papers, workshop papers, and preprints. Papers link to primary PMLR, OpenReview, ACL Anthology, or arXiv records.

The full inclusion criteria, taxonomy, findings, and limitations are in [`research/always-on-agents-review.md`](research/always-on-agents-review.md).
