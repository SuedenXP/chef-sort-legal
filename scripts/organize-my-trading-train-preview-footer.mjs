import { readFile, writeFile } from 'node:fs/promises';

const file = '.local-preview/public/index.html';
const html = await readFile(file, 'utf8');
const nav = `<nav class="legal-nav" aria-label="Rechtliche Informationen" data-label-de="Rechtliche Informationen" data-label-en="Legal information">
<div class="legal-group"><h3><span data-lang="de">Website</span><span data-lang="en" lang="en" hidden>Website</span></h3>
<a href="impressum/?lang=de" data-href-de="impressum/?lang=de" data-href-en="impressum/?lang=en"><span data-lang="de">Impressum</span><span data-lang="en" lang="en" hidden>Imprint</span></a>
<a href="datenschutz-website/?lang=de" data-href-de="datenschutz-website/?lang=de" data-href-en="datenschutz-website/?lang=en"><span data-lang="de">Datenschutzerklärung Website</span><span data-lang="en" lang="en" hidden>Website privacy</span></a></div>
<div class="legal-group"><h3><span data-lang="de">Chef Sort: Restaurant Rush</span><span data-lang="en" lang="en" hidden>Chef Sort: Restaurant Rush</span></h3>
<a href="datenschutz/?lang=de" data-href-de="datenschutz/?lang=de" data-href-en="datenschutz/?lang=en"><span data-lang="de">Datenschutzerklärung</span><span data-lang="en" lang="en" hidden>Privacy policy</span></a>
<a href="terms/?lang=de" data-href-de="terms/?lang=de" data-href-en="terms/?lang=en"><span data-lang="de">Nutzungsbedingungen</span><span data-lang="en" lang="en" hidden>Terms of service</span></a></div>
<div class="legal-group"><h3><span data-lang="de">My Trading Train</span><span data-lang="en" lang="en" hidden>My Trading Train</span></h3>
<a href="my-trading-train/datenschutz/?lang=de" data-href-de="my-trading-train/datenschutz/?lang=de" data-href-en="my-trading-train/datenschutz/?lang=en"><span data-lang="de">Datenschutzerklärung</span><span data-lang="en" lang="en" hidden>Privacy policy</span></a>
<a href="my-trading-train/terms/?lang=de" data-href-de="my-trading-train/terms/?lang=de" data-href-en="my-trading-train/terms/?lang=en"><span data-lang="de">Nutzungsbedingungen</span><span data-lang="en" lang="en" hidden>Terms of service</span></a></div>
<a class="legal-shared-delete" href="daten-loeschen/?lang=de" data-href-de="daten-loeschen/?lang=de" data-href-en="delete-data/?lang=en"><span data-lang="de">Konto und Daten löschen</span><span data-lang="en" lang="en" hidden>Delete account and data</span></a>
</nav>`;
const updated = html.replace(/<nav class="legal-nav"[\s\S]*?<\/nav>/, nav);
if (updated === html) throw new Error('Footer navigation not found');
await writeFile(file, updated, 'utf8');
