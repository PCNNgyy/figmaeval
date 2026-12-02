# FigmaEval

![FigmaEval: professional UI design benchmark with real agent outputs](public/assets/og-figmaeval.png)

<details>
<summary><strong>简体中文</strong></summary>

[浏览全部 84 道题](https://pcnngyy.github.io/figmaeval/#dataset) · [下载原生 Figma 文件](https://github.com/PCNNgyy/figmaeval/releases/tag/dataset-native-2026-12-02) · [评测协议](benchmark/docs/evaluation.md) · [评测代码](benchmark/) · [论文 PDF](https://pcnngyy.github.io/figmaeval/paper/figmaeval.pdf)

本仓库提供 **FigmaEval：面向专业 UI 设计的 AI 智能体评测基准**的实现与交互式项目网站。

## 获取数据集

1. 打开[题目浏览页](https://pcnngyy.github.io/figmaeval/#dataset)，按名称搜索，或按平台、应用领域筛选。每道题都有完整任务说明和必需交付的屏幕列表。
2. 下载单题原生 `.fig` 文件，或下载[全部题目的原生文件包](https://github.com/PCNNgyy/figmaeval/releases/download/dataset-native-2026-12-02/figmaeval-native-tasks.zip)，然后导入自己的 Figma 草稿区（Drafts）。文件包含题目、设计基础规范（Foundations）、组件和图片素材，不包含模型生成的答案。
3. 阅读任务要求，在自己的工作区（Workspace）中开始设计。导入或编辑文件需要 Figma 账号；仅获取和使用题库，**无需先配置 Claude Code、API 密钥或评测框架**。

也可以通过公开的 Figma 链接访问题目。题目浏览页会标明哪些链接需要访问权限，并显示检查日期。部分历史链接指向模型运行副本，建议优先下载已核验的原生模板。发布包提供每个文件的 SHA-256 校验值和来源清单。

[文本版题库](benchmark/dataset/README.md)以 Markdown 和 JSON 形式提供全部 **84 道题、783 个必需交付屏幕**的说明与清单。[评测指南](benchmark/docs/evaluation.md)介绍视觉评分、原生图层证据，以及 Auto Layout 验证的能力边界。

[评测框架](benchmark/README.md)包含原生 Figma 设计生成、三名评审模型的量表评分，以及盲评人工 Arena 框架。如需运行评测，请进入 `benchmark/` 目录并按其说明配置。Arena 随仓库提供的是合成示例；真实轮次、投票和评审者数据属于私有运行数据。

## 项目网站

首页介绍研究定位、真实模型设计成果和论文发现；排行榜、题库、设计画廊、评测方法和文档分别提供独立页面。84 道题的详情链接与原首页锚点继续兼容，保留原生下载、公开只读 Figma 链接、模型比较和 Foodgo 回放。网站仍构建为 GitHub Pages 静态文件，维护方式见[网站开发文档](docs/website.md)。

## 网站本地开发

需要 Node.js 22.23.4 或更新版本。

安装依赖并启动开发服务器：

```sh
npm ci
npm run dev
```

构建并预览静态网站：

```sh
npm run build
npm run preview
```

## 内容维护

项目链接、作者信息、模型结果、任务示例和回放步骤位于 `src/data/paper.ts`。有正式 arXiv 摘要页时，可将 `project.arxiv` 设为其地址；否则论文按钮会打开 `public/paper/figmaeval.pdf`。

模型分数对应论文中包含 11 个模型的主要结果表。总体量表百分比以 53 分为满分，六个维度的百分比分别以各维度满分计算。示例画廊使用论文中界面的独立 PNG 导出图，每张预览保留完整画面并链接到原图。过程回放展示一次 Foodgo 运行中选取的五个观察画面，并提供播放控制。

网站包含已发布的题库、精选展示图片和论文中的汇总结果，不包含 Arena 服务、数据库、投票、评审者记录、运行日志、凭证或运行时快照。原生文件通过 GitHub Release 附件分发，克隆网站仓库时不会同时下载这些二进制数据集文件。

## GitHub Pages 部署

Pages 工作流在仓库根目录构建网站，并部署静态输出。请在目标仓库中将 **Settings → Pages → Source** 设为 **GitHub Actions**。手动构建时，可通过 `SITE_URL` 和 `BASE_PATH` 配置站点地址与路径：

```sh
SITE_URL=https://pcnngyy.github.io BASE_PATH=/figmaeval/ npm run build
```

项目网站发布于 `https://pcnngyy.github.io/figmaeval/`。生成的 `dist/` 目录也可部署到其他静态托管服务。本地开发地址为 `http://localhost:4321/figmaeval/`。本仓库不包含 Sites 托管身份或账号配置。

</details>

<details open>
<summary><strong>English</strong></summary>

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

The research homepage introduces the benchmark, real agent outputs and paper findings. Dedicated [Leaderboard](https://pcnngyy.github.io/figmaeval/leaderboard/), [Dataset](https://pcnngyy.github.io/figmaeval/dataset/), [Gallery](https://pcnngyy.github.io/figmaeval/gallery/), [Methodology](https://pcnngyy.github.io/figmaeval/methodology/) and [Docs](https://pcnngyy.github.io/figmaeval/docs/) pages support exploration and use. All 84 task-detail URLs and previous homepage anchors remain compatible. The site builds to static files for GitHub Pages. See [website maintenance](docs/website.md) for shared data sources, visual assets and checks.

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

</details>
