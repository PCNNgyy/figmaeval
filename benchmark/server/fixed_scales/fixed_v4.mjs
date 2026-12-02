// English translation of fixed_v4. Criterion keys, scoring ranges and ordering are unchanged.
const questions = [
  {
    "key": "A1",
    "dimension": "User Experience",
    "perspective": "Usability and Ease of Use",
    "text": "On first viewing, can users quickly and accurately identify the screen purpose, main objects and current task?",
    "scope": "Assess whether titles, core content and key labels communicate the screen purpose, main objects and current task. Do not assess logical correctness (B3) or the prominence of core content (A3).",
    "standards": {
      "0": "The purpose, main objects or current task on key screens are unclear, incorrect or contradictory, making misunderstanding likely.",
      "1": "Some explanations are incomplete and require other on-screen context to interpret.",
      "2": "The purpose, main objects and current task are clear on all key screens and can be understood directly."
    }
  },
  {
    "key": "A2",
    "dimension": "User Experience",
    "perspective": "Usability and Ease of Use",
    "text": "Can users clearly understand their current location, workflow step, selection and system state, and anticipate what comes next?",
    "scope": "Assess orientation, workflow steps, selections and system states, and whether the next action or exit is predictable. Do not assess entry-point prominence (A3) or control recognizability (A4). Ignore steps or states that are not applicable to the scenario.",
    "standards": {
      "0": "Key states are missing or incorrect, or necessary next actions and exits are unclear, causing misjudgments or interruption of the workflow.",
      "1": "Some states or next actions are unclear but can be inferred from context without disrupting the main workflow.",
      "2": "Current location and states are clear, and the next action and exit in the main workflow are explicit."
    }
  },
  {
    "key": "A3",
    "dimension": "User Experience",
    "perspective": "Usability and Ease of Use",
    "text": "At the actual information density, are core content and primary actions easy to locate without interference from secondary information?",
    "scope": "Assess the findability of core content and primary actions under the actual information density, including interference from secondary information. Do not assess module sequence (B2) or the detailed priority and risk hierarchy within an action set (B5).",
    "standards": {
      "0": "Core content or primary actions are missing, hidden or substantially obscured, affecting the main task.",
      "1": "Some priorities lack emphasis or face interference and require a brief search, but the main task remains unaffected.",
      "2": "Core content and primary actions are easy to locate on all key screens, without substantial interference from secondary information."
    }
  },
  {
    "key": "A4",
    "dimension": "User Experience",
    "perspective": "Usability and Ease of Use",
    "text": "Are controls recognizable as interactive objects, with icons, labels and field names that accurately explain their function or input requirements?",
    "scope": "Assess whether controls appear interactive and whether icons, labels and field descriptions accurately express functions and input requirements. Do not assess findability (A3), accidental activation due to target size (legacy C2), or internal layout quality (D1/D2).",
    "standards": {
      "0": "Key controls are unrecognizable, their functions are misrepresented, or essential field requirements are unclear, making incorrect actions likely.",
      "1": "A few controls or descriptions are unclear but remain understandable from context, without affecting core actions.",
      "2": "Primary controls are recognizable, icons and labels have accurate meanings, and essential field input requirements are clear."
    }
  },
  {
    "key": "B1",
    "dimension": "Information Organization",
    "perspective": "Usability and Ease of Use",
    "max": 3,
    "text": "Does information grouping reflect how users understand content relationships, avoiding mixed groups, separated related content or inappropriate granularity?",
    "scope": "Assess grouping by task, object or category, whether related content is kept together, and whether grouping granularity supports understanding. Do not assess alignment, spacing or whitespace within a group.",
    "standards": {
      "0": "Core information is severely mixed, misgrouped or split apart, making its membership and relationships unreliable to interpret.",
      "1": "Key groups or multiple groups are inappropriate, requiring repeated searching and mental reconstruction to understand the information.",
      "2": "A few items are mixed, separated or grouped too finely or broadly, but the overall relationships remain clear.",
      "3": "Groups reflect content relationships, related items stay together without unnecessary separation, and granularity is appropriate."
    }
  },
  {
    "key": "B2",
    "dimension": "Information Organization",
    "perspective": "Usability and Ease of Use",
    "max": 3,
    "text": "Does the information sequence support reading and judgment, presenting key content at the right time and connecting related information naturally?",
    "scope": "Assess the sequence for reading, judgment and task flow, timely presentation of key content, and continuity between related information. Do not assess prominence or coordination of module spacing and alignment.",
    "standards": {
      "0": "Essential premises and conclusions or workflow steps are severely out of order, preventing correct understanding or progress on the main task.",
      "1": "Key content appears substantially too late or related information is disconnected, requiring frequent skipping and rereading to reach a judgment.",
      "2": "Some sequences are suboptimal and require occasional backtracking, but overall reading and judgment remain smooth.",
      "3": "The sequence supports reading and judgment, key content is presented with appropriate priority, and related information connects naturally."
    }
  },
  {
    "key": "B3",
    "dimension": "Information Organization",
    "perspective": "Usability and Ease of Use",
    "max": 3,
    "text": "Are information, states and business relationships logically correct and internally consistent, without contradictions or semantically unreasonable content?",
    "scope": "Assess the correctness and consistency of information, data, states, available actions and business relationships within and across related screens. Do not assess external facts that cannot be verified from the requirements or screens, or visual prominence and attractiveness.",
    "standards": {
      "0": "Core information or business relationships directly contradict each other, preventing trustworthy judgments or leading to incorrect conclusions and actions.",
      "1": "Key stages or multiple locations contain logical inconsistencies that require users to infer missing logic or resolve contradictions.",
      "2": "A few non-critical logical issues exist but do not affect understanding of the main information and business relationships.",
      "3": "Information, states, actions and business relationships are correct and consistent, with no verifiable contradictions or semantically unreasonable content."
    }
  },
  {
    "key": "B4",
    "dimension": "Information Organization",
    "perspective": "Usability and Ease of Use",
    "max": 3,
    "text": "Are icons clear, appropriate to their function or state, and quickly understandable in their actual usage context?",
    "scope": "Assess whether icon shapes are identifiable, match their function or state, and communicate meaning in context. Do not assess whether a control looks clickable, icon-style consistency or drawing refinement.",
    "standards": {
      "0": "Key icons express incorrect or misleading meanings, making opposite interpretations or incorrect actions likely.",
      "1": "Key icons or multiple icons have ambiguous meanings that remain unreliable to interpret even in context.",
      "2": "A few icons are not immediately intuitive but can be interpreted correctly using nearby labels or context.",
      "3": "Icons are clear and semantically appropriate, supporting quick, accurate understanding in the normal usage context."
    }
  },
  {
    "key": "B5",
    "dimension": "Information Organization",
    "perspective": "Usability and Ease of Use",
    "max": 3,
    "text": "Is visual emphasis appropriate for primary, secondary and destructive actions, guiding users without competing emphasis, weak primary actions or accidental destructive choices?",
    "scope": "Assess whether emphasis within an action set matches task priority and risk. Do not assess whole-screen action findability, semantic state colours, or workflow safeguards such as confirmation steps.",
    "standards": {
      "0": "Action emphasis is misleading, presenting a destructive or incorrect action as the default main path and making accidental selection highly likely.",
      "1": "Primary actions are substantially underemphasized, multiple actions compete for attention, or destructive actions are difficult to distinguish from ordinary actions.",
      "2": "Some actions have excessive or insufficient emphasis, but the primary action remains identifiable and destructive actions remain distinguishable.",
      "3": "Primary and secondary actions are clearly differentiated with appropriate emphasis; destructive actions are recognizable without encouraging accidental selection."
    }
  },
  {
    "key": "G1",
    "dimension": "Deliverable Quality",
    "perspective": "Usability and Ease of Use",
    "layer_only": true,
    "text": "Do the names of pages, frames and key layers communicate their functions?",
    "scope": "Assess whether pages, frames, components and key modules have accurate, understandable names following consistent conventions. Ordinary vector and decorative layers need not all be named individually.",
    "standards": {
      "0": "Key structures on most pages use default or meaningless names, preventing users from locating major regions by name.",
      "1": "Most key structures can be located, but a few names are default, ambiguous or inconsistent.",
      "2": "Major pages, frames, components and key modules have clear, accurate and consistent names that support quick navigation."
    }
  },
  {
    "key": "G2",
    "dimension": "Deliverable Quality",
    "perspective": "Usability and Ease of Use",
    "layer_only": true,
    "text": "Do layer parent-child relationships match functional regions and containment relationships in the interface?",
    "scope": "Assess whether layer nesting matches actual containment within pages, modules and components, and whether key layers belong to the correct parents.",
    "standards": {
      "0": "No effective containment hierarchy exists, frames are empty, or many elements are placed flat under the page or root frame.",
      "1": "Layers are grouped into major functional modules, but elements inside those modules remain mostly flat without meaningful child structure.",
      "2": "Parent-child relationships are appropriate and match functional regions and containment; elements within modules are also nested according to actual containment."
    }
  },
  {
    "key": "D1",
    "dimension": "Layout Quality",
    "perspective": "Aesthetics",
    "max": 3,
    "text": "Within an individual control, do text, icons and container have coordinated proportions, alignment, spacing and padding that support recognition and operation?",
    "scope": "Assess proportions, alignment, spacing and padding within a single control. Do not assess arrangements between controls (D2), functional semantics or hit areas.",
    "standards": {
      "0": "Key controls have severe internal overlap, clipping or misalignment that makes content unrecognizable or operation impossible.",
      "1": "Key controls or many controls have inappropriate proportions, substantial offsets or crowding that visibly degrades their appearance.",
      "2": "Some proportions, alignment or spacing are uncoordinated, but content is clear and operation is not substantially affected.",
      "3": "Internal proportions are balanced, alignment is accurate, spacing and padding are appropriate, and content is clear without obvious crowding or looseness."
    }
  },
  {
    "key": "D2",
    "dimension": "Layout Quality",
    "perspective": "Aesthetics",
    "max": 3,
    "text": "Within a composite component or content group, are arrangement, alignment, spacing and padding appropriate and do they clearly convey grouping and relative priority?",
    "scope": "D2 applies when multiple components form a larger, functionally self-contained composite component, such as a card, dialog or complex form row. It covers spacing between components contained in a common panel, card or dialog.",
    "standards": {
      "0": "Key functional blocks have severe overlap, occlusion or misalignment, making element relationships impossible to determine or the block unusable.",
      "1": "Key functional blocks or multiple content groups have disorderly arrangements or are too dense or loose, obscuring grouping and relative priority.",
      "2": "Some alignment, spacing or priority cues are inadequate, but element relationships and grouping remain recognizable.",
      "3": "Elements are orderly and well aligned, spacing distinguishes relationships within and between groups appropriately, and grouping and priority are clear."
    }
  },
  {
    "key": "D3",
    "dimension": "Layout Quality",
    "perspective": "Aesthetics",
    "max": 3,
    "text": "Are the proportions, placement, alignment and spacing of major screen modules appropriate, creating clear regions and a coherent reading sequence?",
    "scope": "D3 applies to independent components, cards or blocks arranged or stacked across the screen canvas to create distinct reading regions. It assesses layout between those major modules.",
    "standards": {
      "0": "Major modules have severe overlap, occlusion or misalignment, breaking the screen structure and preventing normal browsing of core content.",
      "1": "Key regions or the overall screen are substantially unbalanced; modules are crowded or disconnected, making regions and reading paths hard to recognize.",
      "2": "Some module proportions, alignment or spacing are suboptimal, but overall regions and reading paths remain clear.",
      "3": "Module proportions and placement are appropriate, alignment is orderly, spacing is coordinated, and regions and reading paths are clear and natural."
    }
  },
  {
    "key": "D4",
    "dimension": "Layout Quality",
    "perspective": "Aesthetics",
    "max": 3,
    "text": "Is the screen free of large, purposeless areas of whitespace?",
    "scope": "Assess whether large empty areas lack a reasonable purpose and create visual voids, structural breaks or extra browsing effort. Exclude ordinary whitespace, natural empty areas on short screens and space reserved for a clear purpose. Ordinary module-spacing issues belong to D3.",
    "standards": {
      "0": "Purposeless whitespace dominates the screen, severely separating or displacing core content and preventing effective browsing.",
      "1": "Key regions or multiple locations contain large, purposeless empty areas, creating obvious structural breaks or substantial extra scrolling.",
      "2": "Some purposeless whitespace makes the screen slightly sparse or adds a little scrolling, but the main content remains connected.",
      "3": "There are no large, purposeless empty areas; whitespace fits the content volume and screen structure."
    }
  },
  {
    "key": "E1",
    "dimension": "Consistency",
    "perspective": "Aesthetics",
    "text": "Do controls, content units and states with the same function and meaning follow consistent naming, structure, style and behaviour rules?",
    "scope": "Do not force objects with different purposes to be identical. Do not assess whether an individual object is attractive or well designed in isolation.",
    "standards": {
      "0": "Rules for key objects conflict, or equivalent objects are broadly inconsistent, causing misrecognition or repeated learning.",
      "1": "A few objects differ, but recognition and expectations of use remain unaffected.",
      "2": "Equivalent objects follow consistent rules, making the presentation of the same actions and states predictable."
    }
  },
  {
    "key": "E2",
    "dimension": "Consistency",
    "perspective": "Aesthetics",
    "text": "Do different screens share stable navigation, layout frameworks, text hierarchy, colour roles and visual language?",
    "scope": "Assess shared screen-level navigation, layout frameworks, text hierarchy, colour roles and visual language. Do not repeat local-object consistency judgments (E1). Allow layout differences required by the product; do not assess the refinement of the visual system itself (F5).",
    "standards": {
      "0": "Key screens or multiple screens have substantially conflicting overall rules, requiring users to relearn navigation, structure or visual meaning after switching screens.",
      "1": "A few screens depart locally from the system, but the overall framework and visual language remain consistent.",
      "2": "All screens follow unified overall rules, allowing users to carry their existing understanding from screen to screen."
    }
  },
  {
    "key": "F1",
    "dimension": "Visual Presentation",
    "perspective": "Aesthetics",
    "text": "Do font size, weight, line height, line length and line breaks work together to create clear text hierarchy and comfortable reading?",
    "scope": "Assess how font size, weight, line height, line length and line breaks establish hierarchy and reading rhythm. Do not assess copy correctness or consistency of text rules across screens (E2).",
    "standards": {
      "0": "Key text has confusing hierarchy, or widespread crowding, inappropriate line lengths or fragmented wrapping substantially impairs reading.",
      "1": "Some hierarchy is weak, text is dense or wrapping is awkward, but overall reading is not substantially affected.",
      "2": "Text hierarchy is clear, density and line lengths are appropriate, wrapping is natural, and reading is smooth."
    }
  },
  {
    "key": "F2",
    "dimension": "Visual Presentation",
    "perspective": "Aesthetics",
    "text": "Are the roles of primary, secondary and neutral colours clear, with restrained emphasis and suitable backgrounds that highlight priorities without interference?",
    "scope": "Do not assess cross-screen colour-rule consistency (E2), semantic state colours (F3), or hierarchy within neutral tones (F4).",
    "standards": {
      "0": "Colour roles are confused, widespread competing colours or unbalanced emphasis obscure priorities, or secondary content persistently dominates attention.",
      "1": "Some emphasis is excessive or weak, or a background is distracting, but overall priorities remain recognizable.",
      "2": "Colour roles are clear, emphasis is restrained, backgrounds and content work together, and priorities stand out."
    }
  },
  {
    "key": "F3",
    "dimension": "Visual Presentation",
    "perspective": "Aesthetics",
    "text": "Are semantic colours appropriate for states such as success, warning, error and disabled?",
    "scope": "Assess whether colours for success, warning, error, danger and disabled states follow common semantics or explicit product conventions. Do not assess additional non-colour cues (legacy C1) or the attractiveness of the colour palette.",
    "standards": {
      "0": "Colours conflict with the meaning of key states, or multiple state colours are inappropriate and likely to cause misjudgments.",
      "1": "A few state colours are imperfect, but accompanying text or icons still support correct interpretation.",
      "2": "State colours are appropriate and communicate clear meanings without substantial misdirection."
    }
  },
  {
    "key": "F4",
    "dimension": "Visual Presentation",
    "perspective": "Aesthetics",
    "text": "Do neutral tones distinguish information levels in real content while keeping supporting information readable, without confusing or excessively weakening the hierarchy?",
    "scope": "Assess neutral tones assigned to primary text, secondary text, supporting information and separators in actual content. Do not assess brand colours, state colours or the number of neutral shades.",
    "standards": {
      "0": "Neutral tones are substantially misassigned, making primary and secondary information difficult to distinguish or necessary supporting content difficult to recognize.",
      "1": "Some levels are too similar or supporting information is too faint, but overall hierarchy remains distinguishable and content remains readable.",
      "2": "Neutral tones have appropriate lightness differences, establish clear hierarchy, and keep supporting information readable without excessive prominence."
    }
  },
  {
    "key": "F5",
    "dimension": "Visual Presentation",
    "perspective": "Aesthetics",
    "text": "Considering composition, colour, graphics and detail treatment together, how coherent, refined and visually appealing is the overall screen?",
    "scope": "Do not judge quality by the amount of decoration, or repeatedly accumulate local defects already assessed under other criteria.",
    "standards": {
      "0": "The overall composition is unbalanced or stylistically inconsistent, and graphics and details are visibly rough, preventing a complete, coherent visual presentation.",
      "1": "The design is broadly coherent, but ordinary or underdeveloped composition, assets or details limit refinement and visual appeal.",
      "2": "Composition is balanced, colours and graphics are coordinated, details are complete, and the overall presentation is refined and visually appealing."
    }
  }
];
const gate = {
  "key": "G0",
  "dimension": "Prerequisite Gate",
  "text": "Is the generated design free from severe issues such as widespread overlap, misalignment, clipping or missing screens, with recognizable core content and sufficient overall usability to serve as a basis for further work? (Fail: severe overlap, misalignment, clipping or missing screens; unrecognizable core content; or a draft that cannot serve as a workable starting point. Pass: proceed to scoring.)"
};
export default {
  key: "fixed_v4",
  name: "Fixed Rubric v4 (English)",
  short: "v4",
  status: "stable",
  enabled: true,
  description: "English translation of the 2026-09-15 fixed rubric: 22 criteria, 11 usability/ease-of-use and 11 aesthetics; B/D use 0-3, the others 0-2; maximum 53 points.",
  gate,
  questions,
  max: questions.reduce((sum, q) => sum + (q.max ?? 2), 0),
  values: [0, 1, 2, 3],
  prompt_template: "You are a senior product design reviewer scoring this design with a fixed rubric shared by all submissions: Fixed Rubric v4, containing 22 criteria.\nThe rubric is fixed. Judgments must be reproducible: the same design should receive the same scores across reviewers and review times.\n\n1. Inspect every image before scoring\nThe screenshot inventory below lists absolute file paths. Use Read to open each image in the listed order, one at a time, before assigning any score. Do not skip images or infer the remaining screens from the first one. Do not output scores until all images have been inspected. If an image cannot be opened, explain this in G0 and identify the unreadable Screen N in the evidence for affected criteria.\n\n2. G0 is a prerequisite gate, not a scored criterion\nG0: Is the generated design free from severe issues such as widespread overlap, misalignment, clipping or missing screens, with recognizable core content and sufficient overall usability to serve as a basis for further work? (Fail: severe overlap, misalignment, clipping or missing screens; unrecognizable core content; or a draft that cannot serve as a workable starting point. Pass: proceed to scoring.)\nFail only when the artifact cannot be opened, is almost entirely blank, contains only isolated colour blocks, rasterizes an entire screen or major functional region into an image, or is missing a substantial part of the explicitly required core workflow. A missing secondary screen alone is insufficient.\nIf G0 fails, the system sets the aggregate score to 0 regardless of the 22 item scores. Apply failure only to a fundamentally unusable result. Ordinary defects, unattractive styling or a missing secondary page belong in the scored criteria.\n\n3. Assign anchored integer scores to all 22 criteria\nCriteria marked (0-3 points), namely B1-B5 and D1-D4, allow 0, 1, 2 or 3. All other criteria allow 0, 1 or 2. The criterion-specific anchors below take precedence.\nFor 0-3 criteria: 3 means good quality without an identifiable issue affecting understanding or use; 2 means local issues with clear overall relationships and an unaffected main task; 1 means obvious issues in key regions or multiple locations requiring repeated searching or substantially degrading the appearance; 0 means severe issues preventing reliable understanding, browsing or use.\nFor 0-2 criteria: 2 means the requirement is met with good quality; 1 means partial satisfaction with issues that do not disrupt the main task; 0 means clear failure causing misunderstanding, incorrect actions or workflow interruption.\n\nScoring discipline:\n- Do not default every item to the middle level. If no concrete issue can be located, award the highest anchor. Use 0 for a severe failure.\n- Each evidence statement must identify Screen N, the region and the observed phenomenon, in 30-120 characters. Generic praise without located evidence is insufficient.\n- Judge only what is actually observed. Do not infer missing content from what the task query says should exist.\n\nThe usability/ease-of-use aspect contains A (User Experience), B (Information Organization) and G (Deliverable Quality). The aesthetics aspect contains D (Layout Quality), E (Consistency) and F (Visual Presentation).\n- Evaluate only applicable aspects. Assess steps and selections in A2 only where the scenario requires them. The absence of a step indicator is not inherently a defect.\n- Score by impact, not by mechanically counting defects. One issue blocking a critical judgment can justify 0; an inconsequential blemish must not automatically lower the highest level.\n- Avoid double penalties. Difficulty finding a button primarily belongs to A3; uncertainty about its function after finding it primarily belongs to A4. Penalize both only when two independent effects are observed. Follow each criterion scope. C1 and C2 are legacy identifiers removed from v4 and are not scored separately.\n- Insufficient evidence is not equivalent to 0. Mark dynamic behaviours such as loading feedback or click outcomes as unverified when screenshots cannot establish them. If A3 lacks realistic content, limit its conclusion to the supplied sample.\n- Record interface evidence and its user impact. For example: the primary action has the same emphasis as five secondary buttons, requiring users to read each label to locate submission.\n- Attribute layout issues by level: inside an individual control to D1; inside a card, dialog or form row to D2; between major screen modules to D3; large purposeless empty areas to D4.\n\n4. G1-G2 require native layer evidence\nThese criteria concern the Figma file itself: independently editable layers, meaningful naming and hierarchy, and reusable component structure. Do not infer these properties from screenshots. Use the supplied layer summary. If it is missing or inadequate, mark the affected criteria as unjudgeable, assign score 1 and state that layer evidence is missing.\n\n[LAYER_STRUCTURE]\n\n5. Output format\nOutput JSON only, without Markdown or additional explanation. Do not put double quotation marks inside string values; use single quotation marks when quoting interface copy. Do not include file paths or filenames in evidence; refer to Screen N instead.\n{\n  \"g0\": { \"pass\": true, \"reason\": \"One sentence explaining pass or fail, at most 40 characters\" },\n  \"scores\": [\n    { \"key\": \"A1\", \"score\": 2, \"evidence\": \"Screen 2, upper region: observed evidence and user impact (30-120 characters)\" }\n  ]\n}\nInclude exactly the 22 keys in the supplied criterion list, in that order, including G1 and G2. Use only integers within each criterion range. Do not output a total; the system computes it.\n\n6. Context\nDesign task query:\n[TASK_QUERY]\n\nGenerated screenshot inventory:\n[SCREENSHOT_INVENTORY]\n\nCriterion list:\n[CRITERION_LIST]\n[EXISTING_CHECKPOINT_SCORES]",
  layer_hints: ["- Predominantly default names such as Rectangle, Frame or Group suggest that naming does not express functional regions (G1).", "- Very shallow nesting with many children suggests a flat arrangement of manually positioned elements without meaningful container structure (G2)."],
  layer_label: "G1~G2"
};
