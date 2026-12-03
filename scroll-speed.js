(() => {
  const ratio = .85;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let target = null;
  let frame = 0;
  let previousTime = 0;
  let position = 0;
  let velocity = 0;
  const damping = 14;
  let coastAfter = Infinity;

  function stop() {
    cancelAnimationFrame(frame);
    target = null;
    velocity = 0;
    coastAfter = Infinity;
    frame = 0;
  }

  function advance(now) {
    const dt = Math.max(0, now - previousTime) / 1000;
    previousTime = now;
    if (now >= coastAfter) {
      // Carry a little of the release velocity into the final glide.
      const carry = Math.max(-28, Math.min(28, velocity * .042));
      const root = document.scrollingElement;
      target = Math.max(0, Math.min(root.scrollHeight - root.clientHeight, target + carry));
      coastAfter = Infinity;
    }
    // A critically damped spring keeps its velocity when the next notch arrives.
    const offset = position - target;
    const slope = velocity + damping * offset;
    const decay = Math.exp(-damping * dt);
    position = target + (offset + slope * dt) * decay;
    velocity = (velocity - damping * slope * dt) * decay;
    if (Math.abs(position - target) < .35 && Math.abs(velocity) < 5) {
      scrollTo({top: target, behavior: 'instant'});
      stop();
      return;
    }
    scrollTo({top: position, behavior: 'instant'});
    frame = requestAnimationFrame(advance);
  }

  window.addEventListener('wheel', event => {
    if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.shiftKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY ||
        document.documentElement.classList.contains('intro-pending')) return;
    const root = document.scrollingElement;
    for (let node = event.target; node instanceof Element && node !== root; node = node.parentElement) {
      if (node.scrollHeight > node.clientHeight && /^(auto|scroll)$/.test(getComputedStyle(node).overflowY)) return;
    }
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    const delta = event.deltaY * unit * ratio;
    if (frame && (target - position) * delta < 0) stop();
    const base = target ?? scrollY;
    event.preventDefault();
    coastAfter = performance.now() + 95;
    target = Math.max(0, Math.min(root.scrollHeight - root.clientHeight, base + delta));
    if (reduced.matches) {
      scrollTo({top: target, behavior: 'instant'});
      stop();
    } else if (!frame) {
      position = scrollY;
      previousTime = performance.now();
      frame = requestAnimationFrame(advance);
    }
  }, {passive: false});

  for (const type of ['pointerdown', 'keydown', 'touchstart', 'pagehide', 'blur']) {
    window.addEventListener(type, stop, {passive: true});
  }
})();
