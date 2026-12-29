const dialog = document.querySelector('dialog');
document.querySelector('.shots').addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || !dialog.showModal || event.button || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
  event.preventDefault();
  const picture = dialog.querySelector('img');
  picture.src = link.href;
  picture.alt = link.querySelector('img').alt;
  dialog.querySelector('strong').innerText = link.querySelector('strong').innerText.replace('⤢','').trim();
  dialog.showModal();
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
const description = document.querySelector('meta[name=description]');
const german = [document.title, description.content];
function updateMetadata() {
  const en = document.documentElement.lang === 'en';
  document.title = en ? 'My Trading Train – Android railway game | BrainBlooms' : german[0];
  description.content = en ? 'Discover My Trading Train by BrainBlooms for Android. Gather resources, complete trade orders and learn how Google Play Games and cloud saves work.' : german[1];
  document.querySelector('[property="og:title"]').content = document.title;
  document.querySelector('[property="og:description"]').content = description.content;
  document.querySelector('[property="og:image:alt"]').content = 'My Trading Train – ' + document.querySelector('.feature').alt;
}
updateMetadata();
new MutationObserver(updateMetadata).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
