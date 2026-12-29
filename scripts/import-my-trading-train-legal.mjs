import { readFile, writeFile } from 'node:fs/promises';

const release = 'C:/Unity Projects/Project3d/Docs/Release';
const localizationFile = 'C:/Unity Projects/Project3d/Assets/Data/Localization/KGText-seed.json';

const escape = value => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

function inline(value) {
  return escape(value)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function render(markdown) {
  const lines = markdown.replaceAll('\r\n', '\n').split('\n');
  const output = [];
  let paragraph = [];
  let list = null;
  let table = false;
  const flushParagraph = () => {
    if (paragraph.length) output.push(`<p>${inline(paragraph.join(' '))}</p>`);
    paragraph = [];
  };
  const closeList = () => { if (list) output.push(`</${list}>`); list = null; };
  const closeTable = () => { if (table) output.push('</tbody></table>'); table = false; };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { flushParagraph(); closeList(); closeTable(); continue; }
    if (/^\|.*\|$/.test(line)) {
      flushParagraph(); closeList();
      const cells = line.slice(1, -1).split('|').map(cell => cell.trim());
      if (!table) {
        table = true;
        output.push('<table><thead><tr>' + cells.map(cell => `<th scope="col">${inline(cell)}</th>`).join('') + '</tr></thead><tbody>');
      } else if (!cells.every(cell => /^:?-{2,}:?$/.test(cell))) {
        output.push('<tr>' + cells.map(cell => `<td>${inline(cell)}</td>`).join('') + '</tr>');
      }
      continue;
    }
    closeTable();
    const heading = /^(#{1,3})\s+(.+)$/.exec(line);
    if (heading) {
      flushParagraph(); closeList();
      const level = heading[1].length;
      output.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      continue;
    }
    const item = /^(?:-\s+|•\s+)(.+)$/.exec(line);
    if (item) {
      flushParagraph();
      if (!list) { list = 'ul'; output.push('<ul>'); }
      output.push(`<li>${inline(item[1])}</li>`);
      continue;
    }
    closeList();
    paragraph.push(line);
  }
  flushParagraph(); closeList(); closeTable();
  return output.join('\n');
}

function normalizeText(value, kind = null) {
  let text = value.replace(/^## /, '# ');
  if (kind === 'terms') {
    text = text
      .replaceAll('Google Play Terms of Service', '[Google Play Terms of Service](https://play.google.com/intl/ALL_en/about/play-terms/)')
      .replaceAll('our support team', '[our support team](mailto:brainblooms.support@gmail.com)')
      .replaceAll('See the deletion instructions', '[See the deletion instructions](https://www.brainblooms.de/delete-data/)')
      .replaceAll('the privacy policy', '[the privacy policy](https://brainblooms.de/my-trading-train/datenschutz/?lang=en)')
      .replaceAll('Legal notice · Support', '[Legal notice](https://brainblooms.de/impressum/?lang=en) · [Support](mailto:brainblooms.support@gmail.com)');
  }
  return render(text);
}

function addEnglishLinks(html, kind) {
  const replacements = kind === 'privacy' ? [
    ['How Google uses data in partner apps', 'https://policies.google.com/technologies/partner-sites?hl=en'],
    ['Manage your Play Games profile data', 'https://support.google.com/googleplay/answer/9130646?hl=en'],
    ['Google’s retention policy', 'https://policies.google.com/technologies/retention?hl=en'],
    ['Firebase', 'https://firebase.google.com/support/privacy'],
    ['Unity IAP', 'https://docs.unity.com/en-us/iap/privacy-and-consent/overview'],
    ['website privacy policy', 'https://brainblooms.de/datenschutz-website/?lang=en'],
    ['Bremen data protection authority', 'https://www.datenschutz.bremen.de/']
  ] : [];
  for (const [label, href] of replacements) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    html = html.replace(new RegExp(`(?<![">])${escaped}(?![^<]*>)`), `<a href="${href}">${label}</a>`);
  }
  return html;
}

function page({ title, de, en, kind }) {
  const english = addEnglishLinks(normalizeText(en, kind), kind);
  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${title}</title>
  <link rel="stylesheet" href="../../site-assets/legal.css">
  <script src="../../site-assets/language-preference.js"></script>
  <script src="../../site-assets/legal-language.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#inhalt">Zum Inhalt</a>
  <header class="legal-header wrap">
    <div class="wordmark"><img src="../../site-assets/images/brainblooms-wordmark-combined-v1.png" width="720" height="159" alt="BrainBlooms"></div>
  </header>
  <main class="legal-main wrap" id="inhalt" tabindex="-1">
    <a class="back" href="../../">&larr; <span data-lang="de">Zur Übersicht</span><span data-lang="en" hidden>Back to overview</span></a>
    <article class="legal legal-copy app-privacy">
      <nav class="language-switch" aria-label="Sprache" hidden>
        <button type="button" data-set-lang="de" aria-pressed="true">DE</button>
        <button type="button" data-set-lang="en" aria-pressed="false">EN</button>
      </nav>
      <p class="eyebrow">BrainBlooms · My Trading Train</p>
      <div data-lang="de" lang="de">${normalizeText(de)}</div>
      <div data-lang="en" lang="en" hidden>${english}</div>
    </article>
  </main>
</body>
</html>
`;
}

const [privacyDe, termsDe, localization] = await Promise.all([
  readFile(`${release}/Datenschutz.md`, 'utf8'),
  readFile(`${release}/Nutzungsbedingungen.md`, 'utf8'),
  readFile(localizationFile, 'utf8').then(JSON.parse)
]);
const entries = Object.fromEntries(localization.entries.filter(entry => ['legal.privacy', 'legal.terms'].includes(entry.key)).map(entry => [entry.key, entry.en]));

await writeFile('my-trading-train/datenschutz/index.html', page({
  title: 'Datenschutzerklärung – My Trading Train', de: privacyDe, en: entries['legal.privacy'], kind: 'privacy'
}), 'utf8');
await writeFile('my-trading-train/terms/index.html', page({
  title: 'Terms of service – My Trading Train', de: termsDe, en: entries['legal.terms'], kind: 'terms'
}), 'utf8');
