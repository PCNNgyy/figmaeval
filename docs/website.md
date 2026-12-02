# Project Website Development & Maintenance

This document describes how to develop, update, build, and deploy the static FigmaEval project website ([pcnngyy.github.io/figmaeval](https://pcnngyy.github.io/figmaeval/)) hosted from the repository root.

The homepage prioritizes the dataset, native `.fig` starter downloads, direct Figma access, and the searchable 84-task catalog (with dedicated detail pages under `src/pages/tasks/[id].astro`). Research examples, model comparisons, the recorded Foodgo process viewer, evaluation results, and paper details follow below the dataset section. The site compiles to static assets for GitHub Pages.

## Local Development

Requires **Node.js 22.23.4** or later.

Install dependencies and start the local development server:

```sh
npm ci
npm run dev
```

Local development is served at `http://localhost:4321/figmaeval/`.

Build and preview the production static site:

```sh
npm run build
npm run preview
```

Run TypeScript and Astro checks without emitting build artifacts:

```sh
npm run check
```

## Content Configuration & Maintenance

- **Project metadata, authors, results, and examples (`src/data/paper.ts`)**:
  - Edit `src/data/paper.ts` to update project links, author names, affiliations, model scores, featured task examples, and Foodgo replay steps.
  - Set `project.arxiv` to the official arXiv abstract URL when available; otherwise paper buttons fall back to `public/paper/figmaeval.pdf`.
  - Model scores reproduce the 11-model main results table from the paper (`Table 2`). Overall rubric percentages normalize by the 53-point total; the six dimension percentages normalize by each dimension's respective maximum score (`8, 15, 12, 4, 10, 4`).
  - The qualitative gallery uses standalone PNG exports of frames featured in the paper (`public/assets/frames/`). Each preview preserves the entire frame and links to the original image.
  - The process viewer displays five selected screenshot observations from a recorded Foodgo run (`public/assets/process-*.png`) with playback controls.
- **Dataset catalog & availability (`src/data/dataset.ts`, `public/dataset/`)**:
  - Task metadata and briefs are read from `benchmark/dataset/tasks.json` and `benchmark/dataset/tasks/*.md`.
  - Native `.fig` download links, checksums, bundle metadata, and public Figma link verification statuses live in `public/dataset/availability.json` and `public/dataset/link-access.json`.
  - Native `.fig` files are distributed as GitHub Release assets (`dataset-native-2026-12-02` via `dataset-release/native-v1.json` and `scripts/publish-native-dataset.py`), so cloning the repository does not download the binary dataset.
- **Scope exclusions**:
  - The website includes the released task corpus, selected presentation figures, and paper-level aggregate results. It contains no Arena service, database, ballots, reviewer records, run logs, credentials, or runtime snapshots.

## GitHub Pages Deployment

The GitHub Actions workflow [`.github/workflows/astro.yml`](../.github/workflows/astro.yml) builds the website at the repository root and deploys its static output on pushes to `main`.

1. In the target repository, set **Settings → Pages → Source** to **GitHub Actions**.
2. For manual builds targeting a custom origin or base path, set `SITE_URL` and `BASE_PATH`:

```sh
SITE_URL=https://pcnngyy.github.io BASE_PATH=/figmaeval/ npm run build
```

The live project website is published at `https://pcnngyy.github.io/figmaeval/`. The generated `dist/` directory can also be served by any static file host. This repository contains no Sites hosting identity or account configuration.

---

## 简体中文说明（网站本地开发与维护）

项目网站优先展示 84 道题库、原生 `.fig` 模板下载与 Figma 访问入口，并提供可搜索筛选的题目目录及独立题目详情页；研究示例、模型对比、Foodgo 设计过程回放、评测结果与论文信息位于数据集之后。

### 本地开发

需要 **Node.js 22.23.4** 或更新版本：

```sh
npm ci
npm run dev
```

本地开发地址为 `http://localhost:4321/figmaeval/`。构建并预览静态网站：

```sh
npm run build
npm run preview
```

### 内容维护

- 项目链接、作者信息、模型结果、任务示例和回放步骤位于 `src/data/paper.ts`。有正式 arXiv 摘要页时，可将 `project.arxiv` 设为其地址；否则论文按钮会打开 `public/paper/figmaeval.pdf`。
- 模型分数对应论文中包含 11 个模型的主要结果表：总体量表百分比以 53 分为满分，六个维度百分比分别以各维度满分计算。
- 示例画廊使用论文界面的独立 PNG 导出图，过程回放展示一次 Foodgo 运行中选取的五个观察画面。
- 网站不包含 Arena 服务、数据库、投票、评审者记录、运行日志、凭证或运行时快照；原生 `.fig` 文件通过 GitHub Release 附件分发，克隆仓库时不会下载二进制数据集。

### GitHub Pages 部署

Pages 工作流 [`.github/workflows/astro.yml`](../.github/workflows/astro.yml) 在仓库根目录构建并部署静态输出。请在目标仓库中将 **Settings → Pages → Source** 设为 **GitHub Actions**。手动构建可通过环境变量配置站点地址与路径：

```sh
SITE_URL=https://pcnngyy.github.io BASE_PATH=/figmaeval/ npm run build
```

生成的 `dist/` 目录也可部署到其他静态托管服务。本仓库不包含 Sites 托管身份或账号配置。
