# Evaluation evidence / 评测证据与图层校验

The released task set contains [84 complete briefs and 783 required screens](../dataset/README.md). Scoring uses [fixed-v4.json](../benchmarks/rubrics/fixed-v4.json): 22 criteria across six dimensions, worth 53 points, plus a separate G0 viability gate. The executable rubric and prompt are in [fixed_v4.mjs](../server/fixed_scales/fixed_v4.mjs).

The current v4 release provides English criterion definitions, score anchors and judge instructions. This translation preserves the 22 criterion keys, their ordering, ranges and 53-point maximum, but changes the rubric content hash. Preserve existing batches and their original hashes; generate a new frozen configuration for new runs. Published paper results have not been re-scored with the English prompt.

## What is checked

| Question | Evidence and scoring |
|---|---|
| Is the design visually usable, coherent and well laid out? | Judges read every final product-frame PNG together with the task query and rubric. A/B/D/E/F cover user experience, information organization, layout, consistency and visual presentation. |
| Are key pages, frames, components and modules named meaningfully? | G1, 0–2, uses native layer evidence. Default names such as Frame/Group/Rectangle are warning signs when they prevent locating functional areas. Ordinary decorative/vector layers need not all be renamed. |
| Does the layer hierarchy reflect functional containment? | G2, 0–2, uses native layer evidence. Full credit requires sensible module and internal nesting; large-module grouping with flat internals earns partial credit; a largely flat root or empty frame fails. |
| Is Auto Layout mandatory or separately measured? | No. The frozen 22-item rubric has no Auto Layout criterion. D1–D4 assess visible proportions, alignment, spacing, padding, module layout and purposeless whitespace. G2 assesses containment, not a required Figma layout API. |
| How are humans given structural evidence? | The Arena supports blinded comparison of screenshots and access to anonymous editable native Figma files when explicitly configured. Reviewers can inspect the native layers. This is separate from automated rubric judging. |

## Automated evidence path

[claude_code_harness.py](../scripts/claude_code_harness.py) collects the final Workspace inventory through [benchmark_artifact_compact.py](../server/benchmark_artifact_compact.py). A read-only `use_figma` call inspects the native document and builds one structural summary per product frame. The collector reports the board ID, name and size; descendant count; maximum nesting depth; component/instance, text and image counts; up to six most frequent node types; and up to six distinct descendant names, each truncated to 24 characters.

The harness checks that the layer summary matches the final inventory and that PNG node IDs cover every accepted product frame exactly once. It freezes the inputs and hashes the screenshots and structural evidence. [harness-context.mjs](../scripts/harness-context.mjs) inserts the task query, screenshot list, layer summary and fixed rubric into the judge prompt. Every judge must successfully read every PNG. Three independent passes per judge use seeds 42, 102 and 423; the three judges' pass means are averaged and normalized by 53, then tasks are averaged equally. Missing/invalid evidence remains missing; a valid G0 failure is a genuine zero.

**The summary is not a complete Figma JSON tree.** It does not export every parent–child edge, every layer name, `layoutMode`, padding or sizing properties. It can flag default naming and shallow, flat documents, but cannot prove that every parent assignment is correct or that a design uses Auto Layout. The automated score is a rubric judgment based on the provided evidence, not a deterministic semantic hierarchy validator. Detailed verification of those properties needs a full native tree/property inspection; that additional audit is not implemented by the current compact collector. Insufficient evidence should be acknowledged in the criterion's explanation rather than inferred from visual appearance.

## 中文说明

不是只看生成图片，也不是只看一份完整的 Figma JSON。自动评审会逐张读取最终页面截图，并结合从原生 Figma 文件采集的图层摘要打分：G1 看关键结构的命名是否表达功能，G2 看父子层级是否反映模块包含关系；D1–D4 看实际画面的控件、组件、页面布局和空白。

当前摘要包含节点数量、最大深度、节点类型与少量图层名称，没有逐节点父子关系，也没有 `layoutMode` 等 Auto Layout 属性。因此不能把现有评测描述成“完整验证每一层分组”或“检测是否采用 Auto Layout”。Auto Layout 不是本量表的独立评分项。需要逐节点确认时，应打开原生文件检查完整层级及相应属性；人工 Arena 可在启用匿名原生文件入口后进行这类检查。
