// Plan du site pour les visiteurs, construit à partir de la liste des pages : une page ajoutée y apparaît seule.
import { esc } from './outils.mjs';
import { RESUME } from './maillage.mjs';
const GROUPES = {
  fr: [['Formations et golf', ['pilier', 'bba', 'golf', 'international', 'prepa', 'alternance', 'stage', 'communication']], ['Admission et budget', ['admission', 'tarifs', 'jpo', 'brochure', 'faq', 'contact']], ['Découvrir l’école', ['home', 'ecole', 'campus', 'reseau', 'avis']], ['Guides et métiers', ['guides', 'g-choisir', 'g-bourse', 'g-parcoursup', 'metiers']]],
  en: [['Programmes and golf', ['bba', 'golf', 'international', 'prepa', 'stage']], ['Admission and budget', ['admission', 'tarifs', 'jpo', 'brochure', 'faq', 'contact']], ['About the school', ['home', 'ecole', 'campus', 'reseau']]]
};
const corps = l => pages => {
  const fr = l === 'fr', miennes = pages.filter(p => p.lang === l && p.index !== false && p.id !== 'plan'), vus = new Set();
  const li = p => { vus.add(p.id); return `<li><a href="${p.url}">${esc(p.nom || p.court)}</a>${RESUME[l][p.id] ? ` : ${RESUME[l][p.id]}` : ''}</li>`; };
  const blocs = GROUPES[l].map(([t, ids]) => [t, ids.map(i => miennes.find(p => p.id === i)).filter(Boolean).map(li)]);
  const reste = miennes.filter(p => !vus.has(p.id)).map(li); if (reste.length) blocs.push([fr ? 'Autres pages' : 'Other pages', reste]);
  const legal = ['mentions', 'confidentialite'].map(i => pages.find(p => p.lang === l && p.id === i)).filter(Boolean).map(p => `<li><a href="${p.url}">${esc(p.court)}</a></li>`);
  return `<p>${fr ? 'Cette page réunit toutes les pages du site en français, classées par thème. Utilisez-la pour trouver rapidement une formation, un tarif ou une réponse.' : 'This page lists every page of the site in English, grouped by topic. Use it to find a programme, a fee or an answer quickly.'}</p>
${blocs.map(([t, x]) => `<section><h2>${t}</h2><ul>${x.join('\n')}</ul></section>`).join('\n')}
<section><h2>${fr ? 'Informations légales' : 'Legal information'}</h2><ul>${legal.join('')}</ul></section>
<section><h2>${fr ? 'Autres versions' : 'Other versions'}</h2><ul><li><a href="${fr ? '/site-map/' : '/fr/plan-du-site/'}" hreflang="${fr ? 'en' : 'fr'}" lang="${fr ? 'en' : 'fr'}">${fr ? 'English site map' : 'Plan du site en français'}</a></li><li><a href="/sitemap.xml">${fr ? 'Sitemap XML, destiné aux moteurs de recherche' : 'XML sitemap for search engines'}</a></li></ul></section>`;
};
export default [
 { id: 'plan', lang: 'fr', url: '/fr/plan-du-site/', court: 'Plan du site', title: 'Plan du site | Paris Golf Business School', desc: 'Toutes les pages du site de Paris Golf Business School : formations golf et management, admission, tarifs, campus de Roissy, guides et informations pratiques.', h1: 'Plan du site de PGB School', corps: corps('fr') },
 { id: 'plan', lang: 'en', url: '/site-map/', court: 'Site map', title: 'Site map | Paris Golf Business School', desc: 'Every page of the Paris Golf Business School website: golf and business programmes, admission, fees, Roissy campus, immersion day and practical information.', h1: 'PGB School site map', corps: corps('en') }
];
