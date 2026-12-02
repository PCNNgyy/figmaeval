export {};
type Model = typeof import('../data/paper').models[number];
type Dimension = typeof import('../data/paper').dimensions[number];
type Step = typeof import('../data/paper').steps[number];
const {models,dimensions,tasks,steps,base}=JSON.parse(document.querySelector('#page-data')!.textContent!) as {models:Model[],dimensions:Dimension[],tasks:{id:string,screen:string}[],steps:Step[],base:string};
const $=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T|null;
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const params=new URLSearchParams(location.search);
function setParams(values:Record<string,string>){const url=new URL(location.href);for(const [k,v]of Object.entries(values)){if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);}history.replaceState(null,'',url);}
// Keep externally shared homepage anchors working while the destinations have dedicated routes.
function redirectLegacyHash(){
 if(location.pathname!==base&&location.pathname!==base.replace(/\/$/,''))return;
 const routes:Record<string,string>={dataset:'dataset/',downloads:'dataset/#downloads',results:'leaderboard/',showcase:'gallery/',process:'gallery/#process',evaluation:'methodology/',benchmark:'methodology/#construction',overview:'methodology/'};
 const route=routes[location.hash.slice(1)];if(route)location.replace(base+route);
}
redirectLegacyHash();
window.addEventListener('hashchange',redirectLegacyHash);
const dialog=$<HTMLDialogElement>('image-dialog')!,dialogContent=$('dialog-content')!,scale=$<HTMLButtonElement>('image-scale')!;let returnFocus:HTMLElement|null=null;
function fitImage(actual:boolean){dialogContent.classList.toggle('actual-size',actual);scale.setAttribute('aria-pressed',String(actual));scale.textContent=actual?'Fit image':'Actual size';}
function openImage(src:string,caption:string,alt:string){returnFocus=document.activeElement as HTMLElement;const im=new Image();im.src=src;im.alt=alt;im.className='full-frame';dialogContent.replaceChildren(im);$('dialog-caption')!.textContent=caption;$<HTMLAnchorElement>('original-image')!.href=src;fitImage(false);dialog.showModal();document.body.style.overflow='hidden';}
document.querySelectorAll<HTMLButtonElement>('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{const im=b.querySelector('img')!;openImage(im.dataset.original||im.currentSrc,b.dataset.caption||im.alt,im.alt);}));
document.querySelectorAll<HTMLButtonElement>('[data-figure]').forEach(b=>b.addEventListener('click',()=>openImage(base+'assets/'+b.dataset.figure,b.dataset.caption!,b.dataset.caption!)));
scale.addEventListener('click',()=>fitImage(scale.getAttribute('aria-pressed')!=='true'));
$('close-dialog')!.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{document.body.style.overflow='';returnFocus?.focus();});
async function copy(text:string,status:HTMLElement){try{await navigator.clipboard.writeText(text);status.textContent='Copied to clipboard.';}catch{status.textContent='Clipboard unavailable. Copy this text: '+text;}}
$('copy-citation')?.addEventListener('click',()=>copy($('citation')!.textContent!,$('copy-status')!));
$('copy-task-link')?.addEventListener('click',()=>copy(location.href,$('copy-task-status')!));
// Dataset filtering: URL state survives refresh and can be shared.
if($('task-search')){
 const search=$<HTMLInputElement>('task-search')!,platform=$<HTMLSelectElement>('task-platform')!,category=$<HTMLSelectElement>('task-category')!,screens=$<HTMLSelectElement>('task-screens')!,more=$<HTMLButtonElement>('more-tasks')!;
 const cards=[...document.querySelectorAll<HTMLElement>('[data-dataset-task]')];let limit=12;
 for(const [control,key]of [[search,'q'],[platform,'platform'],[category,'domain'],[screens,'screens']] as const){const value=params.get(key)||'';if(control instanceof HTMLInputElement||[...control.options].some(o=>o.value===value))control.value=value;}
 function filter(reset=true,update=true){if(reset)limit=12;const words=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);const range=screens.value.split('-').map(Number);const matching=cards.filter(c=>words.every(w=>c.dataset.search!.includes(w))&&(!platform.value||c.dataset.platform===platform.value)&&(!category.value||c.dataset.category===category.value)&&(!screens.value||(+c.dataset.screens!>=range[0]&&+c.dataset.screens!<=range[1])));const shown=new Set(matching.slice(0,limit));cards.forEach(c=>c.hidden=!shown.has(c));$('task-count')!.textContent=`${matching.length} ${matching.length===1?'task':'tasks'}${matching.length>limit?` · showing ${limit}`:''}`;$('no-tasks')!.hidden=matching.length>0;more.hidden=matching.length<=limit;more.textContent=`Show ${Math.min(12,Math.max(0,matching.length-limit))} more tasks`;if(update)setParams({q:search.value,platform:platform.value,domain:category.value,screens:screens.value});}
 for(const c of [search,platform,category,screens])c.addEventListener('input',()=>filter());
 $('reset-task-filters')!.addEventListener('click',()=>{search.value='';platform.value='';category.value='';screens.value='';filter();search.focus();});
 more.addEventListener('click',()=>{const previous=cards.filter(c=>!c.hidden).length;limit+=12;filter(false);cards.filter(c=>!c.hidden)[previous]?.querySelector<HTMLAnchorElement>('h3 a')?.focus();});filter(true,false);
}
// Main rubric ranking stays separate from the human-preference table.
if($('model-rows')){
 const search=$<HTMLInputElement>('model-search')!,sort=$<HTMLSelectElement>('result-sort')!;search.value=params.get('q')||'';const order=params.get('order')||'overall';if([...sort.options].some(o=>o.value===order))sort.value=order;
 const metric=(m:Model)=>sort.value==='overall'?m.overall:m.scores[Number(sort.value.split('-')[1])];
 function render(update=true){const ranked=[...models].sort((a,b)=>metric(b)-metric(a));const visible=ranked.filter(m=>m.name.toLowerCase().includes(search.value.trim().toLowerCase()));$('model-rows')!.innerHTML=visible.map(m=>`<tr><td>${ranked.findIndex(x=>metric(x)===metric(m))+1}</td><th scope="row">${esc(m.name)}</th><td><strong>${m.overall.toFixed(2)}%</strong></td>${m.scores.map(s=>`<td class="score-heat" style="--score:${s}">${s.toFixed(2)}%</td>`).join('')}</tr>`).join('');$('no-models')!.hidden=visible.length>0;if(update)setParams({q:search.value,order:sort.value==='overall'?'':sort.value});}
 search.addEventListener('input',()=>render());sort.addEventListener('change',()=>render());document.querySelectorAll<HTMLButtonElement>('[data-sort-dimension]').forEach(b=>b.addEventListener('click',()=>{sort.value='dimension-'+b.dataset.sortDimension;render();}));render(false);
 const a=$<HTMLSelectElement>('profile-a')!,b=$<HTMLSelectElement>('profile-b')!;
 for(const [select,key]of [[a,'a'],[b,'b']] as const){const n=Number(params.get(key));if(params.has(key)&&Number.isInteger(n)&&n>=0&&n<models.length)select.value=String(n);}
 function compare(update=true){const x=models[+a.value],y=models[+b.value];$('compare-name-a')!.textContent=x.name;$('compare-name-b')!.textContent=y.name;$('dimension-bars')!.innerHTML=dimensions.map((d,i)=>`<div class="dimension-row"><span>${esc(d.name)}</span><div class="dimension-pair"><div class="dimension-track" role="img" aria-label="Model A, ${esc(x.name)}: ${x.scores[i].toFixed(2)} percent" title="A: ${esc(x.name)} · ${x.scores[i].toFixed(2)}%"><span style="width:${x.scores[i]}%"></span></div><div class="dimension-track" role="img" aria-label="Model B, ${esc(y.name)}: ${y.scores[i].toFixed(2)} percent" title="B: ${esc(y.name)} · ${y.scores[i].toFixed(2)}%"><span style="width:${y.scores[i]}%"></span></div></div></div>`).join('');$('profile-values')!.innerHTML=dimensions.map((d,i)=>`<tr><th scope="row">${esc(d.name)}</th><td>${x.scores[i].toFixed(2)}%</td><td>${y.scores[i].toFixed(2)}%</td><td>${x.scores[i]-y.scores[i]>0?'+':''}${(x.scores[i]-y.scores[i]).toFixed(2)}</td></tr>`).join('');if(update)setParams({a:a.value,b:b.value});}
 a.addEventListener('change',()=>compare());b.addEventListener('change',()=>compare());compare(false);
}
if($('gallery-model')){
 const tabs=[...document.querySelectorAll<HTMLButtonElement>('[data-task]')],panels=[...document.querySelectorAll<HTMLElement>('.showcase-panel')],modeButtons=[...document.querySelectorAll<HTMLButtonElement>('[data-mode]')];const model=$<HTMLSelectElement>('gallery-model')!,search=$<HTMLInputElement>('gallery-search')!;let mode=params.get('mode')==='wipe'?'wipe':'pair';
 const selected=params.get('model')||'all';if(['all','opus','sol'].includes(selected))model.value=selected;search.value=params.get('q')||'';
 let active=Math.max(0,tasks.findIndex(t=>t.id===params.get('task')));
 function setTask(index:number,focus=false,update=true){active=index;tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===index));t.tabIndex=i===index?0:-1;panels[i].hidden=i!==index;});if(focus)tabs[index].focus();if(update)setParams({task:tasks[index].id});}
 function setMode(update=true){if(model.value!=='all')mode='pair';modeButtons.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.mode===mode));b.disabled=b.dataset.mode==='wipe'&&model.value!=='all';});document.querySelectorAll<HTMLElement>('.comparison-stage').forEach(s=>{s.hidden=mode==='wipe';s.classList.toggle('single-model',model.value!=='all');});document.querySelectorAll<HTMLElement>('.wipe-stage').forEach(s=>s.hidden=mode!=='wipe');document.querySelectorAll<HTMLElement>('[data-model]').forEach(s=>s.hidden=model.value!=='all'&&s.dataset.model!==model.value);if(update)setParams({model:model.value==='all'?'':model.value,mode:mode==='pair'?'':mode});}
 function filter(update=true){tabs.forEach(t=>t.hidden=!t.textContent!.toLowerCase().includes(search.value.trim().toLowerCase()));const visible=tabs.map((t,i)=>t.hidden?-1:i).filter(i=>i>=0);$('gallery-empty')!.hidden=visible.length>0;if(!visible.length)panels.forEach(p=>p.hidden=true);else if(!visible.includes(active))setTask(visible[0],false,update);else setTask(active,false,update);if(update)setParams({q:search.value});}
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>setTask(i));t.addEventListener('keydown',e=>{const visible=tabs.map((t,i)=>t.hidden?-1:i).filter(i=>i>=0);const at=visible.indexOf(i);const next=e.key==='ArrowRight'?visible[(at+1)%visible.length]:e.key==='ArrowLeft'?visible[(at+visible.length-1)%visible.length]:e.key==='Home'?visible[0]:e.key==='End'?visible.at(-1):undefined;if(next!==undefined){e.preventDefault();setTask(next,true);}});});search.addEventListener('input',()=>filter());model.addEventListener('change',()=>setMode());modeButtons.forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode!;setMode();}));document.querySelectorAll<HTMLInputElement>('.wipe-input').forEach(input=>input.addEventListener('input',()=>{input.parentElement!.style.setProperty('--split',input.value+'%');input.setAttribute('aria-valuetext',input.value+' percent Claude Opus');}));setTask(active,false,false);setMode(false);filter(false);
}
if($('replay')){
 const buttons=[...document.querySelectorAll<HTMLButtonElement>('[data-step]')],play=$<HTMLButtonElement>('replay')!,speed=$<HTMLSelectElement>('replay-speed')!;let active=0,timer:ReturnType<typeof setTimeout>|undefined;
 function stop(){clearTimeout(timer);timer=undefined;play.setAttribute('aria-pressed','false');play.querySelector('span')!.textContent='Play sequence';}
 function show(i:number){active=i;buttons.forEach((b,n)=>{b.classList.toggle('active',n===i);b.setAttribute('aria-pressed',String(n===i));b.querySelector('.step-marker')!.textContent=n===i?'●':'○';});const step=steps[i];$<HTMLImageElement>('process-image')!.src=base+'assets/'+step.image;$<HTMLImageElement>('process-image')!.alt=step.title;$('step-title')!.textContent=step.title;$('step-description')!.textContent=step.description;$('step-count')!.textContent=`${i+1} / ${steps.length}`;}
 function schedule(){clearTimeout(timer);play.setAttribute('aria-pressed','true');play.querySelector('span')!.textContent='Pause sequence';timer=setTimeout(()=>{if(active<steps.length-1)show(active+1);if(active===steps.length-1)stop();else schedule();},+speed.value);}
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{stop();show(i);}));play.addEventListener('click',()=>{if(timer)stop();else{if(active===steps.length-1)show(0);schedule();}});speed.addEventListener('change',()=>{if(timer)schedule();});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
}
