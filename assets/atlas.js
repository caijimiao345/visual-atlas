'use strict';
(()=>{
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
if(!window.ATLAS){$('#main').textContent='未能加载图鉴，请检查网络后刷新页面。';return}
const {rows,pins,lessons,today,sources,domains,icons,chapters,manifest,stats}=window.ATLAS;
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=k=>icons[k]||'',fmt=n=>String(n).padStart(2,'0'),get=n=>rows[+n-1];
const missing=new Set(stats.missing),mini=(id,k)=>{const p=get(id).pics[k];return h(p.small||p.file)},thumb=n=>mini(n,get(n).cover);
const api=slug=>'https://atlas.letz.ai/api/public/atlas/effects/'+encodeURIComponent(slug);
const article=slug=>'https://atlas.letz.ai/effect/'+encodeURIComponent(slug);
const abs=s=>/^https?:\/\//i.test(s||'')?s:/^\/images\//.test(s||'')?'https://atlas.letz.ai'+s:'';
const external=(url,name,cls='smallink')=>abs(url)?`<a class="${cls}" href="${h(abs(url))}" target="_blank" rel="noopener noreferrer">${h(name)} ${icon('arrow-up-right')}</a>`:`<span class="${cls}">${h(name)}</span>`;
const src=p=>h(p.animated?p.src:p.file), btn=(act,sym,text='',cls='',label=text)=>`<button data-act="${act}" class="${cls}" aria-label="${h(label)}" title="${h(label)}">${icon(sym)}${h(text)}</button>`;
const taglist=['摄影','光影','色彩','图形','印刷','材质','空间','动态','故障','合成','三维','算法','生成'];
const tones={'红色':'#df4145','橙色':'#ed8744','黄色':'#eac84b','绿色':'#65ac61','青色':'#48c7bf','蓝色':'#3f86ef','紫色':'#9163d4','粉色':'#de74a7','黑白':'linear-gradient(120deg,#222 49%,#f0f0ed 51%)'};
function classify(pal){
 const result=new Set();
 for(let hex of pal){
 const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)),hi=Math.max(r,g,b),lo=Math.min(r,g,b),diff=hi-lo;
 if(diff<25||diff/(hi||1)<.21||hi<55)continue;
 const hue=((hi===r?(g-b)/diff:hi===g?(b-r)/diff+2:(r-g)/diff+4)*60+360)%360;
 result.add(hue>=345||hue<12?'红色':hue<41?'橙色':hue<66?'黄色':hue<156?'绿色':hue<190?'青色':hue<251?'蓝色':hue<300?'紫色':'粉色')
 }
 if(!result.size&&pal.length)result.add('黑白');
 return result
}
// Stable entry IDs keep old bookmarks and direct links working across the three sections.
const category=r=>r.kind==='anime'||r.kind==='painting'?r.kind:'atlas';
const directories={
 atlas:rows.filter(r=>category(r)==='atlas'),
 painting:rows.filter(r=>category(r)==='painting'),
 anime:rows.filter(r=>category(r)==='anime')
};
const {atlas:techniques,painting:paintings,anime}=directories;
const featured={atlas:pins,painting:window.ATLAS.paintingPins,anime:window.ATLAS.animePins};
const focuses={atlas:[61,33,48,56,48,56],painting:[55,51,48,45],anime:[44,44,52,40]};
const collectionNames={atlas:'Atlas 技法',painting:'绘画名家',anime:'动漫'};
const searches={atlas:'搜索 Atlas 技法',painting:'搜索画家、流派、作品',anime:'搜索动画、导演、画风',gallery:'搜索图例、作品、作者',saved:'搜索我的收藏',sources:'搜索当前目录'};
const library=m=>Object.hasOwn(directories,m)||m==='saved';
const currentSet=s=>s.mode==='saved'?rows.filter(r=>saved.has(r.id)):directories[s.mode];
const artHash=()=>state.mode==='painting'?'#'+(schoolRoutes[state.part]||'painting'):'#'+state.mode;
const syncSection=()=>{if(library(state.mode))history.replaceState(null,'',artHash())};
const photoCount=list=>list.reduce((n,r)=>n+r.pics.length,0);
function collectionTabs(s,count){
 if(s.mode==='painting')return `<div class="shelf"><strong>绘画名家</strong><span>${results.length} 项 · ${photoCount(results)} 幅馆藏作品</span></div>`;
 if(s.mode==='anime')return `<div class="shelf"><strong>日本动画</strong><span>${results.length} 项 · ${photoCount(results)} 张官方剧照</span></div>`;
 if(s.mode==='saved')return tabs('kind',[['','全部收藏',count('')],...Object.entries(collectionNames).map(([v,name])=>[v,name,count(v)])]);
 return tabs('kind',[['','全部技法',count('')],['historical','历史技法',count('historical')],['digital','机器视觉',count('digital')]]);
}
function groupOptions(s){
 if(s.mode==='painting')return schools;
 if(s.mode==='anime')return ['导演','画风'];
 if(s.mode==='saved')return [...new Set(currentSet(s).filter(r=>!s.kind||category(r)===s.kind).map(r=>r.group))];
 return [...(!s.kind||s.kind==='historical'?manifest.decades:[]),...(!s.kind||s.kind==='digital'?chapters:[])];
}
function matchesQuery(r,q){
 return q.every(t=>r.keys.includes(t)||r.deep.includes(t)||t===String(r.id));
}
const words=q=>q.trim().toLowerCase().split(/\s+/).filter(Boolean).map(norm);
function searchElsewhere(){
 if(!state.q.trim()||!directories[state.mode])return '';
 const q=words(state.q);
 const links=Object.keys(directories).filter(key=>key!==state.mode).map(key=>{
  const n=directories[key].filter(r=>matchesQuery(r,q)).length;
  return n?`<button class="smallink" data-search-in="${key}">在${collectionNames[key]}中查看 ${n} 项 ${icon('arrow-right')}</button>`:'';
 }).join('');
 return links?`<div class="other-matches">${links}</div>`:'';
}
const latest='本次新增';
const schoolRoutes={'本次新增':'new-paintings','中国山水':'ink','中国花鸟':'flowers','中国人物':'figures','西方绘画':'western','浮世绘':'ukiyo-e'};
const schools=Object.keys(schoolRoutes);
const inSection=(r,part)=>!part||(part===latest?r.kind==='painting'&&r.id>=548&&r.id<=581:r.group===part);
const museumInfo={
 'www.clevelandart.org':['https://www.clevelandart.org/open-access','克利夫兰艺术博物馆'],
 'www.metmuseum.org':['https://www.metmuseum.org/policies/image-resources','大都会艺术博物馆']
};
const demo=[301,76,150,152,175,328,187,318,292,260,12,137,281,207,148,32,204,225,129,326,210,294,214,166,160,116,250,161,109,229,252,178,86,255,247,291,25,248,236,257,44,307,172,412,158,293,205,280,438,94,479,157,159,21,18,240,287,482,188,267,271,310,458,451,110,216,135,477,327,300,1,2];
const order=new Map(demo.map((id,i)=>[id,i])),norm=s=>String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[\s\-—_·]+/g,'');
for(const r of rows){
 r.label=r.kind==='anime'?'动漫':r.kind==='painting'?'绘画名家':r.chapter?'机器视觉':'历史技法';
 r.name=norm([r.alias,r.e.title,r.slug].join(' '));
 r.keys=norm([r.focus?r.pics.map(p=>p.author).join(' '):'',r.alias,r.e.title,r.slug,r.group,r.label,r.tags.join(' '),r.desc,r.e.name,r.e.category,manifest.chapters[r.chapter-1]?.name].join(' '));
 if(r.movement)r.keys+=norm([r.decade,r.movement.name,r.movement.en,r.trait,r.sub].join(' '));
 r.deep=norm([r.focus?r.pics.map(p=>[p.title,p.originalTitle,p.author,p.date,p.note].join(' ')).join(' '):'',r.practice,r.principle,r.pics.map(p=>p.title).join(' ')].join(' '));
 if(r.focus)r.deep+=norm([r.prompt,r.pics.map(p=>p.artist).join(' ')].join(' '));
 r.available=r.pics.map((p,i)=>missing.has(p.file)?null:i).filter(v=>v!==null);
 if(!r.available.includes(r.cover))r.cover=r.available[0]??0;
 r.colors=classify(r.pics[r.cover].palette);
}
let saved=new Set(),storage=true;
try{saved=new Set(JSON.parse(localStorage.getItem('atlas.saved.1')||'[]').filter(n=>get(n)))}catch{storage=false}
let state={mode:'atlas',q:'',kind:'',tag:'',part:'',tone:'',by:'推荐顺序',filter:false,view:'grid',pin:0,step:48,course:0,ref:0,alpha:'全部',source:'atlas',imageType:'',hue:'',imageStep:72};
let photos=[],results=[],entry=null,pic=0,scope=[],time,idle;
const details=$('#detail'),zoom=$('#zoom'),search=$('#search'),hero=$('#hero'),extra=$('#extra'),tools=$('#tools'),grid=$('#grid'),message=$('#toast');
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
function notify(msg){
 const toast=message;(zoom.open?zoom:details.open?details:document.body).append(toast);toast.textContent=msg;toast.classList.add('show');clearTimeout(time);time=setTimeout(()=>toast.classList.remove('show'),1950)
}
function persist(){
 try{localStorage.setItem('atlas.saved.1',JSON.stringify([...saved]));storage=true}catch{storage=false}
 $('#savedCount').textContent=saved.size;
}
function star(n,cls='mark'){
 const act=saved.has(n),label=act?'取消收藏':'加入收藏';
 return `<button type="button" class="${cls} ${act?'marked':''}" data-star="${n}" title="${label}" aria-label="${label} · ${h(get(n).cn)}" aria-pressed="${act}">${icon(act?'bookmark-simple-fill':'bookmark-simple')}</button>`;
}
function toggle(n){
 const off=saved.has(n);off?saved.delete(n):saved.add(n);persist();
 all('[data-star="'+n+'"]').forEach(el=>el.outerHTML=star(n,el.classList.contains('circle')?'circle':'mark'));
 if(state.mode==='saved')browse();
 notify(storage?(off?'已取消收藏':'已加入我的收藏'):'浏览器未开启本地存储，请在收藏页导出备份')
}
async function copy(text){
 try{await navigator.clipboard.writeText(text)}catch{
 const box=document.createElement('textarea');box.value=text;(details.open?details:document.body).append(box);box.select();
 let ok=false;try{ok=document.execCommand('copy')}catch{}box.remove();if(!ok){notify('浏览器未允许复制，请选中文字手动复制');return}
 }
 notify(text.startsWith('#')?'已复制 '+text:'提示词已复制')
}
function banner(){
 const pins=featured[state.mode], [id,k,phrase]=pins[state.pin],r=get(id);
 hero.dataset.section=state.mode;hero.style.background='';
 hero.innerHTML=`<img class="banner" fetchpriority="high" data-row="${id}" src="${src(r.pics[k])}" style="--focus:${focuses[state.mode][state.pin]}%" alt="${h(r.cn)} · ${r.focus?r.pics[k].title:r.pics[k].ai?'Atlas AI 示意图':'Atlas 图例'}">
 <div class="hero-info"><div class="badge">${icon('star-four-fill')}${state.mode==='atlas'?'精选技法':state.mode==='anime'?'动漫精选':'绘画精选'} <small>${r.group}</small></div>
 <h1>${h(r.cn)} <em>${h(r.e.title)}</em></h1><p>${phrase}</p>
 <div class="hero-actions"><button class="primary" data-id="${id}" data-img="${k}">查看详情 ${icon('arrow-right')}</button>${star(id,'circle')}</div></div>
 <div class="hero-pages"><div class="meter">${fmt(state.pin+1)}<i><b style="width:${(state.pin+1)*100/pins.length}%"></b></i><span>${fmt(pins.length)}</span></div>
 ${btn('backPin','caret-left','','circle','上一个精选')}${btn('nextPin','caret-right','','circle','下一个精选')}</div>`
}
function group(r){return r.chapter?'机器视觉 · '+r.group:r.decade}
function tileCaption(r){
 if(!r.trait)return `<small>${h(r.focus||r.e.title)}<i>·</i><b>${h(r.chapter?r.group:r.decade)}</b></small>`;
 return `<small class="period"><b>${h(r.decade)}</b><span><i>·</i>${h(r.focus)}</span></small>
 <span class="trait">${h(r.trait)}</span>`;
}
function tile(r){
 return `<article class="tile${r.kind==='anime'?' painted animation':r.focus?' painted':''}"><button class="tile-link" data-id="${r.id}" aria-label="查看 ${h(r.cn)}${r.trait?h('，'+r.decade+'，'+r.trait):''}"><div class="art"><img loading="lazy" decoding="async" data-row="${r.id}" src="${thumb(r.id)}" alt="${h(r.e.title)}"></div><span class="cap"><strong>${h(r.cn)}</strong>${tileCaption(r)}</span><span class="desc">${h(r.desc)}</span></button>${star(r.id)}</article>`;
}
function cardbutton(id){return `<button data-id="${id}"><img src="${thumb(id)}" alt="" loading="lazy">${h(get(id).cn)}</button>`}
function pick(k,arr,label,ico=''){
 const real=state[k]||'',text=real||label;
 return `<label class="pick ${k==='part'&&real?'on':''}" title="${h(text)}">${icon(ico)}<span class="value">${h(text)}</span>${icon('caret-down')}<select data-pick="${k}" aria-label="${label}">${arr.map(x=>`<option value="${h(x)}" ${real===x?'selected':''}>${h(x||label)}</option>`).join('')}</select></label>`
}
function tabs(key,items){
 return `<div class="tabs">${items.map(([v,name,n])=>`<button data-key="${key}" data-v="${v}" class="${v===state[key]?'on':''}" aria-pressed="${v===state[key]}">${h(name)}${n==null?'':'<span>'+n+'</span>'}</button>`).join('')}</div>`
}
function filterRows(){
 const s=state,q=words(s.q);
 const matches=currentSet(s).filter(r=>(!s.tag||r.tags.includes(s.tag))&&(!s.tone||r.colors.has(s.tone))&&matchesQuery(r,q));
 const inTab=(r,type)=>!type||(s.mode==='saved'?category(r):r.kind)===type;
 const count=type=>matches.filter(r=>inTab(r,type)).length;
 results=matches.filter(r=>inTab(r,s.kind)&&(!s.part||(s.mode==='anime'?r.sub===s.part:inSection(r,s.part))));
 const year=r=>r.year??(r.chapter?Infinity:parseInt(r.decade));
 const rank=r=>r.kind==='painting'?(inSection(r,latest)?r.id-548:r.id):r.kind==='anime'?r.id:order.has(r.id)?order.get(r.id):demo.length+((r.id*233)%techniques.length);
 if(s.by==='推荐顺序'){
 const key=q.join(''),score=r=>key?(r.name.includes(key)?0:q.every(t=>r.keys.includes(t))?1:2):0;
 results.sort((a,b)=>score(a)-score(b)||rank(a)-rank(b));
 }else if(s.by.startsWith('年代')){
 const direction=s.by==='年代从早到晚'?1:-1;
 results.sort((a,b)=>a.chapter||b.chapter?Number(!!a.chapter)-Number(!!b.chapter)||a.id-b.id:direction*(year(a)-year(b))||a.id-b.id);
 }
 else if(s.by==='英文 A–Z')results.sort((a,b)=>a.e.title.localeCompare(b.e.title,'en'));
 else if(s.by==='中文拼音')results.sort((a,b)=>a.cn.localeCompare(b.cn,'zh-CN'));
 else if(s.by==='图片最多')results.sort((a,b)=>b.pics.length-a.pics.length);
 return count;
}
function browse(){
 if(state.mode==='painting')state.step=Math.max(state.step,paintings.length);
 const s=state,liked=s.mode==='saved',d=s.q.trim(),count=filterRows();
 hero.hidden=!!(liked||d||s.kind||s.part||s.tag||s.tone);
 if(!hero.hidden&&hero.dataset.section!==s.mode)banner();
 const partOptions=['',...groupOptions(s)];
 tools.innerHTML=(liked?`<div class="subbar"><div><h1>我的收藏<span class="total">${saved.size} 项</span></h1><p class="subtitle">${storage?'收藏保存在当前浏览器中，导出后可在其他设备恢复。':'当前浏览器无法持久保存，请离开前导出。'}</p></div><div class="controls">${btn('export','download-simple','导出收藏','soft')}${btn('import','upload-simple','导入','outline')}</div></div>`:'')+
 (d?`<div class="subbar"><h2>“${h(d)}”<span class="total">${results.length} 项匹配</span></h2>${btn('clearSearch','x','清除搜索','soft')}</div>`:!liked&&hero.hidden?`<div class="subbar"><h2>${[s.part,s.tag,s.tone].filter(Boolean).join(' · ')||(s.kind==='digital'?'机器视觉':'历史技法')}<span class="total">${results.length} 项</span></h2>${btn('reset','x','重置筛选','soft')}</div>`:'')+
 `<div class="bar">${collectionTabs(s,count)}
 <div class="controls">${btn('random','shuffle','','soft random','随机查看一项')}
 <button data-act="filters" class="soft ${s.filter||s.tag||s.part||s.tone?'on':''}" title="按视觉特征、年代或章节筛选" aria-label="筛选" aria-expanded="${s.filter}">${icon('faders-horizontal')}<span class="filterLabel">筛选${s.part||s.tag||s.tone?' · '+[s.part,s.tag,s.tone].filter(Boolean).length:''}</span></button>
 ${pick('by',['推荐顺序','年代从早到晚','年代从新到旧','英文 A–Z','中文拼音','图片最多'],'排序','arrows-down-up')}
 <div class="switch">${btn('grid','squares-four-fill','','viewbtn '+(s.view==='grid'?'selected':''),'网格视图')}${btn('list','rows','','viewbtn '+(s.view==='list'?'selected':''),'列表视图')}</div></div></div>`+
 (s.filter?`<div class="filters"><div class="labels"><strong>视觉特征</strong>${['',...taglist].map(v=>`<button class="${v===s.tag?'on':''}" data-key="tag" data-v="${v}">${v||'不限'}</button>`).join('')}</div>
 <div class="labels color-picks"><strong>封面配色</strong><button class="${!s.tone?'on':''}" data-key="tone" data-v="">不限</button>${Object.entries(tones).map(([v,paint])=>`<button data-key="tone" data-v="${v}" aria-pressed="${s.tone===v}" class="${s.tone===v?'on':''}"><i style="background:${paint}"></i>${v}</button>`).join('')}</div>
 <div class="labels"><strong>所属分组</strong>${pick('part',partOptions,'全部分组','stack')}${s.part?'':'<span class="total">'+(partOptions.length-1)+' 个分组</span>'}<button data-act="reset" data-reset>重置筛选</button></div></div>`:'');
 if(s.mode==='painting'||s.mode==='anime'){
  const isAnime=s.mode==='anime',parts=isAnime?['导演','画风']:schools;
  tools.insertAdjacentHTML('beforeend',`<div class="schools${isAnime?' anime-types':''}" role="group" aria-label="${isAnime?'日本动画':'绘画'}分类">
  ${['',...parts].map(v=>`<button data-key="part" data-v="${h(v)}" aria-pressed="${v===s.part}">${h(v||(isAnime?'全部日本动画':'全部绘画'))}</button>`).join('')}</div>`);
 }
 tools.insertAdjacentHTML('beforeend',searchElsewhere());
 grid.className='grid '+s.view;grid.innerHTML='';add();
}
function add(){
 const total=results.length;
 if(!total){
 const blank=state.mode==='saved'&&!saved.size;
 grid.innerHTML=`<div class="empty">${icon(blank?'bookmark-simple':'magnifying-glass')}<h2>${blank?'还没有收藏风格':'没有匹配的风格'}</h2><p>${blank?'点击风格旁的书签，即可保存在这里。':'试试其他关键词，或清除现有的筛选条件。'}</p>${blank?'<a class="primary" href="#atlas">浏览图鉴</a>':btn('reset','','查看全部','primary')}</div>`;
 }else grid.insertAdjacentHTML('beforeend',results.slice(grid.children.length,state.step).map(tile).join(''));
 $('#more').innerHTML=total?(state.step<total?btn('load','plus','显示更多','outline'):'')+`<span>${Math.min(total,state.step)} / ${total}</span>`:''
}
function reset(){Object.assign(state,{q:'',kind:'',tag:'',part:'',tone:'',filter:false,step:48,by:'推荐顺序'});search.value=''}
function clearQuery(){state.q=search.value='';state.step=48;state.imageStep=72;render();window.scrollTo(0,0)}
function openItem(n,k){
 entry=get(n);if(!entry)return;
 scope=library(state.mode)&&results.includes(entry)?results:directories[category(entry)];
 if(!details.open)details.showModal();renderDetail(k);
}
const paragraph=(name,text)=>text?`<h4>${h(name)}</h4><p>${h(text)}</p>`:'';
function movementNote(m){
 if(!m)return '';
 return `<section class="movement">
 <h4>${h(m.type)} · ${h(m.name)}</h4>
 <p>${h(m.text)}</p>
 <div class="reference"><span lang="en">${h(m.en)}</span>${external(m.url,m.source)}</div>
 </section>`;
}
function animeNotes(r){
 const examples=r.links.length?`<h4>其他片方作品对照</h4>${r.links.map(([name,url])=>external(url,name,'source-line')).join('')}`:'';
 return `<div class="line"><h4>创作提示词</h4>${btn('copy','copy','复制','copy')}</div>
 <p class="prompt">${h(r.prompt)}</p>
 ${examples}
 <details><summary>剧照与版权出处 · ${r.pics.length}</summary>
 ${r.pics.map(p=>`<p>${external(p.page,p.title+' · '+p.date+' · '+p.author,'source-line')}<small>${h(p.credit)}</small></p>`).join('')}
 <p>剧照由吉卜力工作室公开提供，版权归各权利人所有。${external(r.pics[0].licenseURL,'查看使用说明')}</p></details>`;
}
function paintingNotes(r){
 const hosts=new Set(r.pics.map(p=>new URL(p.page).hostname));
 const licenses=[...hosts].map(host=>museumInfo[host]).filter(Boolean).map(([url,name])=>external(url,name+' · CC0')).join('　');
 return `<div class="line"><h4>创作提示词</h4>${btn('copy','copy','复制','copy')}</div>
 <p class="prompt">${h(r.prompt)}</p>
 <details><summary>作品与馆藏出处 · ${r.pics.length}</summary>
 ${r.pics.map(p=>external(p.page,p.author+' '+p.title+' · '+p.originalTitle,'source-line')).join('')}
 <p>中文题名含译名，作品以馆藏记录为准。${licenses}</p></details>`;
}
function renderDetail(k){
 const r=entry,e=r.e,painting=r.kind==='painting',isAnime=r.kind==='anime';
 if((painting||isAnime)&&state.mode===r.kind)history.replaceState(null,'','#'+state.mode+'/'+r.slug);
 pic=k!=null&&r.pics[+k]?+k:r.cover;
 const related=directories[category(r)].filter(x=>x!==r).map(x=>({n:x.id,score:(x.group===r.group?(painting?5:1):0)+x.tags.filter(t=>r.tags.includes(t)).length*2})).sort((a,b)=>b.score-a.score||Math.abs(r.id-a.n)-Math.abs(r.id-b.n)).slice(0,3);
 details.innerHTML=`<div class="media-nav"><div class="trail">${r.label}　/　${r.group}　/　${String(r.id).padStart(3,'0')}</div><div class="move">${btn('prevItem','caret-left','上一项')}<button data-act="nextItem">下一项 ${icon('caret-right')}</button>${btn('close','x','','circle close','关闭详情')}</div></div>
 <div class="split"><section class="photos"><div id="stage"></div><div class="strip" aria-label="图片列表"></div><div class="figinfo"></div></section>
 <section class="notes"><div class="line"><div class="eyebrow">${r.chapter?'M '+String(e.number).padStart(3,'0')+' · ':''}${r.group}${r.focus?' · '+h(r.decade):''}</div>${star(r.id,'circle')}</div>
 <h2>${h(r.cn)}</h2><h3>${h(e.title)}</h3><div>${r.tags.map(t=>'<span class="tag">'+t+'</span>').join('')}</div>
 <p class="lead">${h(r.desc)}</p>
 ${movementNote(r.movement)}
 ${paragraph(r.focus||'成像原理',r.principle)}${paragraph('动手练习',r.practice)}
<div class="reading" aria-live="polite"><p class="readwait">正在读取 Atlas 的提示词和英文原文…</p></div>
 <h4>相关风格</h4><div class="lessonlinks">${related.map(x=>cardbutton(x.n)).join('')}</div>
 <div class="links">${isAnime?external(r.pics[0].page,'作品官网'):painting?external(r.pics[0].page,'查看馆藏'):external(article(r.slug),'访问 Atlas 条目')+' '+external(api(r.slug),'公开 JSON')}</div>
 </section></div>`;
 $('.strip').innerHTML=r.pics.map((p,i)=>`<button data-pic="${i}" title="${h((painting?p.title:i?'示例 '+i:'主图')+(missing.has(p.file)?' · 仅有图注':''))}" aria-label="${r.focus?h(p.title):i?'示例 '+i:'主图'}">${missing.has(p.file)?icon('file-text'):`<img src="${mini(r.id,i)}" alt="${h(p.title)}">`}</button>`).join('');
 showPic();if(painting||isAnime){requestController?.abort();$('.reading').innerHTML=isAnime?animeNotes(r):paintingNotes(r)}else loadReading(r)
}
let requestController;
const articleCache=new Map();
function readingHTML(item){
 const e=item.effect;
 const label={'Identify':'画面特征','Principle':'成像原理','Example':'实例','Try it out':'试一试','Distinction':'如何区分','Classification':'分类'};

 const extras=paragraph('年代与背景',e.dating)+paragraph('类别',e.category)+paragraph('输出',e.output)+(e.body||[]).map(x=>paragraph(label[x.label]||x.label,x.text)).join('')+paragraph('趣闻',e.funFact)+(e.context||[]).map(x=>paragraph('背景',x)).join('')+paragraph('相近技法',e.distinction)+paragraph('后续影响',e.aftermath)+paragraph('关键词',(e.highlights||[]).join(' · '));
 return `${item.prompt?`<div class="line"><h4>LetzAI 提示词</h4>${btn('copy','copy','复制','copy')}</div><p class="prompt" lang="en">${h(item.prompt)}</p>`:''}
 <details><summary>Atlas 原文与技法说明</summary><div lang="en">${extras}</div></details>
 ${e.margin?.length?`<details><summary>术语注解 · ${e.margin.length}</summary>${e.margin.map(x=>paragraph(x.term,x.note)).join('')}</details>`:''}
 ${e.question?`<details><summary>思考与解答</summary>${paragraph('问题',e.question)}${paragraph('参考答案',e.answer)}</details>`:''}
 <details><summary>主图署名与参考资料</summary>${paragraph('主图',e.caption)}${paragraph('署名与许可',e.credit)}
 ${abs(e.sourceUrl)?external(e.sourceUrl,'主图出处','source-line'):''}
 ${(e.sources||[]).map(x=>external(x.url,x.label,'source-line')).join('')}</details>`;
}
async function loadReading(r){
 requestController?.abort();
 const box=$('.reading'), controller=new AbortController();
 requestController=controller;
 const timeout=setTimeout(()=>controller.abort(),12000);
 try{
  let item=articleCache.get(r.slug);
  if(!item){
   box.innerHTML='<p class="readwait">正在读取 Atlas 的提示词和英文原文…</p>';
   const res=await fetch(api(r.slug),{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   if(!res.ok)throw new Error('Atlas unavailable');
   item=await res.json();
   if(item.requestedSlug!==r.slug&&item.effect?.slug!==r.slug)throw new Error('Unknown article');
  }
  if(controller!==requestController||!box.isConnected)return;
  box.innerHTML=readingHTML(item);
  r.prompt=item.prompt;
  if(articleCache.size>=32)articleCache.delete(articleCache.keys().next().value);
  articleCache.set(r.slug,item);
  for(const [i,p] of r.pics.entries()){
   const image=i?item.gallery?.[i-1]:null;
   if(!i)p.note=item.effect.caption;
   else if(image?.src&&new URL(image.src,'https://atlas.letz.ai').pathname.split('/').at(-1)===new URL(p.src).pathname.split('/').at(-1))p.note=image.note;
  }
  caption();
 }catch(error){
  if(controller===requestController&&box.isConnected){
   box.innerHTML=`<div class="readwait">Atlas 暂时未返回原文和提示词。${btn('reload','','重试','smallink')}　${external(article(r.slug),'查看原站')}</div>`;
  }
 }finally{clearTimeout(timeout)}
}
function fullImage(p){return h(p.src)}
// Long handscrolls are read from the right. Keep the complete image available in the zoom dialog.
function mountScroll(p){
 const stage=$('#stage');
 stage.innerHTML=`<div class="scroll-art" tabindex="0" role="region" aria-label="左右滑动浏览长卷">
 <img draggable="false" alt="${h(p.title)}" src="${src(p)}"></div>
 <span class="drag-note">左右滑动看长卷</span>
 <button class="fit-art" data-act="zoom" aria-label="放大查看">看全卷 ${icon('arrows-out-simple')}</button>`;
 const track=$('.scroll-art'),image=track.querySelector('img');
 let origin,offset;
 const align=()=>{track.scrollLeft=(track.scrollWidth-track.clientWidth)*.89};
 if(image.complete)align();else image.addEventListener('load',align,{once:true});
 track.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'||e.button!==0)return;
  track.setPointerCapture(e.pointerId);origin=e.clientX;offset=track.scrollLeft;
 });
 track.addEventListener('pointermove',e=>{
  if(track.hasPointerCapture(e.pointerId)&&e.pointerType!=='touch')track.scrollLeft=offset+origin-e.clientX;
 });
 track.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.stopPropagation();e.preventDefault();track.scrollBy({left:track.clientWidth*(e.key==='ArrowLeft'?-.65:.65)});
  }
 });
}

function showPic(){
 const p=entry.pics[pic],absent=missing.has(p.file),deleted=/Teletext_TVR|correction_exposition_3/.test(p.src);
 if(p.scroll&&!absent)mountScroll(p);else $('#stage').innerHTML=absent?`<div class="empty"><h2>${deleted?'来源页已删除此图':'图例暂不可用'}</h2>${external(p.page||p.src,'查看来源记录')}</div>`:`<button data-act="zoom" aria-label="放大查看"><img alt="${h(p.title)}" src="${src(p)}" data-full="1"><span class="expand">${icon('arrows-out-simple')}</span></button>`;
 const list=all('.strip button');list.forEach((el,i)=>el.classList.toggle('current',i===pic));list[pic].scrollIntoView({block:'nearest',inline:'nearest'});
 caption();
 if(zoom.open)zoomed();
}
function caption(){
 const p=entry.pics[pic],absent=missing.has(p.file);
 const title=entry.kind==='anime'?'官方剧照':p.author?'馆藏作品':pic?(p.ai?'AI 示意图':p.license==='Atlas demonstration'?'技法演示':'示例图'):(p.ai?'主图 · AI 示意图':'主图');
 const license=p.licenseURL?external(p.licenseURL,p.license):h(p.license);
 const label=[!p.author&&!p.ai&&p.note&&p.note!==p.title&&pic?p.title:'',p.artist].filter(Boolean).join(' · ');
 $('.figinfo').innerHTML=`<div class="picbar"><span>${title} <span class="num">${pic+1} / ${entry.pics.length}</span></span><div class="pallet">${p.palette.map(c=>`<button data-color="${c}" style="--swatch:${c}" title="复制 ${c}" aria-label="复制 ${c}" class="swatch"></button>`).join('')}</div></div>
 <p>${h(p.note||p.title)}</p><small>${h(label)} ${license}　${abs(p.page)&&p.page!==p.src?external(p.page,'出处'):''} ${absent?'':external(p.image||p.src,'原图')} ${entry.kind!=='anime'&&p.file.startsWith('media/')?`<a href="${h(p.file)}" download>保存预览 ${icon('download-simple')}</a>`:''}</small>`;
 $('.figinfo').scrollTop=0;
}
function zoomed(){
 const p=entry.pics[pic];if(missing.has(p.file))return;
 zoom.innerHTML=`<div class="view"><img src="${fullImage(p)}" alt="${h(p.title)}" data-full="1" data-act="magnify"></div><div class="float bar-top"><a href="${h(p.image||p.src)}" target="_blank" rel="noreferrer" title="在来源站点打开图片">${icon('download-simple')}</a>${btn('unzoom','x','','','关闭大图')}</div><div class="float bottom">${btn('prevPhoto','caret-left','','','上一张')}<span>${pic+1} / ${entry.pics.length}</span>${btn('nextPhoto','caret-right','','','下一张')}</div>`;
 if(!zoom.open)zoom.showModal()
}
function slide(delta){
 if(!entry)return;let ids=zoom.open?entry.available:entry.pics.map((_,i)=>i);pic=ids[(ids.indexOf(pic)+delta+ids.length)%ids.length];showPic()
}
const opener=['582-0','583-0','584-0','585-0','586-0','587-0','588-0','589-0','552-0','576-0','549-0','551-0','558-1','557-0','528-0','529-1','152-1','530-0','531-0','533-0','204-0','175-6','85-0','291-2','88-1','129-0','326-0','159-7','228-0','321-5','94-2','301-10','216-0','150-6','287-5','322-4','109-0','291-9','76-0','328-0','148-5','159-9','187-4','152-5','321-6','204-10','88-4','86-0','216-6','291-6','250-4','260-0','328-6','228-3','175-5','291-11','328-5','32-8','86-2'];
function visualOrder({r,k}){const pos=opener.indexOf(r.id+'-'+k);return pos>=0?pos:opener.length+(((r.id*373+k*773)*563)%7919)}
const pool=rows.flatMap(r=>r.available.map(k=>{
 const p=r.pics[k];
 return {r,k,p,tones:classify(p.palette),terms:norm([p.title,p.originalTitle,p.author,p.license,p.artist].join(' '))};
})).sort((a,b)=>visualOrder(a)-visualOrder(b));
function wall(){
 const q=state.q.trim().split(/\s+/).filter(Boolean).map(norm);
 const subset=pool.filter(x=>(!state.hue||x.tones.has(state.hue))&&q.every(t=>x.terms.includes(t)||(x.r.kind==='anime'?norm([x.r.alias,x.r.e.title,x.r.decade,x.r.trait].join(' ')):x.r.keys).includes(t)));
const group=subset.filter(x=>category(x.r)===state.source);
 photos=group.filter(x=>!state.imageType||(state.imageType==='主图'?x.k===0:state.imageType==='AI 示意图'?x.p.ai:x.k>0));
 const filters=[['atlas','Atlas 图例'],['painting','绘画作品'],['anime','动漫剧照']].map(([v,name])=>[v,name,subset.filter(x=>category(x.r)===v).length]);
 extra.innerHTML=`<div class="subbar"><div><h1>灵感图库<span class="total">${photos.length.toLocaleString('zh-CN')} 张</span></h1><p class="subtitle">点击图片可查看作品、色板与出处。</p></div>${state.hue||state.imageType||q.length?btn('cleanWall','x','清除筛选','soft'):''}</div>
 <div class="bar wallbar">${tabs('source',filters)}
 <div class="controls">${state.source==='atlas'?pick('imageType',['','主图','扩展示例','AI 示意图'],'全部类型','stack'):''}${pick('hue',['',...Object.keys(tones)],'全部颜色','aperture-fill')}</div></div><div class="wall"></div><div class="wallmore"></div>`;
 addPics()
}
function addPics(){
 const limit=state.source!=='atlas'?photos.length:Math.min(photos.length,state.imageStep);
 if(!limit){$('.wall').innerHTML=`<div class="empty">${icon('images')}<h2>没有匹配的图例</h2><p>试试其他名称或颜色。</p>${btn('cleanWall','','清除筛选','primary')}</div>`;return}
 $('.wall').insertAdjacentHTML('beforeend',photos.slice($('.wall').children.length,limit).map(({p,k,r})=>`<button class="cell" data-id="${r.id}" data-img="${k}" aria-label="${h(r.cn)} · ${r.kind==='anime'?'官方剧照':r.kind==='painting'?'馆藏作品':p.ai?'AI 示意图':k?'扩展示例':'主图'}"><img loading="lazy" src="${mini(r.id,k)}" alt="${h(r.cn)}"><span>${h(r.cn)} ${icon('arrow-up-right')}</span></button>`).join(''));
 $('.wallmore').innerHTML=(limit<photos.length?btn('moreImages','plus','显示更多','outline'):'')+`<span>${limit} / ${photos.length}</span>`;
}
function lessonPage(){
 extra.innerHTML=`<div class="subbar"><div><h1>学习手册</h1><p class="subtitle">练习辨认光线、色彩与运动留下的痕迹。</p></div>${external(state.course===0?'https://atlas.letz.ai/learn':'https://atlas.letz.ai/today',state.course===0?'Atlas Learn':'Effects today')}</div>`+tabs('course',[[0,'学习单元',18],[1,'当代预设',8]])+
 (state.course===0?lessons.map((l,i)=>`<article class="lesson"><img class="poster" src="${thumb(l.ids[0])}" loading="lazy" alt=""><details><summary><div><span class="no">${fmt(i+1)} / 18</span><h2>${h(l.title)}</h2><small>${h(l.en)}</small></div></summary><dl><dt>观察与比较</dt><dd>${h(l.compare)}</dd><dt>练习</dt><dd>${h(l.task)}</dd><dt>成果</dt><dd>${h(l.result)}</dd></dl>
 <div class="lessonlinks">${l.ids.map(cardbutton).join('')}</div><details class="answer"><summary>查看参考解读</summary><p>${h(l.answer)}</p></details>
 ${external('https://atlas.letz.ai/learn','阅读英文原题与答案')}</details></article>`).join(''):
 today.map((x,i)=>`${i%4===0?'<h2 style="margin:32px 0 18px">'+(i?'从信号故障到滤镜':'从历史工艺到滤镜')+'</h2>':''}<article class="lesson"><img class="poster" alt="" loading="lazy" src="${thumb(x.id)}"><div><span class="no">${h(x.p[0])}</span><h2>${h(x.p[1])}</h2><p>${x.cn}</p><button class="smallink" data-id="${x.id}">${get(x.id).cn} ${icon('arrow-right')}</button></div></article>`).join(''))
}
function sourcePage(){
 const catalog=[techniques,null,null,paintings,anime][state.ref];
 const query=words(state.q);
 const sorted=(catalog||[]).filter(r=>matchesQuery(r,query)).sort((a,b)=>a.e.title.localeCompare(b.e.title,'en')),letters=['全部',...new Set(sorted.map(r=>/^\d/.test(r.e.title)?'0–9':r.e.title[0].toUpperCase()))];
 extra.innerHTML=`<div class="subbar"><div><h1>资料索引</h1><p class="subtitle">按来源浏览 A–Z 目录</p></div>${external('https://atlas.letz.ai/','访问原站')}</div>`+tabs('ref',[[0,'Atlas 技法',techniques.length],[3,'绘画名家',paintings.length],[4,'动漫',anime.length],[1,'参考来源',domains.length],[2,'关于图鉴']])+
 (catalog?`<div class="alphabet">${letters.map(s=>`<button data-key="alpha" data-v="${s}" class="${s===state.alpha?'on':''}">${s}</button>`).join('')}</div><div class="indexgrid">${sorted.filter(r=>state.alpha==='全部'||(state.alpha==='0–9'?/^\d/.test(r.e.title):r.e.title.toUpperCase().startsWith(state.alpha))).map(r=>`<button class="archive-entry" data-id="${r.id}"><img loading="lazy" src="${thumb(r.id)}" alt=""><b>${h(r.e.title)}<span>${h(r.cn)} · ${r.group}</span></b></button>`).join('')}</div>`:
 state.ref===1?`<div class="refpanel"><p>绘画专题选自${Object.values(museumInfo).map(([url,name])=>external(url,name)).join('、')}的开放馆藏。动漫剧照来自${external('https://www.ghibli.jp/works/','吉卜力工作室')}，逐张附有原作信息与${external('https://www.ghibli.jp/info/013409/','使用说明')}。Atlas 原站来源页列出 ${domains.length} 个机构与站点。各幅图例的署名、版权信息和链接随图保留，点击图片即可查阅。</p><details><summary>机构与站点完整列表</summary><p>${domains.map(h).join('　/　')}</p></details>${sources.map(s=>`<details><summary>${h(s.name)}</summary><ul>${s.items.map(t=>`<li>${external(t.url,t.label||t.text)} ${h(t.extra)}</li>`).join('')}</ul></details>`).join('')}</div>`:
 `<div class="refpanel"><h2>关于这份图鉴</h2>
 <p>审美库是基于 ${external('https://atlas.letz.ai/','LetzAI · VFX Atlas')} 整理的独立中文图鉴，涵盖 333 项历史技法与 194 项机器视觉方法，另增 ${paintings.length} 项独立绘画导读与 ${paintings.reduce((n,r)=>n+r.pics.length,0)} 幅馆藏作品。动漫另有 ${anime.length} 项日本动画导读，配 ${photoCount(anime)} 张官方剧照。绘画按代表作约略年代排序，个别条目含后人仿作对照。动漫以代表作年份排序。其余年代表示技法出现、取得突破或广泛流行的时期。中文导读、练习、分类和配色索引可直接检索。</p>
 <p>共 ${stats.unique-stats.missing.length} 张可查图例。${stats.hosted} 张图片依据来源标示的许可制作了 WebP 预览，原作者和许可随图展示。其余图片、英文原文和提示词在浏览时从对应来源加载。图片和文字各自保留原有权利，使用前请查阅原作页面。AI 示意图已在图注中标明。</p>
 <details><summary>已失效的原始图例 · ${stats.missing.length}</summary><ul>${rows.flatMap(r=>r.pics.filter(p=>missing.has(p.file)).map(p=>`<li><button class="smallink" data-id="${r.id}" data-img="${r.pics.indexOf(p)}">${h(r.cn)}</button>　${h(p.title)}　${external(p.page,'删除记录')}</li>`)).join('')}</ul></details>
 <h2>资料与来源</h2><p>收藏保存在当前浏览器，可通过“我的收藏”导出与导入。离线版的收藏也可以导入这里。</p>
 <div class="box"><a href="credits.json" target="_blank" rel="noopener">图片署名与许可</a>　 <a href="assets/Phosphor-LICENSE.txt" target="_blank" rel="noopener">图标许可</a>　 ${external('https://atlas.letz.ai/agents','Atlas 公开数据接口')}　 ${external('https://github.com/caijimiao345/visual-atlas','GitHub 项目')}</div>
 <h2>键盘操作</h2><p>按 / 聚焦搜索。查看详情时可用左右方向键翻图，按 Esc 返回。点击色块可复制从图片中提取的代表色。点击大图可再次缩放。</p></div>`)
}
function render(){
 const m=state.mode,lib=library(m);
 const hint=searches[m]||searches.atlas;search.placeholder=hint;search.setAttribute('aria-label',hint);
 all('#mast a').forEach(a=>a.classList.toggle('active',a.hash==='#'+m));
 $('#savedCount').textContent=saved.size;$('#explore').hidden=!lib;extra.hidden=lib;hero.hidden=!lib;
 if(!lib){grid.replaceChildren();tools.replaceChildren();$('#more').replaceChildren()}
 if(lib){extra.replaceChildren();browse()}else if(m==='gallery')wall();else if(m==='learn')lessonPage();else sourcePage();
}
function route(query=''){
 if(zoom.open)zoom.close();if(details.open)details.close();
 const [section,slug]=location.hash.slice(1).split('/');
 const school=schools.find(name=>schoolRoutes[name]===section);
 const m=school?'painting':(library(section)||['learn','sources','gallery'].includes(section)?section:'atlas');
 reset();state.mode=m;state.pin=0;state.source='atlas';state.imageType='';state.hue='';state.imageStep=72;state.alpha='全部';state.course=state.ref=0;
 state.q=search.value=query;
 if(school)state.part=school;
 hero.replaceChildren();delete hero.dataset.section;
 render();window.scrollTo(0,0);
 const target=(m==='painting'||m==='anime')&&slug&&directories[m].find(r=>r.slug===slug);
 if(target)openItem(target.id)
}
function turnPin(delta){const n=featured[state.mode].length;state.pin=(state.pin+n+delta)%n;banner()}
const actions={
 moreImages:()=>{state.imageStep+=72;addPics()},cleanWall:()=>{state.imageType='';state.hue='';clearQuery()},
 prevItem:()=>openItem(scope[(scope.indexOf(entry)+scope.length-1)%scope.length].id),nextItem:()=>openItem(scope[(scope.indexOf(entry)+1)%scope.length].id),
 nextPin:()=>turnPin(1),backPin:()=>turnPin(-1),
 filters:()=>{state.filter=!state.filter;browse()},clearSearch:clearQuery,reset:()=>{reset();syncSection();browse();window.scrollTo(0,0)},load:()=>{state.step+=48;add()},
 list:()=>{state.view='list';browse()},grid:()=>{state.view='grid';browse()},random:()=>results.length?openItem(results[Math.floor(Math.random()*results.length)].id):notify('没有可选条目'),
 close:()=>details.close(),zoom:zoomed,unzoom:()=>zoom.close(),prevPhoto:()=>slide(-1),nextPhoto:()=>slide(1),copy:()=>{if(entry.prompt)copy(entry.prompt)},reload:()=>loadReading(entry),
 magnify:()=>{let v=$('.view'),im=$('.view img');v.style.setProperty('--w',im.naturalWidth+'px');v.classList.toggle('big');v.scrollLeft=(v.scrollWidth-v.clientWidth)/2;v.scrollTop=(v.scrollHeight-v.clientHeight)/2},
 export:()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({name:'审美库 · 我的收藏',items:[...saved].map(n=>({slug:get(n).slug,cn:get(n).cn}))},null,2)],{type:'application/json'}));a.download='审美库-我的收藏.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)},
 import:()=>$('#restore').click()
};
document.addEventListener('click',event=>{
 const el=event.target.closest('button,a,[data-act]');if(!el){if(event.target===details){const b=details.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)details.close()}return}
 if(el.id==='top'){window.scrollTo(0,0);return}
 if(el.matches('a[href^="#"]')&&el.hash===location.hash){event.preventDefault();route();return}
 if(el.dataset.searchIn){const q=state.q;history.pushState(null,'','#'+el.dataset.searchIn);route(q);return}
 const {act,id,img,key,v,star:s,color,pic:k}=el.dataset;
 if(act&&actions[act])actions[act]();else if(s)toggle(+s);else if(color)copy(color);else if(k!=null){pic=+k;showPic()}else if(id)openItem(+id,img);
 else if(key){
 state[key]=['course','ref'].includes(key)?+v:v;state.step=48;state.imageStep=72;
 if(key==='kind'){state.part='';syncSection()}
 if(key==='ref'){state.alpha='全部';if([1,2].includes(state.ref))state.q=search.value=''}
 if(key==='source')state.imageType='';
 if(key==='part')syncSection();
 render();if(['kind','alpha','course','ref','tag','tone','part'].includes(key))window.scrollTo(0,0)
 }
});
document.addEventListener('change',async e=>{
 const t=e.target;
 if(t.dataset.pick){state[t.dataset.pick]=t.value;
 if(t.dataset.pick==='part')syncSection();
 state.step=48;state.imageStep=72;render()}
 if(t.id==='restore'&&t.files[0]){
 try{const obj=JSON.parse(await t.files[0].text());if(!Array.isArray(obj.items))throw Error();
 const slugs=new Set(obj.items.map(x=>x.slug)),old=saved.size;rows.filter(r=>slugs.has(r.slug)).forEach(r=>saved.add(r.id));persist();browse();notify('已新增 '+(saved.size-old)+' 项收藏')}
 catch{notify('请选择从本图鉴导出的 JSON 收藏文件')}t.value='';
 }
});
function searchNow(){
 const q=search.value;
 if(state.mode==='sources'){state.alpha='全部';if([1,2].includes(state.ref))state.ref=0}
 if(state.mode==='learn'){history.pushState(null,'','#atlas');route(q);return}
 state.q=q;state.step=48;state.imageStep=72;render();window.scrollTo(0,0)
}
search.addEventListener('input',e=>{if(!e.isComposing)searchNow()});search.addEventListener('compositionend',searchNow);
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.target===search){if(e.key==='Escape'){e.preventDefault();clearQuery();search.blur()}return}
 if(e.target.tagName==='SELECT')return;
 if(zoom.open||details.open){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();slide(e.key==='ArrowRight'?1:-1)}return}
 if(e.key==='/'){e.preventDefault();search.focus();search.select()}
});
details.addEventListener('close',()=>{if(details.open)return;requestController?.abort();details.replaceChildren()});
zoom.addEventListener('close',()=>zoom.replaceChildren());
details.addEventListener('close',()=>{if(!details.open&&/^#(painting|anime)\//.test(location.hash))syncSection()});
window.addEventListener('hashchange',()=>route());
window.addEventListener('scroll',()=>{if(idle)return;idle=requestAnimationFrame(()=>{$('#mast').classList.toggle('raised',scrollY>4);$('#top').hidden=scrollY<560;idle=0})},{passive:true});
document.addEventListener('error',event=>{
 const el=event.target;
 if(el.tagName!=='IMG')return;
 const link=el.closest('[data-id]'),row=get(el.dataset.row||link?.dataset.id),full=el.dataset.full;
 const p=full&&entry?entry.pics[pic]:row?.pics[link?.dataset.img??row.cover];
 const fallback=full?p?.file:(el.dataset.row?row?.pics.find(q=>q.file.startsWith('media/'))?.file:'');
 if(fallback&&new URL(fallback,location.href).href!==el.src&&!el.dataset.retried){
  el.dataset.retried='1';el.src=fallback;
  if(full)notify('原图暂时不可用，已显示预览');
  return
 }
 if(el.classList.contains('banner')){el.hidden=true;hero.style.background='linear-gradient(115deg,#15151d,#452420)';return}
 const notice=document.createElement('span');notice.className='image-failed';
 notice.textContent=full?'暂时无法显示图片，请打开原图链接。':(row?.cn||el.alt||'图片暂不可用');
 el.replaceWith(notice)
},true);
route();
})();
