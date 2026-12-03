(() => {
  const address = document.querySelector('.email');
  const status = document.querySelector('.copy-status');
  const english = document.documentElement.lang === 'en';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const field = document.createElement('div');
  field.className = 'copy-field';
  field.setAttribute('aria-hidden', 'true');
  document.body.prepend(field);

  const { Engine, Composite, Bodies, Body, Sleeping } = Matter;
  const engine = Engine.create({ enableSleeping:true });
  const words = new Map();
  let walls = [], frame = 0, lastTime = 0, elapsed = 0;
  const step = 1000 / 60;

  function resize() {
    const w = field.clientWidth, h = field.clientHeight;
    Composite.remove(engine.world, walls);
    const fixed = { isStatic:true };
    walls = [
      Bodies.rectangle(w/2, h+50, w+200, 100, fixed),
      Bodies.rectangle(-50, h/2, 100, h+200, fixed),
      Bodies.rectangle(w+50, h/2, 100, h+200, fixed)
    ];
    Composite.add(engine.world, walls);
    for (const body of words.keys()) {
      const {min,max} = body.bounds;
      Body.translate(body, {
        x:Math.max(0,-min.x) - Math.max(0,max.x-w),
        y:-Math.max(0,max.y-h)
      });
      Sleeping.set(body,false);
    }
    if (words.size) start();
  }

  function tick(time) {
    elapsed += Math.min(time-lastTime, 50);
    lastTime = time;
    while (elapsed >= step) {
      Engine.update(engine, step);
      elapsed -= step;
    }
    let active = false;
    for (const [body, word] of words) {
      const {x,y} = body.position;
      word.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${body.angle}rad)`;
      if (!body.isSleeping) active = true;
    }
    frame = active ? requestAnimationFrame(tick) : 0;
  }
  function start() {
    if (frame) return;
    lastTime = performance.now();
    elapsed = 0;
    frame = requestAnimationFrame(tick);
  }
  function drop(text) {
    if (words.size >= 90) {
      const oldest = words.keys().next().value;
      Composite.remove(engine.world, oldest);
      words.get(oldest).remove();
      words.delete(oldest);
      for (const body of words.keys()) Sleeping.set(body,false);
    }
    const word = document.createElement('span');
    word.className = 'copy-word';
    word.textContent = text;
    field.append(word);
    const baseSize = parseFloat(getComputedStyle(word).fontSize);
    word.style.fontSize = Math.round(baseSize * (.7 + Math.random() * .8)) + 'px';
    const w = word.offsetWidth, h = word.offsetHeight;
    const x = w/2 + Math.random() * Math.max(0,field.clientWidth-w);
    const y = h + Math.random() * field.clientHeight * .34;
    const body = Bodies.rectangle(x,y,w,h,{ restitution:.38, friction:.55 });
    Body.setAngle(body,(Math.random()-.5)*.35);
    Body.setAngularVelocity(body,(Math.random()-.5)*.07);
    Body.setVelocity(body,{ x:(Math.random()-.5)*3, y:0 });
    Composite.add(engine.world,body);
    words.set(body,word);
    start();
  }
  resize();
  addEventListener('resize',resize);
  const email = address.textContent.trim();
  address.setAttribute('aria-label',(english ? 'Copy ' : 'Copier ') + email);
  address.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) address.click();
    }
  });
  let timeout;
  address.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      const text = english ? 'Copied!' : 'Copié !';
      status.textContent = text;
      status.classList.toggle('visible',reduced.matches);
      if (!reduced.matches) drop(text);
    } catch {
      status.textContent = english ? 'Could not copy the address.' : 'Impossible de copier l’adresse.';
      status.classList.add('visible');
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => { status.textContent = ''; },3000);
  });
})();
