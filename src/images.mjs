// Photos du site actuel, rapatriées en local le 31/12/2026 (plus aucune dépendance WordPress).
const u = '/assets/img/';
export const IMAGES = {
  parcours: { src: u + 'pgb-campus-parcours.webp', w: 1600, h: 1066, fr: 'Green et bunkers du parcours 18 trous du Golf International de Roissy', en: 'Green and bunkers on the 18-hole course at Golf International de Roissy' },
  salle: { src: u + 'pgb-campus-salle.webp', w: 1600, h: 1067, fr: 'Salle de cours du campus PGB School au club-house de Roissy', en: 'PGB School classroom in the Roissy clubhouse' },
  restaurant: { src: u + 'pgb-campus-restaurant.webp', w: 1600, h: 1067, fr: 'Restaurant du club-house du Golf International de Roissy', en: 'Clubhouse restaurant at Golf International de Roissy' },
  practice: { src: u + 'pgb-campus-practice.webp', w: 1600, h: 1067, fr: 'Entrée du practice de 26 postes du Golf International de Roissy', en: 'Entrance to the 26-bay driving range at Golf International de Roissy' },
  practiceCouvert: { src: u + 'pgb-campus-practice-couvert.webp', w: 1600, h: 1067, fr: 'Postes couverts du practice où s’entraînent les étudiants de PGB School', en: 'Covered driving range bays used by PGB School students' },
  domaine: { src: u + 'pgb-campus-domaine.webp', w: 1600, h: 1066, fr: 'Vue aérienne du Golf International de Roissy et de ses plans d’eau', en: 'Aerial view of Golf International de Roissy and its lakes' },
  aerien: { src: u + 'pgb-campus-aerien.webp', w: 1600, h: 1066, fr: 'Domaine de 90 hectares de la Vallée Verte, campus golf de PGB School', en: 'The 90-hectare Vallée Verte estate, home of the PGB School golf campus' },
  trackman: { src: u + 'pgb-trackman.webp', w: 1600, h: 1200, fr: 'Zone d’entraînement TrackMan de l’Académie Jean Van de Velde à Roissy', en: 'TrackMan training area at the Jean Van de Velde Academy in Roissy' },
  uk: { src: u + 'pgb-destination-uk.webp', w: 1600, h: 901, fr: 'Parcours de golf en bord de mer, dans l’esprit des links britanniques', en: 'Seaside golf course in the British links tradition' },
  dubai: { src: u + 'pgb-destination-dubai.webp', w: 1600, h: 901, fr: 'Parcours de golf devant les tours de Dubaï', en: 'Golf course with the Dubai skyline behind it' },
  ryder: { src: u + 'pgb-destination-ryder.webp', w: 1600, h: 901, fr: 'Parcours de golf avec plan d’eau au coucher du soleil', en: 'Golf course with a lake at sunset' },
  usa: { src: u + 'pgb-destination-usa.webp', w: 1600, h: 901, fr: 'Green au bord d’une falaise face à l’océan', en: 'Clifftop green overlooking the ocean' },
  bouvier: { src: u + 'pgb-cedric-bouvier.webp', w: 1000, h: 1000, fr: 'Cédric Bouvier, directeur de PGB School', en: 'Cédric Bouvier, Director of PGB School' },
  duchene: { src: u + 'pgb-daniel-duchene.webp', w: 1000, h: 1000, fr: 'Daniel Duchêne, directeur sportif, professionnel PGA', en: 'Daniel Duchêne, sports director and PGA professional' },
  vandevelde: { src: u + 'pgb-jean-van-de-velde.webp', w: 1000, h: 1000, fr: 'Jean Van de Velde, golfeur professionnel et parrain de l’école', en: 'Jean Van de Velde, professional golfer and patron of the school' },
  zavaroni: { src: u + 'pgb-adrien-zavaroni.webp', w: 1000, h: 1000, fr: 'Adrien Zavaroni, directeur du Golf International de Roissy', en: 'Adrien Zavaroni, Director of Golf International de Roissy' },
  helly: { src: u + 'pgb-vincent-helly.webp', w: 982, h: 982, fr: 'Vincent Helly, champion de France de paragolf', en: 'Vincent Helly, French para golf champion' }
};

// Photos retouchées MEGA (shoot octobre, dossier RETOUCHES), optimisées WebP responsive.
const m = '/assets/img/';
Object.assign(IMAGES, {
  etudianteCampus: { src: m+'etudiante-campus-960.webp', srcset: [480,960,1600].map(w=>`${m}etudiante-campus-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Étudiante de Paris Golf Business School en tenue de l’école, sur le campus de Roissy', en:'Paris Golf Business School student in school kit on the Roissy campus' },
  practiceCoaching: { src: m+'practice-coaching-960.webp', srcset: [480,960,1600].map(w=>`${m}practice-coaching-${w}.webp ${w}w`).join(', '), w:960, h:1706, fr:'Deux golfeurs au practice du Golf International de Roissy, vus de loin', en:'Two golfers on the Golf International de Roissy driving range, seen from a distance' },
  swingSilhouette: { src: m+'swing-silhouette-960.webp', srcset: [480,960,1600].map(w=>`${m}swing-silhouette-${w}.webp ${w}w`).join(', '), w:960, h:1706, fr:'Étudiant en plein swing sur le parcours du Golf International de Roissy', en:'Student mid-swing on the Golf International de Roissy course' },
  etudiantPortrait: { src: m+'etudiant-portrait-960.webp', srcset: [480,960,1600].map(w=>`${m}etudiant-portrait-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Étudiant de Paris Golf Business School sur le campus de Roissy', en:'Paris Golf Business School student on the Roissy campus' },
  etudiantsPractice: { src: m+'etudiants-practice-960.webp', srcset: [480,960,1600].map(w=>`${m}etudiants-practice-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Deux étudiants de PGB School à l’entraînement au practice extérieur', en:'Two PGB School students training on the outdoor driving range' },
  swingPractice: { src: m+'swing-practice-960.webp', srcset: [480,960,1600].map(w=>`${m}swing-practice-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Étudiant de PGB School travaillant son swing au practice', en:'PGB School student working on his swing at the driving range' },
  teesDetail: { src: m+'tees-detail-960.webp', srcset: [480,960,1600].map(w=>`${m}tees-detail-${w}.webp ${w}w`).join(', '), w:960, h:1706, fr:'Tees de golf sur le gazon du practice de Roissy', en:'Golf tees on the Roissy practice turf' },
  etudiantes: { src: m+'etudiantes-960.webp', srcset: [480,960,1600].map(w=>`${m}etudiantes-${w}.webp ${w}w`).join(', '), w:960, h:1706, fr:'Étudiante de Paris Golf Business School en salle de cours, de profil', en:'Paris Golf Business School student in a classroom, in profile' }
});


// Photos retouchées MEGA, sélection complémentaire du 30/12/2026 (12 photos, WebP responsive).
Object.assign(IMAGES, {
  coursGroupe: { src: m+'pgb-cours-groupe-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-cours-groupe-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Cours en salle à Paris Golf Business School, étudiants face à leur enseignant sur le campus de Roissy', en:'Classroom session at Paris Golf Business School, students facing their teacher on the Roissy campus' },
  coursEnseignant: { src: m+'pgb-cours-enseignant-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-cours-enseignant-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Enseignant de PGB School au tableau blanc pendant un cours de management du golf', en:'PGB School teacher at the whiteboard during a golf management class' },
  etudiantsTravail: { src: m+'pgb-etudiants-travail-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-etudiants-travail-${w}.webp ${w}w`).join(', '), w:960, h:1707, fr:'Étudiants de PGB School en travail de groupe au club-house de Roissy', en:'PGB School students working in a group at the Roissy clubhouse' },
  practiceObservation: { src: m+'pgb-practice-observation-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-practice-observation-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Étudiant de PGB School en fin de swing au practice, sous le regard d’une camarade', en:'PGB School student finishing his swing on the driving range, watched by a classmate' },
  coachingPractice: { src: m+'pgb-coaching-practice-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-coaching-practice-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Séance de coaching individuel au practice couvert du Golf International de Roissy', en:'One-to-one coaching session on the covered driving range at Golf International de Roissy' },
  practiceCouvertPgb: { src: m+'pgb-practice-couvert-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-practice-couvert-${w}.webp ${w}w`).join(', '), w:960, h:1707, fr:'Practice couvert du Golf International de Roissy, campus de Paris Golf Business School', en:'Covered driving range at Golf International de Roissy, home of the Paris Golf Business School campus' },
  swingEtudiante: { src: m+'pgb-swing-etudiante-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-swing-etudiante-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Étudiante de Paris Golf Business School en plein swing sur le parcours de Roissy', en:'Paris Golf Business School student mid-swing on the Roissy course' },
  ballesDetail: { src: m+'pgb-balles-detail-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-balles-detail-${w}.webp ${w}w`).join(', '), w:960, h:1707, fr:'Balles de practice et club de golf sur le tapis d’entraînement de Roissy', en:'Practice balls and golf club on the Roissy training mat' },
  panierBalles: { src: m+'pgb-panier-balles-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-panier-balles-${w}.webp ${w}w`).join(', '), w:960, h:1707, fr:'Panier de balles de practice au Golf International de Roissy', en:'Basket of practice balls at Golf International de Roissy' },
  etudiantCampusPgb: { src: m+'pgb-etudiant-campus-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-etudiant-campus-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Étudiant de Paris Golf Business School devant le club-house du campus de Roissy', en:'Paris Golf Business School student in front of the Roissy campus clubhouse' },
  etudiantePortrait: { src: m+'pgb-etudiante-portrait-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-etudiante-portrait-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Étudiante de Paris Golf Business School en tenue de l’école sur le campus de Roissy', en:'Paris Golf Business School student in school kit on the Roissy campus' },
  intervenantParcours: { src: m+'pgb-intervenant-parcours-960.webp', srcset: [480,960,1600].map(w=>`${m}pgb-intervenant-parcours-${w}.webp ${w}w`).join(', '), w:960, h:1280, fr:'Intervenant de PGB School sur le parcours du Golf International de Roissy', en:'PGB School lecturer on the Golf International de Roissy course' }
});

export const LOGO = { src: u + 'logo-paris-golf-business-school.svg', w: 300, h: 65 };
export const OG = { src: '/assets/img/pgb-og-1200x630.jpg', w: 1200, h: 630, fr: 'Étudiant de Paris Golf Business School devant le club-house du Golf International de Roissy', en: 'Paris Golf Business School student in front of the Golf International de Roissy clubhouse' };
export const PDF = { cgv: '/assets/docs/pgb-cgv.pdf', accessibilite: '/assets/docs/pgb-politique-accessibilite.pdf' };
