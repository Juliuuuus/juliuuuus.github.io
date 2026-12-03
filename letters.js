(()=>{'use strict';
const stage=document.querySelector('.letter-stage');
if(!stage||!window.logoPaths)return;
const NS='http://www.w3.org/2000/svg',names='julesbaton',reduced=matchMedia('(prefers-reduced-motion: reduce)');
// Extend a captured drag through the edge while the physical pointer is still on screen.
window.heroDragOffset = function(point, extent, reach, bothSides) {
 const edge = 32;
 const near = Math.max(0, 1 - Math.max(0,point) / edge);
 const far = bothSides ? Math.max(0, 1 - Math.max(0,extent-point) / edge) : 0;
 return reach * (far*far - near*near);
};
let bodies=[],W=0,H=0,playBottom=0,held=null,last=0,raf=0,visible=true,hoverPoint=null;
window.logoPaths.forEach((d,i)=>{const el=document.createElement('button');el.className='letter';el.type='button';el.setAttribute('aria-label',`Lettre ${names[i]} du logo, déplacer ou lancer`);el.setAttribute('aria-describedby','keyboard-help');const svg=document.createElementNS(NS,'svg'),path=document.createElementNS(NS,'path');path.setAttribute('d',d);svg.append(path);el.append(svg);stage.append(el);const b=path.getBBox();svg.setAttribute('viewBox',`${b.x} ${b.y} ${b.width} ${b.height}`);bodies.push({el,b,i,x:0,y:0,vx:0,vy:0,a:0,va:0,active:false});});
const signature=stage.querySelector('.signature');
if(signature)bodies.push({el:signature,signature:true,x:0,y:0,vx:0,vy:0,a:0,va:0,active:false});
stage.querySelector('.logo-fallback').hidden=true;
function render(b){b.el.style.transform=`translate(${b.x-b.w/2}px,${b.y-b.h/2}px) rotate(${b.a}rad)`;}
function home(){if(held){try{held.b.el.releasePointerCapture(held.id)}catch{}held=null;}stage.classList.remove('playing','dragging');W=stage.clientWidth;H=stage.clientHeight;playBottom=stage.closest('.hero-paper').getBoundingClientRect().bottom-stage.getBoundingClientRect().top;const mobile=W<600,s=Math.min((W*.84)/(mobile?980:1931),H/(mobile?900:600));bodies.forEach(b=>{if(b.signature){b.w=Math.min(W*.92,380);b.h=48;b.el.style.width=b.w+'px';b.el.style.height=b.h+'px';b.x=W/2;b.y=Math.min(H-b.h/2-8,Math.max(...bodies.filter(x=>!x.signature).map(x=>x.y+x.h/2))+ (mobile?34:42)+b.h/2);}else{b.w=b.b.width*s;b.h=b.b.height*s;b.el.style.width=b.w+'px';b.el.style.height=b.h+'px';let ox=mobile&&b.i>=5?950:0;let row=mobile?(b.i<5?-.19:.19)*H:0;b.x=(W-(mobile?970:1931)*s)/2+(b.b.x-ox+b.b.width/2)*s;b.y=(mobile?H*.46:stage.closest('.play-hero').clientHeight/2-stage.offsetTop)+row+(b.b.y+b.b.height/2-174)*s;}const radius=Math.hypot(b.w,b.h)/2+8;
const stageRect=stage.getBoundingClientRect(),paperRect=stage.closest('.hero-paper').getBoundingClientRect();
b.minX=paperRect.left-stageRect.left-radius;b.maxX=paperRect.right-stageRect.left+radius;
b.minY=paperRect.top-stageRect.top-radius;b.maxY=playBottom+radius;b.reach=2*radius;b.hx=b.x;b.hy=b.y;b.returnAt=0;b.returning=null;b.vx=b.vy=b.va=b.a=0;b.active=false;b.el.classList.remove('dragging');render(b);});}
function wake(){if(!raf&&visible){last=performance.now();raf=requestAnimationFrame(tick);}}
function release(e,cancel=false){if(!held||e.pointerId!==held.id)return;const {b,id}=held;if(cancel||performance.now()-held.t>100||reduced.matches){b.vx=b.vy=b.va=0;}else{b.va=Math.max(-5,Math.min(5,b.vx/150));}b.returnAt=performance.now()+2000;b.returning=null;held=null;b.el.classList.remove('dragging');stage.classList.remove('dragging');if(b.el.hasPointerCapture(id))b.el.releasePointerCapture(id);wake();}
bodies.forEach(b=>{if(b.signature)return;b.el.addEventListener('pointerdown',e=>{if(held||e.button!==0)return;e.preventDefault();const r=stage.getBoundingClientRect();held={b,id:e.pointerId,dx:e.clientX+heroDragOffset(e.clientX,innerWidth,b.reach,true)-r.left-b.x,dy:e.clientY+heroDragOffset(e.clientY,innerHeight,b.reach,false)-r.top-b.y,px:e.clientX,py:e.clientY,t:performance.now()};b.active=true;b.returnAt=0;b.returning=null;b.vx=b.vy=0;b.el.setPointerCapture(e.pointerId);b.el.classList.add('dragging');stage.classList.add('playing','dragging');wake();});b.el.addEventListener('pointermove',e=>{if(!held||held.id!==e.pointerId||held.b!==b)return;const r=stage.getBoundingClientRect(),now=performance.now(),dt=Math.max(.008,(now-held.t)/1000);b.vx=Math.max(-1800,Math.min(1800,(e.clientX-held.px)/dt));b.vy=Math.max(-1800,Math.min(1800,(e.clientY-held.py)/dt));b.x=Math.max(b.minX,Math.min(b.maxX,e.clientX+heroDragOffset(e.clientX,innerWidth,b.reach,true)-r.left-held.dx));b.y=Math.max(b.minY,Math.min(b.maxY,e.clientY+heroDragOffset(e.clientY,innerHeight,b.reach,false)-r.top-held.dy));held.px=e.clientX;held.py=e.clientY;held.t=now;render(b);});b.el.addEventListener('pointerup',e=>release(e));b.el.addEventListener('pointercancel',e=>release(e,true));b.el.addEventListener('lostpointercapture',e=>release(e,true));b.el.addEventListener('keydown',e=>{if(e.key==='Escape'){home();return;}const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(dir){e.preventDefault();b.x=Math.max(b.minX,Math.min(b.maxX,b.x+dir[0]*20));b.y=Math.max(b.minY,Math.min(b.maxY,b.y+dir[1]*20));b.active=false;b.vx=b.vy=0;b.returnAt=performance.now()+2000;b.returning=null;render(b);wake();}else if(e.key==='Enter'||e.key===' '){e.preventDefault();b.returnAt=performance.now()+2000;b.returning=null;b.active=true;b.vx=reduced.matches?0:250;b.vy=reduced.matches?0:-450;stage.classList.add('playing');wake();}});});

// Only the letter under the moving pointer receives an impulse. No force propagates.
stage.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||held||reduced.matches)return;
 const r=stage.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,now=performance.now();
 if(!hoverPoint){hoverPoint={x,y,t:now};return;}
 const dt=Math.max(.016,(now-hoverPoint.t)/1000),dx=x-hoverPoint.x,dy=y-hoverPoint.y;
 hoverPoint={x,y,t:now};if(Math.hypot(dx,dy)<.8)return;
 const candidates=bodies.filter(b=>{if(b.signature)return false;const box=b.el.getBoundingClientRect();return e.clientX>=box.left-8&&e.clientX<=box.right+8&&e.clientY>=box.top-8&&e.clientY<=box.bottom+8;});
 const b=candidates.sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];if(!b)return;
 const speed=Math.hypot(dx,dy),kick=Math.min(270,speed/dt*.24);
 b.vx=Math.max(-500,Math.min(500,b.vx*.6+dx/speed*kick));b.vy=Math.max(-500,Math.min(500,b.vy*.6+dy/speed*kick));
 b.va=Math.max(-1.2,Math.min(1.2,((x-b.x)*dy-(y-b.y)*dx)*.001));
 b.active=true;b.returning=null;b.returnAt=now+2000;wake();
});
stage.addEventListener('pointerleave',()=>{hoverPoint=null;});

function tick(now){raf=0;const dt=Math.min(.025,(now-last)/1000);last=now;let moving=!!held;for(const b of bodies){
if(held?.b===b)continue;
if(b.returnAt){moving=true;if(now>=b.returnAt){
if(!b.returning)b.returning={t:now,x:b.x,y:b.y,a:Math.atan2(Math.sin(b.a),Math.cos(b.a))};
const r=b.returning,elapsed=now-r.t,shakeDuration=reduced.matches?0:340;
b.vx=b.vy=b.va=0;
if(elapsed<shakeDuration){
 const progress=elapsed/shakeDuration,envelope=Math.sin(Math.PI*progress),wave=Math.sin(progress*Math.PI*10);
 b.x=r.x+wave*2.5*envelope;b.y=r.y+Math.sin(progress*Math.PI*14)*1.2*envelope;b.a=r.a+wave*.025*envelope;
 continue;
}
const t=reduced.matches?1:Math.min(1,(elapsed-shakeDuration)/520),ease=1-Math.pow(1-t,3);
b.x=r.x+(b.hx-r.x)*ease;b.y=r.y+(b.hy-r.y)*ease;b.a=r.a*(1-ease);b.vx=b.vy=b.va=0;
if(t===1){b.x=b.hx;b.y=b.hy;b.a=0;b.returnAt=0;b.returning=null;b.active=false;}
continue;}}
if(!b.active)continue;b.vx*=Math.exp(-1.5*dt);b.vy*=Math.exp(-1.5*dt);b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;b.va*=Math.exp(-1.3*dt);if(b.x<b.minX||b.x>b.maxX){b.x=Math.max(b.minX,Math.min(b.maxX,b.x));b.vx=0;}if(b.y<b.minY){b.y=b.minY;b.vy=0;}if(b.y>b.maxY){b.y=b.maxY;b.vy=0;}if(Math.abs(b.vx)+Math.abs(b.vy)+Math.abs(b.va)>.1)moving=true;}
// Letters are independent: no inter-letter collision or force transfer.
bodies.forEach(render);if(moving&&visible)raf=requestAnimationFrame(tick);}
const sizing=new ResizeObserver(home);sizing.observe(stage);sizing.observe(stage.closest('.hero-paper'));new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)wake();else{cancelAnimationFrame(raf);raf=0;}},{threshold:0}).observe(stage);document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else if(visible)wake();});home();
})();
