import type { APIRoute } from 'astro';
import { datasetTasks } from '../data/dataset';
export const GET:APIRoute=({site})=>{const base=import.meta.env.BASE_URL;const paths=['','leaderboard/','dataset/','gallery/','methodology/','docs/',...datasetTasks.map(t=>'tasks/'+t.id+'/')];return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+new URL(base+p,site).href+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});};
