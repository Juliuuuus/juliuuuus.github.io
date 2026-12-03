(() => {
  const button = document.querySelector('.contact-switch');
  if (!button) return;
  for (const name of ['out','in']) {
    const label = button.querySelector('.switch-' + name);
    if (!label) continue;
    const align = () => button.style.setProperty('--' + name + '-width', label.getBoundingClientRect().width + 'px');
    align();
    new ResizeObserver(align).observe(label);
  }
})();
