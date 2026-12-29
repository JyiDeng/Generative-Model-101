(() => {
'use strict';
const $ = id => document.getElementById(id);
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const all = window.jepaPapers;
const db = new Map(all.map(r=>[r.id,r]));
const roles = {设:'设计动机',理:'理论讨论',证:'有条件的证明',诊:'发现或诊断',缓:'实验中缓解',验:'直接评测',改:'改变训练或模型',测:'改变评测',用:'改变使用方式'};
const topics = [
  ['完全坍缩','怎样避免所有输入得到同一个向量？','先看训练过程中不同样本能否分开。区分常数解是否存在、训练会不会靠近它，以及在什么条件下能排除它。',[79,38,3]],
  ['维度坍缩','不同输入仍能分开，变化会集中到少数方向吗？','检查哪些方向仍在变化。每个坐标都有方差，也可能是同一个量的多次复制。主干、投影层和局部变化分别检查。',[78,80,77,56]],
  ['信息选择','什么让模型保留灯色、背景或运动？','看一个变量能否帮忙预测自己或其他变量。分别改变干扰的变化速度、变量间的依赖和任务要求。',[2,40,52,41]],
  ['状态识别','能从表征找回位置、速度或物体关系吗？','检查读出器能用多少监督、看几帧。区分线性读出、精确恢复和对从未见过的动作推演结果。',[4,53,67]],
  ['下游决策','能预测表征，就能选中成功的动作吗？','固定起点、目标和候选。把动作执行一遍，再比较真实结果的排序、预测排序和规划器最终选择。',[54,69,81,73]],
  ['设计选择','改了哪一步，模型选择的信息随之改变了吗？','沿输入、遮挡、目标编码、预测器、损失和读出逐步查。专门标出只改评测或规划方式的工作，防止把读出改善归因于训练。',[1,8,41,49]]
];
const headings=['此前观察到了什么？','为什么会出现这个现象？','作者改了哪一步？','为什么这样改可能有用？','作者怎样检验结果？','还可能在哪些条件下失效？','哪篇工作回应了相关问题？','怎样独立检验？'];
const links = (url,txt) => `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(txt)} ↗</a>`;
const pdf = (r,p) => links('https://arxiv.org/pdf/'+r.version+'#page='+p,`PDF 第 ${p} 页`);
const go = (id,title) => `<a href="#paper=${id}" data-paper="${id}">${esc(title || db.get(id).name)}</a>`;
const refList = ids => ids.map(i=>go(i)).join(' <span aria-hidden="true">·</span> ');
const plain = r => [r.observation,r.cause,r.method,[r.formula,r.symbols,r.meaning].filter(Boolean).join('　'),r.study,r.limit,`${db.get(r.rel).name}　${r.relation}`,r.feasibility];
const roleText = (r,n)=>r.roles.find(t=>+t[0]===n)?.[1] || '';
// Derive the exact classification ceiling by grouping eight equiprobable inputs.
const enc = [['常数','', ''],['重复背景','B','B'],['背景与光照','B','L'],['背景与灯色','B','S']];
const names = {B:'背景',L:'光照',S:'灯色'};
let mode=2;
$('modes').innerHTML=enc.map(([t],i)=>`<button data-mode="${i}">${t}</button>`).join('');
function example() {
  const [,u,v]=enc[mode],task=$('task').value;
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.mode)===mode));
  const cloud=new Map();
  for (const B of [-1,1]) for (const L of [-1,1]) for(const S of [-1,1]){
    const values={B,L,S,'':0}, key=[values[u],values[v]].join(',');
    if(!cloud.has(key))cloud.set(key,[]);
    cloud.get(key).push(values[task]);
  }
  let correct=0;
  const dots=Array.from(cloud,([key,labels])=>{
    const [x,y]=key.split(',').map(Number);
    const n=labels.filter(a=>a>0).length;
    correct+=Math.max(n,labels.length-n);
    const glyphs=labels.sort().map((a,i)=>`<circle cx="${(i-(labels.length-1)/2)*13}" r="6.4" stroke="white" stroke-width="1.2" fill="${a>0?'#5b40b3':'#d5601f'}"/>`).join('');
    return `<g transform="translate(${122+x*72},${84-y*52})"><title>坐标 (${x}, ${y})，正类 ${n} 个，负类 ${labels.length-n} 个</title>${glyphs}<text y="21">(${x}, ${y})</text></g>`;
  }).join('');
  $('scatter').innerHTML=`<path d="M12 84H232M122 6V164" stroke="#bcb9cb" stroke-dasharray="4 4"/><path d="M54 32H194V136H50V32Z" fill="none" stroke="#dddce7"/>${dots}<circle cx="55" cy="184" r="5" fill="#5b40b3"/><circle cx="135" cy="184" r="5" fill="#d5601f"/><text x="86" y="188">${names[task]} +1</text><text x="166" y="188">${names[task]} −1</text>`;
  $('accuracy').textContent=correct*12.5+'%';
  $('spectrum').textContent=['0，0','2，0','1，1','1，1'][mode];
  $('explain').textContent=`表征为 (${u||0}, ${v||0})。`+(correct===8?`每组的${names[task]}相同，8 个输入都能答对。`:`每组的两种${names[task]}各占一半，最多答对 4 个。`)+(mode===1?'两个坐标完全重复，只有一个独立方向。':mode>=2?'换成另一个包含背景的双变量组合，再看准确率。':'');
}
$('modes').onclick=e=>{if(e.target.hasAttribute('data-mode')){mode=+e.target.dataset.mode;example();}};
$('task').onchange=example;
example();
$('questions').innerHTML=topics.map(([short,title,detail],i)=>`<a href="#q=${i+1}"><div class="spread"><span>Q${i+1}　${short}</span><small>${all.filter(r=>roleText(r,i+1)).length} 篇 ↘</small></div><h3>${title}</h3><p>${detail}</p></a>`).join('');
$('qfilter').innerHTML='<button data-q="0">全部问题</button>'+topics.map(([title],i)=>`<button data-q="${i+1}">Q${i+1} ${title}</button>`).join('');
const options=(id,entries)=>$(id).innerHTML='<option value="">全部</option>'+entries.map(([k,t])=>`<option value="${esc(k)}">${esc(t)}</option>`).join('');
const distinct=(seq)=>[...new Set(seq)].map(x=>[x,x]);
options('role',Object.entries(roles).map(([k,t])=>[k,k+' · '+t]));
options('theme',distinct(all.map(r=>r.category)));
options('status',distinct(all.flatMap(r=>r.future.map(t=>t.status))));
options('part',distinct(['输入','遮挡','目标编码器','中间层','时间跨度','预测器','目标','分布','动作','辅助监督','读出']));
const fields=['search','role','part','theme','status'];
const fmt=(text,cl='')=>`<span class="tag ${cl}">${esc(text)}</span>`;
function identity(r,select=true) {
  return `<div class="paperName">${go(r.id)}<small>${r.year}　${esc(r.author)}</small></div>`+(select?`<label class="box"><input type="checkbox" data-select="${r.id}" aria-label="比较${esc(r.name)}" ${selected.includes(r.id)?'checked':''}>对比</label>`:'');
}
function idea(r,n) {
  if(r.anti[n])return r.anti[n][2];
  if(n===4||n===5)return r.study;
  return r.method;
}
function badge(r,n) {
  const k=roleText(r,n);
  if(!k)return '<span class="dash" aria-label="未归类">·</span>';
  return `<a data-paper="${r.id}" href="#paper=${r.id}" class="badge ${k}" title="${topics[n-1][0]} · ${roles[k]}" aria-label="${esc(r.name)}，${topics[n-1][0]}，${roles[k]}"><small>Q${n}</small>${k}</a>`;
}
function rows(items){
  return `<table class="papers"><colgroup><col class="titlecol"><col class="qcol" span="6"><col><col class="limitcol"></colgroup>
  <thead><tr><th scope="col">论文与年份</th>${topics.map(([t],i)=>`<th scope="col" class="${q===i+1?'focus':''}"><button data-q="${i+1}" title="${t}">Q${i+1}</button></th>`).join('')}<th scope="col">研究问题与${[1,2].includes(q)?'原理':[4,5].includes(q)?'实测结果':'方法'}</th><th scope="col">尚未回答的部分</th></tr></thead>
  <tbody>${items.map(r=>`<tr><th scope="row">${identity(r)}</th>${topics.map((t,i)=>`<td class="roleCol ${q===i+1?'focus':''}">${badge(r,i+1)}</td>`).join('')}<td class="answer"><strong>${esc(r.why)}</strong>${esc(idea(r,q))}<div class="mini">${r.parts.map(t=>fmt(t)).join('')} ${pdf(r,r.anti[q]?.[0]||r.page)}</div></td>
  <td class="limit"><span class="mobile">限制　</span>${esc(r.limit)}<div class="mini">${r.future.length?`<a href="#paper=${r.id}&sub=future">${r.future.length} 条后续问题</a> · `:''}${go(r.id,'原图与分析 →')}</div></td></tr>`).join('')}</tbody></table>`;
}
function futureRow(f,r){
  return `<div class="futureQ"><strong>${esc(f.topic)}</strong><q lang="en">${esc(f.quote)}</q> ${pdf(r,f.page)}</div>`;
}
function reply(f){return `${fmt(f.status,'reply')} ${go(f.other)}<p>${esc(f.check)}</p>`;}
function futureRows(items){
  return `<table class="futures"><colgroup><col class="titlecol"><col><col></colgroup><thead><tr><th>原论文</th><th>作者留下的问题与原文短引</th><th>相关研究与仍缺的比较</th></tr></thead><tbody>${items.map(({r,f})=>`<tr><th scope="row">${identity(r)}</th><td>${futureRow(f,r)}</td><td>${reply(f)}</td></tr>`).join('')}</tbody></table>`;
}

function detail(r,n){
  switch(n){
    case 0:return esc(r.observation);
    case 1:return esc(r.cause);
    case 2:return esc(r.method)+`<div class="mini">${r.parts.map(t=>fmt(t)).join('')}</div>`;
    case 3:return (r.formula?`<div class="math">${esc(r.formula)}</div><p>${esc(r.symbols)}</p>`:'')+esc(r.meaning);
    case 4:return esc(r.study)+' '+pdf(r,r.page);
    case 5:return esc(r.limit);
    case 6:return go(r.rel)+'<p>'+esc(r.relation)+'</p>';
    case 7:return esc(r.feasibility)+(r.repo?'<p>'+links(r.repo,r.linkOnly?'项目说明':'项目代码')+'</p>':'');
  }
}
function comparison(items){
  if(items.length<2)return `<div class="empty"><h3>选两篇论文，逐项比较作者的回答</h3><p>可以回到总表勾选，也可以试试以下组合。</p><div class="buttons"><button data-set="79,78,3,77">防止坍缩</button><button data-set="2,40,52">信息选择</button><button data-set="54,81,73">动作决策</button></div></div>`;
  return `<div class="compareScroll" role="region" aria-label="并排分析表，可横向滚动" tabindex="0"><table class="comp" style="min-width:${165+items.length*262}px"><thead><tr><th>同一问题</th>${items.map(r=>`<th>${identity(r,false)}</th>`).join('')}</tr></thead><tbody>
  <tr><th scope="row">研究问题</th>${items.map(r=>`<td>${esc(r.why)}</td>`).join('')}</tr>
  <tr><th scope="row">原图导读</th>${items.map(r=>`<td><a href="#paper=${r.id}"><img loading="lazy" src="${esc(r.figure)}" alt="${esc(r.name)} 原图 ${r.fig}">${r.guide.length} 步读图 →</a></td>`).join('')}</tr>
  ${headings.map((title,n)=>`<tr><th scope="row">${n+1}　${title}</th>${items.map(r=>`<td>${detail(r,n)}</td>`).join('')}</tr>`).join('')}
  <tr><th scope="row">作者提到的后续方向</th>${items.map(r=>`<td>${r.future.length?r.future.map(f=>futureRow(f,r)).join(''):'本表未收录该文的后续方向。'}</td>`).join('')}</tr>
  </tbody></table></div>`;
}
let view='papers',q=0,selected=[],items=[],current=null,step=0,fullSize=100;
let previous='',lastFocus=null,notifyTimer;
function notify(t) {
  $('notice').textContent=t;
  clearTimeout(notifyTimer);
  notifyTimer=setTimeout(()=>$('notice').textContent='',2600);
}
function state(){
  const p=new URLSearchParams();
  if(view!=='papers')p.set('view',view);
  if(q)p.set('q',q);
  for (const x of fields)if($(x).value)p.set(x,$(x).value);
  if(selected.length)p.set('pick',selected.join(','));
  return '#'+(p.toString()||'matrix');
}
function match(r){
  return (!q||roleText(r,q))&&(!$('role').value||r.roles.some(t=>(!q||+t[0]===q)&&t[1]===$('role').value))
   &&(!$('part').value||r.parts.includes($('part').value))&&(view==='future'||!$('theme').value||$('theme').value===r.category);
}
function render(update=true){
  const future=view==='future',comp=view==='compare';
  const query=$('search').value.trim().toLowerCase().split(/\s+/);
  const fits=text=>query.every(x=>text.toLowerCase().includes(x));
  const filtered=all.filter(match);
  items=comp?selected.map(id=>db.get(id)):future?filtered.flatMap(r=>r.future.filter(f=>(!$('status').value||$('status').value===f.status)&&fits([r.name,r.title,r.author,r.year,r.version,r.why,f.quote,f.topic,f.check,db.get(f.other).name].join(' '))).map(f=>({r,f}))):filtered.filter(r=>fits(JSON.stringify(r)));
  if(update)history.replaceState(null,'',state());
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
  $('filters').hidden=comp;
  $('statusBox').hidden=!future;
  $('themeBox').hidden=future;
  $('compare').textContent='并排比较'+(selected.length?' ('+selected.length+')':'');
  $('selection').innerHTML=selected.length?`<div class="chosen">${selected.map(id=>`<button data-remove="${id}" aria-label="去掉${esc(db.get(id).name)}">${esc(db.get(id).name)} ×</button>`).join('')}${selected.length>=2&&!comp?'<button class="cta" data-view="compare">开始比较 →</button>':''}<button data-clear="1">清除勾选</button></div>`:'';
  document.querySelectorAll('#qfilter button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.q===q));
  const t=topics[q-1];
  $('questionIntro').innerHTML=comp?'':(q?`<div class="read"><b>Q${q}　${t[1]}</b><p>${t[2]}</p>建议对读　${refList(t[3])}</div>`:'')+(future?'<p class="read">英文短引来自作者的讨论或限制，中文问题为转述。右栏是本页对照后的判断。<b>局部回应</b> 表示已有工作处理其中一部分。<b>条件不同</b> 表示已有类似研究，但设置有差别。<b>待验证</b> 表示在本表中尚未找到直接答案。</p>':'');
  $('legend').innerHTML=comp||future?'':Object.entries(roles).map(([k,t])=>`<span><i class="badge ${k}">${k}</i>${t}</span>`).join('');
  $('count').textContent=(future?`${items.length} 条后续问题，来自 ${new Set(items.map(x=>x.r.id)).size} 篇论文`:comp?'已选 '+items.length+' 篇论文':`${items.length} / ${all.length} 篇论文`)+(q&&!comp?'　·　Q'+q+' '+topics[q-1][0]:'');
  $('download').disabled=!items.length||comp&&items.length<2;
  $('table').innerHTML=comp?comparison(items):!items.length?'<div class="empty"><p>没有同时符合这些条件的记录。请放宽筛选条件。</p><button data-reset="1">查看全部</button></div>':future?futureRows(items):rows(items);
}
function importIds(s){
  return [...new Set((s||'').split(',').filter(x=>/^\d+$/.test(x)).map(Number).filter(x=>db.has(x)))].slice(0,4);
}
function baseRoute(hash,jump=true){
  const p=new URLSearchParams(hash.slice(1));
  view=hash==='#future'?'future':['compare','future'].includes(p.get('view'))?p.get('view'):'papers';
  selected=p.has('pick')?importIds(p.get('pick')):selected;
  q=/^[1-6]$/.test(p.get('q'))?Number(p.get('q')):0;
  for(const f of fields)$(f).value=p.get(f)||'';
  render(false);
  if(jump)$('matrix').scrollIntoView();
}
function route(initial=false){
  const hash=location.hash;
  const p=new URLSearchParams(hash.slice(1));
  if(p.has('paper')&&/^\d+$/.test(p.get('paper'))&&db.has(+p.get('paper'))){
    if(initial)render(false);
    show(db.get(+p.get('paper')),p.get('sub')==='future');return;
  }
  if($('zoom').open)$('zoom').close();
  if($('paper').open){$('paper').close();current=null;lastFocus?.focus({preventScroll:true});lastFocus=null;}
  if(hash==='#matrix'||hash==='#future'||hash.includes('='))baseRoute(hash);
  else if(initial)render(false);
}
function toggle(id){
  if(selected.includes(id)) selected=selected.filter(n=>n!==id);
  else if(selected.length<4)selected.push(id);
  else{if(current)$('pickPaper').textContent='已选 4 篇，请先移除一篇';else notify('可以同时比较四篇。请先移除一篇。');return false;}
  if(current) {
    $('pickPaper').textContent=selected.includes(id)?'取消对比':'加入对比';
    previous=state();
  }
  render(!current);
  return true;
}
function reset(){
  fields.forEach(f=>$(f).value='');q=0;
  render();
}
function switchView(v){
  view=v;
  if(v==='future')$('theme').value='';
  if(v!=='future')$('status').value='';
  render();
}
fields.forEach(f=>$(f).addEventListener(f==='search'?'input':'change',()=>render()));
$('reset').onclick=reset;
$('table').addEventListener('change',e=>{const id=e.target.dataset.select;if(id!==undefined&&!toggle(+id))e.target.checked=false;});
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href.split('#')[0]+state());notify('已复制含筛选条件的链接');}
  catch{window.prompt('请复制这个链接',location.href.split('#')[0]+state());}
};
$('download').onclick=()=>{
  const url=(r,p)=>`https://arxiv.org/pdf/${r.version}#page=${p}`;
  const data=view==='future'?[['论文','年份','后续问题','作者原文短引','页码链接','本页判断','相关论文','比较说明','相关文献'],...items.map(({r,f})=>[r.name,r.year,f.topic,f.quote,url(r,f.page),f.status,db.get(f.other).name,f.check,url(db.get(f.other),db.get(f.other).page)])]:
  [['题名','简称','年份','作者',...topics.map(([t],i)=>`Q${i+1} ${t}`),'完全坍缩分析','维度坍缩分析','环节','问题',...headings,'页码链接','代码','后续方向'],...items.map(r=>[r.title,r.name,r.year,r.author,...topics.map((t,i)=>roles[roleText(r,i+1)]||''),...[1,2].map(n=>r.anti[n]?r.anti[n][2]+' '+url(r,r.anti[n][0]):''),r.parts.join('、'),r.why,...plain(r),url(r,r.page),r.repo,r.future.map(f=>f.topic).join(' ')])];
  const csv=data.map(row=>row.map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');
  const link=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
  a.href=link;a.download=`JEPA-${view}-${items.length}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(link),1000);
};


function art(r){
  const [x,y,w,h]=r.guide[step];
  return `<div class="art"><img alt="${esc(r.name)}，${r.year} 年，图 ${r.fig}" src="${esc(r.figure)}"><span class="mark" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></span></div>`;
}
function drawStep(delta=0){
  const r=current;
  step=Math.max(0,Math.min(step+delta,r.guide.length-1));
  const [, , , ,title,description]=r.guide[step];
  $('art').innerHTML=art(r);
  $('step').innerHTML=`<small>第 ${step+1} / ${r.guide.length} 步</small><h3>${esc(title)}</h3><p>${esc(description)}</p>`;
  $('prev').disabled=step===0;$('next').disabled=step===r.guide.length-1;
  document.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.step===step));
  if($('zoom').open)$('full').innerHTML=art(r);
}
function show(r,sub){
  if(!current)lastFocus=document.activeElement;
  if($('zoom').open)$('zoom').close();
  current=r;step=0;
  $('paperIndex').textContent=r.year+' · '+r.kind;
  $('pickPaper').textContent=selected.includes(r.id)?'取消对比':'加入对比';
  $('body').innerHTML=`
   <div class="eyebrow">${esc(r.name)}　/　${esc(r.category)}</div>
   <h2 id="paperTitle">${esc(r.why)}</h2>
   <p class="source">${esc(r.author)}，${r.year}　${esc(r.title)}　${links('https://arxiv.org/abs/'+r.version,r.version)}</p>
   <div class="tags">${r.roles.map(t=>`<a href="#q=${t[0]}">Q${t[0]} ${topics[+t[0]-1][0]} · ${roles[t[1]]}</a>`).join('')}</div>
   <figure class="walk">
    <div><button id="art" aria-label="放大原图"></button>
     <figcaption>${r.year} 年原图 ${r.fig}　${pdf(r,r.figPage)}　<button class="text" id="openZoom">放大原图</button></figcaption></div>
    <div class="reader"><div id="step" aria-live="polite"></div>
     <div class="stepbar"><button id="prev">上一步</button><div class="pick">${r.guide.map((s,i)=>`<button data-step="${i}" aria-label="第 ${i+1} 步">${i+1}</button>`).join('')}</div><button class="cta" id="next">下一步</button></div>
    </div>
   </figure>
   ${Object.keys(r.anti).length?`<section class="anti"><h3>这篇论文怎样讨论坍缩？</h3>${Object.entries(r.anti).map(([n,[p,k,t]])=>`<p><b>Q${n}　${topics[n-1][0]} · ${roles[k]}</b>　${esc(t)} ${pdf(r,p)}</p>`).join('')}</section>`:''}
   <div class="spread"><h3>逐项核对</h3><div class="buttons">${r.walk?`<a href="${esc(r.walk)}">详细导读 ↗</a>`:''}${r.lesson?`<a href="${esc(r.lesson)}">更多原图 ↗</a>`:''}</div></div>
   <dl class="analysis">${headings.map((h,n)=>`<div><dt>${n+1}　${h}${n===1?'<small>机制解释，适用条件见下方实验和限制</small>':n===7?'<small>本页建议的检验方法</small>':''}</dt><dd>${detail(r,n)}</dd></div>`).join('')}</dl>
   ${r.code.length?`<section class="code"><h3>核对实现</h3>${r.code.map(([file,url,notes])=>`<p>${links(url,file+' '+url.split('#').at(-1))}　${esc(notes)}</p>`).join('')}</section>`:r.repo?'<p class="source">已列出项目入口。本页尚未逐行核对该实现。</p>':''}
   <section id="later"><h3>作者提出的后续问题</h3>${r.future.length?r.future.map(f=>`<div class="pair">${futureRow(f,r)}<div>${reply(f)}</div></div>`).join(''):'<p>本表尚未收录该文明确写出的后续方向。第六项和第八项记录了阅读时仍需核实的条件。</p>'}</section>
   <div class="spread end"><button id="closeFoot">返回表格</button><a href="#future">浏览全部后续问题 →</a></div>`;
  if(!$('paper').open)$('paper').showModal();
  drawStep();
  $('paper').scrollTop=0;
  if(sub)$('later').scrollIntoView({block:'start'});
  $('prev').onclick=()=>drawStep(-1);$('next').onclick=()=>drawStep(1);
  $('openZoom').onclick=$('art').onclick=()=>{
    $('full').innerHTML=art(r);
    $('zoom').showModal();resize(100);
  };
  $('closeFoot').onclick=close;
}
function resize(s){
  fullSize=Math.max(60,Math.min(s,340));
  $('full').firstElementChild.style.width=fullSize+'%';
  $('bigger').disabled=fullSize===340;$('smaller').disabled=fullSize===60;
}
$('smaller').onclick=()=>resize(fullSize-40);
$('bigger').onclick=()=>resize(fullSize+40);
$('closeZoom').onclick=()=>$('zoom').close();
function close(){
  if(!current)return;
  $('paper').close();current=null;
  history.replaceState(null,'',previous||'#matrix');
  if(!previous)$('matrix').scrollIntoView();
  lastFocus?.focus({preventScroll:true});lastFocus=null;previous='';
}
$('close').onclick=close;
$('paper').addEventListener('cancel',e=>{e.preventDefault();close();});
$('pickPaper').onclick=()=>toggle(current.id);
for(const d of [$('paper'),$('zoom')])d.addEventListener('click',e=>{
  if(e.target!==d)return;
  const b=d.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d===$('zoom')?d.close():close();
});
document.addEventListener('keydown',e=>{
  if(!current||$('zoom').open||e.metaKey||e.altKey||e.ctrlKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();drawStep(e.key==='ArrowRight'?1:-1);}
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');
  if(!b||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
  const d=b.dataset;
  if('q' in d){
    q=+d.q;render();if(b.closest('thead'))$('matrix').scrollIntoView();
  }else if('view' in d)switchView(d.view);
  else if('set' in d){selected=importIds(d.set);render();}
  else if('reset' in d)reset();
  else if('clear' in d){selected=[];render();}
  else if('remove' in d)toggle(+d.remove);
  else if('step' in d)drawStep(+d.step-step);
  else if(b.getAttribute('href')?.startsWith('#paper=')){
    e.preventDefault();
    const hash=b.getAttribute('href');
    if(!current){previous=location.hash||'#example';history.pushState(null,'',hash);}
    else history.replaceState(null,'',hash);
    route();
  }else if(b.getAttribute('href')==='#matrix'&&location.hash!=='#matrix'){
    e.preventDefault();$('matrix').scrollIntoView();
  }
});
window.addEventListener('hashchange',()=>route());
window.addEventListener('scroll',()=>document.body.classList.toggle('scrolled',window.scrollY>$('matrix').offsetTop+560),{passive:true});
route(true);

})();
