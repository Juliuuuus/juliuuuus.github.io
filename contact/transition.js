(() => {
  const button = document.querySelector('.contact-switch');
  if (!button) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let cover, pinned;

  function clear() {
    cover?.remove();
    pinned?.remove();
    cover = pinned = null;
  }

  function layers(rect, returning) {
    cover = document.createElement('div');
    Object.assign(cover.style,{position:'fixed',inset:'0',zIndex:9998,background:'#c43d16',color:'#fff8ed'});
    cover.setAttribute('aria-hidden','true');
    pinned = button.cloneNode(true);
    pinned.removeAttribute('href');
    pinned.setAttribute('aria-hidden','true');
    pinned.classList.toggle('is-return', returning);
    Object.assign(pinned.style,{position:'fixed',left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',zIndex:9999,pointerEvents:'none'});
    document.body.append(cover,pinned);
    pinned.getBoundingClientRect();
    pinned.classList.toggle('is-return', !returning);
    const cx = rect.left + rect.width/2, cy = rect.top + rect.height/2;
    const halfW = rect.width / 2, halfH = rect.height / 2;
    const dx = Math.max(cx, innerWidth - cx), dy = Math.max(cy, innerHeight - cy);
    // The central straight-sided rectangle alone covers every corner at this scale.
    const end = Math.max((dx + 2) / Math.max(1, halfW - halfH), (dy + 2) / halfH, 1);
    function capsule(scale) {
      const w = halfW * scale, h = halfH * scale;
      const edges = [cy-h, innerWidth-cx-w, innerHeight-cy-h, cx-w];
      return 'inset(' + edges.map(edge => edge+'px').join(' ') + ' round '+h+'px)';
    }
    return cover.animate([{clipPath:capsule(1)},{clipPath:capsule(end)}],
      {duration:320,easing:'cubic-bezier(.55,.02,.92,.6)',direction:returning?'reverse':'normal',fill:'both'});
  }

  button.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey) return;
    if (cover) { event.preventDefault(); return; }
    const rect = button.getBoundingClientRect();
    try {
      sessionStorage.setItem('contact-entry', JSON.stringify({
        x:(rect.left+rect.width/2)/innerWidth, y:(rect.top+rect.height/2)/innerHeight, from:location.href
      }));
    } catch {}
    if (reduced.matches || !button.animate) return;
    event.preventDefault();
    layers(rect,false).finished.then(()=>location.assign(button.href));
  });

  function restore() {
    let exit;
    try {
      exit = JSON.parse(sessionStorage.getItem('contact-exit'));
      sessionStorage.removeItem('contact-exit');
    } catch {}
    if (!exit || exit.path !== location.pathname || reduced.matches || !button.animate) { clear(); return; }
    clear();
    const before = button.getBoundingClientRect();
    history.scrollRestoration = 'manual';
    scrollTo({top:scrollY+before.top+before.height/2-exit.y*innerHeight,behavior:'instant'});
    const rect = button.getBoundingClientRect();
    const animation = layers(rect,true);
    const card = document.createElement('div');
    card.className = 'contact-details';
    card.style.gap = exit.gap;
    card.style.width = exit.cardWidth+'px';
    card.style.top = exit.cardY*100+'%';
    const title = document.createElement('h1'), email = document.createElement('span');
    title.textContent = exit.name;
    email.className = 'email';
    email.textContent = exit.email;
    card.append(title,email);
    cover.append(card);
    const dy = rect.top+rect.height/2-exit.cardY*innerHeight;
    card.animate([{transform:'translate(-50%, -50%) scale(1)',opacity:1},
      {transform:'translate(-50%, calc(-50% + '+dy+'px)) scale(.12)',opacity:0}],
      {duration:320,easing:'cubic-bezier(.4,0,.4,1)',fill:'forwards'});
    animation.finished.then(()=>{ clear(); history.scrollRestoration='auto'; button.focus({preventScroll:true}); });
  }
  addEventListener('pageshow',restore);
})();
