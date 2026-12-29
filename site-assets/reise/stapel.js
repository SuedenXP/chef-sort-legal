// Bilderstapel mit Pfeilen, Punkten, Pfeiltasten und Wischen; Spielbilder öffnen sich groß.
document.querySelectorAll('[data-stapel]').forEach(s => {
  const karten = [...s.querySelectorAll('.stapel-karte')], texte = [...s.querySelectorAll('[data-text]')], punkte = [...s.querySelectorAll('[data-punkt]')];
  const n = karten.length;
  let i = 0, start = null, gewischt = false;
  const zeige = ziel => {
    const imBild = karten[i].contains(document.activeElement);
    i = (ziel + n) % n;
    karten.forEach((k, j) => { k.dataset.tiefe = (j - i + n) % n; k.inert = j !== i; });
    texte.forEach((x, j) => { x.hidden = j !== i; });
    punkte.forEach((p, j) => p.setAttribute('aria-pressed', String(j === i)));
    if (imBild) karten[i].querySelector('a')?.focus({ preventScroll: true });
  };
  s.querySelectorAll('[data-schritt],.punkte').forEach(e => { e.hidden = false; });
  s.querySelectorAll('[data-schritt]').forEach(b => b.addEventListener('click', () => zeige(i + Number(b.dataset.schritt))));
  punkte.forEach((p, j) => p.addEventListener('click', () => zeige(j)));
  s.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); zeige(i + (e.key === 'ArrowLeft' ? -1 : 1));
  });
  s.addEventListener('touchstart', e => { start = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
  s.addEventListener('touchend', e => {
    if (!start) return;
    const x = e.changedTouches[0].clientX - start[0], y = e.changedTouches[0].clientY - start[1];
    start = null;
    if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) { gewischt = true; setTimeout(() => { gewischt = false; }, 400); zeige(i + (x < 0 ? 1 : -1)); }
  }, { passive: true });
  s.addEventListener('click', e => { if (gewischt) { e.preventDefault(); e.stopPropagation(); gewischt = false; } }, true);
  zeige(0);
});
(() => {
  const d = document.getElementById('spiel-gross'), bild = d.querySelector('img'), titel = d.querySelector('h2');
  document.querySelectorAll('[data-gross]').forEach(a => a.addEventListener('click', e => {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !d.showModal) return;
    e.preventDefault();
    titel.textContent = a.closest('[data-stapel]').querySelector('[data-text]:not([hidden]) h3').innerText;
    bild.src = a.href; bild.alt = titel.textContent;
    d.showModal(); document.documentElement.style.overflow = 'hidden';
  }));
  d.querySelector('[data-zu]').addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
})();
