# FigmaEval research platform redesign

## Result and review status

The website now has a research-led home and five dedicated destinations: Leaderboard, Dataset, Gallery, Methodology and Docs. The 84 existing task-detail routes remain available. This redesign is prepared on a review branch; main deployment requires the project author's approval, as requested in the supplied redesign brief.

## Before and after

The previous homepage led with template browsing and placed the research results far down a single long page. Dataset inputs, model outputs, evaluation and usage information shared the same navigation context. The old project metadata and bundled PDF predated the public paper.

The new home introduces the research question, actual agent outputs, key findings, the benchmark pipeline, selected comparisons, a compact ranking preview and four dataset examples. Dedicated pages provide the full exploration controls. The complete 84-task browser is no longer on the homepage.

The visual system keeps the original purple wordmark and serif accent, with neutral surfaces, precise borders, consistent typography, restrained interaction states and real design images. Controls have visible focus states. Charts use fixed scales and numerical alternatives.

## Implementation

Shared `SiteLayout`, `PageHeading`, `Stats`, `TaskCard`, `Pipeline` and `Citation` components provide the common structure. `GalleryWorkspace` and `Replay` reuse the original comparison and observation markup. `platform.ts` initializes the controls present on each route. `platform.css` introduces the shared design tokens while the original comparison primitives remain in `global.css`.

The leaderboard keeps rubric ranking separate from human preferences. It includes model search, dimension ranking, a six-dimension heatmap table, two-model comparisons with percentage-point differences, and a CSV export from the original shared values. The human table presents the reported Arena results without a fabricated live-voting interface or inferred pairwise matrix.

The dataset has title/ID/screen-name search, platform/domain/screen-count filters, URL persistence, pagination, complete briefs and native downloads. Task cards show native brief previews. The gallery supports task search, model selection, side-by-side/wipe comparison, full-resolution enlargement, keyboard controls and shareable selection state. The recorded five-observation Foodgo sequence supports explicit playback, speed and step selection; it is not presented as a complete trajectory.

All 84 original Figma links and .fig downloads retain their verified access metadata. Legacy homepage anchors redirect to the dedicated pages, including hash changes after the home has already loaded. Static fallback links also work without JavaScript. No server, database, paid hosting service or replacement frontend framework is introduced.

## Academic checks

- Primary source: [arXiv 2611.32321v1](https://arxiv.org/abs/2611.32321v1), submitted 24 November 2026, including Tables 1–3 and appendices B.1/B.2.
- The project author explicitly confirmed that the public paper's nine-author list is authoritative. Names, order, affiliations, equal-contribution marking, lead and corresponding-author notes, BibTeX and the bundled PDF now follow that version.
- All original eleven model records, dimension scores, gallery example definitions and five replay observations compare exactly equal to the previous data source. No numeric result, task brief, required frame or raw design output was changed.
- 84 task hashes and the 783-screen inventory were verified. Statistics derive from the shared data rather than separate copies.
- Methodology uses the actual 22 criterion names from the English paper appendix. It explains that compact layer evidence does not fully verify native parent relationships or Auto Layout.
- The current executable release includes a G0 gate and missing-evidence behavior beyond the paper's described prechecks. This difference is explicit on Methodology and Docs; paper results are not described as newly reproduced by this website build.
- Licensing remains pending for the code/data release; no new license or affiliation with Figma is asserted.

## Real visual assets and coverage

The hero, comparisons and social card use the existing real PNG frame exports, with WebP derivatives for previews. Original images open on demand. All 84 task thumbnails derive from `thumbnail.png` inside the already released native archives. They are clearly labelled instruction previews, not reference answers or agent outputs. Per-file provenance is recorded in [asset-provenance.json](asset-provenance.json).

Only five selected examples from two models are publicly available in the site's image collection. Three have verified task-ID associations (Foodgo, Fitness App, MindfulMentor). The exact task mapping for the historical Wardrobe and Shopping examples is not recorded in the release; no unverified links were created. The complete 84×11 output archive, raw ballots and per-task scores are not bundled and are not fabricated. Additional versions, model-specific history and community submissions remain future work requiring real data and a maintained workflow.

## Validation

- Astro check: zero errors, warnings or hints. Static build: 90 HTML pages, plus sitemap and robots endpoints.
- All pages have one H1 and a canonical URL. A static crawl resolved 2,472 local route/asset references and preserved all task brief hashes.
- Actual Chromium checks covered Home, Leaderboard, Dataset, Gallery, Methodology, Docs and a task detail at 1440, 1280, 1024, 768, 390 and 360 pixels: 42 combinations, no page-level overflow, resource errors or JavaScript exceptions.
- Browser interactions passed: dataset empty states/filter URLs/reload/pagination focus; ranking/search/exact comparison values; gallery task/model modes/wipe/actual-size dialog/Escape focus; replay/speed/end state; task-link copying; confirmed BibTeX copying; legacy routing; mobile navigation and rubric disclosure controls.
- A legacy-hash issue discovered during testing was fixed before review. Disabled comparison modes have a distinct disabled state, and the numerical tables remain horizontally scrollable on narrow screens.
- The benchmark release guard still passes; its executable code and raw task corpus are unchanged.

Evidence: [interaction report](reports/interaction-report.json), [42-view visual report](reports/visual-report.json), [performance report](reports/performance-report.json).

Local cold-context homepage measurements, at 1440×1050 with no throttling or scrolling, recorded 20 → 17 initial resource requests and 1,461,475 → 851,139 resource-transfer bytes. Image transfer was 704,434 → 186,814 bytes. Navigation transfer was 27,335 → 7,968 bytes. These are controlled local measurements, not field data or Lighthouse certification. Other networks and devices will differ.

GitHub Pages configuration remains unchanged and main-only. The review workflow builds the static output as a downloadable artifact without deploying the branch. Search-engine indexing, real-world field performance, exhaustive assistive-technology coverage and a new live benchmark experiment are outside this local validation. No WCAG certification is claimed.

## Actual browser screenshots

| Page | Desktop | Mobile |
|---|---|---|
| Home | [1440px](screenshots/home-desktop.png) | [390px](screenshots/home-mobile.png) |
| Leaderboard | [1440px](screenshots/leaderboard-desktop.png) | [390px](screenshots/leaderboard-mobile.png) |
| Dataset | [1440px](screenshots/dataset-desktop.png) | [390px](screenshots/dataset-mobile.png) |
| Task detail | [1440px](screenshots/task-detail-desktop.png) | [390px](screenshots/task-detail-mobile.png) |
| Gallery | [1440px](screenshots/gallery-desktop.png) | [390px](screenshots/gallery-mobile.png) |
| Methodology | [1440px](screenshots/methodology-desktop.png) | [390px](screenshots/methodology-mobile.png) |
| Docs | [1440px](screenshots/docs-desktop.png) | [390px](screenshots/docs-mobile.png) |

## Maintenance

See [website.md](../website.md) for routes, shared data, visual authoring and build commands. Public task/download access should be rechecked before changing status labels. New experimental results should include their own source and evaluation version; do not silently treat them as Table 2 values.

The project author's approval is still required before merging this redesign into main and deploying it. The author-list discrepancy is resolved by their explicit confirmation; the data/coverage limits above remain documented rather than filled with synthetic results.
