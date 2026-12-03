(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ribbon = document.querySelector('.type-ribbon');
  const lettering = ribbon.querySelector('textPath');
  const axis = ribbon.querySelector('#fold-axis');
  function shapeFold() {
    const {width, height} = ribbon.getBoundingClientRect();
    const joint = width * .62;
    const soften = Math.min(24, width * .027);
    const peak = height * .32;
    const leftSlope = -height * .38 / joint;
    const rightSlope = height * .34 / (width - joint);
    const leftY = x => peak + (x - joint) * leftSlope;
    const rightY = x => peak + (x - joint) * rightSlope;
    const end = width + 1600;
    axis.setAttribute('d', [
      'M', -1000, leftY(-1000),
      'L', joint - soften, leftY(joint - soften),
      'Q', joint, peak, joint + soften, rightY(joint + soften),
      'L', end, rightY(end)
    ].join(' '));
  }
  new ResizeObserver(() => { shapeFold(); schedule(); }).observe(ribbon);
  const story = document.querySelector('.story');
  const stage = story.querySelector('.story-stage');
  const source = stage.querySelector('.story-source');
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  source.after(visual);
  source.classList.add('sr-only');
  story.classList.add('sequenced');

  let introLength = 0;
  let glyphs = [];
  let previousHead = -1;
  function colorTrail(head) {
    if (head === previousHead) return;
    for (let offset = 0; offset < 4; offset++) {
      glyphs[previousHead - offset]?.removeAttribute('data-trail');
    }
    for (let offset = 0; offset < 4; offset++) {
      glyphs[head - offset]?.setAttribute('data-trail', offset);
    }
    previousHead = head;
  }
  function buildWords() {
    visual.replaceChildren();
    introLength = 0;
    glyphs = [];
    previousHead = -1;
    for (const word of source.textContent.trim().split(/\s+/)) {
      const span = document.createElement('span');
      span.className = 'story-word';
      for (const character of word) {
        const glyph = document.createElement('span');
        glyph.textContent = character;
        glyph.style.setProperty('--tilt', (Math.random() * 10 - 5).toFixed(2) + 'deg');
        span.append(glyph);
        glyphs.push(glyph);
      }
      visual.append(span, ' ');
      if (!introLength && word.endsWith('.')) introLength = visual.childElementCount;
    }
    updateStory();
  }

  function updateStory() {
    if (reduced.matches) return;
    const box = story.getBoundingClientRect();
    const screen = stage.offsetHeight;
    const start = screen * .34;
    const pause = parseFloat(getComputedStyle(story).getPropertyValue('--intro-pause'));
    // The final glyph appears as the sticky stage reaches the end of its section.
    const lastGlyphStart = visual.childElementCount - 1 / visual.lastElementChild.childElementCount;
    const step = (box.height - screen + start - pause) / lastGlyphStart;
    const distance = start - box.top;
    const afterIntro = distance - introLength * step;
    const cursor = afterIntro <= 0 ? distance / step
      : introLength + Math.max(0, afterIntro - pause) / step;
    let revealed = 0;
    Array.from(visual.children).forEach((word, index) => {
      const t = Math.max(0, Math.min(1, cursor - index));
      const count = word.childElementCount;
      revealed += Math.ceil(t * count);
      const active = t > 0 && t < 1;
      if (active || word.classList.contains('is-revealing')) {
        Array.from(word.children).forEach((glyph, i) => {
          const stagger = .18 * i / Math.max(1, word.childElementCount - 1);
          const phase = Math.max(0, Math.min(1, (t - stagger) / .82));
          const pulse = active ? Math.sin(Math.PI * phase) : 0;
          glyph.style.setProperty('--visible', t * count > i ? 1 : 0);
          glyph.style.setProperty('--pulse', pulse.toFixed(3));
        });
      }
      word.classList.toggle('is-revealing', active);
      word.style.setProperty('--reveal', t > 0 ? 1 : 0);
      if (!active && word.dataset.complete !== String(t === 1)) {
        for (const glyph of word.children) glyph.style.removeProperty('--visible');
        word.dataset.complete = String(t === 1);
      }
    });
    const tailExit = Math.max(0, cursor - visual.childElementCount);
    colorTrail(revealed - 1 + Math.min(4, Math.floor(tailExit * 4)));
  }
  new MutationObserver(buildWords).observe(source, {subtree:true, childList:true, characterData:true});
  buildWords();
  let frame = 0;
  function paint() {
    frame = 0;
    updateStory();
    const band = ribbon.getBoundingClientRect();
    if (band.top < innerHeight && band.bottom > 0) {
      const travel = (innerHeight - band.top) / (innerHeight + band.height);
      const shift = reduced.matches ? 0 : travel * Math.min(innerWidth * .6, 780);
      lettering.setAttribute('startOffset', String(1000 - shift));
    }

  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  shapeFold();
  paint();
})();
