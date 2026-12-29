// Sprachumschaltung für die Entwürfe; nutzt dieselbe gespeicherte Auswahl wie die Website.
(() => {
  const setze = lang => {
    document.documentElement.lang = lang;
    const s = lang === 'en' ? 'En' : 'De';
    document.querySelectorAll('[data-src-de]').forEach(e => { e.src = e.dataset['src' + s]; });
    document.querySelectorAll('[data-alt-de]').forEach(e => { e.alt = e.dataset['alt' + s]; });
    document.querySelectorAll('[data-label-de]').forEach(e => e.setAttribute('aria-label', e.dataset['label' + s]));
    document.querySelectorAll('[data-href-de]').forEach(e => { e.href = e.dataset['href' + s]; });
    document.querySelectorAll('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
  };
  document.querySelectorAll('[data-set-lang]').forEach(b => b.addEventListener('click', () => {
    setze(b.dataset.setLang);
    try { localStorage.setItem('chef-sort-language', b.dataset.setLang); } catch { /* Umschalten klappt auch ohne Speicher. */ }
  }));
  setze(document.documentElement.lang === 'en' ? 'en' : 'de');
})();
