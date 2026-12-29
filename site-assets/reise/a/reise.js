// Haltestellen-Auswahl. Ohne JavaScript stehen alle Halte untereinander.
document.querySelectorAll('[data-reise]').forEach(r => {
  const halte = [...r.querySelectorAll('[data-halt]')], knoepfe = [...r.querySelectorAll('[data-ziel]')];
  const zeige = n => { halte.forEach((h, i) => { h.hidden = i !== n; }); knoepfe.forEach((k, i) => k.setAttribute('aria-pressed', String(i === n))); };
  r.classList.add('aktiv'); r.querySelector('.fahrplan').hidden = false;
  r.querySelectorAll('img').forEach(b => { b.loading = 'eager'; });
  knoepfe.forEach((k, i) => k.addEventListener('click', () => zeige(i))); zeige(0);
});
