(() => {
  const reel = document.querySelector('.work-reel');
  if (!reel) return;
  const track = reel.querySelector('.reel-track');
  const copy = track.firstElementChild.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  track.append(copy);
  reel.classList.add('rolling');
})();


if ('IntersectionObserver' in window) {
  const slots = document.querySelectorAll('.selection-slot');
  document.documentElement.classList.add('reveal-projects');
  let observer;
  function observeCards() {
    observer?.disconnect();
    const bottomInset = Math.round(window.innerHeight * .31);
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('is-open', entry.isIntersecting ||
          entry.boundingClientRect.bottom <= 0);
      }
    }, {rootMargin: '0px 0px -' + bottomInset + 'px 0px'});
    slots.forEach(slot => observer.observe(slot));
  }
  observeCards();
  window.addEventListener('resize', observeCards);
}
