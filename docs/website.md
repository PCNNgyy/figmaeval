# Website development and research data

The website uses Astro 7, TypeScript and static GitHub Pages output. The project base is `/figmaeval/`; internal routes and assets must use `import.meta.env.BASE_URL`.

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


## Pages

- `/`: research narrative, actual outputs, findings, preview tables and selected tasks.
- `/leaderboard/`: the paper's rubric results and separate human preferences; searchable rankings and dimension comparisons.
- `/dataset/`: the complete task catalog, shareable filters and native downloads.
- `/gallery/`: five selected screen comparisons from two models, plus five recorded Foodgo observations.
- `/methodology/`: paper protocol, rubric dimensions, evidence and release limitations.
- `/docs/`: real release commands and links to maintained benchmark documentation.
- `/tasks/task-001/` through `/tasks/task-084/`: complete briefs, required screen inventory and resource links.

Legacy homepage hashes (`#dataset`, `#downloads`, `#results`, `#showcase`, `#process`, `#evaluation`, `#benchmark`, `#overview`) redirect to dedicated pages in the browser, with static fallback links for readers without JavaScript. `#paper` remains on the homepage. `sitemap.xml` includes all canonical routes.

## Shared sources

`src/data/paper.ts` holds the paper metadata, original Table 2 numeric records, existing five gallery examples and five observed replay steps. Authors and affiliations follow public arXiv v1 (2611.32321), with the project author's confirmation. `public/paper/figmaeval.pdf` is that same public version.

`src/data/research.ts` derives statistics, citation and verified task/gallery relationships. Only three of the five gallery examples have verified task-ID mappings. The two other historical example names remain unchanged; do not invent mappings from visual resemblance.

`benchmark/dataset/tasks.json` and the 84 captured Markdown briefs are the task source of truth. Do not modify raw task text, numeric scores or original images for visual reasons. `public/dataset/availability.json` and `link-access.json` record actual native downloads and anonymous public-read-only checks, including timestamps.

`npm run build` first generates `public/data/model-results.csv` from the same original numeric records. No model experiments run during website builds. The task explorer stores `q`, `platform`, `domain`, and `screens` in the URL; leaderboard and gallery selections are shareable too.

## Components and styles

`SiteLayout` owns navigation, metadata, footer and the accessible image dialog. `Stats`, `TaskCard`, `Pipeline`, `Citation`, `GalleryWorkspace`, `Replay`, and `PageHeading` are shared components. `platform.css` contains the new visual tokens, layouts and responsive rules; `global.css` retains the original comparison/replay primitives. `platform.ts` initializes only the controls present on each page. There is no new runtime server, database or frontend framework dependency.

The primary brand accent remains purple. Model comparison A uses purple; B uses slate. Dimension bars always share a 0–100 scale, with a numerical table as an alternative. Main rubric and human preference rankings stay separate.

## Visual assets

All UI outputs are actual existing frame exports. `public/assets/previews/` contains smaller WebP derivatives; full original PNGs open on demand in the image dialog. `public/assets/tasks/` thumbnails come from the native starter files' embedded task-brief previews. They are instruction pages, not model outputs or reference answers. Some historical original Figma URLs point to run copies; clean `.fig` downloads remain preferred starting files.

The 1200 × 630 `public/assets/og-figmaeval.png` is used for social sharing and the README teaser. It combines the real Foodgo outputs and the site's brand. To regenerate, install Playwright in your authoring environment and run `node scripts/render-social-card.mjs`. Optional `PLAYWRIGHT_MODULE` and `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` point to an existing installation. This optional authoring tool is not run during CI builds.

## Validate and review

```sh
npm ci
npm run build
npm run preview -- --port 4362
```

Check all six main pages and a task detail at desktop and mobile widths. Verify search/filter URL persistence, ranking order, comparison controls, modal keyboard focus, replay, direct nested-route access, downloads and legacy hash redirects. Do not claim full WCAG certification from a smoke check.

The Pages deployment workflow remains main-only. `.github/workflows/website-review.yml` builds PRs and redesign branches and provides a static artifact for review, without publishing them. Obtain approval before merging this redesign into main, as requested in the redesign brief.

## GitHub Pages Deployment

The GitHub Actions workflow [`.github/workflows/astro.yml`](../.github/workflows/astro.yml) builds the website at the repository root and deploys its static output on pushes to `main`.

1. In the target repository, set **Settings → Pages → Source** to **GitHub Actions**.
2. For manual builds targeting a custom origin or base path, set `SITE_URL` and `BASE_PATH`:

```sh
SITE_URL=https://pcnngyy.github.io BASE_PATH=/figmaeval/ npm run build
```

The live project website is published at `https://pcnngyy.github.io/figmaeval/`. The generated `dist/` directory can also be served by any static file host. This repository contains no Sites hosting identity or account configuration.

---

## 简体中文说明

新版官网以研究定位和真实 Agent 设计成果为首页主线；排行榜、题库、设计画廊、评测方法和文档分别使用独立页面。84 道题的详情链接与旧首页锚点继续兼容，保留原生下载、公开只读 Figma 链接、模型比较和 Foodgo 回放。

### 本地开发与构建

需要 Node.js 22.23.4 或更新版本，在仓库根目录运行：

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

本地地址为 `http://localhost:4321/figmaeval/`。构建会先从共享分数记录生成 CSV，再输出静态网站。

### 内容维护

项目元数据、模型分数、示例和观察步骤位于 `src/data/paper.ts`；公开论文版本、统计、引用和已核实的任务关联位于 `src/data/research.ts`。作者与机构采用已确认的 arXiv v1。原始任务说明由 `benchmark/dataset/` 提供，下载和权限状态由 `public/dataset/` 维护。网站不包含评审者、投票、凭证或私有运行日志；原生 `.fig` 通过 GitHub Release 分发。

### 部署

将 Settings → Pages → Source 设为 GitHub Actions。`.github/workflows/astro.yml` 仅在主分支部署；审阅分支只生成构建产物，不替换主站。手动构建时运行：

```sh
SITE_URL=https://pcnngyy.github.io BASE_PATH=/figmaeval/ npm run build
```

静态输出位于 `dist/`，也可用于其他静态托管。本仓库不包含 Sites 托管身份或账号配置。
