// Témoignages vidéo d'étudiants (prises MEGA octobre 2026 / janvier 2026,
// transcriptions relues, citations exactes). Données : content/ecole.json.
// Vidéos verticales 720x1280 : façade poster <img> + bouton lecture (le
// poster d'attribut seul n'est pas affiché de façon fiable avec
// preload="none"), vidéo chargée au clic avec le son, jamais d'autoplay.
// Pas d'attributs width/height sur <video> : ils forçaient 1280 px de haut.
// Sans JS, la façade est masquée en CSS et les contrôles natifs suffisent.
import { E, esc } from './outils.mjs';

const carte = (t, l, complet) => {
  const fr = l === 'fr';
  const profil = fr ? t.profilFr : t.profilEn;
  const citation = fr ? t.citationFr : t.citationEn;
  const resultat = fr ? t.resultatFr : t.resultatEn;
  const aria = fr
    ? `Vidéo : témoignage de ${t.nom}, ${profil.toLowerCase()} à PGB School`
    : `Video (in French): ${t.nom}, ${profil.toLowerCase()} at PGB School, talks about his or her experience`;
  const lire = fr ? `Lire la vidéo : témoignage de ${t.nom}` : `Play the video (in French): ${t.nom}'s testimonial`;
  return `<figure class="temoignage">
<div class="video-facade temoignage-video"><button type="button" class="video-facade-bouton" data-video-lire aria-label="${esc(lire)}"><img class="video-poster" src="${t.poster}" alt="${esc(t.nom + ', ' + profil + (fr ? ' à PGB School' : ' at PGB School'))}" width="720" height="1280" loading="lazy" decoding="async"><span class="video-play" aria-hidden="true"></span><span class="temoignage-duree" aria-hidden="true">${fr ? 'Vidéo' : 'Video in French'} · ${t.duree}</span></button><video controls preload="none" playsinline poster="${t.poster}" src="${t.video}" aria-label="${esc(aria)}" data-temoignage></video></div>
<blockquote><p>${fr ? `«&nbsp;${citation}&nbsp;»` : `“${citation}”`}</p></blockquote>
${complet && fr && t.recitFr ? `<p class="temoignage-recit">${t.recitFr}</p>` : ''}
<figcaption><strong>${t.nom}</strong><span>${profil}</span>${resultat ? `<span class="temoignage-resultat">${resultat}</span>` : ''}</figcaption>
</figure>`;
};

// Grille de cartes. complet = page Avis (avec le récit), sinon section home.
export const temoignages = (l, complet = false) =>
  `<div class="temoignages">${E.temoignages.map(t => carte(t, l, complet)).join('\n')}</div>`;
