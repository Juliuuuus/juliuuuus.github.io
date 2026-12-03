(()=>{
 'use strict';
 const root=document.documentElement;
 if(!root.classList.contains('intro-pending'))return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const overlay=document.createElement('div');overlay.className='intro-overlay';overlay.setAttribute('aria-hidden','true');
 const locked=[...document.querySelectorAll('header,main,footer')];
 const oldInert=locked.map(el=>el.inert);
 let done=false;const animations=[];
 function finish(){
  if(done)return;done=true;clearTimeout(window.introSafety);clearTimeout(safety);
  overlay.remove();root.classList.remove('intro-pending');root.classList.add('intro-enter');
  locked.forEach((el,i)=>el.inert=oldInert[i]);
  removeEventListener('keydown',escape);removeEventListener('resize',finish);reduced.removeEventListener('change',finish);
  animations.forEach(a=>a.cancel());
 }
 function escape(e){if(e.key==='Escape')finish();}
 const safety=setTimeout(finish,6000);
 addEventListener('keydown',escape);addEventListener('resize',finish);reduced.addEventListener('change',finish);
 locked.forEach(el=>el.inert=true);document.body.append(overlay);
 const ease='cubic-bezier(.22,1,.36,1)';
 function piece(svg,rect){const el=document.createElement('div');el.className='intro-piece';Object.assign(el.style,{left:rect.x+'px',top:rect.y+'px',width:rect.width+'px',height:rect.height+'px'});el.append(svg);overlay.append(el);return el;}
 function animate(el,frames,options){const a=el.animate(frames,{fill:'both',...options});animations.push(a);return a;}
 requestAnimationFrame(()=>requestAnimationFrame(async()=>{
  if(done)return;
  try{
   const letters=[...document.querySelectorAll('.letter-stage .letter:not(.signature)')];
   if(letters.length!==10||scrollY>20){finish();return;}
   const cx=document.documentElement.clientWidth/2;
   const rects=letters.map(el=>el.getBoundingClientRect());
   const iconScale=rects[0].height/295;
   const cy=document.querySelector('.play-hero').getBoundingClientRect().height/2;
   const iconOrigin={x:cx-260*iconScale,y:cy-260*iconScale};
   // Coordinates extracted directly from the final approved SVG.
   const iconPoints=[[[136.84102284, 112.37100727], [240.0364685, 140.24034518], [244.37550707, 144.94913954], [257.07118529, 326.50579669], [251.5740963, 333.90728388], [153.28941345, 404.93629989], [143.45328589, 407.62899273], [133.98691412, 401.27385264], [68.81060568, 343.68002642], [66.32718227, 336.83659102], [93.13603588, 275.81786137], [190.75096363, 223.88207526], [134.40638248, 120.56078909]], [[341.4971023, 112.84607809], [349.17893796, 113.49004694], [351.45320131, 121.64404232], [347.11596706, 211.37999774], [418.67692662, 226.25239838], [453.67281773, 278.33131345], [425.47555998, 337.85409218], [369.85607768, 374.37337011], [344.27796295, 391.79622802], [335.20128194, 394.22066667], [282.43765325, 366.81755307], [277.395333, 359.11408359], [263.8400725, 165.2648271], [270.02015514, 156.68193963]]];
   const arrivalOrder=[3,8,1,6,9,2,7,4];

   // Use the approved icon paths with one shared scale and original spacing.
   letters.forEach((letter,i)=>{
    const r=rects[i];
    let el;
    if(i===0||i===5){
     const svg=letter.querySelector('svg');
     el=piece(svg.cloneNode(true),r);
     el.style.zIndex='2';el.style.transformOrigin='0 0';
     const nums=svg.querySelector('path').getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number);
     const target=iconPoints[i===0?0:1];
     const ux=nums[2]-nums[0],uy=nums[3]-nums[1];
     const vx=target[1][0]-target[0][0],vy=target[1][1]-target[0][1];
     const aa=(ux*vx+uy*vy)/(ux*ux+uy*uy),bb=(ux*vy-uy*vx)/(ux*ux+uy*uy);
     const tx=target[0][0]-aa*nums[0]+bb*nums[1],ty=target[0][1]-bb*nums[0]-aa*nums[1];
     const box=svg.viewBox.baseVal,unit=r.width/box.width;
     const a=aa*iconScale/unit,b=bb*iconScale/unit;
     const dx=iconOrigin.x+(aa*box.x-bb*box.y+tx)*iconScale-r.x;
     const dy=iconOrigin.y+(bb*box.x+aa*box.y+ty)*iconScale-r.y;
     const matrix=(shake=0)=>`matrix(${a},${b},${-b},${a},${dx+shake},${dy})`;
     const frames=[{transform:matrix(),offset:0},{transform:matrix(),offset:.29}];
     for(let step=1;step<=10;step++){
      const amplitude=Math.sin(Math.PI*step/10)*1.3;
      frames.push({transform:matrix(step%2?amplitude:-amplitude),offset:.29+step*.012});
     }
     frames[frames.length-1].easing='cubic-bezier(.65,0,.25,1)';
     frames.push({transform:'matrix(1,0,0,1,0,0)',offset:1});
     animate(el,frames,{duration:3100,easing:'linear'});
    }else{
     el=piece(letter.querySelector('svg').cloneNode(true),r);
     // Full opaque glyphs enter from beyond the viewport, never a wipe or fade.
     const order=arrivalOrder.indexOf(i),margin=Math.max(r.width,r.height)*2+80;
     const routes=[[-r.x-margin,-90,-24],[innerWidth-r.x+margin,90,22],[80,-r.y-margin,18],[-70,innerHeight-r.y+margin,-20]];
     const [dx,dy,angle]=routes[order%routes.length];
     animate(el,[
      {transform:`translate(${dx}px,${dy}px) rotate(${angle}deg)`,offset:0,easing:'cubic-bezier(.18,.75,.22,1)'},
      {transform:`translate(${dx>0?-4:4}px,0px) rotate(${angle>0?-1:1}deg)`,offset:.87,easing:'ease-out'},
      {transform:'translate(0px,0px) rotate(0deg)',offset:1}
     ],{delay:1950+order*105,duration:690,easing:'linear'});
    }
   });
   const fade=animate(overlay,[{opacity:1},{opacity:0}],{delay:3700,duration:500,easing:'ease'});
   await fade.finished;finish();
  }catch{finish();}
 }));
})();
