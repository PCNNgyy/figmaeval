# Website development and research data

The website uses Astro 7, TypeScript and static GitHub Pages output. The project base is `/figmaeval/`; internal routes and assets must use `import.meta.env.BASE_URL`.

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
