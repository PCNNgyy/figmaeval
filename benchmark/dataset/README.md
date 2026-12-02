# Complete FigmaEval task set / 完整测试题库

This release includes **all 84 tasks and 783 required screens**. Start with the [interactive task catalog](https://pcnngyy.github.io/figmaeval/#dataset) or [download the native Figma task files](https://github.com/PCNNgyy/figmaeval/releases/tag/dataset-native-2026-12-02). This directory is the text edition: full captured design briefs and Foundations text, exact screen names and goals, and historical Figma references. [tasks.json](tasks.json) is the machine-readable index.

本目录公开全部 **84 道题、783 个必交付屏幕**。建议先打开[题目浏览页](https://pcnngyy.github.io/figmaeval/#dataset)，或下载[原生 `.fig` 文件包](https://github.com/PCNNgyy/figmaeval/releases/download/dataset-native-2026-12-02/figmaeval-native-tasks.zip)并导入自己的 Figma。原生文件包含题目、Foundations、组件与图片素材；无需先配置 Claude Code 或评测脚本。下表保留完整 Markdown 题目，供检索和程序化使用。

## Use the tasks

Import the downloaded `.fig` file from the Figma file browser into your own Drafts, or duplicate an accessible public Figma starter. Read Start Here, inspect Foundations, Components and Media, and create your designs in `03 · Workspace` (add that page if absent). Use a separate writable copy for each task/model.

For automated evaluation only: source files may call the media page `04 · Media`; the current strict inference harness expects `03 · Media`. Normalize the page label in your writable copy before running that harness. See the [framework setup](../README.md) after you have a usable task file.

The JSON index provides `id`, `title`, `platform`, category, `starter_url`, `brief`, `brief_sha256`, `expected_screens`, `required_frames`, per-screen goals/types and the captured-page inventory. IDs follow the released screen inventory. All 783 frame names occur in the corresponding source text. The inventory includes distinct required states and overlays; an older Arena extraction can omit headings and should not be substituted for this list.

The briefs preserve source wording, including any inconsistent frame references. Native archives are distributed separately through GitHub Releases, with per-file SHA-256 checksums and provenance. Downloads were checked against the captured task text and for an empty or absent Workspace.

All 84 original Figma links were verified as publicly viewable and read-only on 2026-12-02, after the remaining 73 files were changed from organization-only sharing to Anyone / can view. Visitors cannot edit the shared source files; sign in to work in your own copy, or import a downloaded .fig file. Some original references are historical run copies, so prefer the reviewed native downloads for clean starting templates. A public sharing check does not guarantee browser rendering, and sharing settings can change.

Source artwork, fonts and UI kits retain their original terms; this release does not grant additional rights to those assets.

For scoring and the exact limits of layer evidence, see [evaluation.md](../docs/evaluation.md). 固定量表的 G1/G2 检查命名和层级；视觉布局与 Auto Layout 的区别见该说明。

## All tasks

| ID | Task / 完整题目 | Platform | Required screens |
|---|---|---|---:|
| task-001 | [Balance](tasks/task-001.md) | Phone | 11 |
| task-002 | [Paradise Invest](tasks/task-002.md) | Phone | 11 |
| task-003 | [Foodgo](tasks/task-003.md) | Phone | 11 |
| task-004 | [StockWave](tasks/task-004.md) | Phone | 12 |
| task-005 | [Nectar](tasks/task-005.md) | Phone | 12 |
| task-006 | [Stylish](tasks/task-006.md) | Phone | 15 |
| task-007 | [Chat Bot AI](tasks/task-007.md) | Phone | 12 |
| task-008 | [FinX](tasks/task-008.md) | Phone | 10 |
| task-009 | [Fruit Hub](tasks/task-009.md) | Phone | 10 |
| task-010 | [Investment Wallet](tasks/task-010.md) | Phone | 5 |
| task-011 | [Travelin](tasks/task-011.md) | Phone | 4 |
| task-012 | [Stock Trading](tasks/task-012.md) | Phone | 6 |
| task-013 | [Meet](tasks/task-013.md) | Phone | 8 |
| task-014 | [Expenio](tasks/task-014.md) | Phone | 6 |
| task-015 | [Payment Wallet](tasks/task-015.md) | Phone | 4 |
| task-016 | [Vulcan Invest](tasks/task-016.md) | Phone | 7 |
| task-017 | [Fitness App](tasks/task-017.md) | Phone | 5 |
| task-018 | [Workout Class](tasks/task-018.md) | Phone | 4 |
| task-019 | [Budget](tasks/task-019.md) | Phone | 3 |
| task-020 | [Furniro](tasks/task-020.md) | Web | 9 |
| task-021 | [Foodieland](tasks/task-021.md) | Web | 5 |
| task-022 | [Fasco](tasks/task-022.md) | Web | 11 |
| task-023 | [Shop.co](tasks/task-023.md) | Web | 4 |
| task-024 | [Northgate Homes](tasks/task-024.md) | Web | 2 |
| task-025 | [Octom](tasks/task-025.md) | Web | 6 |
| task-026 | [Foodwagon](tasks/task-026.md) | Web | 1 |
| task-027 | [MAC Agency](tasks/task-027.md) | Web | 1 |
| task-028 | [Deniz Arslan 3D Portfolio](tasks/task-028.md) | Web | 2 |
| task-029 | [ABM Developer Portfolio](tasks/task-029.md) | Web | 1 |
| task-030 | [Audio Shop](tasks/task-030.md) | Phone | 10 |
| task-031 | [Cyber Phone Store](tasks/task-031.md) | Web | 7 |
| task-032 | [Fyrre Magazine](tasks/task-032.md) | Web | 7 |
| task-033 | [Hawkeye Travel](tasks/task-033.md) | Phone | 18 |
| task-034 | [Inkline Blog](tasks/task-034.md) | Web | 8 |
| task-035 | [Magic Coffee](tasks/task-035.md) | Phone | 20 |
| task-036 | [MindfulMentor](tasks/task-036.md) | Phone | 12 |
| task-037 | [Musium](tasks/task-037.md) | Phone | 17 |
| task-038 | [Nikle](tasks/task-038.md) | Phone | 18 |
| task-039 | [Open Fashion](tasks/task-039.md) | Phone | 20 |
| task-040 | [Placoo Rental](tasks/task-040.md) | Phone | 14 |
| task-041 | [Run & Earn](tasks/task-041.md) | Phone | 10 |
| task-042 | [Self Care Clinic](tasks/task-042.md) | Phone | 17 |
| task-043 | [Autoshield](tasks/task-043.md) | Phone | 4 |
| task-044 | [Bloom](tasks/task-044.md) | Phone | 6 |
| task-045 | [Bloveed](tasks/task-045.md) | Phone | 14 |
| task-046 | [Book Vault](tasks/task-046.md) | Phone | 7 |
| task-047 | [Booker](tasks/task-047.md) | Phone | 19 |
| task-048 | [Brew](tasks/task-048.md) | Phone | 27 |
| task-049 | [Habify](tasks/task-049.md) | Phone | 6 |
| task-050 | [Helios](tasks/task-050.md) | Phone | 8 |
| task-051 | [Hireview](tasks/task-051.md) | Web | 5 |
| task-052 | [Listodo](tasks/task-052.md) | Phone | 7 |
| task-053 | [MBooking](tasks/task-053.md) | Phone | 13 |
| task-054 | [Mibet](tasks/task-054.md) | Web | 5 |
| task-055 | [Mono](tasks/task-055.md) | Phone | 12 |
| task-056 | [Nimbus](tasks/task-056.md) | Phone | 5 |
| task-057 | [Parkly](tasks/task-057.md) | Phone | 7 |
| task-058 | [Pharma One](tasks/task-058.md) | Web | 4 |
| task-059 | [Recipeo](tasks/task-059.md) | Phone | 12 |
| task-060 | [Room Finder](tasks/task-060.md) | Phone | 12 |
| task-061 | [Si-sehat](tasks/task-061.md) | Phone | 26 |
| task-062 | [Speaker](tasks/task-062.md) | Phone | 7 |
| task-063 | [Bako](tasks/task-063.md) | Phone | 8 |
| task-064 | [Bay Nine](tasks/task-064.md) | Phone | 6 |
| task-065 | [Flut](tasks/task-065.md) | Phone | 8 |
| task-066 | [Lustre](tasks/task-066.md) | Phone | 6 |
| task-067 | [Oloha Event](tasks/task-067.md) | Phone | 5 |
| task-068 | [Oloha Local](tasks/task-068.md) | Phone | 7 |
| task-069 | [Oloha Map Detail](tasks/task-069.md) | Phone | 5 |
| task-070 | [Pawcare](tasks/task-070.md) | Web | 5 |
| task-071 | [Pitchside](tasks/task-071.md) | Phone | 4 |
| task-072 | [Restaurant Booking](tasks/task-072.md) | Phone | 4 |
| task-073 | [Routiner](tasks/task-073.md) | Phone | 6 |
| task-074 | [Sideline](tasks/task-074.md) | Phone | 5 |
| task-075 | [Spare](tasks/task-075.md) | Phone | 6 |
| task-076 | [Touchline](tasks/task-076.md) | Phone | 2 |
| task-077 | [VogueAI](tasks/task-077.md) | Phone | 21 |
| task-078 | [VCLIP](tasks/task-078.md) | Phone | 8 |
| task-079 | [Silent Moon](tasks/task-079.md) | Phone | 15 |
| task-080 | [Medical Store](tasks/task-080.md) | Phone | 15 |
| task-081 | [Careerplace](tasks/task-081.md) | Phone | 13 |
| task-082 | [Dating](tasks/task-082.md) | Phone | 21 |
| task-083 | [Free Bunny](tasks/task-083.md) | Phone | 20 |
| task-084 | [Medic](tasks/task-084.md) | Phone | 11 |
