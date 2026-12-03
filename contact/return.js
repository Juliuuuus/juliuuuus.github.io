(() => {
  const button = document.querySelector('.contact-return');
  let saved, entry = history.state?.contactEntry;
  try {
    saved = localStorage.getItem('jules-baton-language');
    const pending = sessionStorage.getItem('contact-entry');
    sessionStorage.removeItem('contact-entry');
    if (pending) {
      const candidate = JSON.parse(pending);
      const from = new URL(candidate.from);
      if (from.origin === location.origin && document.referrer.split('#')[0] === from.href.split('#')[0]) {
        entry = candidate;
        history.replaceState({contactEntry:entry},'');
      }
    }
  } catch {}
  if (choosePortfolioLanguage(saved,navigator.languages) === 'en') {
    document.documentElement.lang = 'en';
    button.querySelector('.switch-in').textContent = 'Back';
  }
  if (entry) button.href = entry.from;
  button.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const card = document.querySelector('.contact-details');
      const rect = card.getBoundingClientRect();
      const bounds = button.getBoundingClientRect();
      try {
        sessionStorage.setItem('contact-exit', JSON.stringify({
          path:new URL(button.href).pathname, y:(bounds.top+bounds.height/2)/innerHeight,
          cardY:(rect.top+rect.height/2)/innerHeight, cardWidth:rect.width,
          gap:getComputedStyle(card).rowGap,
          name:card.querySelector('h1').textContent, email:card.querySelector('.email').textContent
        }));
      } catch {}
    }
    if (entry && history.length > 1) { e.preventDefault(); history.back(); }
  });
  function place() {
    const margin = 8;
    const half = button.offsetHeight / 2;
    const y = Math.max(half+margin,Math.min(innerHeight-half-margin,(entry?.y ?? .8)*innerHeight));
    const halfWidth = button.offsetWidth/2;
    const x = Math.max(halfWidth+margin,Math.min(innerWidth-halfWidth-margin,(entry?.x ?? .5)*innerWidth));
    const style = document.documentElement.style;
    style.setProperty('--button-x',x+'px');
    style.setProperty('--button-y',y+'px');
    const details = document.querySelector('.contact-details');
    style.removeProperty('--details-gap');
    const box = details.getBoundingClientRect();
    if (y + half + margin > box.top && y - half - margin < box.bottom) {
      // Leave room between the two centred lines if the stationary button lands there.
      const heights = [...details.children].map(el => el.offsetHeight);
      const middle = innerHeight / 2 + (heights[0] - heights[1]) / 2;
      style.setProperty('--details-gap', (2 * (Math.abs(y-middle) + half + margin)) + 'px');
    }
  }
  place(); addEventListener('resize',place);
})();
