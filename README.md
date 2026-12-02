<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/hero-light.svg" />
  <img src="assets/readme/hero-light.svg" alt="FigmaEval" width="340" />
</picture>

<h3>A Benchmark for Evaluating AI Agents in Professional UI Design</h3>

<p><em>From constrained design briefs to native, editable Figma deliverables.</em></p>

<p><a href="https://arxiv.org/abs/2611.32321">Paper (arXiv)</a> · <a href="public/paper/figmaeval.pdf">Paper PDF</a> · <a href="https://pcnngyy.github.io/figmaeval/">Project Page</a> · <a href="#dataset">Dataset</a> · <a href="#leaderboard">Leaderboard</a> · <a href="#qualitative-results">Gallery</a> · <a href="#quick-start">Quick Start</a> · <a href="README.zh-CN.md">简体中文</a></p>

<p><a href="https://arxiv.org/abs/2611.32321"><img src="https://img.shields.io/badge/arXiv-2611.32321-5C37C8?style=flat-square" alt="arXiv:2611.32321" /></a> <a href="https://pcnngyy.github.io/figmaeval/"><img src="https://img.shields.io/badge/Project-Website-181823?style=flat-square" alt="Project Website" /></a> <a href="https://github.com/PCNNgyy/figmaeval/releases/tag/dataset-native-2026-12-02"><img src="https://img.shields.io/badge/Dataset-84%20Tasks%20%C2%B7%20783%20Screens-3A6B35?style=flat-square" alt="Dataset: 84 Tasks, 783 Screens" /></a> <a href="LICENSE"><img src="https://img.shields.io/badge/Website%20Template-CC%20BY--SA%204.0-565360?style=flat-square" alt="Website Template License: CC BY-SA 4.0" /></a></p>

<p><img src="assets/readme/teaser.png" alt="FigmaEval overview: constrained design briefs and shared starter resources flow through a unified Figma MCP agent harness to produce native editable deliverables evaluated by 22 expert-grounded rubrics and blinded designer pairwise comparisons." width="100%" /></p>

</div>

---

## News

- **2026-12-02** — Verified all 84 original Figma starter links as publicly viewable (`read-only`), published the complete native `.fig` archive ([`dataset-native-2026-12-02`](https://github.com/PCNNgyy/figmaeval/releases/tag/dataset-native-2026-12-02)) with per-file SHA-256 checksums, and linked the preprint at [`arXiv:2611.32321`](https://arxiv.org/abs/2611.32321).
- **2026-11-24** — Released the `FigmaEval` benchmark suite ([`benchmark/`](benchmark/)), 84 structured design briefs (783 required screens), the 22-criterion `fixed-v4` rubric, the blinded Arena framework, and the interactive [project website](https://pcnngyy.github.io/figmaeval/).

---

## Overview

**Can AI agents design professional interfaces, not just replicate reference screens?**

**FigmaEval** is a benchmark for evaluating AI agents on autonomous, open-ended UI design directly inside **Figma**. Starting from standardized product briefs, fixed content, brand foundations, base controls, and media libraries, agents use Figma's Model Context Protocol (MCP) tools to create complete, multi-screen, **editable Figma deliverables**—with original reference layouts withheld.

### How FigmaEval Differs from Prior Benchmarks

| Benchmark Paradigm | Primary Input & Environment | Expected Output | Evaluation Basis |
|---|---|---|---|
| **Screenshot / Sketch-to-Code** (e.g., Design2Code, Sketch2Code) | Reference screenshot or sketch | Frontend HTML/CSS code | Visual/code similarity to target implementation |
| **Design-to-Code** (e.g., Figma2Code, FigmaBench) | Structured Figma document | Frontend code | Implementation fidelity to existing Figma design |
| **Reference-Guided Tool UI** (e.g., CANVAS) | Reference UI or modification target | Tool-edited UI | Similarity to predefined reference or target state |
| **Web / App Preference Arenas** (e.g., Design Arena, UI-Bench) | Open prompt → generated web/app | Rendered web/app artifacts | Holistic human pairwise preference |
| **FigmaEval (Ours)** | Standardized brief + starter resources in native Figma | Multi-screen, native editable `.fig` deliverables | **22 expert rubrics (visual + layer structure) & blinded designer Arena** |

### Core Contributions

- **Constrained-Specification, Open-Solution Paradigm**: Standardizes product requirements, screen inventories, copy, brand tokens, and media while leaving layout, visual hierarchy, component composition, and styling open to the agent.
- **Native, Multi-Screen Deliverables**: Evaluates coherent multi-screen workflows (averaging **9.3 screens per task**) built natively in Figma rather than isolated single screens or HTML/CSS exports.
- **Dual Evaluation Beyond Reference Similarity**: Combines **22 expert-grounded rubrics** across six dimensions (assessing both rendered interfaces and native Figma layer structure) with **Figma Design Arena**, where professional designers conduct blinded pairwise comparisons.
- **Empirical Alignment & Behavioral Diagnostics**: Demonstrates substantial agreement between automated rubric scoring and expert designer preferences (**Kendall's τ<sub>b</sub> = 0.764**, **76.58%** pairwise agreement) while uncovering clear quality–efficiency trade-offs and structural failure modes across 11 models.

---

## Benchmark Highlights

| Metric | Value | Scope & Notes |
|---|---:|---|
| **Design Tasks** | **84** | 67 Phone · 17 Web tasks curated from Figma Community |
| **Required UI Screens** | **783** | 1–27 screens per task (9.3 screens/task average) |
| **Coverage** | **8 × 12** | 8 application domains · 12 functional screen categories |
| **Evaluation Rubrics** | **22** | 53 maximum points + `G0` gate across 6 dimensions (`fixed-v4`) |
| **Evaluated AI Models** | **11** | Unified Claude Code harness with 4 official Figma MCP tools |
| **Human–VLM Agreement** | **0.764 / 76.58%** | Model-ranking Kendall's τ<sub>b</sub> / within-task pairwise agreement |

---

## Benchmark Pipeline

Each FigmaEval task progresses through four controlled stages—from standardized brief packaging to native Figma creation and dual evaluation:

<p align="center">
  <img src="assets/readme/pipeline-foodgo.png" alt="Recorded Foodgo execution trace showing five stages from inspecting starter resources and building reusable components to composing screens, refining layouts, and verifying the payment flow." width="100%" />
</p>

1. **Task Construction & Packaging**: Starting from 84 curated multi-screen Figma Community products, AI-assisted extraction and professional designer review normalize screen goals, required elements, copy, and navigation links while withholding original reference layouts. Each task is packaged as a read-only four-page Starter File:
   - `00 Start Here`: Product brief, frame checklist (`Goal`, `Must Include`, `Links`), fixed data, and workflow constraints.
   - `01 Foundations`: Fixed brand colors and typefaces (all other colors, type scale, spacing, radii, and elevation are open).
   - `02 Components`: Minimal platform shell and default button/field controls (agents design business components and variants).
   - `04 Media`: Curated images, brand marks, and icons with stable identifiers *(note: labeled `03 · Media` in the strict automated harness)*.
2. **Unified Agent Interaction (`figmaeval-cvpr2027/v1`)**: All 11 models operate inside the same isolated Claude Code harness ([`claude_code_harness.py`](benchmark/scripts/claude_code_harness.py)) on a fresh writable copy of the starter file (`Workspace` page), restricted to four Figma MCP tools—`whoami`, `get_metadata`, `get_screenshot`, and `use_figma`—within a 5,400-second run budget. External HTML/CSS-to-Figma conversion pipelines are excluded.
3. **Deterministic Pre-Scoring Checks**: After execution, the platform inspects `Workspace`, verifies exact coverage of all required screen names, and checks rendered frames for blank content before allowing evaluation.
4. **Dual Evaluation**:
   - **Three-Judge Rubric Scoring**: Frozen per-frame PNG screenshots and compact Figma layer summaries are scored by three VLM judges (`Claude Opus 5.5`, `GPT-6.1 Sol`, `DeepSeek V4.1 Flash`) across three seeded passes (`42`, `102`, `423`).
   - **Blinded Human Arena**: Professional designers compare complete deliverables (aligned screens and anonymous editable Figma files) with model identities and automated scores concealed, aggregated via Bradley–Terry Elo.

---

## Qualitative Results

### Same Design Brief, Different AI Agents

Given identical requirements, copy, brand tokens, and assets, agents make visibly different decisions across **information hierarchy**, **layout density**, **color contrast**, **component composition**, and **interaction states**:

<p align="center">
  <img src="assets/readme/qualitative-gallery.png" alt="Side-by-side full-frame Figma exports comparing Claude Opus 5.5 and GPT-6.1 Sol on Foodgo (task-003), MindfulMentor (task-036), and VogueAI (task-077)." width="100%" />
</p>

Explore all five paper case studies (including **Fitness App** `task-017` and **Stylish** `task-006`) with interactive side-by-side and wipe comparisons in the **[Project Gallery](https://pcnngyy.github.io/figmaeval/#showcase)** and the **[Foodgo Step-by-Step Replay](https://pcnngyy.github.io/figmaeval/#process)**.

---

## Leaderboard

Main results across all **84 tasks** from **Table 2** of [`arXiv:2611.32321`](https://arxiv.org/abs/2611.32321). All models were evaluated under the same Claude Code + 4-tool Figma MCP harness. **Human Preference** reports blinded designer Arena win rates and Bradley–Terry Elo ratings; **Rubric Evaluation (%)** averages three VLM judges (`Claude Opus 5.5`, `GPT-6.1 Sol`, `DeepSeek V4.1 Flash`) × three seeded passes (`42`, `102`, `423`), normalized by the 53-point total (overall) or each dimension's maximum score. Higher is better for all metrics; bold marks the column-wise best.

| Rank | Model | Arena Win Rate (%) | Arena Elo ↑ | Rubric Overall (%) ↑ | User Exp. (8) | Info Org. (15) | Layout (12) | Consistency (4) | Visuals (10) | Deliverable (4) |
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

> Interactive sorting, search, and six-dimension radar comparisons are available on the **[Full Leaderboard](https://pcnngyy.github.io/figmaeval/#results)**. Overall Rubric (%) is `100 × sum(22 items) / 53`, not an unweighted mean of the six dimension percentages.

### Key Findings

1. **Visual layout and editable deliverable structure are distinct capabilities.** `GPT-6 Astra` slightly outperforms `Claude Opus 5.5` in Layout Quality (`87.51%` vs. `86.58%`) and User Experience (`85.93%` vs. `84.18%`), yet scores much lower in Deliverable Quality (`69.94%` vs. `86.42%`). Trajectory analysis shows `Opus 5.5` inspects the provided design system in `100%` of runs and builds with Auto Layout (`0.95` ops/frame), named layers (`6.6`/frame), and reusable components (`20`/screen), whereas GPT models rely primarily on absolute positioning.
2. **Higher latency or API cost does not guarantee higher design quality.** Quality–efficiency trade-off analysis ([`trade-off.png`](public/assets/trade-off.png)) shows `GPT-6 Astra` achieves near-Opus quality at lower latency, while `GLM-5.3 Flash` and `GPT-6.1 Sol` lie on lower-cost Pareto operating points. Conversely, `DeepSeek V4 Flash` takes longer and `Fable 5.1` incurs higher API cost than `Claude Opus 5.5` with lower overall rubric scores.
3. **Model gaps widen when design decisions interact.** Differences across models remain modest on single-focus screens (e.g., onboarding) but expand sharply on dense multi-constraint screens (product details, transactions, dashboards). Across evaluated runs, the most prevalent failure modes are excessive empty space (`70%`), data or UI logic inconsistencies (`68%`), and misalignment or uneven spacing (`65%`).

---

## Dataset

FigmaEval releases **all 84 design tasks** (`67` Phone, `17` Web) specifying **783 required screens** (`1–27` screens per task, `9.3` average) across **8 application domains** (*Commerce & Food*, *Health & Lifestyle*, *Finance*, *Travel & Local Services*, *Content & Education*, *Productivity & Tools*, *Social & Entertainment*, *Brands & Portfolios*) and **12 screen categories**.

### Access Options

| Distribution | Contents | Best For | Link |
|---|---|---|---|
| **Interactive Task Catalog** | Searchable 84-task browser with briefs, required frames, and per-task downloads | Exploring tasks & reading briefs | [pcnngyy.github.io/figmaeval/#dataset](https://pcnngyy.github.io/figmaeval/#dataset) |
| **Native `.fig` Archive** | Complete `figmaeval-native-tasks.zip` (`145.3 MB`) + per-task `task-001.fig`–`task-084.fig`, `native-manifest.json`, `SHA256SUMS.txt` | Clean editable starting files (import into Figma Drafts) | [`dataset-native-2026-12-02`](https://github.com/PCNNgyy/figmaeval/releases/tag/dataset-native-2026-12-02) |
| **Text Edition (Git)** | Complete Markdown briefs (`task-001.md`–`task-084.md`) and machine-readable `tasks.json` | Programmatic inspection & harness integration | [`benchmark/dataset/`](benchmark/dataset/README.md) |
| **Original Figma Links** | All 84 original shared Figma URLs verified publicly viewable (`read-only`) on `2026-12-02` | Direct online viewing in Figma | [`public/dataset/link-access.json`](public/dataset/link-access.json) |

> **Note on clean starters & data boundaries:** Some historical Figma references (35 tasks flagged in [`availability.json`](public/dataset/availability.json)) are run copies; prefer the reviewed `.fig` archive for clean empty-workspace templates. Released files contain briefs, Foundations, Components, and Media—never model-generated answers. Agent trajectories, ballots, reviewer identities, and per-run outputs remain private. Source artwork, fonts, and UI kits retain their original Figma Community / creator terms.

<details>
<summary><strong>Example Task Index Entry (<code>benchmark/dataset/tasks.json</code>)</strong></summary>

```json
{
  "id": "task-003",
  "title": "Foodgo",
  "platform": "Phone",
  "category": "电商与餐饮",
  "subcategory": "外卖点餐",
  "starter_url": "https://www.figma.com/design/6hoGDBVDBZzsRgxZ16ZMry/",
  "brief": "tasks/task-003.md",
  "expected_screens": 11,
  "required_frames": [
    "01_Splash", "02_Home", "03_Product_Cheeseburger", "04_Product_Veggie",
    "05_Product_Chicken", "06_Product_Fried_Chicken", "07_Customize",
    "08_Payment", "09_Payment_Success_Overlay", "10_Profile", "11_Support_Chat"
  ]
}
```

</details>

---

## Quick Start

### Option A: Use the Dataset Directly in Figma (No Setup Required)

1. Browse tasks on the [interactive catalog](https://pcnngyy.github.io/figmaeval/#dataset) or download [`figmaeval-native-tasks.zip`](https://github.com/PCNNgyy/figmaeval/releases/download/dataset-native-2026-12-02/figmaeval-native-tasks.zip) (or an individual `task-XXX.fig`).
2. Import the `.fig` file into your own **Figma Drafts** (requires a Figma account; **no Claude Code, API keys, or evaluation harness required**).
3. Read `00 Start Here` and `01 Foundations`, inspect `02 Components` and `04 Media`, and create your screens inside a `Workspace` page using the required frame names.

### Option B: Run Automated Inference, VLM Judging & Arena (`benchmark/`)

Running the automated harness requires **Linux**, **Python 3.11+**, **Node.js 22.16+**, an Anthropic-compatible model gateway, Figma MCP access, and a **Claude Code CLI** supporting `--bare`, `--restricted`, `--strict-mcp-config`, `--permission-mode dontAsk`, and streaming JSON output.

```bash
# 1. Clone and enter the benchmark directory
git clone https://github.com/PCNNgyy/figmaeval.git
cd figmaeval/benchmark

# 2. Install Node and Python dependencies and verify offline tests
npm ci
python -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
npm test && npm run test:python && npm run release:check
```

#### 1. Configure & Validate Inference

Copy [`examples/inference.example.json`](benchmark/examples/inference.example.json) and [`examples/task-query.txt`](benchmark/examples/task-query.txt) into a private directory (e.g., `private/`), supply real API gateway URLs, API key env vars, Figma OAuth files, and per-job writable copies of each starter file.

> **Important page-naming note:** Source `.fig` files may name the media page `04 · Media`, whereas the strict automated harness checks for `03 · Media` (and an empty `03 · Workspace`). Normalize that page name in your writable copy before running inference. See [`benchmark/dataset/README.md`](benchmark/dataset/README.md).

```bash
# Validate protocol & config structure (offline)
python scripts/claude_code_harness.py inference \
  --config examples/inference.example.json --output outputs/check --validate-only

# Run inference on configured jobs
python scripts/claude_code_harness.py inference \
  --config private/inference.json --output outputs/inference
```

#### 2. Run Three-Judge Rubric Scoring

Configure three independent judge routes (`Claude Opus 5.5`, `GPT-6.1 Sol`, `DeepSeek V4.1 Flash`) following [`examples/judges.example.json`](benchmark/examples/judges.example.json). Each artifact is scored across three seeded passes (`42`, `102`, `423`), producing `scores.json` and `model-scores.json`.

```bash
# Validate judge configuration
python scripts/claude_code_harness.py judge \
  --config examples/judges.example.json --output outputs/check --validate-only

# Score an accepted inference batch
python scripts/claude_code_harness.py judge \
  --config private/judges.json \
  --from-inference outputs/inference/BATCH_DIRECTORY \
  --output outputs/judges
```

#### 3. Launch the Human Arena (Demo or Paper Version 3)

```bash
# Local UI smoke test with synthetic data (legacy TrueSkill demo, not the paper BT protocol)
npm run demo

# Paper-compatible Version 3 Bradley-Terry Arena on a private frozen snapshot
npm run arena -- --directory private/paper-arena --host 127.0.0.1 --port 18186 \
  --incremental-ranking false --public-admin false --show-figma-links true
```

For full CLI flags, Arena score bridging, and protocol constraints, see [`benchmark/README.md`](benchmark/README.md).

---

## Evaluation Protocol

**FigmaEval evaluates professional design quality—both rendered usability/aesthetics and native Figma structure—rather than pixel or reference similarity.**

Before scoring begins, rule-based checks verify that `Workspace` contains the exact required screen count and no blank frames. Eligible artifacts pass a prerequisite **G0 viability gate** (rejecting fundamentally broken, flattened-to-raster, or unreadable outputs) and are scored on **22 fixed criteria (`fixed-v4`, 53 points total)**:

| Perspective | Dimension | Criteria | Max Score | Evaluation Focus |
|---|---|---|---:|---|
| **Usability & Ease of Use** | **User Experience** | `A1–A4` | 8 | Discoverability of key content and actions; clarity of control affordances |
| **Usability & Ease of Use** | **Information Organization** | `B1–B5` | 15 | Logical grouping, reading hierarchy, semantic correctness, icon semantics, action prioritization |
| **Usability & Ease of Use** | **Deliverable Quality** | `G1–G2` | 4 | Meaningful Figma layer naming (`G1`) and functional parent–child hierarchy (`G2`) |
| **Aesthetics** | **Layout Quality** | `D1–D4` | 12 | Alignment, spacing, proportions, and whitespace across controls, blocks, and screen modules |
| **Aesthetics** | **Consistency** | `E1–E2` | 4 | Uniform component semantics and styling; consistent navigation and visual language across screens |
| **Aesthetics** | **Visual Presentation** | `F1–F5` | 10 | Typography, color roles, semantic state colors, neutral tonal hierarchy, and overall polish |
| **Total** | | **22** | **53** | `B1–B5` and `D1–D4` use `0–3`; remaining 13 criteria use `0–2`. Overall = `100 × sum / 53` |

**Evidence scope and boundaries:** Automated rubric judges inspect every rendered screen PNG together with a compact per-frame Figma layer summary (`benchmark_artifact_compact.py`). Because the compact summary captures node counts, max depth, node types, and top layer names rather than the full parent–child JSON tree or `layoutMode` properties, Auto Layout is **not** independently scored by `fixed-v4`. Full details, evidence boundaries, and scoring formulas are documented in [`benchmark/docs/evaluation.md`](benchmark/docs/evaluation.md) and [`fixed-v4.json`](benchmark/benchmarks/rubrics/fixed-v4.json).

---

## Repository Structure

```text
figmaeval/
├── benchmark/                    # Core benchmark implementation, dataset, and Arena
│   ├── README.md                 # Detailed setup, harness, judge, and Arena documentation
│   ├── dataset/                  # 84 Markdown task briefs (tasks/*.md) & tasks.json index
│   ├── benchmarks/rubrics/       # Frozen 22-criterion rubric (fixed-v4.json)
│   ├── docs/evaluation.md        # Visual + native layer evidence scope & boundaries
│   ├── scripts/                  # claude_code_harness.py, Arena CLI, release checks
│   ├── server/                   # Fixed scales, MCP proxies, artifact collectors, BT ranking
│   ├── arena/                    # Blinded pairwise human evaluation web UI
│   ├── examples/                 # Placeholder configs for inference, judges, and CI
│   └── tests/                    # Offline Node & Python verification suite
├── dataset-release/              # Native .fig release notes & manifest (native-v1.json)
├── docs/website.md               # Project website local dev, maintenance & Pages deployment
├── assets/readme/                # Visual assets for this repository README
├── public/                       # Paper PDF, static assets, link-access & availability JSON
├── src/                          # Astro project website (catalog, gallery, leaderboard)
└── scripts/publish-native-dataset.py
```

For instructions on running, updating, or deploying the project website, see **[`docs/website.md`](docs/website.md)**.

---

## Citation

If you find FigmaEval useful in your research, please cite:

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

## License and Acknowledgements

- **Website Template**: Template-derived website material is licensed under **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)** — see [`LICENSE`](LICENSE). Adapted from the [Academic Project Astro Template](https://github.com/RomanHauksson/academic-project-astro-template) by Roman Hauksson (following Eliahu Horwitz and Keunhong Park's Nerfies template).
- **Benchmark Code (`benchmark/`)**: No license is granted by the current release; licensing is pending (see [`benchmark/README.md`](benchmark/README.md)). External dependencies retain their respective licenses.
- **Dataset & Design Assets**: Task briefs, foundations text, and `.fig` starters are derived from public Figma Community files. Source artwork, fonts, and UI kits retain their original terms; this release does not grant additional redistribution rights to third-party design assets.
- **Paper & Figures**: The paper, benchmark design results, and figures retain their respective author rights.
