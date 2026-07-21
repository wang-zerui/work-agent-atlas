# Work Agent Atlas

A product-oriented map of ICML / ICLR 2025–2026 research relevant to Claude Cowork, Codex Work, ChatGPT Work, WorkBuddy, computer-use agents, long-running workflows, and multi-model collaboration.

## What is included

- 89 venue-verified work-agent papers from the source review
- 7 focused multi-model / multi-agent collaboration papers
- Search, year/venue/family filters, dark theme, paper detail drawer
- Capability map, collaboration taxonomy, and practical reading roadmap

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

Only ICML / ICLR 2025–2026 main-conference papers are included. Papers link to PMLR, ICLR Proceedings, ICML/ICLR Virtual, or confirmed OpenReview conference pages.
