<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/hero-light.svg" />
  <img src="assets/readme/hero-light.svg" alt="FigmaEval" width="340" />
</picture>

<h3>面向专业 UI 设计的 AI 智能体评测基准</h3>

<p><em>从受约束的产品设计需求出发，在原生 Figma 中生成可编辑的多页面设计交付物。</em></p>

<p><a href="https://arxiv.org/abs/2611.32321">论文 (arXiv)</a> · <a href="public/paper/figmaeval.pdf">论文 PDF</a> · <a href="https://pcnngyy.github.io/figmaeval/">项目官网</a> · <a href="#数据集">数据集</a> · <a href="#评测排行榜">排行榜</a> · <a href="#定性对比与设计画廊">设计画廊</a> · <a href="#快速开始">快速开始</a> · <a href="README.md">English</a></p>

<p><a href="https://arxiv.org/abs/2611.32321"><img src="https://img.shields.io/badge/arXiv-2611.32321-5C37C8?style=flat-square" alt="arXiv:2611.32321" /></a> <a href="https://pcnngyy.github.io/figmaeval/"><img src="https://img.shields.io/badge/Project-Website-181823?style=flat-square" alt="Project Website" /></a> <a href="https://github.com/PCNNgyy/figmaeval/releases/tag/dataset-native-2026-12-02"><img src="https://img.shields.io/badge/Dataset-84%20Tasks%20%C2%B7%20783%20Screens-3A6B35?style=flat-square" alt="Dataset: 84 Tasks, 783 Screens" /></a> <a href="LICENSE"><img src="https://img.shields.io/badge/Website%20Template-CC%20BY--SA%204.0-565360?style=flat-square" alt="Website Template License: CC BY-SA 4.0" /></a></p>

<p><img src="assets/readme/teaser.png" alt="FigmaEval 总览：标准化设计需求与共享素材经由统一的 Figma MCP 智能体框架生成原生可编辑交付物，并由 22 项专家量表与专业设计师盲评联合评估。" width="100%" /></p>

</div>

---

## 最新动态

- **2026-12-02** — 核验全部 84 个原始 Figma 起始文件链接为公开只读可访问状态，发布完整原生 `.fig` 数据包（[`dataset-native-2026-12-02`](https://github.com/PCNNgyy/figmaeval/releases/tag/dataset-native-2026-12-02) 及逐文件 SHA-256 校验清单），并关联论文链接 [`arXiv:2611.32321`](https://arxiv.org/abs/2611.32321)。
- **2026-11-24** — 公开 `FigmaEval` 评测框架（[`benchmark/`](benchmark/)）、全部 84 道文本题库（783 个必交付屏幕）、22 项固定评分量表 `fixed-v4`、盲评 Arena 框架及[交互式项目官网](https://pcnngyy.github.io/figmaeval/)。

---

## 项目简介

**AI 智能体能否像专业设计师一样完成设计，而不只是复刻参考图？**

**FigmaEval** 是面向专业 UI 设计的 AI 智能体评测基准。在 **Figma** 原生环境中，智能体基于标准化的产品需求说明、固定文案、品牌基础规范、基础组件和图片素材，通过 Figma Model Context Protocol（MCP）工具自主完成完整的多页面、**可编辑原生 Figma 设计交付物**，原始参考布局全程隐藏。

### 与既有 UI 评测基准的定位差异

| 评测范式 | 输入与运行环境 | 期望产出 | 核心评测依据 |
|---|---|---|---|
| **截图 / 草图转代码**（如 Design2Code、Sketch2Code） | 参考截图或草图 | 前端 HTML/CSS 代码 | 与目标前端实现的视觉与代码相似度 |
| **设计稿转代码**（如 Figma2Code、FigmaBench） | 结构化 Figma 文档 | 前端代码 | 对既有 Figma 设计稿的实现还原度 |
| **参考引导的工具界面评测**（如 CANVAS） | 参考 UI 或修改目标 | 工具编辑后的界面 | 与预设参考界面或目标状态的一致性 |
| **网页 / 应用偏好竞技场**（如 Design Arena、UI-Bench） | 开放提示词 → 生成网页/应用 | 渲染后的网页/应用成品 | 整体人工成对偏好 |
| **FigmaEval（本项目）** | 原生 Figma 中的标准化需求与起点素材 | 多页面、原生可编辑 `.fig` 交付物 | **22 项专家量表（视觉 + 图层结构）与专业设计师盲评 Arena** |

---

## 核心数据概览

| 指标 | 数值 | 说明 |
|---|---:|---|
| **设计任务数** | **84** | 67 个移动端（Phone）· 17 个桌面网页端（Web） |
| **必交付 UI 屏幕数** | **783** | 单题 1–27 屏，平均每题 9.3 屏 |
| **任务覆盖范围** | **8 × 12** | 8 个应用领域 · 12 类功能屏幕类型 |
| **专家评测量表** | **22 项 / 53 分** | 6 大设计维度 + `G0` 可用性前置门槛（`fixed-v4`） |
| **已评测 AI 模型** | **11** | 统一 Claude Code 工具链与 4 个官方 Figma MCP 工具 |
| **人机一致性** | **0.764 / 76.58%** | 模型排序 Kendall's τ<sub>b</sub> / 任务内成对偏好一致率 |

---

## 评测流程（Benchmark Pipeline）

<p align="center">
  <img src="assets/readme/pipeline-foodgo.png" alt="Foodgo（task-003）真实执行轨迹：从检查起始资源、构建可复用组件、编排页面与优化布局到验证完整支付流程。" width="100%" />
</p>

1. **题目构建与封装**：从 Figma Community 精选 84 个多页面产品设计源文件，经 AI 辅助抽取与专业设计师人工校验，规范化页面目标、必含元素、固定数据与跳转关系，并隐藏原始参考布局。每道题封装为只读四页起始文件：`00 Start Here`、`01 Foundations`、`02 Components` 和 `04 Media`（*注：严格自动化评测脚本要求将媒体页命名为 `03 · Media`*）。
2. **统一智能体交互（`figmaeval-cvpr2027/v1`）**：全部 11 个模型在统一的 Claude Code 评测框架（[`claude_code_harness.py`](benchmark/scripts/claude_code_harness.py)）中运行，仅开放 `whoami`、`get_metadata`、`get_screenshot` 与 `use_figma` 四个官方 Figma MCP 工具，在独立可写副本的 `Workspace` 页面中完成设计（单次预算 5,400 秒，禁止 HTML/CSS 转 Figma 旁路）。
3. **规则前置校验与双轨评估**：执行结束后，框架自动核对必交付屏幕数量与空白帧检查，随后对冻结的每屏 PNG 截图与精简 Figma 图层摘要进行三模型（`Claude Opus 5.5`、`GPT-6.1 Sol`、`DeepSeek V4.1 Flash`）× 三随机种子（`42`、`102`、`423`）量表评分，并结合专业设计师在 **Figma Design Arena** 中的盲评成对比较计算 Bradley–Terry Elo。

---

## 定性对比与设计画廊

### 同一份设计需求，不同的模型设计决策

在完全相同的需求说明、文案、品牌规范和素材约束下，不同模型在**信息层级**、**空间密度**、**色彩对比**、**组件组织**与**交互状态表达**上呈现出显著差异：

<p align="center">
  <img src="assets/readme/qualitative-gallery.png" alt="Claude Opus 5.5 与 GPT-6.1 Sol 在 Foodgo（task-003）、MindfulMentor（task-036）与 VogueAI（task-077）上的完整导出界面对比。" width="100%" />
</p>

完整 5 组论文案例对比（含 **Fitness App** `task-017` 与 **Stylish** `task-006`）及交互式拖拽对比请访问 **[项目官网设计画廊](https://pcnngyy.github.io/figmaeval/#showcase)** 与 **[Foodgo 设计过程回放](https://pcnngyy.github.io/figmaeval/#process)**。

---

## 评测排行榜

以下汇总论文 [`arXiv:2611.32321`](https://arxiv.org/abs/2611.32321) **Table 2** 在全部 **84 道题**上的主实验结果。所有模型均采用同一 Claude Code + 四工具 Figma MCP 框架；**人工盲评（Human Preference）** 汇报 Arena 胜率与 Bradley–Terry Elo，**量表评测（Rubric Evaluation %）** 为三名评审模型三次随机种子评分均值按满分 53 分（或各维度满分）归一化的百分比（越高越好，粗体为各列最高分）。

| 排名 | 模型 | Arena 胜率 (%) | Arena Elo ↑ | 量表总分 (%) ↑ | 用户体验 (8) | 信息组织 (15) | 布局质量 (12) | 一致性 (4) | 视觉呈现 (10) | 交付质量 (4) |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | **Claude Opus 5.5** | **78.01** | **1219.59** | **86.70** | 84.18 | **82.92** | 86.58 | **92.89** | **92.17** | **86.42** |
| 2 | **GPT-6 Astra** | 68.29 | 1137.98 | 85.70 | **85.93** | 82.50 | **87.51** | 91.47 | 92.13 | 69.94 |
| 3 | **Claude Sonnet 5.5** | 60.19 | 1077.07 | 81.93 | 79.85 | 80.99 | 76.37 | 90.69 | 89.04 | 79.82 |
| 4 | **GPT-6.1 Sol** | 59.95 | 1075.38 | 81.60 | 81.18 | 79.47 | 81.55 | 90.05 | 88.02 | 66.07 |
| 5 | **Fable 5.1** | 46.76 | 980.77 | 79.07 | 78.29 | 78.67 | 74.46 | 87.48 | 85.55 | 71.36 |
| 6 | **Kimi K3** | 49.54 | 1000.65 | 78.39 | 78.73 | 78.55 | 72.72 | 89.55 | 85.19 | 65.93 |
| 7 | **GLM-5.3 Flash** | 46.76 | 980.77 | 76.59 | 75.85 | 76.79 | 69.68 | 85.72 | 84.18 | 69.89 |
| 8 | **SenseNova 6.8 Flash** | 47.92 | 990.14 | 76.47 | 75.17 | 76.35 | 70.38 | 85.34 | 83.88 | 70.34 |
| 9 | **Qwen 3.8 Max** | 48.84 | 995.69 | 75.59 | 73.09 | 76.82 | 64.35 | 86.11 | 82.86 | 81.05 |
| 10 | **DeepSeek V4 Flash** | 27.31 | 830.87 | 68.93 | 66.39 | 73.24 | 57.44 | 80.41 | 77.60 | 59.15 |
| 11 | **Gemini 3.5 Flash** | 14.35 | 701.23 | 68.44 | 61.57 | 73.71 | 55.07 | 83.03 | 75.08 | 71.39 |

> 可交互排序、搜索与六维雷达图对比请访问 **[完整排行榜](https://pcnngyy.github.io/figmaeval/#results)**。

### 核心研究发现

1. **视觉布局与可编辑交付结构属于不同维度的能力**：`GPT-6 Astra` 在布局质量（`87.51%` vs. `86.58%`）和用户体验（`85.93%` vs. `84.18%`）上略高于 `Claude Opus 5.5`，但在交付质量上明显落后（`69.94%` vs. `86.42%`）。轨迹分析显示 `Opus 5.5` 在 `100%` 的运行中首先检查设计规范，并大量使用 Auto Layout（平均 `0.95` 次/帧）、图层命名（`6.6` 个/帧）与可复用组件（`20` 个/屏）。
2. **更长的耗时或更高的 API 成本并不必然带来更优设计**：效率–质量帕累托前沿分析（[`trade-off.png`](public/assets/trade-off.png)）表明，`GPT-6 Astra` 以更低延迟接近 `Opus 5.5` 质量，`GLM-5.3 Flash` 与 `GPT-6.1 Sol` 在低成本区间构成帕累托最优点；而 `DeepSeek V4 Flash` 耗时更长、`Fable 5.1` 成本高于 `Opus 5.5` 但总分更低。
3. **多决策耦合场景拉大差距与高频失败模式**：模型差距在引导页等单核心界面较小，而在详情、交易与仪表盘等需要协同权衡多个设计决策的界面显著放大；在全部评测运行中，最常见的三类缺陷为大面积无意义留白（`70%`）、数据或交互逻辑不一致（`68%`）以及对齐/间距失衡（`65%`）。

---

## 数据集

FigmaEval 完整公开 **84 道设计题**（`67` Phone · `17` Web）、**783 个必交付屏幕**，涵盖 **8 大应用领域**与 **12 类功能屏幕类型**：

- **交互式题目浏览页**：[pcnngyy.github.io/figmaeval/#dataset](https://pcnngyy.github.io/figmaeval/#dataset)（支持搜索、平台与领域筛选及单题详情页）。
- **原生 `.fig` 文件发布包（`dataset-native-2026-12-02`）**：下载完整压缩包 [`figmaeval-native-tasks.zip`](https://github.com/PCNNgyy/figmaeval/releases/download/dataset-native-2026-12-02/figmaeval-native-tasks.zip)（`145.3 MB`）或单题 `task-001.fig`–`task-084.fig`，附 `native-manifest.json` 与 `SHA256SUMS.txt`。文件包含任务说明、Foundations、Components 与 Media，不包含任何模型生成答案。
- **文本版题库（Git）**：[`benchmark/dataset/tasks.json`](benchmark/dataset/tasks.json) 与 [`benchmark/dataset/tasks/`](benchmark/dataset/README.md) 下的 84 份完整 Markdown 需求文档。
- **公开 Figma 链接**：全部 84 个原始链接已于 `2026-12-02` 核验为公开只读可访问（[`link-access.json`](public/dataset/link-access.json)）；部分历史链接指向运行副本，建议使用已核验的 `.fig` 发布包作为干净起点。

---

## 快速开始

### 方式一：直接在 Figma 中使用数据集（无需配置环境）

1. 在[题目浏览页](https://pcnngyy.github.io/figmaeval/#dataset)挑选题号，或从 [`dataset-native-2026-12-02`](https://github.com/PCNNgyy/figmaeval/releases/tag/dataset-native-2026-12-02) 下载对应 `.fig` 文件。
2. 将 `.fig` 文件导入你的 **Figma 草稿区（Drafts）**（仅需 Figma 账号，**无需配置 Claude Code、API 密钥或评测脚本**）。
3. 阅读 `00 Start Here` 与 `01 Foundations`，查看 `02 Components` 与 `04 Media`，在 `Workspace` 页面按要求完成命名规范的设计帧。

### 方式二：运行自动化推理、三评委量表评分与人工 Arena（`benchmark/`）

完整配置与运行参数请参见 [`benchmark/README.md`](benchmark/README.md) 与 [`benchmark/docs/evaluation.md`](benchmark/docs/evaluation.md)：

```bash
git clone https://github.com/PCNNgyy/figmaeval.git
cd figmaeval/benchmark
npm ci
python -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
npm test && npm run test:python && npm run release:check
```

- 校验并运行推理：`python scripts/claude_code_harness.py inference --config examples/inference.example.json --output outputs/check --validate-only`（正式运行前需在可写副本中将媒体页统一命名为 `03 · Media`）。
- 校验并运行三评委打分：`python scripts/claude_code_harness.py judge --config examples/judges.example.json --output outputs/check --validate-only`。
- 启动本地 Arena 界面演示：`npm run demo`；正式论文 Version 3 Bradley–Terry 盲评启动命令见 [`benchmark/README.md`](benchmark/README.md)。

---

## 评测协议（Evaluation Protocol）

FigmaEval 通过 `fixed-v4` 量表（22 项评分标准，满分 53 分，外加 `G0` 前置门槛）同时衡量界面可用性与视觉呈现，并结合精简图层摘要核查原生产物可交付性（不单独强制或自动判定 Auto Layout API）：

| 维度类别 | 设计维度 | 评测项 | 满分 | 评测重点 |
|---|---|---|---:|---|
| 可用易用 | **User Experience（用户体验）** | `A1–A4` | 8 | 核心内容与操作可发现性、控件可辨识度与引导 |
| 可用易用 | **Information Organization（信息组织）** | `B1–B5` | 15 | 信息分组、阅读顺序、业务逻辑自洽、图标语义与操作优先级 |
| 可用易用 | **Deliverable Quality（交付质量）** | `G1–G2` | 4 | 关键 Figma 图层命名规范（`G1`）与父子功能层级（`G2`） |
| 视觉审美 | **Layout Quality（布局质量）** | `D1–D4` | 12 | 控件内、模块内、模块间的对齐、比例、间距与多余留白 |
| 视觉审美 | **Consistency（一致性）** | `E1–E2` | 4 | 等价控件规范统一与跨页面视觉语言/导航一致 |
| 视觉审美 | **Visual Presentation（视觉呈现）** | `F1–F5` | 10 | 排版可读性、色彩角色、语义状态色、中性色层级与整体完成度 |

详细条款、证据采集边界与 Bradley–Terry 聚合公式见 [`benchmark/docs/evaluation.md`](benchmark/docs/evaluation.md)。

---

## 仓库结构

- [`benchmark/`](benchmark/) — 原生 Figma 推理框架、84 题文本题库、22 项固定量表、三评委打分及盲评 Arena 服务
- [`dataset-release/`](dataset-release/) — 原生 `.fig` 数据集发布清单与说明（`native-v1.json`）
- [`src/`](src/) & [`public/`](public/) — 交互式项目网站源码、论文 PDF（`public/paper/figmaeval.pdf`）及公开数据清单
- [`docs/website.md`](docs/website.md) — **项目网站本地开发、内容维护与 GitHub Pages 部署说明**
- [`assets/readme/`](assets/readme/) — 仓库主页展示图资源

---

## 引用（Citation）

```bibtex
@misc{huang2026figmaeval,
  title         = {FigmaEval: A Benchmark for Evaluating AI Agents in Professional UI Design},
  author        = {Xinyue Huang and Yongyong Gao and Zhengyuan Pan and Zheng Wei and Xinya Liu and Duanyi Yan and Zhiyu Hang and Zheng Ma and Lewei Lu},
  year          = {2026},
  eprint        = {2611.32321},
  archivePrefix = {arXiv},
  primaryClass  = {cs.HC},
  url           = {https://arxiv.org/abs/2611.32321}
}
```

---

## 许可与致谢

- **项目网站模板**：衍生自 [Academic Project Astro Template](https://github.com/RomanHauksson/academic-project-astro-template)（Roman Hauksson，沿袭 Eliahu Horwitz 与 Nerfies 模板），采用 **CC BY-SA 4.0** 协议开源（见 [`LICENSE`](LICENSE)）。
- **评测框架代码（`benchmark/`）**：当前版本暂未授予代码开源许可（licensing pending，见 [`benchmark/README.md`](benchmark/README.md)），外部依赖保留各自原许可。
- **数据集与第三方设计素材**：题目与 `.fig` 起始文件源自公开 Figma Community 资源，原始美术素材、字体与 UI 套件保留原作者或社区许可条款。
