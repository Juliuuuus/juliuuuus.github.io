(()=>{
  'use strict';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const svgNS='http://www.w3.org/2000/svg';
  const designs=[
    ['.portfolio-contact',0,'0 20 220 330','fragment-contact']
  ];
  const fragments=[];
  for(const [selector,index,viewBox,name] of designs){
    const host=document.querySelector(selector);if(!host||!window.logoPaths?.[index])continue;
    const svg=document.createElementNS(svgNS,'svg');
    svg.setAttribute('viewBox',viewBox);svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
    svg.classList.add('brand-fragment',name);
    const path=document.createElementNS(svgNS,'path');path.setAttribute('d',window.logoPaths[index]);svg.append(path);host.append(svg);
    fragments.push({host,svg});
  }
  const items=[...document.querySelectorAll('.portfolio-heading,.projects-empty,.portfolio-services>h2,.service-cards article,.about-mark,.about-copy,.portfolio-contact h2,.portfolio-contact p')];
  document.querySelectorAll('.service-cards article').forEach((el,i)=>el.style.setProperty('--reveal-delay',`${i*110}ms`));
  let observer,frame=0;
  function draw(){
    frame=0;if(reduce.matches)return;
    for(const {host,svg} of fragments){
      const box=host.getBoundingClientRect();
      if(box.bottom<0||box.top>innerHeight)continue;
      const progress=Math.max(-1,Math.min(1,(innerHeight*.5-box.top-box.height*.5)/innerHeight));
      svg.style.setProperty('--drift',`${progress*72}px`);
      svg.style.setProperty('--turn',`${progress*22}deg`);
    }
  }
  function schedule(){if(!frame&&!reduce.matches)frame=requestAnimationFrame(draw);}
  function setup(){
    observer?.disconnect();
    if(reduce.matches){
      items.forEach(el=>el.classList.remove('scroll-reveal','is-revealed'));
      fragments.forEach(({svg})=>{svg.style.removeProperty('--drift');svg.style.removeProperty('--turn');});
      return;
    }
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>{
        for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-revealed');observer.unobserve(entry.target);}
      },{threshold:.08,rootMargin:'0px 0px -24px 0px'});
      for(const el of items){el.classList.add('scroll-reveal');observer.observe(el);}
    }
    schedule();
  }
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
  reduce.addEventListener('change',setup);setup();
})();
