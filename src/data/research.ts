import { project, models, dimensions, tasks } from './paper';
import { datasetTasks, categories } from './dataset';
export const stats = { tasks: datasetTasks.length, screens: datasetTasks.reduce((n,t)=>n+t.expected_screens,0), rubrics: dimensions.reduce((n,d)=>n+d.criteria,0), dimensions: dimensions.length, models: models.length, domains: categories.length };
export const paperVersion = 'arXiv v1 · 24 November 2026';
export const paperURL = 'https://arxiv.org/abs/2611.32321v1';
export const citation = `@misc{huang2026figmaeval,\n  title={${project.title}},\n  author={${project.authors.map(a=>a.name).join(' and ')}},\n  year={2026},\n  eprint={2611.32321},\n  archivePrefix={arXiv},\n  primaryClass={cs.AI},\n  url={https://arxiv.org/abs/2611.32321}\n}`;
export const gallery = tasks.map(t=>({...t, datasetId: ({foodgo:'task-003',fitness:'task-017',mindful:'task-036'} as Record<string,string>)[t.id]}));
export const galleryForTask = (id:string) => gallery.find(t=>t.datasetId===id);
export const rubricGroups: [string, string[]][] = [
  [
    "A1–A4",
    [
      "Immediate understanding of the screen",
      "Orientation and next steps",
      "Findability of core content and actions",
      "Recognizability and meaning of controls"
    ]
  ],
  [
    "B1–B5",
    [
      "Information grouping",
      "Information sequencing",
      "Logical consistency of information and workflow",
      "Icon legibility and semantics",
      "Visual priority of actions"
    ]
  ],
  [
    "D1–D4",
    [
      "Layout within a single control",
      "Layout within a composite block",
      "Layout between major screen modules",
      "Excess unused space"
    ]
  ],
  [
    "E1–E2",
    [
      "Consistency of equivalent UI elements",
      "Consistency across screens"
    ]
  ],
  [
    "F1–F5",
    [
      "Typography and reading comfort",
      "Colour roles and emphasis",
      "Semantic state colours",
      "Tonal hierarchy of neutral colours",
      "Overall visual polish"
    ]
  ],
  [
    "G1–G2",
    [
      "Naming of key Figma layers",
      "Figma layer hierarchy"
    ]
  ]
];
