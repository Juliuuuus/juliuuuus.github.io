(()=>{
 'use strict';
 const surface=document.querySelector('.hero-paper');if(!surface)return;
 const canvas=document.createElement('canvas');canvas.className='hero-dot-lens';canvas.setAttribute('aria-hidden','true');
 const ctx=canvas.getContext('2d');if(!ctx)return;surface.prepend(canvas);surface.classList.add('has-dot-lens');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(any-pointer: fine)');
 let width=0,height=0,raf=0,visible=true,last=0;
 let targetX=0,targetY=0,x=0,y=0,strength=0,targetStrength=0,clientX=0,clientY=0,hasPointer=false;
 function canAnimate(){return !reduced.matches&&fine.matches;}
 function draw(){
  ctx.clearRect(0,0,width,height);
  const radius=155;
  for(let py=19;py<height+19;py+=38){for(let px=19;px<width+19;px+=38){
   const dx=px-x,dy=py-y,d2=(dx*dx+dy*dy)/(radius*radius);
   const falloff=d2<1?Math.pow(1-d2,3)*strength:0;
   // One continuous field: magnified dots and spacing taper to zero at the edge.
   const xx=px+dx*.38*falloff,yy=py+dy*.38*falloff,r=.85*(1+1.8*falloff);
   ctx.beginPath();ctx.arc(xx,yy,r,0,Math.PI*2);ctx.fillStyle=`rgba(130,122,114,${.44+.12*falloff})`;ctx.fill();
  }}
 }
 function tick(now){raf=0;if(!visible||document.hidden)return;
  const dt=Math.min(50,now-last||16);last=now;const ease=1-Math.exp(-dt/65);
  x+=(targetX-x)*ease;y+=(targetY-y)*ease;strength+=(targetStrength-strength)*ease;draw();
  if(Math.abs(x-targetX)+Math.abs(y-targetY)>.15||Math.abs(strength-targetStrength)>.002)raf=requestAnimationFrame(tick);
 }
 function wake(){if(visible&&!document.hidden&&!raf){last=performance.now();raf=requestAnimationFrame(tick);}}
 function update(){const r=surface.getBoundingClientRect();targetX=clientX-r.left;targetY=clientY-r.top;targetStrength=hasPointer&&canAnimate()&&targetX>=0&&targetX<=width&&targetY>=0&&targetY<=height?1:0;wake();}
 document.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;clientX=e.clientX;clientY=e.clientY;hasPointer=true;update();},{capture:true,passive:true});
 document.documentElement.addEventListener('pointerleave',()=>{hasPointer=false;targetStrength=0;wake();});
 addEventListener('blur',()=>{hasPointer=false;targetStrength=0;wake();});
 addEventListener('scroll',update,{passive:true});
 function resize(){const r=surface.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);width=r.width;height=r.height;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw();update();}
 new ResizeObserver(resize).observe(surface);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)wake();else{cancelAnimationFrame(raf);raf=0;}},{threshold:0}).observe(surface);
 function preference(){if(!canAnimate()){strength=targetStrength=0;draw();}else update();}
 reduced.addEventListener('change',preference);fine.addEventListener('change',preference);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else update();});
 resize();
})();
