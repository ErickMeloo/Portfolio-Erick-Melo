const $ = s => document.querySelector(s);
const icon = name => '<svg aria-hidden="true" class="i"><use href="#ico-'+name+'"/></svg>';
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
const esc = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const tags = items => '<div class="tags">'+items.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>';
const link = (url,label,ico) => '<a class="btn" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+icon(ico)+esc(label)+'</a>';

const nav = $('#menu'), mobile = $('.mobile');
function menu(open){
  nav.classList.toggle('open',open);
  mobile.setAttribute('aria-expanded',open);
  mobile.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  mobile.innerHTML=icon(open?'X':'Menu');
}
mobile.onclick=()=>{
  const open=!nav.classList.contains('open');
  menu(open);
  if(open)nav.querySelector('a').focus({preventScroll:true});
};
document.addEventListener('focusin',e=>{
  if(nav.classList.contains('open')&&!nav.contains(e.target)&&!mobile.contains(e.target))menu(false);
});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.composedPath().includes(mobile)) menu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);mobile.focus()}
});
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function animate(el){
  if(!motion.matches && el.animate)el.animate([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'});
}
function statusLabel(){
  $('#online').textContent=navigator.onLine?'System online':'Modo offline';
}
window.addEventListener('online',statusLabel);
window.addEventListener('offline',statusLabel);
statusLabel();
const anchors=[...nav.querySelectorAll('a')];
const sections=[...document.querySelectorAll('main>section')];
let scrolling=false;
function highlight(){
  scrolling=false;
  const total=document.documentElement.scrollHeight-innerHeight;
  const active=scrollY>=total-2?sections.at(-1):sections.filter(el=>el.getBoundingClientRect().top<innerHeight*.34).at(-1);
  anchors.forEach(a=>a.hash==='#'+active?.id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  $('.contact')?.classList.toggle('current',active?.id==='contato');
  $('#progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/total))+')';
}
window.addEventListener('scroll',()=>{
  if(!scrolling){scrolling=true;requestAnimationFrame(highlight)}
},{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>990)menu(false);highlight()});
const dialog=$('dialog'), body=$('#body');
function openModal(title,html){
  $('#modal-title').textContent=title;
  body.innerHTML=html;
  dialog.showModal();
  dialog.scrollTop=0;
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
dialog.onclose=()=>{if(!dialog.open)body.replaceChildren()};
function album(items,el,i=0){
  el.innerHTML='<img alt="">'+(items.length>1?'<div class="album-nav"><button class="square" aria-label="Foto anterior">'+icon('ChevronLeft')+'</button><span aria-live="polite"></span><button class="square" aria-label="Próxima foto">'+icon('ChevronRight')+'</button></div>':'');
  const profiles=items.every(item=>item.perfil);
  if(profiles){
    el.insertAdjacentHTML('afterbegin','<div class="profiles" role="group" aria-label="'+(el.closest('.bank-study')?'Telas do projeto':'Perfis do protótipo')+'">'+
      items.map(item=>'<button>'+esc(item.perfil)+'</button>').join('')+'</div>');
    const image=el.querySelector('img');
    image.insertAdjacentHTML('beforebegin','<div class="frame"></div>');
    const frame=el.querySelector('.frame');
    frame.append(image);
    el.insertAdjacentHTML('beforeend','<button class="square magnify" aria-label="Ampliar imagem" aria-pressed="false">'+icon('ZoomIn')+'</button><p class="caption" aria-live="polite"></p>');
    const zoom=el.querySelector('.magnify');
    zoom.onclick=()=>{
      const large=frame.classList.toggle('large');
      zoom.setAttribute('aria-pressed',large);
      zoom.setAttribute('aria-label',large?'Reduzir imagem. Use as setas para mover a imagem ampliada.':'Ampliar imagem');
      zoom.innerHTML=icon(large?'ZoomOut':'ZoomIn');
      frame.scrollLeft=(frame.scrollWidth-frame.clientWidth)/2;
      frame.scrollTop=(frame.scrollHeight-frame.clientHeight)/2;
    };
    image.draggable=false;
    let drag;
    frame.onpointerdown=e=>{
      if(e.pointerType!=='mouse'||e.button!==0||!frame.classList.contains('large'))return;
      drag={x:e.clientX+frame.scrollLeft,y:e.clientY+frame.scrollTop};
      frame.setPointerCapture(e.pointerId);
    };
    frame.onpointermove=e=>{
      if(!drag)return;
      frame.scrollTo(drag.x-e.clientX,drag.y-e.clientY);
    };
    frame.onlostpointercapture=()=>{drag=null};
    el.querySelectorAll('.profiles button').forEach((btn,n)=>btn.onclick=()=>update(n-i));
  }else el.insertAdjacentHTML('beforeend','<a class="square zoom" aria-label="Abrir imagem em tamanho original em nova aba" target="_blank" rel="noopener">'+icon('ZoomIn')+'</a>');
  function update(delta){
    i=(i+delta+items.length)%items.length;
    const img=el.querySelector('img');
    img.src=items[i].src;img.alt=items[i].alt;
    animate(img);
    if(profiles){
      el.querySelectorAll('.profiles button').forEach((btn,n)=>btn.setAttribute('aria-pressed',n===i));
      el.querySelector('.caption').textContent=items[i].descricao;
      if(el.querySelector('.frame.large'))el.querySelector('.magnify').click();
    }else el.querySelector('a').href=img.getAttribute('src');
    if(items.length>1)el.querySelector('span').textContent=(i+1)+' de '+items.length;
  }
  el.querySelectorAll('.album-nav button').forEach((b,n)=>b.onclick=()=>update(n?1:-1));
  if(items.length>1){
    const image=el.querySelector('img');
    let start;
    image.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
    image.addEventListener('touchend',e=>{
      if(!start||image.closest('.large')||e.touches.length)return;
      const dx=e.changedTouches[0].clientX-start.clientX;
      const dy=e.changedTouches[0].clientY-start.clientY;
      if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5)update(dx<0?1:-1);
      start=null;
    });
  }
  update(0);
}
dialog.onkeydown=e=>{
  if(e.target.tagName==='CANVAS'||e.altKey||e.metaKey||e.ctrlKey)return;
  const gallery=dialog.querySelector('.viewer:has(.album-nav)');
  if(!gallery)return;
  const frame=gallery.querySelector('.frame.large');
  if(frame){
    const offsets={ArrowLeft:[-80,0],ArrowRight:[80,0],ArrowUp:[0,-80],ArrowDown:[0,80]};
    const offset=offsets[e.key];
    if(offset){e.preventDefault();frame.scrollBy(...offset)}
    return;
  }
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();
  const side=e.key==='ArrowLeft'?'first':'last';
  gallery.querySelector('.album-nav button:'+side+'-child').click();
  if(e.target.closest('.profiles'))gallery.querySelector('.profiles [aria-pressed=true]').focus({preventScroll:true});
};
function showPhotos(title,list,index=0){
  openModal(title,'<div class="viewer"></div>');
  album(list,$('.viewer'),index);
}
const faculdade=perfil.fotos.faculdade;
const campus=$('#campus');
faculdade.slice(0,3).forEach((foto,index)=>{
  const photo=document.createElement('button');
  photo.setAttribute('aria-haspopup','dialog');
  photo.setAttribute('aria-label','Ampliar foto de '+foto.alt);
  photo.innerHTML='<img loading="lazy" decoding="async" src="'+esc(foto.src)+'" alt="'+esc(foto.alt)+'"><span>'+icon('Expand')+'</span>';
  photo.onclick=()=>showPhotos('UNINASSAU Caruaru',faculdade,index);
  const destino=index===2?$('#portrait'):campus;
  destino.append(photo);
});
if(!campus.childElementCount)campus.hidden=true;
document.querySelectorAll('[data-gallery]').forEach(el=>{
  const k=el.dataset.gallery,photos=perfil.fotos[k];
  const label={equipe:'Equipe',evento:'Evento',premiacao:'Premiação',tv:'TV Asa Branca',alcance:'Alcance Cursos'}[k];
  if(!photos.length)return;
  el.innerHTML='<button class="btn">'+icon('Images')+label+'</button>';
  el.querySelector('button').onclick=()=>showPhotos(label,photos);
});

// Se a renderização falhar, mantemos a projeção estática com o mesmo marcador.
const globe = $('#mapa .planet');
function script(src){
  return new Promise((resolve,reject)=>{
    const tag=document.createElement('script');
    tag.src=src;
    tag.onload=resolve;
    tag.onerror=reject;
    document.head.append(tag);
  });
}
async function loadGlobe(){
  if(!window.Path2D || !window.ResizeObserver || !document.createElement('canvas').getContext('2d'))return;
  const fallback=globe.innerHTML;
  try{
    await script('assets/map.js');
    await script('globo.js');
    const reset=criarGlobo(globe);
    $('.local a').addEventListener('click',reset);
    $('.enlarge').hidden=false;
    $('.enlarge').onclick=()=>{
      openModal('Caruaru, Pernambuco','<p class="region">Nordeste, Brasil · 08°17′ S · 35°59′ W</p><div class="planet"></div><div class="map-links"><span class="hint">Arraste para girar</span><button class="btn home-location" hidden>'+icon('MapPin')+'Voltar a Caruaru</button></div>');
      criarGlobo($('#body .planet'),true);
    };
  }catch{
    globe.innerHTML=fallback;
    $('#mapa .hint').hidden=true;
  }
}
if(window.IntersectionObserver){
  const near=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){near.disconnect();loadGlobe()}
  },{rootMargin:'280px'});
  near.observe(globe);
}
$('.poster').onclick=()=>showPhotos('Semana Ubíqua 2026',[{src:$('.poster img').src,alt:$('.poster img').alt}]);
// Na página independente o site do projeto abre diretamente. Em uma prévia
// incorporada, uma nova aba evita carregar o site de terceiros dentro do quadro.
const demoTarget=window.self===window.top?'':' target="_blank" rel="noopener noreferrer"';
function demoLink(p){
  return '<a class="btn visit" href="'+esc(p.demo)+'"'+demoTarget+'>'+icon('Globe2')+'Visitar site</a>';
}
function shoe(){
  return '<div class="shoe"><div class="shoe-stage"><span aria-hidden="true">X1</span><img loading="lazy" width="920" height="627" alt="PEAGE Stealth Edition" src="assets/peage/stealth.webp"></div>'+
    '<div class="options" role="group" aria-label="Escolha a cor do tênis">'+coresPeage.map(([file,name,color],i)=>
    '<button style="--paint:'+color+'" aria-pressed="'+(i===0)+'" aria-label="'+name+'" title="'+name+'"></button>').join('')+
    '<span aria-live="polite">Stealth Edition</span></div></div>';
}
function colorPicker(el){
  const img=el.querySelector('img'), buttons=el.querySelectorAll('button');
  buttons.forEach((button,index)=>button.onclick=()=>{
    const [file,name,color]=coresPeage[index];
    img.src='assets/peage/'+file+'.webp';
    img.alt='PEAGE '+name;
    el.style.setProperty('--tone',color);
    el.querySelector('.options span').textContent=name;
    buttons.forEach(b=>b.setAttribute('aria-pressed',b===button));
    animate(img);
  });
}
function diagram(){
  return '<div class="schema">'+[['Monitor','CustomTkinter'],['language-python','Python'],['Database','PostgreSQL']].map(([ico,name])=>'<div>'+icon(ico)+'<strong>'+name+'</strong></div>').join('')+'</div>';
}
function cover(p){
  if(p.estilo==='peage')return shoe();
  const photo=p.capa||p.fotos?.[0];
  const visual=photo?'<img loading="lazy" src="'+esc(photo.src)+'" alt="'+esc(photo.alt)+'">':diagram();
  return '<div class="cover '+esc(p.estilo)+'">'+visual+'</div>';
}
function renderProject(p,index){
  const feature=p.estilo==='peage';
  const details='<button class="more" data-case="'+index+'" aria-haspopup="dialog" aria-label="Ver estudo de caso de '+esc(p.titulo)+'">'+(feature?'Estudo de caso':'Ver estudo de caso')+icon('Plus')+'</button>';
  return '<article class="card'+(feature?' feature':'')+'">'+cover(p)+
    '<div class="copy"><small>'+esc(p.categoria)+'</small><h3>'+esc(p.titulo)+'</h3>'+
    '<p>'+esc(p.resumo)+'</p>'+(feature?tags(p.ferramentas):'')+
    '<div class="project-actions">'+details+(p.demo?demoLink(p):'')+'</div></div></article>';
}
function caseStudy(p){
  const peage=p.estilo==='peage';
  let art='';
  if(peage)art='<div class="devices">'+p.fotos.map(f=>'<img src="'+esc(f.src)+'" alt="'+esc(f.alt)+'">').join('')+'</div>';
  else if(p.estilo==='dados'){
    art='<div class="dados">'+diagram()+'</div><h4>Como os dados circulam</h4><p>Selecione uma operação para ver a instrução SQL correspondente neste diagrama explicativo.</p>'+
      '<div class="ops" role="group" aria-label="Operações CRUD">'+operacoes.map(([name])=>'<button>'+name+'</button>').join('')+'</div><div class="explain" aria-live="polite"></div>';
  }
  const photos=p.fotos?.length?'<div class="viewer"></div>':'';
  const buttons=(p.demo?demoLink(p)+'<button class="btn copy-demo">'+icon('Copy')+'Copiar link</button>':'')+
    (p.repositorio?link(p.repositorio,'Repositório','github'):'');
  const text=p.secoes.map(([title,copy])=>'<h4>'+esc(title)+'</h4><p>'+esc(copy)+'</p>').join('');
  openModal(p.titulo,'<div class="study'+(p.capa?' gallery-study '+esc(p.estilo)+'-study':'')+'">'+art+(!peage?photos:'')+
    (buttons?'<div class="actions">'+buttons+'</div><p class="feedback" role="status"></p>':'')+
    tags(p.ferramentas)+text+(peage?'<h4>Telas do projeto</h4>'+photos:'')+'</div>');
  if(photos)album(p.fotos,$('.viewer'));
  if($('.ops')){
    const group=document.querySelectorAll('.ops button');
    group.forEach((btn,i)=>btn.onclick=()=>{
      group.forEach(b=>b.setAttribute('aria-pressed',b===btn));
      $('.explain').innerHTML='<code>'+operacoes[i][1]+'</code> '+operacoes[i][2];
    });
    group[0].click();
  }
  if(p.demo){
    const feedback=$('.feedback');
    $('.copy-demo').onclick=async()=>{
      try{await navigator.clipboard.writeText(p.demo);feedback.textContent='Link copiado.'}
      catch{
        feedback.textContent=p.demo;
        const range=document.createRange(),sel=window.getSelection();
        range.selectNodeContents(feedback);sel.removeAllRanges();sel.addRange(range);
        try{if(document.execCommand('copy'))feedback.textContent='Link copiado.'}catch{}
      }
    };
  }
}
projetos.forEach((p,i)=>$(p.lab?'#experiment':'#cards').insertAdjacentHTML('beforeend',renderProject(p,i)));
document.querySelectorAll('.shoe').forEach(colorPicker);
document.querySelectorAll('.more').forEach(btn=>btn.onclick=()=>caseStudy(projetos[btn.dataset.case]));
const marks={HTML5:'language-html5',CSS3:'language-css3',JavaScript:'language-javascript',Python:'language-python',GitHub:'github','Visual Studio Code':'microsoft-visual-studio-code'};
function skillItem(name){
  const label=(marks[name]?icon(marks[name]):'')+esc(name);
  if(name!=='GitHub'||!perfil.github)return '<li>'+label+'</li>';
  return '<li><a data-github aria-label="GitHub de Erick Melo (abre em nova aba)">'+label+'</a></li>';
}
$('#skills').innerHTML=conhecimentos.map(([ico,title,items])=>
  '<article><h3>'+icon(ico)+esc(title)+'</h3><ul>'+items.map(skillItem).join('')+'</ul></article>').join('');
const user=perfil.github.trim().replace(/^https?:\/\/(www\.)?github\.com\//i,'').replace(/^@/,'').split('/')[0];
const gitURL='https://github.com/'+encodeURIComponent(user);
// Links nativos funcionam mesmo quando o JavaScript ainda não carregou.
// Mantém o mesmo comportamento no site publicado e na prévia incorporada.
document.querySelectorAll('[data-github]').forEach(a=>{
  if(!user){a.remove();return}
  a.href=gitURL;
  a.target='_blank';
  a.rel='noopener noreferrer';
  a.setAttribute('aria-label','Ver perfil de @'+user+' no GitHub (abre em nova aba)');
});
const copyGit=$('#copy-git');
if(user){
  const label=copyGit.querySelector('span');
  let timer;
  copyGit.onclick=async()=>{
    clearTimeout(timer);
    try{
      await navigator.clipboard.writeText(gitURL);
      label.textContent='Link copiado';
      timer=setTimeout(()=>{label.textContent='Copiar link'},2200);
    }catch{
      openModal('Link do GitHub','<input class="git-url" aria-label="Endereço do GitHub" readonly value="'+esc(gitURL)+'"><p class="feedback" role="status">Use a opção Copiar do dispositivo.</p>');
      const field=$('.git-url');
      field.focus();field.select();
      try{if(document.execCommand('copy'))$('.feedback').textContent='Link copiado.'}catch{}
    }
  };
}else copyGit.remove();
const repos=[...perfil.repositorios];
projetos.filter(p=>p.repositorio&&!repos.some(r=>r.url===p.repositorio)).forEach(p=>repos.push({nome:p.titulo,descricao:p.descricaoRepo||p.resumo,url:p.repositorio}));
if(user)$('#account').innerHTML='<h3>@'+esc(user)+'</h3><p>github.com/'+esc(user)+'</p>';

$('#repos').innerHTML=repos.map(r=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(r.url)+'"><small>'+icon('FolderCode')+'Repositório da equipe</small><h3>'+esc(r.nome)+'</h3><p>'+esc(r.descricao)+'</p></a>').join('');
if(!repos.length){$('#repos').remove();$('.git-row').classList.add('profile-only');if(!user)$('#github').remove()}
// O visitante escolhe o aplicativo que vai abrir o rascunho. Não há envio automático.
function contato(){
  menu(false);
  const email=esc(perfil.email);
  const gmail='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(perfil.email);
  openModal('Contato', '<div class="address"><span>'+email+'</span><button class="square" aria-label="Copiar e-mail" title="Copiar e-mail">'+icon('Copy')+'</button></div>'+
    '<div class="mail-options"><a class="btn primary" href="mailto:'+email+'">'+icon('Mail')+'Abrir app de e-mail</a>'+link(gmail,'Abrir no Gmail','Globe2')+'</div>'+
    '<p class="feedback" role="status"></p>');
  const feedback=$('.feedback');
  const address=$('.address span');
  const copy=$('.address button');
  copy.onclick=async()=>{
    let ok=false;
    try{await navigator.clipboard.writeText(perfil.email);ok=true}
    catch{
      const sel=window.getSelection(),range=document.createRange();
      range.selectNodeContents(address);sel.removeAllRanges();sel.addRange(range);
      try{ok=document.execCommand('copy')}catch{}
      if(ok)sel.removeAllRanges();
    }
    feedback.textContent=ok?'E-mail copiado.':'Endereço selecionado. Use a opção Copiar do dispositivo.';
    if(ok){
      copy.innerHTML=icon('Check');
      setTimeout(()=>{copy.innerHTML=icon('Copy');if(feedback.textContent==='E-mail copiado.')feedback.textContent=''},2200);
    }
  };
  $('.mail-options a').onclick=()=>{feedback.textContent='Se o aplicativo não abrir, use o Gmail ou copie o endereço.'};
}
const contacts=[];
if(perfil.email) contacts.push('<button class="btn primary" id="email" aria-haspopup="dialog">'+icon('Mail')+esc(perfil.email)+'</button>');
if(perfil.linkedin)contacts.push(link(perfil.linkedin,'LinkedIn','Contact'));
if(perfil.whatsapp)contacts.push(link('https://wa.me/'+perfil.whatsapp.replace(/\D/g,''),'WhatsApp','MessageCircle'));
$('#links').insertAdjacentHTML('afterbegin',contacts.join(''));
if(perfil.email){
  $('#email').onclick=contato;
  $('.contact').onclick=contato;
  $('.talk').onclick=contato;
}else if(contacts.length||user){
  $('.contact').onclick=()=>$('#contato').scrollIntoView();
}else{
  $('.contact').remove();$('#contato').remove();
}
window.addEventListener('hashchange',highlight);highlight();

// Nenhum elemento exige uma animação para se tornar visível.
if(window.IntersectionObserver && !motion.matches){
  const enter=new IntersectionObserver(entries=>{
    for(const item of entries){
      if(!item.isIntersecting)continue;
      enter.unobserve(item.target);
      if(!motion.matches && item.target.animate)item.target.animate(
        [{opacity:.55,transform:item.target.id==='mapa'?'scale(.94)':'translateY(16px)'},{opacity:1,transform:'none'}],
        {duration:item.target.id==='mapa'?1200:560,easing:'cubic-bezier(.2,.75,.2,1)'});
    }
  },{rootMargin:'0px 0px -32px'});
  document.querySelectorAll('.block h2,.card,.award,.experience article,#campus,#mapa').forEach(el=>enter.observe(el));
}
function followPointer(el,amount){
  let frame;
  function position(x,y){
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      el.style.setProperty('--dx',x*amount+'px');
      el.style.setProperty('--dy',y*amount+'px');
    });
  }
  el.addEventListener('pointermove',e=>{
    if(motion.matches||e.pointerType!=='mouse')return;
    const r=el.getBoundingClientRect();
    position((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5);
  });
  el.addEventListener('pointerleave',()=>position(0,0));
}
followPointer($('.hello .primary'),7);
