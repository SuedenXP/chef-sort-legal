(() => {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'site-assets/silvester-promotion.css?v=1';
  document.head.append(stylesheet);

  const playUrl = 'https://play.google.com/store/apps/details?id=com.brainblooms.restaurantgame';

  const gameLogo = document.querySelector('.game-logo');
  if (gameLogo) {
    gameLogo.src = 'site-assets/images/chef-sort-logo-v05.png';
    gameLogo.removeAttribute('srcset');
  }

  const lang = (de, en) => `<span data-lang="de">${de}</span><span data-lang="en" lang="en" hidden>${en}</span>`;
  const downloadIcon = '<svg class="icon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5"/></svg>';

  const banner = document.querySelector('[data-download-banner]');
  if (banner) {
    banner.setAttribute('aria-label', 'Silvester-Bingo zum Ausdrucken');
    banner.dataset.labelDe = 'Silvester-Bingo zum Ausdrucken';
    banner.dataset.labelEn = 'Printable New Year’s Eve bingo';
    banner.innerHTML = `<div class="download-banner-inner wrap draft-silvester-banner-inner">
      <p class="download-banner-copy"><strong><span class="silvester-spark" aria-hidden="true">✦</span>${lang('Silvester-Bingo für die ganze Familie', 'New Year’s Eve bingo for the whole family')}</strong><span>${lang('Zwei Bingo-Spiele zum Ausdrucken.', 'Two printable bingo games.')}</span></p>
      <a class="banner-download" href="#silvester-bingo">${downloadIcon}${lang('Zu den Bingo-Karten', 'View the bingo cards')}</a>
      <span class="silvester-spark silvester-spark-right" aria-hidden="true">✦</span>
    </div>`;
  }

  const pending = document.querySelector('.google-play-pending');
  if (pending) {
    const badge = pending.querySelector('.google-play-badge');
    const link = document.createElement('a');
    link.className = 'google-play-link draft-google-play-link';
    link.href = playUrl;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.setAttribute('aria-label', 'Chef Sort: Restaurant Rush bei Google Play öffnen');
    link.dataset.labelDe = 'Chef Sort: Restaurant Rush bei Google Play öffnen';
    link.dataset.labelEn = 'Open Chef Sort: Restaurant Rush on Google Play';
    if (badge) link.append(badge);
    pending.replaceWith(link);
  }

  const christmas = document.querySelector('#weihnachtsvorlagen');
  if (christmas) christmas.remove();
  const booksSection = document.querySelector('#malbuecher .wrap');
  if (!booksSection) return;
  const bingo = document.createElement('aside');
  bingo.className = 'letter-download silvester-download';
  bingo.id = 'silvester-bingo';
  bingo.tabIndex = -1;
  bingo.setAttribute('aria-labelledby', 'silvester-bingo-title');
  bingo.innerHTML = `<div class="letter-download-inner"><span class="silvester-bingo-mark" aria-hidden="true">★</span><div class="letter-copy"><p class="section-label">${lang('Zum Ausdrucken', 'Print at home')}</p><h3 id="silvester-bingo-title">${lang('Silvester-Bingo für den Jahreswechsel.', 'New Year’s Eve bingo for the whole family.')}</h3><p>${lang('Zwei verschiedene Bingo-Spiele für gemeinsame Silvestermomente. Beide PDFs sind auf Deutsch und können direkt ausgedruckt werden.', 'Two bingo games for shared New Year’s Eve moments. Both PDFs are in German and ready to print.')}</p></div><div class="letter-download-action"><div class="letter-template"><a class="pdf-download" href="site-assets/downloads/silvester-bingo.pdf" download="silvester-bingo.pdf" aria-describedby="silvester-file-bingo">${downloadIcon}${lang('Silvester-Bingo', 'New Year’s Eve bingo')}</a><p class="letter-file-info" id="silvester-file-bingo">${lang('PDF · Deutsch · 6 Karten', 'PDF · German · 6 cards')}</p></div><div class="letter-template"><a class="pdf-download" href="site-assets/downloads/silvester-familienbingo.pdf" download="silvester-familienbingo.pdf" aria-describedby="silvester-file-family">${downloadIcon}${lang('Familienbingo', 'Family bingo')}</a><p class="letter-file-info" id="silvester-file-family">${lang('PDF · Deutsch · 6 Karten', 'PDF · German · 6 cards')}</p></div></div></div>`;
  const bookSpread = booksSection.querySelector('.book-spread');
  if (bookSpread) bookSpread.before(bingo);
  else booksSection.append(bingo);

  const syncLanguage = () => {
    const current = document.documentElement.lang === 'en' ? 'en' : 'de';
    document.querySelectorAll('[data-lang]').forEach(element => { element.hidden = element.dataset.lang !== current; });
    document.querySelectorAll('[data-label-de]').forEach(element => { element.setAttribute('aria-label', element.dataset[`label${current === 'en' ? 'En' : 'De'}`]); });
    const badge = document.querySelector('.draft-google-play-link img[data-src-de]');
    if (badge) badge.src = badge.dataset[`src${current === 'en' ? 'En' : 'De'}`];
  };
  syncLanguage();
  document.querySelectorAll('[data-set-lang]').forEach(button => button.addEventListener('click', () => setTimeout(syncLanguage, 0)));
})();
