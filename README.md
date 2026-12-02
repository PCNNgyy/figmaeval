# FigmaEval

English | [简体中文](README.zh-CN.md)

[Browse all 84 tasks](https://pcnngyy.github.io/figmaeval/#dataset) · [Download native Figma files](https://github.com/PCNNgyy/figmaeval/releases/tag/dataset-native-2026-12-02) · [Evaluation protocol](benchmark/docs/evaluation.md) · [Benchmark code](benchmark/) · [Paper PDF](https://pcnngyy.github.io/figmaeval/paper/figmaeval.pdf)

Benchmark implementation and interactive project page for **FigmaEval: A Benchmark for Evaluating AI Agents in Professional UI Design**.

## Get the dataset

1. [Browse the task catalog](https://pcnngyy.github.io/figmaeval/#dataset). Search by title or filter by platform and category; each task has a readable brief and its required screens.
2. Download a native `.fig` file, or the [complete native archive](https://github.com/PCNNgyy/figmaeval/releases/download/dataset-native-2026-12-02/figmaeval-native-tasks.zip), and import it into your own Figma Drafts. These files contain the task, Foundations, components and media. They do not contain model-generated answers.
3. Read the task and design in your own Workspace. You need a Figma account to import or edit; you do **not** need Claude Code, API keys or the evaluation harness to get started with the dataset.

Public Figma links provide a second route. The catalog labels links that require access and includes the check date. Some historical references are run copies; prefer the reviewed native download for a clean starter. The release includes per-file SHA-256 checksums and a provenance manifest.

The [text edition](benchmark/dataset/README.md) contains all 84 design briefs and the 783-screen inventory as Markdown and JSON. The [evaluation guide](benchmark/docs/evaluation.md) explains visual judging, native layer evidence, and the limits of Auto Layout verification.

The [benchmark](benchmark/README.md) includes native Figma inference, three-judge rubric scoring, and the blinded human Arena framework. To run it, start in the `benchmark/` directory and follow its setup instructions. The Arena ships with synthetic examples. Live rounds, ballots, and reviewer data are private runtime inputs.

## Project website

The homepage leads with the dataset, a native starter preview, direct Figma access and native downloads. The searchable 84-task catalog links to complete task detail pages. Research examples, model comparisons, the recorded Foodgo sequence, results and paper remain below the dataset. The site builds to static files for GitHub Pages.

## Website development

Requires Node.js 22.23.4 or later.

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run preview
```

## Content

Edit `src/data/paper.ts` for project links, author names, model results, task examples, and replay steps. Set `project.arxiv` to the official arXiv abstract URL when available; the paper buttons otherwise open `public/paper/figmaeval.pdf`.

Model scores reproduce the eleven-model main results table in the supplied paper. Overall rubric percentages use the 53-point total; six dimension percentages use their respective maximum scores. The gallery uses standalone PNG exports of the frames featured in the paper. Each preview preserves the entire frame and links to the original image. The process viewer shows five selected observations from a recorded Foodgo run, with playback controls for browsing the sequence.

The site contains the released task corpus, selected presentation images and paper-level aggregate results. It has no Arena service, database, ballots, reviewer records, run logs, credentials or runtime snapshots. Native files are distributed as GitHub Release assets so cloning the website does not download the binary dataset.

## GitHub Pages

The Pages workflow builds the website at the repository root and deploys its static output. Enable **Settings → Pages → Source → GitHub Actions** in the destination repository. Configure `SITE_URL` and `BASE_PATH` for manual builds:

```sh
SITE_URL=https://pcnngyy.github.io BASE_PATH=/figmaeval/ npm run build
```

The project page is published at `https://pcnngyy.github.io/figmaeval/`. The generated `dist/` directory can also be served by any static host. Local development uses `http://localhost:4321/figmaeval/`. This repository contains no Sites hosting identity or account configuration.
