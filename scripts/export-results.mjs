import fs from 'node:fs';
import { models, dimensions } from '../src/data/paper.ts';
const rows=[['Model','Rubric overall (%)',...dimensions.map(d=>`${d.name} (%)`),'Human win rate (%)','Human Elo'],...models.map(m=>[m.name,m.overall.toFixed(2),...m.scores.map(v=>v.toFixed(2)),m.winRate.toFixed(2),m.elo.toFixed(2)])];
fs.mkdirSync('public/data',{recursive:true});fs.writeFileSync('public/data/model-results.csv',rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n')+'\n');
