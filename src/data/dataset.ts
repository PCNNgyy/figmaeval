import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import manifest from '../../benchmark/dataset/tasks.json';

type Availability = {
  checked_at?: string;
  tasks: { id: string; access: 'public' | 'unverified' | 'restricted' | 'access_required'; native_url?: string; bytes?: number; source_note?: string }[];
  bundles: { url: string; label: string; bytes?: number }[];
};
const availabilityPath = resolve(process.cwd(), process.env.FIGMAEVAL_AVAILABILITY_PATH || 'public/dataset/availability.json');
const briefs = import.meta.glob('../../benchmark/dataset/tasks/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
export const availability: Availability = existsSync(availabilityPath)
  ? JSON.parse(readFileSync(availabilityPath, 'utf8'))
  : { tasks: [], bundles: [] };
export const categoryNames: Record<string, string> = {
  '健康与生活': 'Health & lifestyle', '内容与教育': 'Content & education',
  '品牌与作品集': 'Brands & portfolios', '效率与工具': 'Productivity & tools',
  '旅行与本地服务': 'Travel & local services', '电商与餐饮': 'Shopping & food',
  '社交与娱乐': 'Social & entertainment', '金融理财': 'Finance',
};
export const datasetTasks = manifest.tasks.map(task => ({
  ...task,
  // Canonical file-key URLs avoid Figma/CDN failures on the slashless variant.
  starter_url: task.starter_url.replace(/(figma\.com\/(?:design|file)\/[A-Za-z0-9]+)\/?$/, '$1/'),
  categoryLabel: categoryNames[task.category] || task.category,
  availability: availability.tasks.find(item => item.id === task.id),
  restricted: ['restricted', 'access_required'].includes(availability.tasks.find(item => item.id === task.id)?.access || ''),
}));
export const categories = [...new Set(datasetTasks.map(task => task.category))]
  .sort((a, b) => categoryNames[a].localeCompare(categoryNames[b]));
export const publicCount = datasetTasks.filter(task => task.availability?.access === 'public').length;
export const nativeCount = datasetTasks.filter(task => task.availability?.native_url).length;
export const dataFileUrl = (url: string, base: string) => /^https?:\/\//.test(url) ? url : `${base}${url.replace(/^\//, '')}`;
export const fileSize = (bytes?: number) => bytes ? (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(bytes / 1024)} KB`) : '';
export function readBrief(id: string) {
  const source = briefs[`../../benchmark/dataset/tasks/${id}.md`];
  return source.slice(source.indexOf('\n## ') + 1).trim().split(/\n\n+/).map(text => ({
    heading: text.startsWith('## '),
    text: text.startsWith('## ') ? text.slice(3) : text,
  }));
}
