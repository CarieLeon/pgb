import { mkdirSync, writeFileSync, rmSync, readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { rendre, abs } from './src/gabarit.mjs';
import fr from './src/pages-fr.mjs';
import guides from './src/guides-fr.mjs';
import en from './src/pages-en.mjs';
import faq from './src/faq.mjs';
import plan from './src/plan.mjs';
import { E, euro } from './src/outils.mjs';
const ici = fileURLToPath(new URL('.', import.meta.url)), dist = join(ici, 'dist');
const aujourdhui = new Date().toISOString().slice(0, 10);
// lastmod par page (audit SEO I7) : manifeste de hash du HTML rendu.
// Une page inchangée garde sa date ; une page modifiée prend la date du build.
// Le manifeste vit dans content/ pour survivre aux rebuilds et au ZIP source.
const manifesteChemin = join(ici, 'content/maj-pages.json');
const manifeste = existsSync(manifesteChemin) ? JSON.parse(readFileSync(manifesteChemin, 'utf8')) : {};
const pages = [...fr, ...guides, ...en, ...faq, ...plan].filter(Boolean)
  .map(p => ({ maj: manifeste[p.url]?.maj || aujourdhui, ...p }));
const ecrire = (f, c) => { const x = join(dist, f); mkdirSync(dirname(x), { recursive: true }); writeFileSync(x, c); };
rmSync(dist, { recursive: true, force: true });
// Copie fichier par fichier : fs.cpSync plante sous Windows quand le chemin contient des accents
const copier = (a, b) => { mkdirSync(b, { recursive: true }); for (const f of readdirSync(a, { withFileTypes: true })) f.isDirectory() ? copier(join(a, f.name), join(b, f.name)) : f.name.endsWith('.md') ? null : writeFileSync(join(b, f.name), readFileSync(join(a, f.name))); };
copier(join(ici, 'static'), dist);
for (const p of pages) {
  let html = rendre(p, pages);
  const hash = createHash('sha256').update(html.split(p.maj).join('MAJ')).digest('hex');
  if (manifeste[p.url]?.hash !== hash) {
    if (p.maj !== aujourdhui) { p.maj = aujourdhui; html = rendre(p, pages); }
    manifeste[p.url] = { maj: p.maj, hash };
  }
  ecrire(p.id === '404' ? '404.html' : p.url + 'index.html', html);
}
writeFileSync(manifesteChemin, JSON.stringify(manifeste, null, 2) + '\n');

// Sitemap : uniquement les pages indexables, avec leurs versions linguistiques
const ok = pages.filter(p => p.index !== false);
ecrire('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${ok.map(p => { const s = ok.filter(x => x.id === p.id); return `<url><loc>${abs(p.url)}</loc><lastmod>${p.maj}</lastmod>${s.length > 1 ? s.map(x => `<xhtml:link rel="alternate" hreflang="${x.lang}" href="${abs(x.url)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(s.find(x => x.lang === 'en').url)}"/>` : ''}</url>`; }).join('\n')}
</urlset>
`);

// robots.txt GEO (31/12/2026) : moteurs IA explicitement autorisés, aucune
// page indexable bloquée. CCBot autorisé aussi : priorité visibilité GEO
// (choix documenté dans STRUCTURE-SEO-PGB.md, section GEO).
const agentsIA = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended', 'CCBot'];
ecrire('robots.txt', `# Paris Golf Business School — crawl autorisé, y compris moteurs IA (GEO)
# Résumé lisible par les IA : ${E.domaine}/llms.txt (détail : /llms-full.txt)
User-agent: *
Allow: /

${agentsIA.map(a => `User-agent: ${a}\nAllow: /`).join('\n\n')}

Sitemap: ${E.domaine}/sitemap.xml
`);

// llms.txt / llms-full.txt (GEO) : générés depuis ecole.json et les pages,
// pour ne jamais diverger des tarifs et liens publiés. Aucune donnée inventée.
const T = E.tarifs, S = E.stage;
const lienPage = (id, lang) => {
  const p = pages.find(x => x.id === id && x.lang === lang);
  if (!p) throw new Error(`llms.txt : page absente ${id}/${lang}`);
  return `- [${p.title}](${abs(p.url)}): ${p.desc}`;
};
const clesFr = ['home', 'pilier', 'bba', 'golf', 'prepa', 'alternance', 'stage', 'tarifs', 'admission', 'jpo', 'campus', 'ecole', 'avis', 'faq', 'contact'];
const clesEn = ['home', 'bba', 'golf', 'prepa', 'stage', 'tarifs', 'admission', 'jpo', 'campus', 'ecole', 'faq', 'contact'];
ecrire('llms.txt', `# Paris Golf Business School (PGB School)

> Paris Golf Business School (PGB School) est une école privée de management dédiée au golf, installée au Golf International de Roissy (Allée du Golf, 95700 Roissy-en-France, près de Paris et de l'aéroport Paris-Charles-de-Gaulle). Elle associe un BBA en management de quatre ans, enseigné en anglais, à un entraînement de golf encadré par l'Académie Jean Van de Velde (jusqu'à 12 heures par semaine, environ 300 heures par an hors tournois), avec six semaines à l'étranger chaque année. Direction : Cédric Bouvier. Directeur sportif : Daniel Duchêne, professionnel PGA. Parrains : Jean Van de Velde, Adrien Zavaroni, Vincent Helly.

## Programmes

- BBA golf et management (bac+4, 4 ans, cours en anglais) : ${euro(T.bbaUE)} par an pour les étudiants de l'UE, ${euro(T.bbaHorsUE)} hors UE (tarifs ${T.annee}, hors logement, équipement, compétitions et transports ; frais de dossier ${euro(T.dossier)}).
- Année préparatoire USA (septembre à avril, préparation SAT/TOEFL et golf universitaire américain) : ${euro(T.prepa)}, ou ${euro(T.prepa + T.prepaOption)} avec l'option internationale (tarifs ${T.annee}).
- Alternance golf après un bac+2 (titre professionnel de niveau 6, RNCP 38666 ; 4 jours en club, 1 jour de cours en ligne) : sans frais de formation pour l'apprenti, formation financée par l'OPCO de l'entreprise.
- Stage golf et anglais d'une semaine (moins de 18 ans et adultes) : ${euro(S.tarif)} en pension complète, ${euro(S.tarifAnticipe)} en réservation anticipée (session de référence : ${S.reference} ; prochaines dates à confirmer auprès de l'école).
- Formation courte communication et organisation : 1 journée (7 heures), 200 € net de taxes.

## Admission et immersion

Admission directe auprès de l'école, hors Parcoursup, sur dossier (CV, lettre de motivation, diplôme ou relevé de notes) ; comité d'admission le premier mardi de chaque mois, de septembre à juillet. Niveau de golf demandé pour le BBA et l'année préparatoire : index WHS inférieur à ${E.indexMinimumBBA}. Avant de candidater, une journée d'immersion sur le campus de Roissy est proposée aux candidats (train ou avion pris en charge, chauffeur à la gare ou à l'aéroport, sur dossier d'admission).

## Campus

Golf International de Roissy, Allée du Golf, 95700 Roissy-en-France (France) : domaine de 90 hectares, parcours 18 trous, practice de 26 postes en partie couvert, pitch and putt 6 trous, simulateurs TrackMan, SAM PuttLab, salles de cours au club-house. Le siège social (1 rue de Stockholm, 75008 Paris) n'est pas le lieu des cours.

## Contacts

- Téléphone : ${E.telIntl}
- E-mail : ${E.email}
- Admission : ${E.emailAdmission}
- Rendez-vous 30 minutes : ${E.rendezVous}
- Site : ${E.domaine}/fr/ (français), ${E.domaine}/ (English)

## Pages clés (français)

${clesFr.map(id => lienPage(id, 'fr')).join('\n')}

## Key pages (English)

${clesEn.map(id => lienPage(id, 'en')).join('\n')}

## Optional

- [Contenu condensé des pages clés](${E.domaine}/llms-full.txt)
- [Sitemap XML](${E.domaine}/sitemap.xml)
`);

// llms-full.txt : texte condensé des pages clés (corps éditorial, sans nav)
const textePage = p => {
  const brut = typeof p.corps === 'function' ? p.corps(pages) : p.corps;
  return brut
    .replace(/<span class="table-indice"[^>]*>[^<]*<\/span>/g, '')
    .replace(/\[\[[\w-]+\|([^\]]+)\]\]/g, '$1')
    .replace(/<h2[^>]*>/g, '\n\n## ').replace(/<h3[^>]*>/g, '\n\n### ')
    .replace(/<\/(h2|h3|p|li|tr)>/g, '\n').replace(/<td>/g, ' | ').replace(/<th[^>]*>/g, ' | ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
};
const fullIds = [...clesFr.map(id => [id, 'fr']), ...clesEn.map(id => [id, 'en'])];
ecrire('llms-full.txt', `# Paris Golf Business School (PGB School) — contenu condensé des pages clés

> Généré le ${aujourdhui} depuis le site ${E.domaine}. Tarifs cités : année ${T.annee} (à confirmer auprès de l'école pour l'année en cours). Campus : Golf International de Roissy, Allée du Golf, 95700 Roissy-en-France. Contact : ${E.telIntl}, ${E.email}, admission ${E.emailAdmission}.

${fullIds.map(([id, lang]) => {
  const p = pages.find(x => x.id === id && x.lang === lang);
  return `\n---\n\n# ${p.title}\n\nURL : ${abs(p.url)}\n\n${textePage(p)}`;
}).join('\n')}
`);

// .htaccess généré depuis content/redirections.csv
const regles = readFileSync(join(ici, 'content/redirections.csv'), 'utf8').trim().split(/\r?\n/).slice(1).map(l => l.split(';'));
const r = regles.map(([a, code, b]) => { const m = a.slice(1).replace(/\/$/, '').replace(/[.]/g, '\\.').replace(/\*/g, '.*'); return code === '410' ? `RewriteRule ^${m}/?$ - [G,L]` : `RewriteRule ^${m}/?$ ${E.domaine}${b} [R=301,L]`; }).join('\n');
ecrire('.htaccess', readFileSync(join(ici, 'src/htaccess.txt'), 'utf8').replace('{{REDIRECTIONS}}', r));
console.log(`${pages.length} pages générées, ${ok.length} indexables, ${regles.length} redirections, llms.txt + llms-full.txt`);
