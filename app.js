'use strict';
const small = matchMedia('(max-width: 900px)');
const root = document.documentElement;
const viewer=$('#viewer');
const palette=$('#palette');
const portraitView=$('#portrait-view');
$('.portrait').onclick=()=>portraitView.showModal();
$('button',portraitView).onclick=()=>portraitView.close();
portraitView.onclick=e=>{if(e.target===portraitView)portraitView.close()};
if(/Mac|iPhone|iPad/.test(navigator.platform))$('.search kbd').textContent='⌘ K';
const projects = projectData;
const findProject=id=>projects.find(p=>p.id===id);
let current=projects[0], currentView='work', expanded=false;
const brandIcon = {'React':'react','Python':'python','TypeScript':'typescript','JavaScript':'js','Vite':'vite','Vercel':'vercel','Git':'git','FastAPI':'fastapi','MongoDB':'mongo','GitHub':'github','Docker':'docker'};
function chips(list){
  return '<ul class="chips">'+list.map(name=>'<li>'+(brandIcon[name]?icon(brandIcon[name]):'')+name+'</li>').join('')+'</ul>';
}
function thumb(p){
  if(p.id==='glucosense') return '<span class="thumb waveform" aria-hidden="true"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 36H9Q13 36 14 29T19 33L23 40 29 9 34 47 39 30 44 36H58Q62 36 63 29T68 33L72 40 78 9 83 47 88 30 93 36H100" fill="none" stroke="#71e7ff" stroke-width="2" stroke-linejoin="round"/></svg></span>';
  return '<span class="thumb" style="--tone:'+p.color+'">'+(p.photo?'<img src="assets/'+p.photo+'.webp" alt="">':icon(p.icon))+'</span>';
}
function row(p) {
  return '<button class="project" aria-controls="showcase" data-project="'+p.id+'">'+thumb(p)+'<span class="project-info"><strong>'+p.title+'</strong><span>'+p.label+'</span></span><i class="selection" aria-hidden="true"><i></i><i></i><i></i><i></i></i></button>';
}
$('#project-list').innerHTML=projects.slice(0,3).map(row).join('');
$('#archive').innerHTML=projects.slice(3).map(row).join('');
$('#skill-groups').innerHTML=skills.map(([name,list])=>'<div><h3>'+name+'</h3>'+chips(list)+'</div>').join('');
function theme(dark){
  root.dataset.theme=dark?'dark':'light';
  $('#theme').innerHTML=icon(dark?'sun':'moon');
  $('#theme').title=dark?'Switch to light mode':'Switch to dark mode';
  $('#theme').setAttribute('aria-label',$('#theme').title);
  $('meta[name=theme-color]').content=dark?'#121416':'#edf1fc';
}
theme(root.dataset.theme==='dark');
function changeTheme(){
  theme(root.dataset.theme!=='dark');
  remember('theme',root.dataset.theme);
}
$('#theme').onclick=changeTheme;
const profileRoutes={about:'#education',skills:'#skills'};
const pageTitle=document.title;
function section(name){
  currentView=name;
  const title=name==='about'?'Education':name==='skills'?'Technical skills':(current===projects[0]?'':current.title);
  document.title=title?pageTitle+' · '+title:pageTitle;
  pressed('[data-view]','view',name);
  $$('.view').forEach(v=>v.hidden=v.id!==name);
}
function showProfileSection(name){
  section(name);
  const hash=profileRoutes[name] || '#'+current.id;
  if(location.hash!==hash)history.pushState(null,'',hash);
  const bottom=small.matches ? innerHeight : $('footer').getBoundingClientRect().top;
  if(name==='about' && ($('.tabs').getBoundingClientRect().top<0 || $('.education-list').getBoundingClientRect().bottom>bottom)){
    $('.tabs').scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});
  }
}
$$('[data-view]').forEach(b=>b.onclick=()=>showProfileSection(b.dataset.view));
function more(open){
  $('#archive').hidden=!open;
  $('#more').setAttribute('aria-label',open&&!small.matches?'Show featured only':'View all 7 projects');
  $('#more').setAttribute('aria-expanded',String(open));
  $('#more').innerHTML=open?'Show featured only '+icon('minus'):'View all 7 projects '+icon('plus');
}
$('#more').onclick=()=>{
  if(small.matches){openPalette(true);return}
  more($('#archive').hidden);
  if(!$('#archive').hidden)$('#archive').scrollIntoView({block:'nearest',behavior:motion.matches?'instant':'smooth'});
};
function link(url,name,symbol,solid=false){
  return '<a class="pill '+(solid?'dark':'')+'" href="'+url+'" target="_blank" rel="noopener">'+icon(symbol)+name+'</a>';
}
const liveFrame=$('#nutriai-frame');
const liveLink=$('.live-link');
function loadWebsite(){
  liveFrame.parentElement.classList.remove('loaded');
  liveFrame.onload=()=>liveFrame.parentElement.classList.add('loaded');
  liveFrame.src=current.site;
}
// Fit the selected device viewport into the panel without reloading the app.
function fitWebsite(){
  const width=liveFrame.parentElement.clientWidth;
  if(!width)return;
  const mode=$('.stage').dataset.size;
  const target=mode==='monitor'?1280:mode==='tablet'?800:width;
  const scale=matchMedia('(max-width:580px)').matches?1:Math.min(1,width/target);
  liveFrame.style.setProperty('--scale',scale);
}
new ResizeObserver(fitWebsite).observe(liveFrame.parentElement);
function viewerLabels(){
  const live=current.id==='nutriai';
  const toggle=expanded?'Exit expanded ':'Expand ';
  $('#expand').title=toggle+(live?'website':'demo');
  $('#expand').setAttribute('aria-label',$('#expand').title);
  $('#reset').title=live?'Reload NutriAI':'Reset demo';
  $('#reset').setAttribute('aria-label',$('#reset').title);
}
function selectProject(p, {move=true,write=true}={}){
  if(p===undefined)return;
  current=p;
  section('work');
  pressed('[data-project]','project',p.id);
  const selected=$('[data-project="'+p.id+'"]');
  if(projects.indexOf(p)>2&&!small.matches) more(true);
  const actions=(p.site?link(p.site,'Live site','globe',true):'')+(p.repo?link('https://github.com/bhushan1395/'+p.repo,'GitHub','github'):'');
  const notes=p.notes.map(([title,body])=>'<details><summary>'+title+icon('plus')+'</summary><p>'+body+'</p></details>').join('');
  $('#story').innerHTML='<div class="story-head"><h2>'+p.title+'</h2><div class="actions">'+actions+'</div></div>'+
    '<p class="story-text">'+p.description+'</p><section class="stack"><h3>Tech stack</h3>'+chips(p.stack)+'</section>'+
    '<section class="notes"><h3>Engineering notes</h3>'+notes+'</section>';
  const live=p.id==='nutriai';
  viewer.classList.toggle('showing-site', live);
  $('.demo-label').hidden=live;
  liveLink.hidden=!live;
  if(live){
    liveLink.href=p.site;
    // Keep the planner open when switching projects or resizing the preview.
    if(!liveFrame.hasAttribute('src'))loadWebsite();
  }
  viewerLabels();
  resetDemo(p.id);
  if(write && location.hash!=='#'+p.id)history.pushState(null,'','#'+p.id);
  $('#showcase').scrollTop=0;
  if(small.matches){
    const strip=$('#project-list');
    const extra=projects.indexOf(p)>2;
    const old=$('.extra-row');
    if(old)old.remove();
    if(extra){
      const mini=selected.cloneNode(true);
      mini.classList.add('extra-row');
      mini.onclick=()=>selectProject(p);
      strip.prepend(mini);
    }
    const item=$('[aria-pressed=true]',strip);
    if(item)strip.scrollLeft=item.offsetLeft-strip.offsetLeft;
    if(move)$('#showcase').scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'});
  }else{
    selected.scrollIntoView({block:'nearest'});
  }
}
$$('[data-project]').forEach(b=>b.onclick=()=>selectProject(findProject(b.dataset.project)));
$('.intro a').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0)return;
  e.preventDefault();
  selectProject(findProject(e.currentTarget.hash.slice(1)));
  $('#showcase').focus({preventScroll:true});
};
$('#next').onclick=()=>selectProject(projects[(projects.indexOf(current)+1)%projects.length]);
$('#reset').onclick=()=>{
  if(current.id==='nutriai')loadWebsite();
  else resetDemo(current.id);
  if(!motion.matches)$('#reset .icon').animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:380});
};
function size(mode){
  $('.stage').dataset.size=mode;
  fitWebsite();
  pressed('[data-device]','device',mode);
}
$$('[data-device]').forEach(b=>b.onclick=()=>size(b.dataset.device));
function expand(on){
  expanded=on;
  viewer.classList.toggle('expanded',on);
  document.body.classList.toggle('focus-mode',on);
  for(const el of [$('.profile'),$('#story'),$('.bottom-links'),$('.skip')])el.inert=on;
  viewerLabels();
  $('#expand').innerHTML=icon(on?'shrink':'expand');
  $('#expand').focus({preventScroll:true});
}
$('#expand').onclick=()=>expand(!expanded);
function openFromURL(){
  if(expanded)expand(false);
  const certificates=location.hash==='#certificates';
  const view=certificates?'about':Object.keys(profileRoutes).find(name=>profileRoutes[name]===location.hash);
  const p=view?current:findProject(location.hash.slice(1))||projects[0];
  selectProject(p,{write:false,move:false});
  if(view){
    section(view);
    $(certificates?'#certificates':'.tabs').scrollIntoView({block:'start'});
  }
}
window.addEventListener('popstate',openFromURL);
small.addEventListener('change',()=>{
  $('.extra-row')?.remove();
  if(small.matches){size('monitor');more(false);}
  const keepView=currentView;
  if(projects.indexOf(current)>2)selectProject(current,{write:false,move:false});
  section(keepView);
});
openFromURL();

let timer;
function toast(message){
  $('#toast').textContent=message;
  $('#toast').classList.add('visible');
  clearTimeout(timer);
  timer=setTimeout(()=>$('#toast').classList.remove('visible'),2600);
}
async function copy(){
  const address=$('#email').href.slice(7);
  try {
    await navigator.clipboard.writeText(address);
    toast('Email address copied');
  }catch{
    const input=document.createElement('input');
    input.value=address;
    input.setAttribute('readonly','');
    input.style.cssText='position:fixed;top:0;opacity:0';
    document.body.append(input);
    input.select();
    let ok=false;
    try{ok=document.execCommand('copy')}catch{}
    input.remove();
    if(ok)toast('Email address copied');
    else {$('#copy span').textContent=address;$('#copy span').style.userSelect='text';toast('Select the email address to copy it');}
  }
}
$('#copy').onclick=copy;
const commands=[
  ...projects.map(p=>({name:p.title,sub:p.label,keywords:p.stack.join(' '),run:()=>selectProject(p),art:thumb(p),project:true})),
  {name:'View résumé',ic:'file',keywords:'resume cv google drive',url:$('#cv').href},
  {name:'Copy email address',ic:'copy',run:copy},
  {name:'Email Bhushan',ic:'mail',url:$('#email').href},
  {name:'About & education',ic:'person',keywords:'school class 10 class 12 CBSE SSC HSC Kendriya Vidyalaya Ordnance Factory Varangaon Terna college',run:()=>scrollSection('about')},
  {name:'Certifications',ic:'file',keywords:'certificates credentials SoloLearn Python Developer MongoDB Basics for Students Deloitte Data Analytics Job Simulation',run:()=>{
    if(location.hash!=='#certificates')history.pushState(null,'','#certificates');
    section('about');
    $('#certificates').scrollIntoView({block:'start'});
  }},
  {name:'Technical skills',ic:'layers',run:()=>scrollSection('skills')},
  {name:'Toggle light / dark mode',ic:'moon',run:changeTheme},
  {name:'GitHub profile',ic:'github',url:$('.socials a').href},
  {name:'LinkedIn profile',ic:'linkedin',url:$('.socials a:nth-child(2)').href}
];
function scrollSection(name){
  showProfileSection(name);
  if(name!=='about')$('.tabs').scrollIntoView({block:'nearest'});
}
const query = $('#query');
let onlyWork=false, index=0;
function highlight(n){
  const rows=$$('.result');
  if(!rows.length)return;
  index=(n+rows.length)%rows.length;
  rows.forEach((el,i)=>el.classList.toggle('chosen',i===index));
  rows[index].scrollIntoView({block:'nearest'});
}
function filter(){
  const q=query.value.trim().toLowerCase();
  const result=$('#results');result.replaceChildren();
  let lastGroup='';
  for(const item of commands){
    if(onlyWork&&!item.project)continue;
    if(![item.name,item.sub,item.keywords].join(' ').toLowerCase().includes(q))continue;
    const label=item.project?'Projects':'Actions';
    if(lastGroup!==label){
      const group=document.createElement('h3');
      group.textContent=label;result.append(group);lastGroup=label;
    }
    const el=document.createElement(item.url?'a':'button');
    el.className='result';
    if(item.url){
      el.href=item.url;
      if(!item.url.startsWith('mailto:')){el.target='_blank';el.rel='noopener'}
    }
    el.innerHTML=(item.art||icon(item.ic))+'<span>'+item.name+(item.sub?'<small>'+item.sub+'</small>':'')+'</span>';
    el.onclick=()=>{palette.close();if(item.run)item.run()};
    result.append(el);
  }
  if(!result.children.length)result.innerHTML='<p>No matches. Try Python, React or Arduino.</p>';
  highlight(0);result.scrollTop=0;
}
function openPalette(work=false){
  if(expanded)expand(false);
  onlyWork=work;
  query.placeholder=work?'Search all 7 projects…':'Search projects, skills or actions…';
  query.value='';
  palette.showModal();filter();query.focus();
}
$('.search').onclick=()=>openPalette();
query.oninput=filter;
query.onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();$$('.result')[index]?.click()}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();highlight(index+(e.key==='ArrowDown'?1:-1))}
};
$('#dismiss').onclick=()=>palette.close();
palette.onclick=e=>{if(e.target===palette)palette.close()};
window.addEventListener('keydown',e=>{
  if(portraitView.open)return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault();
    if(palette.open)palette.close();else openPalette();
  }else if(e.key==='Escape'&&expanded)expand(false);
});
