// Contrôle SEO complet du dossier dist. Code de sortie 1 s'il reste une erreur.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ici = fileURLToPath(new URL('.', import.meta.url)), dist = join(ici, 'dist');
const E = JSON.parse(readFileSync(join(ici, 'content/ecole.json'), 'utf8')), D = E.domaine;
const err = [], av = [];
const dec = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const pages = new Map();
(function lire(d, u) { for (const f of readdirSync(d, { withFileTypes: true })) { if (f.isDirectory()) lire(join(d, f.name), u + f.name + '/'); else if (f.name === 'index.html' || f.name === '404.html') pages.set(f.name === 'index.html' ? u : '/404.html', readFileSync(join(d, f.name), 'utf8')); } })(dist, '/');
const un = (h, r) => { const m = h.match(r); return m ? dec(m[1]) : ''; };
const info = new Map(), entrants = new Map(), contexte = new Map(), ancres = new Map(), niveaux = new Map();
const PLANS = ['/fr/plan-du-site/', '/site-map/'], propre = t => dec(t.replace(/<[^>]+>/g, '')).trim();
for (const [u, h] of pages) {
  const E1 = m => err.push(`${u} : ${m}`), W = m => av.push(`${u} : ${m}`);
  const main = h.split(/<main[^>]*>/)[1].split('</main>')[0], texte = main.replace(/<nav[\s\S]*?<\/nav>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const p = { index: !/name="robots" content="noindex/.test(h), title: un(h, /<title>(.*?)<\/title>/), desc: un(h, /name="description" content="([^"]*)"/), lang: un(h, /<html lang="(\w+)"/), mots: texte.split(' ').length, texte, hl: [...h.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => [m[1], m[2].replace(D, '')]) };
  info.set(u, p);
  if (p.title.length < 30 && p.index || p.title.length > 62) E1(`title de ${p.title.length} caractères`);
  if (p.desc.length < 110 || p.desc.length > 165) E1(`meta description de ${p.desc.length} caractères`);
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) E1('il faut exactement un H1');
  let n = 0; for (const m of main.matchAll(/<h([1-6])[\s>]/g)) { if (+m[1] > n + 1) E1(`saut de titre H${n} vers H${m[1]}`); n = +m[1]; }
  if (u !== '/404.html' && un(h, /rel="canonical" href="([^"]+)"/) !== D + u) E1('canonical incorrecte');
  if (/(?:href|src|content)="http:\/\//.test(h)) E1('adresse en http://');
  // Seuils par type de page : formulaire ou contact, page d'orientation, page de contenu
  if (p.index && p.mots < (/(brochure|contact)/.test(u) ? 60 : /(\/guides\/$|jpo|plan-du-site|site-map)/.test(u) ? 120 : 200)) E1(`contenu trop court (${p.mots} mots)`);
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/alt="[^"]+"/.test(m[0]) || !/width="\d+"/.test(m[0]) || !/height="\d+"/.test(m[0])) E1('image sans alt ou sans dimensions');
  try { const g = JSON.parse(un(h, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/)); if (!g['@graph'].length) E1('JSON-LD vide'); } catch { E1('JSON-LD illisible'); }
  for (const x of ['pbg-school', 'PSB', 'JVDW', 'undefined', 'NaN', '[[', '{{', 'reconnu par l’État', 'reconnu par l’Etat', 'Lorem', 'mieux équipé', 'best-equipped', 'première business school', 'first golf business school', 'janvier 2026', 'accès illimité', 'unlimited access']) if (h.includes(x)) E1(`texte interdit : ${x}`);
  for (const m of h.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)) {
    const [c] = m[1].split('#'); if (!c || !c.startsWith('/') || c.startsWith('/assets/') || c === '/sitemap.xml') continue;
    if (!pages.has(c)) E1(`lien interne cassé : ${c}`);
    else if (c !== u) entrants.set(c, (entrants.get(c) || new Set()).add(u));
  }
  // Fil d'Ariane : visible, complet, identique au JSON-LD, chaque niveau cliquable sauf la page courante
  const g = JSON.parse(un(h, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/))['@graph'], bl = g.find(x => x['@type'] === 'BreadcrumbList'), fil = un(h, /<nav class="fil-ariane"[^>]*>([\s\S]*?)<\/nav>/);
  if (['/', '/fr/', '/404.html'].includes(u)) { if (fil || bl) E1('fil d’Ariane inattendu'); }
  else {
    const vu = [...fil.matchAll(/<li( aria-current="page")?>(?:<a href="([^"]+)">)?([^<]+)/g)].map(m => [m[3], m[2] || u, !!m[1]]), sd = (bl?.itemListElement || []).map((x, i) => (x.position === i + 1 ? '' : '?') + x.name + '|' + x.item.replace(D, ''));
    if (vu.length < 2 || vu[0][1] !== (p.lang === 'fr' ? '/fr/' : '/') || !vu.at(-1)[2] || vu.slice(0, -1).some(x => x[2])) E1('fil d’Ariane incorrect');
    if (vu.map(x => x[0] + '|' + x[1]).join() !== sd.join()) E1('fil d’Ariane différent des données structurées');
    if (vu.some(x => !pages.has(x[1]))) E1('fil d’Ariane vers une page absente');
  }
  if (!h.split('<footer>')[1].includes(`<a class="bouton" href="${p.lang === 'fr' ? PLANS[0] : PLANS[1]}">`)) E1('bouton plan du site absent du pied de page');
  // Structure : un titre par section, pas de titre vide ni répété, ancres de sommaire valides
  for (const m of main.matchAll(/<section[^>]*>\s*(<\w+)/g)) if (m[1] !== '<h2') E1('section sans H2 en tête');
  const h2 = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map(m => propre(m[1])), h3 = [...main.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map(m => propre(m[1]));
  if (p.index && h2.length < 2) E1('moins de deux H2'); if ([...h2, ...h3].some(t => !t)) E1('titre vide'); if (new Set(h2).size !== h2.length || new Set(h3).size !== h3.length) E1('titre répété dans la page');
  if ((main.match(/<section/g) || []).length !== (main.match(/<\/section>/g) || []).length) E1('section mal fermée');
  for (const m of h.matchAll(/href="#([^"]+)"/g)) if (!h.includes(` id="${m[1]}"`)) E1(`ancre absente : #${m[1]}`);
  // Maillage : liens placés dans le contenu, hors menu, pied de page, fil d'Ariane et plan du site
  if (!PLANS.includes(u)) for (const m of main.replace(/<nav[\s\S]*?<\/nav>/g, '').matchAll(/<a\b[^>]*href="(\/[^"#]*)[^"]*"[^>]*>([\s\S]*?)<\/a>/g)) {
    const a = propre(m[2]).toLowerCase(); if (!pages.has(m[1])) continue; if (m[1] === u) E1('lien d’une page vers elle-même');
    if (/^(ici|cliquez ici|en savoir plus|lire la suite|here|click here|read more|learn more)$/.test(a)) E1(`ancre vague : ${a}`);
    contexte.set(m[1], (contexte.get(m[1]) || new Set()).add(u)); p.sortants = (p.sortants || new Set()).add(m[1]);
    const k = p.lang + '|' + a; ancres.set(k, (ancres.get(k) || new Set()).add(m[1]));
  }
  // FAQ : les questions balisées sont exactement celles que le visiteur voit
  const qp = g.find(x => x['@type'] === 'FAQPage'); if (qp) { const v = [...main.matchAll(/<div class="question"><h3 id="([^"]+)">([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p>/g)]; if (v.length !== qp.mainEntity.length || v.some((m, i) => propre(m[2]) !== qp.mainEntity[i].name || propre(m[3]) !== dec(qp.mainEntity[i].acceptedAnswer.text).trim())) E1('FAQ balisée différente de la FAQ visible'); for (const m of v) { const n = propre(m[3]).split(/\s+/).length; if (n < 20 || n > 95) E1(`réponse de ${n} mots : ${m[2]}`); } }
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); if (new Set(ids).size !== ids.length) E1('id en double');
  // Assets locaux référencés : ils doivent exister dans dist ; zéro dépendance WordPress
  if (h.includes('/wp-content/')) E1('référence /wp-content/ interdite (asset non rapatrié)');
  for (const m of h.matchAll(/(?:src|href|poster|data-hero-video|data-video-src)="(\/assets\/[^"?]+)(?:\?[^"]*)?"/g)) if (!existsSync(join(dist, m[1]))) E1(`asset local absent de dist : ${m[1]}`);
  for (const m of h.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(',')) { const u = part.trim().split(' ')[0]; if (u.startsWith('/assets/') && !existsSync(join(dist, u))) E1(`srcset absent de dist : ${u}`); }
  if (!h.includes('property="og:image" content="' + D + '/assets/img/pgb-og-1200x630.jpg"') || !h.includes('og:image:width" content="1200"') || !h.includes('og:image:height" content="630"') || !/og:image:alt" content="[^"]+"/.test(h)) E1('image OG 1200x630 ou son alt absent');
}
const idx = [...info].filter(([, p]) => p.index);
for (const k of ['title', 'desc']) { const v = new Map(); for (const [u, p] of info) { if (v.has(p[k])) err.push(`${k} en double : ${u} et ${v.get(p[k])}`); v.set(p[k], u); } }
for (const [u, p] of idx) {
  if (!entrants.has(u) && u !== '/') err.push(`${u} : page orpheline`);
  if (p.hl.length) { if (!p.hl.some(([l, x]) => l === p.lang && x === u)) err.push(`${u} : hreflang sans auto-référence`); if (!p.hl.some(([l]) => l === 'x-default')) err.push(`${u} : x-default absent`);
    for (const [, x] of p.hl) if (!info.get(x)?.index || !info.get(x).hl.some(([, y]) => y === u)) err.push(`${u} : hreflang non réciproque avec ${x}`); }
}
for (const [u, p] of idx) { if (PLANS.includes(u)) continue; const n = contexte.get(u)?.size || 0; if (n < 3 && !['/', '/fr/'].includes(u)) err.push(`${u} : seulement ${n} liens reçus depuis les contenus`); if ((p.sortants?.size || 0) < 3) err.push(`${u} : seulement ${p.sortants?.size || 0} liens internes dans le contenu`); }
for (const [a, c] of ancres) if (c.size > 1) err.push(`même ancre vers plusieurs pages : « ${a.split('|')[1]} » vers ${[...c].join(' et ')}`);
// Profondeur : nombre de clics depuis l'accueil de la langue ; le plan du site cite toutes les pages indexables
for (const l of ['fr', 'en']) { const d0 = l === 'fr' ? '/fr/' : '/'; niveaux.set(d0, 0); for (const q = [d0]; q.length;) { const x = q.shift(); for (const [c, de] of entrants) if (de.has(x) && info.get(c).lang === l && !niveaux.has(c)) { niveaux.set(c, niveaux.get(x) + 1); q.push(c); } }
  const plan = pages.get(l === 'fr' ? PLANS[0] : PLANS[1]).split('<main')[1].split('</main>')[0]; for (const [u, p] of idx) if (p.lang === l && !PLANS.includes(u) && !plan.includes(`<a href="${u}">`)) err.push(`${u} : absente du plan du site`); }
for (const [u] of idx) if (!(niveaux.get(u) <= 2)) err.push(`${u} : à plus de 2 clics de l’accueil`);
// Contenu dupliqué : part de suites de 8 mots communes
const sh = t => { const w = t.toLowerCase().split(' '), s = new Set(); for (let i = 0; i + 8 <= w.length; i++) s.add(w.slice(i, i + 8).join(' ')); return s; };
// Le bloc d'appel à l'action, commun à toutes les pages, est exclu de la comparaison
const S = idx.map(([u, p]) => [u, sh(p.texte.replace(/(Passer à l’étape suivante|Take the next step)[\s\S]*$/, ''))]);
for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) { const c = [...S[i][1]].filter(x => S[j][1].has(x)).length / Math.min(S[i][1].size, S[j][1].size); if (c > .25) err.push(`contenus trop proches (${Math.round(c * 100)} %) : ${S[i][0]} et ${S[j][0]}`); }
// Sitemap = pages indexables
const sm = [...readFileSync(join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)/g)].map(m => m[1].replace(D, ''));
for (const [u] of idx) if (!sm.includes(u)) err.push(`absente du sitemap : ${u}`);
for (const u of sm) if (!info.get(u)?.index) err.push(`en trop dans le sitemap : ${u}`);
// Redirections : on rejoue les règles du .htaccess généré
const regles = [...readFileSync(join(dist, '.htaccess'), 'utf8').matchAll(/^RewriteRule (\^\S+) (\S+) \[(R=301|G),L\]$/gm)].filter(m => m[1] !== '^').map(m => [new RegExp(m[1]), m[2], m[3]]);
const suivre = u => regles.find(([r]) => r.test(u.slice(1)));
let n301 = 0, n410 = 0, n200 = 0;
for (const u of readFileSync(join(ici, 'content/anciennes-urls.txt'), 'utf8').trim().split(/\r?\n/)) {
  const r = suivre(u);
  if (!r) { if (pages.has(u)) n200++; else err.push(`ancienne adresse perdue : ${u}`); continue; }
  if (r[2] === 'G') { n410++; continue; }
  const c = r[1].replace(D, ''); n301++;
  if (!pages.has(c)) err.push(`redirection vers une page absente : ${u} vers ${c}`);
  if (suivre(c)) err.push(`chaîne de redirections : ${u} vers ${c}`);
}
for (const u of pages.keys()) if (suivre(u)) err.push(`une redirection masque la page ${u}`);
// Informations à compléter ou périmées
const an = new Date().getFullYear(), mois = new Date().getMonth();
if (+E.tarifs.annee.slice(0, 4) < (mois >= 8 ? an : an - 1)) av.push(`tarifs de l’année ${E.tarifs.annee} : à mettre à jour`);
if (!E.diplome.reconnaissanceFr) av.push('diplôme : nature de la reconnaissance à renseigner');
if (!E.indexMinimumBBA) av.push('index minimum du BBA à renseigner');
if (!E.journeesPortesOuvertes.some(j => j.debut >= new Date().toISOString().slice(0, 10))) av.push('aucune date de portes ouvertes à venir');
if (!E.stage.prochaines.some(s => s.debut >= new Date().toISOString().slice(0, 10))) av.push('aucune date de stage à venir');
if (!E.temoignages.length) av.push('aucun témoignage : la page Avis n’est pas publiée');
if (!E.reseaux.length) av.push('réseaux sociaux à renseigner');
if (!E.mentionsLegales.siren || !E.mentionsLegales.hebergeur || !E.mentionsLegales.directeurPublication) av.push('mentions légales incomplètes (obligation légale)');
console.log(`${pages.size} pages, ${idx.length} indexables. Anciennes adresses : ${n200} conservées, ${n301} en 301, ${n410} en 410.`);
if (process.argv.includes('--detail')) for (const [u, p] of info) console.log(`${p.index ? ' ' : 'x'} ${String(p.mots).padStart(5)} mots  T${p.title.length} D${p.desc.length}  ${u}  | ${contexte.get(u)?.size || 0} liens reçus dans les contenus, ${p.sortants?.size || 0} donnés, ${niveaux.get(u) ?? '-'} clic(s)`);
console.log(`\nÀ compléter (${av.length})`); av.forEach(x => console.log('  - ' + x));
console.log(`\nErreurs (${err.length})`); err.forEach(x => console.log('  ! ' + x));
process.exitCode = err.length ? 1 : 0;
