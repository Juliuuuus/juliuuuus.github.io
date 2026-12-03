(()=>{'use strict';
 const bar=document.querySelector('.floating-nav'),hero=document.querySelector('.play-hero'),brand=bar?.querySelector('.brand');
 if(!bar||!hero||!brand)return;
 const links=[...bar.querySelectorAll('nav a')],sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 let scheduled=false,previous=null;
 function update(){scheduled=false;
  // Change states when the hero passes above the floating bar; a small deadband avoids flicker.
  const bottom=hero.getBoundingClientRect().bottom,line=bar.offsetTop+bar.offsetHeight;
  const scrolled=previous===true?bottom<line+18:bottom<line;
  if(scrolled!==previous){bar.classList.toggle('is-scrolled',scrolled);brand.inert=!scrolled;brand.setAttribute('aria-hidden',String(!scrolled));brand.tabIndex=scrolled?0:-1;previous=scrolled;}
  let active=null;if(scrolled)for(const section of sections)if(section.getBoundingClientRect().top<=line+100)active=section.id;
  for(const a of links){if(a.getAttribute('href')==='#'+active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('pageshow',update);new ResizeObserver(schedule).observe(hero);update();
})();
