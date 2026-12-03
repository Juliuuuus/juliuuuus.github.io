(()=>{
 const source=document.querySelector('.signature-source'),host=document.querySelector('.signature-glyphs');
 if(!source||!host)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let bodies=[],raf=0,last=0,previous={x:0,y:0,t:0};
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const paper=host.closest('.hero-paper');
 function origin(b){
  const r=b.el.getBoundingClientRect(),area=paper.getBoundingClientRect();
  b.w=b.el.offsetWidth;b.h=b.el.offsetHeight;
  const radius=Math.hypot(b.w,b.h)/2+8;
  b.reach=2*radius;
  b.ox=r.left+r.width/2-b.w/2-area.left-b.x;
  b.oy=r.top+r.height/2-b.h/2-area.top-b.y;
  b.minX=-radius-b.w/2-b.ox;b.maxX=paper.clientWidth+radius-b.w/2-b.ox;
  b.minY=-radius-b.h/2-b.oy;b.maxY=paper.clientHeight+radius-b.h/2-b.oy;
 }
 function render(b){b.el.style.transform=`translate(${b.x}px,${b.y}px) rotate(${b.angle}deg)`;}
 function wake(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick);}}
 function reset(){cancelAnimationFrame(raf);raf=0;for(const b of bodies){if(b.pointer!==null&&b.el.hasPointerCapture(b.pointer))b.el.releasePointerCapture(b.pointer);b.pointer=null;b.x=b.y=b.vx=b.vy=b.angle=0;b.until=0;b.returning=null;render(b);}}
 function tick(now){raf=0;const dt=Math.min(.035,(now-last)/1000);last=now;let moving=false;
  for(const b of bodies){if(b.pointer!==null){moving=true;continue;}if(!b.until)continue;moving=true;
   if(now>=b.until){
    if(!b.returning)b.returning={t:now,x:b.x,y:b.y,a:b.angle};
    const r=b.returning,elapsed=now-r.t;
    if(elapsed<260){const shake=Math.sin(elapsed*.08)*Math.sin(elapsed/260*Math.PI);b.x=r.x+shake*2;b.y=r.y;b.angle=r.a+shake;}
    else{const t=clamp((elapsed-260)/650,0,1),k=Math.pow(1-t,3);b.x=r.x*k;b.y=r.y*k;b.angle=r.a*k;if(t===1){b.until=0;b.returning=null;}}
   }else{
    b.vx*=Math.exp(-1.3*dt);b.vy*=Math.exp(-1.3*dt);b.x+=b.vx*dt;b.y+=b.vy*dt;b.angle+=b.vx*dt*.04;
    if(b.x<b.minX||b.x>b.maxX){b.x=clamp(b.x,b.minX,b.maxX);b.vx=0;}
    if(b.y<b.minY||b.y>b.maxY){b.y=clamp(b.y,b.minY,b.maxY);b.vy=0;}
   }render(b);
  }if(moving)raf=requestAnimationFrame(tick);
 }
 function build(){reset();bodies=[];host.replaceChildren();
  for(const char of source.textContent){const el=document.createElement('span');el.className='signature-char'+(/\s/.test(char)?' space':'');el.textContent=char;host.append(el);if(/\s/.test(char))continue;
   const b={el,x:0,y:0,vx:0,vy:0,angle:0,until:0,returning:null,pointer:null};bodies.push(b);
   el.addEventListener('pointerenter',e=>{
    if(reduced.matches||e.pointerType==='touch'||b.pointer!==null)return;
    origin(b);const dt=clamp(performance.now()-previous.t,16,80);
    b.vx=clamp((e.clientX-previous.x)/dt*1000,-1800,1800);b.vy=clamp((e.clientY-previous.y)/dt*1000,-1800,1800);
    if(Math.hypot(b.vx,b.vy)<160)b.vy=-450;
    b.until=performance.now()+2400;b.returning=null;wake();
   });
   el.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();e.stopPropagation();origin(b);b.pointer=e.pointerId;b.px=e.pageX;b.py=e.pageY;b.edgeX=heroDragOffset(e.clientX,innerWidth,b.reach,true);b.edgeY=heroDragOffset(e.clientY,innerHeight,b.reach,false);b.pt=performance.now();b.returning=null;el.setPointerCapture(e.pointerId);});
   el.addEventListener('pointermove',e=>{e.stopPropagation();if(b.pointer!==e.pointerId)return;const now=performance.now(),dt=Math.max(16,now-b.pt);b.vx=clamp((e.pageX-b.px)/dt*1000,-1800,1800);b.vy=clamp((e.pageY-b.py)/dt*1000,-1800,1800);const edgeX=heroDragOffset(e.clientX,innerWidth,b.reach,true),edgeY=heroDragOffset(e.clientY,innerHeight,b.reach,false);
    b.x=clamp(b.x+e.pageX-b.px+edgeX-b.edgeX,b.minX,b.maxX);
    b.y=clamp(b.y+e.pageY-b.py+edgeY-b.edgeY,b.minY,b.maxY);b.edgeX=edgeX;b.edgeY=edgeY;b.px=e.pageX;b.py=e.pageY;b.pt=now;render(b);});
   function release(e){if(b.pointer!==e.pointerId)return;b.pointer=null;if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);if(reduced.matches||e.type==='pointercancel'||performance.now()-b.pt>100)b.vx=b.vy=0;if(reduced.matches){b.x=b.y=b.angle=0;render(b);return;}b.until=performance.now()+2400;wake();}
   for(const event of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(event,release);
  }
 }
 document.addEventListener('pointermove',e=>{previous={x:e.clientX,y:e.clientY,t:performance.now()};},{passive:true});
 new MutationObserver(build).observe(source,{childList:true,characterData:true,subtree:true});
 addEventListener('resize',reset);addEventListener('blur',reset);reduced.addEventListener('change',reset);build();
})();
