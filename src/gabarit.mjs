import { E, esc, euro } from './outils.mjs';
import { LOGO, OG, PDF, IMAGES } from './images.mjs';
import { schema } from './schema.mjs';
import { PARENT, SUITE } from './maillage.mjs';
export const abs = u => E.domaine + u;
const NAV = {
  fr: [['pilier', 'Sport-études golf'], ['bba', 'BBA'], ['golf', 'Programme golf'], ['prepa', 'Prépa USA'], ['alternance', 'Alternance'], ['stage', 'Stages'], ['tarifs', 'Tarifs'], ['admission', 'Admission'], ['faq', 'FAQ'], ['contact', 'Contact']],
  en: [['bba', 'BBA degree'], ['golf', 'Golf programme'], ['prepa', 'USA preparatory year'], ['stage', 'Golf and English camp'], ['international', 'Golf trips'], ['tarifs', 'Fees'], ['admission', 'Admission'], ['faq', 'FAQ'], ['contact', 'Contact']]
};
const PIED = {
  fr: [['ecole', 'L’école et l’équipe'], ['campus', 'Campus de Roissy'], ['international', 'Séjours à l’étranger'], ['reseau', 'Réseau et entreprises'], ['jpo', 'Journée d’immersion'], ['dossier', 'Candidater'], ['avis', 'Avis et résultats'], ['metiers', 'Métiers du golf'], ['guides', 'Guides golf et études'], ['communication', 'Formation communication'], ['brochure', 'Brochure'], ['mentions', 'Mentions légales'], ['confidentialite', 'Confidentialité']],
  en: [['ecole', 'The school and team'], ['campus', 'Roissy campus'], ['reseau', 'Network'], ['jpo', 'Immersion day'], ['dossier', 'Apply'], ['brochure', 'Brochure'], ['mentions', 'Legal notice'], ['confidentialite', 'Privacy policy']]
};
export function rendre(p, pages) {
  const brut = typeof p.corps === 'function' ? p.corps(pages) : p.corps;
  const l = p.lang, fr = l === 'fr';
  const url = id => { const c = pages.find(x => x.id === id && x.lang === l); return c && c.url; };
  const lien = ([id, t]) => { const u = url(id); return u ? `<li><a href="${u}"${u === p.url ? ' aria-current="page"' : ''}>${t}</a></li>` : ''; };
  // Chaque H2 reçoit une ancre ; les pages longues affichent un sommaire
  const ids = new Set([...brut.matchAll(/ id="([^"]+)"/g)].map(m => m[1])), titres = [];
  const ancre = t => { const b = t.replace(/<[^>]+>/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, ''); let k = b, n = 2; while (ids.has(k)) k = `${b}-${n++}`; ids.add(k); return k; };
  const corps = brut.replace(/<h2(?: id="([^"]+)")?>([\s\S]*?)<\/h2>/g, (_, id, t) => { const k = id || ancre(t); titres.push([k, t]); return `<h2 id="${k}">${t}</h2>`; }).replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, (_, id, t) => { const u = url(id); if (!u) throw new Error(`Lien vers une page absente : ${id} (${p.url})`); return `<a href="${u}">${t}</a>`; });
  const sommaire = p.index !== false && p.id !== 'plan' && titres.length >= 7 ? `<nav class="sommaire" aria-label="${fr ? 'Sommaire' : 'On this page'}"><p>${fr ? 'Sommaire' : 'On this page'}</p><ol>${titres.map(([k, t]) => `<li><a href="#${k}">${t}</a></li>`).join('')}</ol></nav>` : '';
  // Intro éditoriale d'abord, sommaire ensuite (audit design C2)
  const mIntro = sommaire ? corps.match(/^\s*(<p>[\s\S]*?<\/p>)/) : null;
  const corpsFinal = mIntro ? mIntro[1] + '\n' + sommaire + corps.slice(mIntro[0].length) : (sommaire ? sommaire + '\n' + corps : corps);
  const suite = SUITE[l][p.id] ? `<section class="suite"><h2 id="${fr ? 'a-lire-ensuite' : 'read-next'}">${fr ? 'À lire ensuite' : 'Read next'}</h2><ul>${SUITE[l][p.id].map(([id, t]) => { if (!url(id)) throw new Error(`Maillage : page absente ${id}`); return `<li><a href="${url(id)}">${t}</a></li>`; }).join('')}</ul></section>` : '';
  const soeurs = pages.filter(x => x.id === p.id && x.index !== false);
  const hreflang = p.index !== false && soeurs.length > 1 ? soeurs.map(s => `<link rel="alternate" hreflang="${s.lang}" href="${abs(s.url)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${abs(soeurs.find(s => s.lang === 'en').url)}">\n` : '';
  const autre = pages.find(x => x.id === p.id && x.lang !== l) || pages.find(x => x.id === 'home' && x.lang !== l);
  // Fil d'Ariane : accueil, pages parentes, page courante
  const fil = p.id === '404' ? [] : [p];
  for (let x = p; fil.length && x && x.id !== 'home';) { x = pages.find(y => y.lang === l && y.id === (PARENT[l][x.id] || 'home')); if (!x || fil.includes(x)) throw new Error(`Fil d’Ariane : ${p.url}`); fil.unshift(x); }
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js');setTimeout(function(){if(!window.__pgbJS)document.documentElement.classList.remove('js')},3000)</script>
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="${p.index === false ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
${p.id === '404' ? '' : `<link rel="canonical" href="${abs(p.url)}">\n`}${hreflang}<meta property="og:type" content="${p.article ? 'article' : 'website'}">
<meta property="og:site_name" content="${E.nom}">
<meta property="og:locale" content="${fr ? 'fr_FR' : 'en_GB'}">${soeurs.length > 1 ? `\n<meta property="og:locale:alternate" content="${fr ? 'en_GB' : 'fr_FR'}">` : ''}
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${abs(p.url)}">
<meta property="og:image" content="${abs(OG.src)}">
<meta property="og:image:width" content="${OG.w}">
<meta property="og:image:height" content="${OG.h}">
<meta property="og:image:alt" content="${esc(OG[l])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.desc)}">
<meta name="twitter:image" content="${abs(OG.src)}">
<meta name="twitter:image:alt" content="${esc(OG[l])}">
<meta name="theme-color" content="#103856">
<link rel="icon" href="/assets/img/favicon-pgbs-300.png">
<link rel="apple-touch-icon" href="/assets/img/favicon-pgbs-300.png">
<link rel="preload" href="/assets/fonts/poppins-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/playfair-display.woff2" as="font" type="font/woff2" crossorigin>
${p.id === 'home' ? '<link rel="preload" as="image" href="/assets/video/hero-poster.jpg" imagesrcset="/assets/video/hero-poster-800.jpg 800w, /assets/video/hero-poster.jpg 1280w" imagesizes="100vw" fetchpriority="high">\n' : ''}<link rel="stylesheet" href="/assets/css/style.css?v=20261231e">
<script src="/assets/js/site.js?v=20261231e" defer></script>
<script src="/assets/js/whatsapp-chat.js?v=20261231e" defer></script>
<script type="application/ld+json">${JSON.stringify(schema(p, pages, fil)).replace(/</g, '\\u003c')}</script>
</head>
<body class="page-${p.id} lang-${l}" data-gtm="${E.gtm}" data-hs-portal="${E.hubspot.portalId}" data-hs-region="${E.hubspot.region}">
<a class="skip" href="#contenu">${fr ? 'Aller au contenu' : 'Skip to content'}</a>
<div class="bandeau"><p><span class="bandeau-long">${fr ? 'Admissions ouvertes pour la rentrée de septembre — comité d’admission le premier mardi de chaque mois.' : 'Admissions open for the September intake — admission committee on the first Tuesday of each month.'}</span><span class="bandeau-court">${fr ? 'Admissions ouvertes pour septembre.' : 'Admissions open for September.'}</span> <a href="${url('admission')}">${fr ? 'Voir les étapes d’admission' : 'See how to apply'}</a></p></div>
<header class="entete">
<a class="logo" href="${url('home')}"><img src="${LOGO.src}" alt="${E.nom}" width="${LOGO.w}" height="${LOGO.h}"></a>
<nav class="nav-principale" aria-label="${fr ? 'Navigation principale' : 'Main navigation'}"><ul>${NAV[l].map(lien).join('')}</ul></nav>
<div class="entete-actions">
<a class="lien-langue" href="${autre.url}" hreflang="${autre.lang}" lang="${autre.lang}">${fr ? 'English' : 'Français'}</a>
${url('brochure') ? `<a class="bouton bouton-contour" href="${url('brochure')}">${fr ? 'Brochure' : 'Brochure'}</a>` : ''}
${url('dossier') ? `<a class="bouton bouton-dore" href="${url('dossier')}">${fr ? 'Candidater' : 'Apply'}</a>` : ''}
</div>
</header>
<main id="contenu">
${fil.length > 1 ? `<nav class="fil-ariane" aria-label="${fr ? 'Fil d’Ariane' : 'Breadcrumb'}"><ol>${fil.map((x, i) => i < fil.length - 1 ? `<li><a href="${x.url}">${esc(x.court)}</a></li>` : `<li aria-current="page">${esc(x.court)}</li>`).join('')}</ol></nav>` : ''}
${p.article ? '<article>' : ''}${p.id === 'home' ? `<div class="hero-plein"><figure class="hero-video"><img src="/assets/video/hero-poster.jpg" srcset="/assets/video/hero-poster-800.jpg 800w, /assets/video/hero-poster.jpg 1280w" sizes="100vw" alt="${fr ? 'Étudiant de Paris Golf Business School en fin de swing au practice couvert de Roissy' : 'Paris Golf Business School student finishing his swing on the covered driving range in Roissy'}" width="1280" height="720" fetchpriority="high"><video muted loop playsinline preload="none" poster="/assets/video/hero-poster.jpg" data-hero-video="/assets/video/hero-etudiants.mp4?v=20261231" aria-hidden="true" tabindex="-1"></video><button type="button" class="hero-video-pause" aria-label="${fr ? 'Mettre la vidéo en pause' : 'Pause the video'}" hidden>❚❚</button></figure><div class="hero hero-sur"><p class="eyebrow">${fr ? 'Sport-études golf · Campus de Roissy' : 'Golf and business · Roissy campus'}</p><h1>${p.h1}</h1><p class="hero-accroche">${fr ? 'Un BBA en anglais, un entraînement quotidien avec l’Académie Jean Van de Velde, et six semaines à l’étranger chaque année.' : 'A BBA taught in English, daily training with the Jean Van de Velde Academy, and six weeks abroad every year.'}</p><p class="hero-cta"><a class="bouton bouton-dore" href="${url('dossier')}">${fr ? 'Déposer un dossier de candidature' : 'Submit your application'}</a> <a class="bouton bouton-contour" href="${url('brochure')}">${fr ? 'Recevoir la brochure' : 'Get the brochure'}</a></p><p class="hero-note">${fr ? 'Un étudiant en action au practice couvert du Golf International de Roissy.' : 'A student in action on the covered driving range at Golf International de Roissy.'}</p></div></div>` : `<div class="hero hero-page"><p class="eyebrow">Paris Golf Business School</p><h1>${p.h1}</h1></div>`}
${p.id === 'home' ? `<ul class="chiffres"><li><strong>Bac+4</strong><span>${fr ? 'BBA en management sur 4 ans' : 'Four-year BBA in management'}</span></li><li><strong>100 %</strong><span>${fr ? 'des cours en anglais' : 'of classes taught in English'}</span></li><li><strong>~300 h</strong><span>${fr ? 'de golf encadré par an, hors tournois' : 'of coached golf per year, tournaments excluded'}</span></li><li><strong>6 ${fr ? 'semaines' : 'weeks'}</strong><span>${fr ? 'à l’étranger chaque année' : 'abroad every year'}</span></li></ul>
<div class="marquee" role="region" aria-label="${fr ? 'Destinations des séjours à l’étranger : Royaume-Uni, Dubaï, Espagne, Italie et États-Unis' : 'Study-abroad destinations: United Kingdom, Dubai, Spain, Italy and the United States'}"><div class="marquee-piste" aria-hidden="true">${('<ul>' + (fr ? ['Royaume-Uni','Dubaï','Espagne','Italie','États-Unis','Roissy-en-France'] : ['United Kingdom','Dubai','Spain','Italy','United States','Roissy-en-France']).map(v => `<li>${v}</li>`).join('') + '</ul>').repeat(2)}</div><button type="button" class="marquee-pause" aria-pressed="false" aria-label="${fr ? 'Mettre le défilement des destinations en pause' : 'Pause the destinations ticker'}">❚❚</button></div>` : ''}
<div class="corps">
${corpsFinal}
</div>
${p.article || p.date || (p.index !== false && ['home','pilier','bba','golf','prepa','alternance','stage','tarifs','admission','avis','ecole','campus','communication'].includes(p.id)) ? `<p class="maj-date">${fr ? 'Mis à jour le' : 'Updated on'} <time datetime="${p.maj}">${new Date(p.maj).toLocaleDateString(fr ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time> ${fr ? 'par l’équipe de' : 'by the team at'} ${E.nomCourt}.</p>` : ''}${p.article ? '</article>' : ''}
${suite}
</main>
<footer>
<nav aria-label="${fr ? 'Liens de pied de page' : 'Footer links'}"><ul>${PIED[l].map(lien).join('')}<li><a href="${PDF.accessibilite}">${fr ? 'Politique d’accessibilité (PDF)' : 'Accessibility policy (PDF, in French)'}</a></li>${fr ? `<li><a href="${PDF.cgv}">CGV (PDF)</a></li>` : ''}</ul></nav>
<a class="bouton" href="${url('plan')}">${fr ? 'Plan du site' : 'Site map'}</a>
<address>${E.nom} (${E.nomCourt})<br>${fr ? 'Campus : Golf International de Roissy, Allée du Golf, 95700 Roissy-en-France' : 'Campus: Golf International de Roissy, Allée du Golf, 95700 Roissy-en-France, France'}<br><a href="tel:${E.telE164}">${fr ? E.telAffiche : E.telIntl}</a><br><a href="mailto:${E.email}">${E.email}</a></address>
${E.reseaux.length ? `<ul>${E.reseaux.map(r => `<li><a href="${r.url}" rel="noopener">${esc(r.nom)}</a></li>`).join('')}</ul>` : ''}
<button type="button" data-consent="ouvrir">${fr ? 'Gérer les cookies' : 'Cookie settings'}</button>
</footer>
<div class="whatsapp" data-nosnippet>
<button type="button" class="whatsapp-bouton" aria-expanded="false" aria-controls="whatsapp-panneau" aria-label="${fr ? 'Poser une question sur WhatsApp' : 'Ask a question on WhatsApp'}"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z"/></svg></button>
<section class="whatsapp-panneau" id="whatsapp-panneau" role="dialog" aria-label="${fr ? 'Assistant WhatsApp de l’école' : 'School WhatsApp assistant'}" data-wa-lang="${l}" data-wa-tel="${E.telE164.replace('+','')}" data-wa-brochure="${url('brochure') || ''}" data-wa-dossier="${url('dossier') || ''}" data-wa-tarifs-annee="${E.tarifs.annee}" data-wa-bba-ue="${euro(E.tarifs.bbaUE, l)}" data-wa-bba-hors-ue="${euro(E.tarifs.bbaHorsUE, l)}" data-wa-frais-dossier="${euro(E.tarifs.dossier, l)}" data-wa-prepa="${euro(E.tarifs.prepa, l)}" data-wa-prepa-option="${euro(E.tarifs.prepa + E.tarifs.prepaOption, l)}" hidden>
<div class="wa-entete">
<span class="wa-avatar" aria-hidden="true">PGB</span>
<p class="wa-identite"><strong>PGB School</strong><span><i class="wa-enligne" aria-hidden="true"></i>${fr ? 'Assistant en ligne · répond tout de suite' : 'Assistant online · replies instantly'}</span></p>
<button type="button" class="whatsapp-fermer" aria-label="${fr ? 'Fermer' : 'Close'}">×</button>
</div>
<div class="wa-messages" role="log" aria-live="polite" aria-label="${fr ? 'Conversation avec l’assistant' : 'Conversation with the assistant'}"></div>
<div class="wa-choix"></div>
<form class="wa-composer">
<label class="wa-sr" for="wa-champ-${l}">${fr ? 'Votre message' : 'Your message'}</label>
<input class="wa-champ" id="wa-champ-${l}" type="text" autocomplete="off" maxlength="300" placeholder="${fr ? 'Écrivez votre message…' : 'Type your message…'}">
<button type="submit" class="wa-envoyer" aria-label="${fr ? 'Envoyer' : 'Send'}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3.4 20.4 21.8 12 3.4 3.6l-.01 6.53L14 12 3.39 13.87z"/></svg></button>
</form>
<noscript><p class="wa-noscript"><a href="https://wa.me/${E.telE164.replace('+','')}" rel="noopener">${fr ? 'Écrire directement sur WhatsApp' : 'Message us directly on WhatsApp'}</a></p></noscript>
</section>
</div>
<section id="consentement" role="region" aria-label="Cookies" data-nosnippet hidden>
<p>${fr ? 'Nous utilisons des cookies de mesure d’audience, seulement si vous les acceptez.' : 'We use analytics cookies only if you accept them.'}</p>
<button type="button" data-consent="oui">${fr ? 'Accepter' : 'Accept'}</button>
<button type="button" data-consent="non">${fr ? 'Refuser' : 'Decline'}</button>
</section>
</body>
</html>
`;
}
