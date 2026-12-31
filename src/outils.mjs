import { readFileSync } from 'node:fs';
import { IMAGES } from './images.mjs';
export const E = JSON.parse(readFileSync(new URL('../content/ecole.json', import.meta.url), 'utf8'));
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const euro = (n, l = 'fr') => l === 'fr' ? String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0€' : '€' + String(n).replace(/\B(?=(\d{3})+$)/g, ',');
export const aujourdhui = () => new Date().toISOString().slice(0, 10);
export const dateLongue = (iso, l) => new Date(iso + 'T12:00:00Z').toLocaleDateString(l === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
// contexte : 'galerie' = vignette de grille, sinon pleine largeur (portrait contraint en CSS)
export const img = (k, l, prio, contexte) => {
  const i = IMAGES[k]; if (!i) throw new Error('Image inconnue : ' + k);
  const sizes = contexte === 'galerie' ? '(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 480px' : i.h > i.w ? '(max-width: 700px) 100vw, 480px' : '(max-width: 700px) 100vw, 1100px';
  const cls = i.h > i.w ? ' class="img-portrait"' : i.h === i.w ? ' class="img-carre"' : '';
  return `<img${cls} src="${i.src}"${i.srcset ? ` srcset="${i.srcset}" sizes="${sizes}"` : ''} alt="${esc(i[l])}" width="${i.w}" height="${i.h}" ${prio ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
};
// Vidéo verticale vie étudiante / programme : façade poster <img> + bouton
// lecture, vidéo muette en boucle chargée au clic (site.js), jamais de boîte
// vide. Pas d'attributs width/height sur <video> (hauteur forcée). Sans JS,
// la façade est masquée en CSS et les contrôles natifs prennent le relais.
export const videoVerticale = (nom, legende, aria) => `<figure class="video-verticale"><div class="video-facade"><button type="button" class="video-facade-bouton" data-video-lire aria-label="${esc(aria)}"><img class="video-poster" src="/assets/video/${nom}-poster.jpg" alt="${esc(legende)}" width="720" height="1280" loading="lazy" decoding="async"><span class="video-play" aria-hidden="true"></span></button><video controls muted loop playsinline preload="none" poster="/assets/video/${nom}-poster.jpg" src="/assets/video/${nom}.mp4" aria-label="${esc(aria)}"></video></div><figcaption>${legende}</figcaption></figure>`;
// Tableau défilant au clavier sur mobile, avec libellé accessible
export const table = (tetes, lignes, titre) => `<div class="table-wrap"><div class="table-scroll" tabindex="0" role="region" aria-label="${esc(titre || tetes.join(', '))}"><table>${titre ? `<caption>${titre}</caption>` : ''}<thead><tr>${tetes.map(t => `<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${lignes.map(l => `<tr>${l.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div><span class="table-indice" aria-hidden="true">›</span></div>`;
export const faq = (l, qs) => `<section class="faq"><h2>${l === 'fr' ? 'Questions fréquentes' : 'Frequently asked questions'}</h2>${qs.flatMap(x => Array.isArray(x) && Array.isArray(x[0]) ? x : [x]).filter(x => Array.isArray(x) && x.length === 2).map(([q, r]) => `<h3>${q}</h3><p>${r}</p>`).join('\n')}</section>`;
// Formulaire HubSpot en façade : chargé après consentement cookies ou clic explicite (RGPD)
export const form = (nom, l) => { const f = E.hubspot.formulaires[nom]; const fr = l === 'fr';
  return `<div class="formulaire" id="form-${nom}" data-hs-form="${f.id}" data-nom="${nom}" role="region" aria-label="${fr ? 'Formulaire' : 'Form'}"><p class="formulaire-attente">${fr ? 'Le formulaire est fourni par HubSpot. Il se charge après votre consentement cookies, ou dès que vous le demandez.' : 'This form is provided by HubSpot. It loads after your cookie consent, or as soon as you ask for it.'} <button type="button" class="bouton bouton-dore" data-hs-load>${fr ? 'Afficher le formulaire' : 'Show the form'}</button></p></div><noscript><p>${fr ? 'Sans JavaScript, utilisez le lien direct ci-dessous pour ouvrir le formulaire.' : 'Without JavaScript, use the direct link below to open the form.'}</p></noscript><p><a href="${f.lien}" target="_blank" rel="noopener">${fr ? 'Ouvrir le formulaire dans un nouvel onglet' : 'Open the form in a new tab'}</a></p>`; };
export const cta = l => l === 'fr'
  ? `<section class="cta"><h2>Passer à l’étape suivante</h2><ul><li>[[dossier|Déposer un dossier de candidature]]</li><li>[[brochure|Recevoir la brochure]]</li><li><a href="${E.rendezVous}" rel="noopener">Réserver un appel de 30 minutes</a></li></ul></section>`
  : `<section class="cta"><h2>Take the next step</h2><ul><li>[[dossier|Submit your application]]</li><li>[[brochure|Get the brochure]]</li><li><a href="${E.rendezVous}" rel="noopener">Book a 30-minute call</a></li></ul></section>`;
export const jpoFutures = () => E.journeesPortesOuvertes.filter(j => j.debut.slice(0, 10) >= aujourdhui());
