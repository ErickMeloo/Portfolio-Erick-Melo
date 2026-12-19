// Em uma esfera de raio unitário, cada ponto tem posição cartesiana (x, y, z).
// A rotação muda o meridiano e a latitude centrais. O eixo z aponta para a câmera.
const rad = Math.PI / 180;
function coordenada(lat, lon) {
  const a=lat*rad, b=lon*rad;
  return [Math.cos(a)*Math.sin(b),Math.sin(a),Math.cos(a)*Math.cos(b)];
}
const caruaru=coordenada(-8.284,-35.977);
const continentes=[];
for(let lat=-89;lat<=89;lat+=1.35){
  const passo=1.35/Math.cos(lat*rad);
  for(let lon=-180+passo/2;lon<180;lon+=passo){
    if(terra[Math.floor(90-lat)][Math.floor(180+lon)]==='1') continentes.push(coordenada(lat,lon));
  }
}
const grade=[];
for(let lat=-75;lat<=75;lat+=15){
  const linha=[];
  for(let lon=-180;lon<=180;lon+=3) linha.push(coordenada(lat,lon));
  grade.push(linha);
}
for(let lon=-180;lon<180;lon+=15){
  const linha=[];
  for(let lat=-90;lat<=90;lat+=3) linha.push(coordenada(lat,lon));
  grade.push(linha);
}

function criarGlobo(root, expandido=false){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  root.innerHTML='<canvas tabindex="0" role="group" aria-label="Globo terrestre em 3D. Arraste ou use as setas para girar. Pressione Home para voltar a Caruaru."></canvas><div class="city"><b></b><span>Caruaru, PE</span></div>';
  const canvas=root.querySelector('canvas'), city=root.querySelector('.city');
  const alvo=root.parentElement.querySelector('.home-location');
  const ajuda=root.parentElement.querySelector('.hint');
  const ctx=canvas.getContext('2d');
  const origem=-51, norte=8;
  let longitude=origem,latitude=norte,pointer=null,frame=0,interagiu=false, apresentando=false;
  const cores=['#385e9c','#4471b7','#5084cd','#6499ec','#82b4fa','#a6ceff'];
  function desenhar(){
    const width=canvas.width, center=width/2, raio=center*.918;
    const a=longitude*rad,b=latitude*rad;
    const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    let x,y,z;
    function rodar(p){
      const d=p[2]*ca+p[0]*sa;
      x=p[0]*ca-p[2]*sa;
      y=d*sb-p[1]*cb;
      z=d*cb+p[1]*sb;
    }
    ctx.setTransform(raio,0,0,raio,center,center);
    ctx.clearRect(-1.2,-1.2,2.4,2.4);
    const halo=ctx.createRadialGradient(0,0,.99,0,0,1.085);
    halo.addColorStop(0,'#368dff77');halo.addColorStop(.28,'#207afe29');
    halo.addColorStop(1,'#1669ea00');
    ctx.fillStyle=halo;ctx.fillRect(-1.09,-1.09,2.18,2.18);
    const mar=ctx.createRadialGradient(-.38,-.42,0,0,0,1);
    mar.addColorStop(0,'#14325b');mar.addColorStop(.62,'#0a1c36');
    mar.addColorStop(.91,'#071226');mar.addColorStop(.985,'#0f2c54');mar.addColorStop(1,'#2465b7');
    ctx.fillStyle=mar;ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.fill();
    ctx.lineWidth=.0035;ctx.strokeStyle='#79bfff';ctx.stroke();
    ctx.beginPath();
    for(const line of grade){
      let visible=false;
      for(const point of line){
        rodar(point);
        if(z>0){if(visible)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
        visible=z>0;
      }
    }
    ctx.lineWidth=.0024;ctx.strokeStyle='#6faaff38';ctx.stroke();
    const grupos=cores.map(()=>new Path2D());
    for(const p of continentes){
      rodar(p);
      if(z<.014)continue;
      const luz=Math.min(5,Math.max(0,Math.floor(2.8+2.35*(-x*.56-y*.73+z*.34))));
      const r=.0076*(.47+.53*Math.sqrt(z));
      grupos[luz].moveTo(x+r,y);grupos[luz].arc(x,y,r,0,2*Math.PI);
    }
    grupos.forEach((grupo,i)=>{ctx.fillStyle=cores[i];ctx.fill(grupo)});
    rodar(caruaru);
    const centralizado=Math.abs((longitude-origem)%360)<.05 && Math.abs(latitude-norte)<.05;
    alvo.hidden=centralizado||apresentando;
    ajuda.hidden=!alvo.hidden;
    city.hidden=z<.05;
    city.style.left=(50+x*45.9)+'%';city.style.top=(50+y*45.9)+'%';
    city.classList.toggle('baixo',y<-.62);
    city.classList.toggle('esq',x<-.66);city.classList.toggle('dir',x>.66);
  }
  function ajustar(){
    const tamanho=Math.round(canvas.clientWidth*Math.min(devicePixelRatio||1,2));
    if(tamanho&&canvas.width!==tamanho){canvas.width=canvas.height=tamanho}
    desenhar();
  }
  function parar(){
    cancelAnimationFrame(frame);interagiu=true;apresentando=false;
  }
  function mover(lon,lat,duracao){
    parar();
    const start=performance.now(),inicio=longitude,altura=latitude;
    const delta=((lon-inicio)%360+540)%360-180;
    function passo(t){
      if(!root.isConnected)return;
      const f=reduced.matches?1:Math.min(1,Math.max(0,(t-start)/duracao));
      const v=1-Math.pow(1-f,3);
      latitude=altura+(lat-altura)*v;longitude=inicio+delta*v;
      if(f===1){longitude=lon;latitude=lat;apresentando=false}
      desenhar();
      if(f<1)frame=requestAnimationFrame(passo);
    }
    frame=requestAnimationFrame(passo);
  }
  function voltar(){
    if(document.activeElement===alvo)canvas.focus({preventScroll:true});
    mover(origem,norte,620);
  }
  alvo.onclick=voltar;
  const limitar=v=>Math.min(89,Math.max(-89,v));
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    parar();canvas.setPointerCapture(e.pointerId);
    pointer={x:e.clientX,y:e.clientY,lon:longitude,lat:latitude};
  };
  canvas.onpointermove=e=>{
    if(!pointer||!canvas.hasPointerCapture(e.pointerId))return;
    const speed=160/canvas.clientWidth;
    longitude=pointer.lon-(e.clientX-pointer.x)*speed;
    latitude=limitar(pointer.lat+(e.clientY-pointer.y)*speed);
    cancelAnimationFrame(frame);frame=requestAnimationFrame(desenhar);
  };
  canvas.onlostpointercapture=()=>pointer=null;
  canvas.onkeydown=e=>{
    const direcoes={ArrowRight:[-12,0],ArrowLeft:[12,0],ArrowUp:[0,-10],ArrowDown:[0,10]};
    if(e.key==='Home'){e.preventDefault();voltar();return}
    const d=direcoes[e.key];
    if(!d)return;
    e.preventDefault();mover(longitude+d[0],limitar(latitude+d[1]),180);
  };
  const resizer=new ResizeObserver(ajustar);
  resizer.observe(canvas);ajustar();
  if(expandido){
    root.closest('dialog').addEventListener('close',()=>{parar();resizer.disconnect()},{once:true});
  }else if(!reduced.matches){
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.intersectionRatio<.2)return;
      observer.disconnect();
      if(!interagiu){longitude=-87;latitude=15;mover(origem,norte,2900);apresentando=true}
    },{threshold:.2});
    observer.observe(root);
  }
  return voltar;
}
