{
  const button = document.querySelector('.menue');
  const nav = document.querySelector('#ziele');
  const open = () => button.getAttribute('aria-expanded') === 'true';
  const setOpen = value => button.setAttribute('aria-expanded', String(value));
  button.addEventListener('click', () => setOpen(!open()));
  document.addEventListener('click', event => {
    if (!button.contains(event.target)) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && event.target !== button) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open()) {
      setOpen(false);
      button.focus();
    }
  });
  matchMedia('(max-width: 1000px)').addEventListener('change', () => setOpen(false));
}

{
  const row = document.querySelector('.fotoreihe');
  const [prev,next] = document.querySelectorAll('.album button');
  const dialog = document.querySelector('#spiel-gross');
  function update() {
    prev.disabled = row.scrollLeft < 2;
    next.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
  }
  function move(direction) {
    const step = row.children[1].offsetLeft - row.children[0].offsetLeft;
    const count = Math.max(1, Math.round(row.clientWidth / step));
    row.scrollBy({left: direction * count * step,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  row.addEventListener('scroll', update, {passive:true});
  new ResizeObserver(update).observe(row);
  update();
  row.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    const image = dialog.querySelector('img');
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    dialog.querySelector('h2').textContent = image.alt;
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
  });
}
