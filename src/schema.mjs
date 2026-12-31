import { E, jpoFutures } from './outils.mjs';
import { LOGO, OG, IMAGES } from './images.mjs';
const D = E.domaine, ORG = D + '/#organization';
const LIEU = { '@type': 'Place', name: 'Golf International de Roissy', address: { '@type': 'PostalAddress', streetAddress: 'Allée du Golf', postalCode: '95700', addressLocality: 'Roissy-en-France', addressCountry: 'FR' } };
// Personnes nommées sur la page École (FR/EN) : rôles et descriptions repris
// du contenu visible, portraits = fichiers déjà référencés par le site.
// Aucun sameAs : aucun profil officiel n'est renseigné dans ecole.json.
const PERSONNES = fr => [
  { '@type': 'Person', '@id': D + '/#cedric-bouvier', name: 'Cédric Bouvier', jobTitle: fr ? 'Directeur de Paris Golf Business School' : 'Director of Paris Golf Business School', description: fr ? 'Il dirige PGB School et sa pédagogie. Il est aussi le référent handicap de l’école.' : 'He runs the school and its academic programme. He is also the contact for students with disabilities.', image: D + IMAGES.bouvier.src, worksFor: { '@id': ORG } },
  { '@type': 'Person', '@id': D + '/#daniel-duchene', name: 'Daniel Duchêne', jobTitle: fr ? 'Directeur sportif, professionnel PGA' : 'Sports Director, PGA professional', description: fr ? 'Professionnel PGA, il dirige l’Académie Jean Van de Velde et le programme d’entraînement des étudiants.' : 'A PGA professional, he heads the Jean Van de Velde Academy and the student training programme.', image: D + IMAGES.duchene.src, worksFor: { '@id': ORG } },
  { '@type': 'Person', '@id': D + '/#karine-espinasse', name: 'Karine Espinasse', jobTitle: fr ? 'Préparation mentale' : 'Mental performance coach', description: fr ? 'Elle accompagne les étudiants dans la gestion de la pression et la préparation des compétitions.' : 'She helps students handle pressure and prepare for competition.', worksFor: { '@id': ORG } },
  { '@type': 'Person', '@id': D + '/#jean-van-de-velde', name: 'Jean Van de Velde', jobTitle: fr ? 'Golfeur professionnel, parrain de l’école' : 'Professional golfer, patron of the school', description: fr ? 'Golfeur professionnel international et fondateur de l’académie qui porte son nom, partenaire sportif de PGB School.' : 'International professional golfer and founder of the academy that bears his name, the school’s sports partner.', image: D + IMAGES.vandevelde.src, affiliation: { '@id': ORG } },
  { '@type': 'Person', '@id': D + '/#adrien-zavaroni', name: 'Adrien Zavaroni', jobTitle: fr ? 'Directeur du Golf International de Roissy, parrain de l’école' : 'Director of Golf International de Roissy, patron of the school', image: D + IMAGES.zavaroni.src, worksFor: { '@type': 'Organization', name: 'Golf International de Roissy' }, affiliation: { '@id': ORG } },
  { '@type': 'Person', '@id': D + '/#vincent-helly', name: 'Vincent Helly', jobTitle: fr ? 'Champion de France de paragolf, parrain de l’école' : 'French para golf champion, patron of the school', image: D + IMAGES.helly.src, affiliation: { '@id': ORG } }
];
// Vidéos verticales (vie étudiante / programme) : légendes visibles sur les
// pages, durées mesurées sur les fichiers (ffprobe, 31/12/2026).
// Pas d'uploadDate : la date de mise en ligne réelle n'est pas connue.
const VERTICALES = {
  'vie-voiturette-campus': { duree: 'PT2S', fr: ['Vie de campus en voiturette à PGB School', 'Un étudiant en voiturette sur le parcours du Golf International de Roissy.'], en: ['Campus life by golf cart at PGB School (video in French)', 'A student in a golf cart on the Golf International de Roissy course.'] },
  'vie-coaching-practice': { duree: 'PT4S', fr: ['Coaching individuel au practice couvert', 'Séance de coaching entre un entraîneur et un étudiant au practice couvert de Roissy.'], en: ['One-to-one coaching on the covered driving range (video in French)', 'A coaching session between a coach and a student on the covered driving range in Roissy.'] },
  'programme-swing-driver': { duree: 'PT2S', fr: ['Fin de swing au driver, programme golf', 'Un étudiant termine son swing au driver sur le parcours du Golf International de Roissy.'], en: ['Driver swing finish, golf programme (video in French)', 'A student finishing his driver swing on the Golf International de Roissy course.'] }
};
const isoDuree = s => { const [m, sec] = s.split(':').map(Number); return 'PT' + (m ? m + 'M' : '') + sec + 'S'; };
function videos(p, fr) {
  const out = [];
  const temoignages = ['home', 'avis'].includes(p.id);
  if (temoignages) for (const t of E.temoignages) {
    const citation = fr ? t.citationFr : t.citationEn, profil = fr ? t.profilFr : t.profilEn, resultat = fr ? t.resultatFr : t.resultatEn;
    out.push({ '@type': 'VideoObject', '@id': D + p.url + '#video-' + t.video.split('/').pop().replace('.mp4', ''),
      name: fr ? `Témoignage vidéo : ${t.nom}, ${profil.toLowerCase()} à PGB School` : `Student testimonial: ${t.nom} at PGB School (video in French)`,
      description: `« ${citation} »${resultat ? ' ' + resultat + '.' : ''} ${profil}, Paris Golf Business School, ${fr ? 'campus de Roissy' : 'Roissy campus'}.`,
      thumbnailUrl: D + t.poster, contentUrl: D + t.video, duration: isoDuree(t.duree), inLanguage: 'fr',
      author: { '@type': 'Person', name: t.nom }, publisher: { '@id': ORG } });
  }
  const verticales = p.id === 'home' ? ['vie-voiturette-campus'] : p.id === 'golf' ? ['vie-coaching-practice', 'programme-swing-driver'] : [];
  for (const nom of verticales) {
    const v = VERTICALES[nom], [name, description] = fr ? v.fr : v.en;
    out.push({ '@type': 'VideoObject', '@id': D + p.url + '#video-' + nom, name, description,
      thumbnailUrl: `${D}/assets/video/${nom}-poster.jpg`, contentUrl: `${D}/assets/video/${nom}.mp4`,
      duration: v.duree, inLanguage: 'fr', publisher: { '@id': ORG } });
  }
  return out;
}
export function schema(p, pages, fil) {
  const fr = p.lang === 'fr', url = D + p.url, id = url + '#webpage';
  const g = [
    { '@type': 'EducationalOrganization', '@id': ORG, name: E.nom, alternateName: E.nomCourt, url: D + '/', logo: { '@type': 'ImageObject', url: D + LOGO.src }, image: D + OG.src, email: E.email, telephone: E.telE164, ...(E.mentionsLegales.siren ? { legalName: E.mentionsLegales.raisonSociale, identifier: { '@type': 'PropertyValue', propertyID: 'SIREN', value: E.mentionsLegales.siren.replace(/ /g, '') } } : {}),
      address: LIEU.address, location: LIEU,
      contactPoint: [
        { '@type': 'ContactPoint', contactType: fr ? 'renseignements' : 'general enquiries', telephone: E.telE164, email: E.email, areaServed: 'FR', availableLanguage: ['fr', 'en'] },
        { '@type': 'ContactPoint', contactType: fr ? 'admission' : 'admissions', email: E.emailAdmission, areaServed: 'FR', availableLanguage: ['fr', 'en'] }
      ],
      ...(E.reseaux.length || E.ficheGoogle ? { sameAs: [...E.reseaux.map(r => r.url), E.ficheGoogle].filter(Boolean) } : {}) },
    { '@type': 'WebSite', '@id': D + '/#website', url: D + '/', name: E.nom, alternateName: E.nomCourt, publisher: { '@id': ORG }, inLanguage: ['fr', 'en'] },
    { '@type': p.id === 'contact' ? 'ContactPage' : p.id === 'ecole' ? 'AboutPage' : p.id === 'faq' ? 'FAQPage' : ['guides', 'plan'].includes(p.id) ? 'CollectionPage' : 'WebPage', '@id': id, url, name: p.title, description: p.desc, inLanguage: p.lang, isPartOf: { '@id': D + '/#website' }, about: { '@id': ORG }, dateModified: p.maj, ...(p.qr ? { mainEntity: p.qr.map(([a, q, r]) => ({ '@type': 'Question', '@id': url + '#' + a, name: q, acceptedAnswer: { '@type': 'Answer', text: r.replace(/\[\[[\w-]+\|([^\]]+)\]\]/g, '$1').replace(/<[^>]+>/g, '') } })) } : {}), ...(fil.length > 1 ? { breadcrumb: { '@id': url + '#breadcrumb' } } : {}) }
  ];
  if (fil.length > 1) g.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: fil.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.court, item: D + x.url })) });
  if (p.cours) g.push({ '@type': 'Course', '@id': url + '#course', url, mainEntityOfPage: { '@id': id }, provider: { '@id': ORG }, ...p.cours });
  if (p.article) g.push({ '@type': 'Article', '@id': url + '#article', headline: p.h1.replace(/<[^>]+>/g, ''), description: p.desc, image: D + OG.src, datePublished: p.publie || p.maj, dateModified: p.maj, inLanguage: p.lang, author: { '@id': ORG }, publisher: { '@id': ORG }, mainEntityOfPage: { '@id': id } });
  if (p.id === 'jpo') for (const j of jpoFutures()) g.push({ '@type': 'Event', name: fr ? 'Journée d’immersion PGB School' : 'PGB School immersion day', startDate: j.debut, endDate: j.fin, eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: LIEU, organizer: { '@id': ORG }, description: p.desc, image: D + OG.src });
  if (p.id === 'ecole') g.push(...PERSONNES(fr));
  g.push(...videos(p, fr));
  return { '@context': 'https://schema.org', '@graph': g };
}
