// Buchdeckel mit Pfeilen umblättern, auf der Karte und in der Großansicht.
(() => {
  const dialog = document.getElementById('buch-gross'), gross = dialog.querySelector('img');
  const en = () => document.documentElement.lang === 'en';
  const pfad = (b, s) => `/site-assets/books/${b.dataset.buch}-${s}.jpg`;
  const stand = b => `${b.dataset.titel}, ${b.dataset.offen === 'back' ? (en() ? 'back cover' : 'Rückseite') : (en() ? 'front cover' : 'Vorderseite')}`;
  let aktiv = null;
  // Nur der Pfeil zur jeweils anderen Seite ist sichtbar; der Tastaturfokus wandert mit.
  const pfeile = (wurzel, seite) => {
    const [vorn, hinten] = ['front', 'back'].map(s => wurzel.querySelector(`[data-seite="${s}"]`));
    const fokus = document.activeElement;
    vorn.hidden = seite === 'front'; hinten.hidden = seite === 'back';
    if ((fokus === vorn && vorn.hidden) || (fokus === hinten && hinten.hidden)) (vorn.hidden ? hinten : vorn).focus({ preventScroll: true });
  };
  const zeige = (buch, seite, melden = true) => {
    buch.dataset.offen = seite;
    buch.classList.toggle('umgedreht', seite === 'back');
    buch.querySelector('.band-bild').href = pfad(buch, seite);
    pfeile(buch, seite);
    if (buch === aktiv) { gross.src = pfad(buch, seite); gross.alt = stand(buch); pfeile(dialog, seite); }
    if (melden) (aktiv ? dialog : buch).querySelector('[data-stand]').textContent = stand(buch);
  };
  const bedienen = (wurzel, welches) => {
    wurzel.querySelectorAll('[data-seite]').forEach(k => k.addEventListener('click', () => zeige(welches(), k.dataset.seite)));
    wurzel.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault(); zeige(welches(), e.key === 'ArrowLeft' ? 'front' : 'back');
    });
  };
  document.querySelectorAll('[data-buch]').forEach(buch => {
    zeige(buch, 'front', false);
    bedienen(buch.querySelector('.band-buehne'), () => buch);
    buch.querySelector('.band-bild').addEventListener('click', e => {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !dialog.showModal) return;
      e.preventDefault();
      aktiv = buch;
      dialog.querySelector('h2').textContent = buch.dataset.titel;
      zeige(buch, buch.dataset.offen, false);
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
  });
  bedienen(dialog, () => aktiv);
  dialog.querySelector('[data-zu]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { document.documentElement.style.overflow = ''; aktiv = null; });
})();
// Kreise zum Seitenanfang und Seitenende; am jeweiligen Ziel ausgeblendet.
(() => {
  const nav = document.querySelector('.spruenge'), hoch = nav.querySelector('.nach-oben'), runter = nav.querySelector('.nach-unten');
  const kopf = document.getElementById('anfang'), ende = document.getElementById('seitenende');
  let geplant = false;
  const pruefe = () => {
    geplant = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const oben = scrollY <= kopf.offsetTop + 1, unten = max - scrollY <= 1;
    if (oben && document.activeElement === hoch) document.querySelector('.nav a').focus({ preventScroll: true });
    if (unten && document.activeElement === runter) ende.focus({ preventScroll: true });
    hoch.hidden = oben; runter.hidden = unten;
  };
  const plane = () => { if (!geplant) { geplant = true; requestAnimationFrame(pruefe); } };
  nav.hidden = false; pruefe();
  addEventListener('scroll', plane, { passive: true }); addEventListener('resize', plane);
  new ResizeObserver(plane).observe(document.body);
})();
