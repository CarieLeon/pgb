import { E, euro, table, faq, form, cta, img, videoVerticale, jpoFutures, dateLongue, aujourdhui } from './outils.mjs';
import { PDF } from './images.mjs';
import { temoignages } from './temoignages.mjs';
const T = E.tarifs, L = 'fr', i = (k, p, c) => img(k, L, p, c), e = n => euro(n), v = (n, leg, aria) => videoVerticale(n, leg, aria);
const D = E.diplome, S = E.stage, stages = S.prochaines.filter(s => s.debut >= aujourdhui());
const offre = (prix, nom) => ({ '@type': 'Offer', name: nom, price: prix, priceCurrency: 'EUR', category: 'Paid' });
const P = (id, url, court, title, desc, h1, corps, x = {}) => ({ id, url, court, title, desc, h1, corps, lang: L, ...x });
const mail = `<a href="mailto:${E.email}">${E.email}</a>`, mailA = `<a href="mailto:${E.emailAdmission}">${E.emailAdmission}</a>`, tel = `<a href="tel:${E.telE164}">${E.telAffiche}</a>`;
const M = E.mentionsLegales;

export default [
P('home', '/fr/', 'Accueil',
 'Paris Golf Business School : commerce et golf près de Paris',
 'PGB School associe un BBA en management sur quatre ans et un entraînement de golf encadré par l’Académie Jean Van de Velde, au Golf International de Roissy.',
 'Paris Golf Business School, l’école de commerce dédiée au golf', `
<p>PGB School réunit des études de management et un entraînement de golf suivi, sur un même campus : le Golf International de Roissy, aux portes de Paris. Les cours sont en anglais. Le golf est encadré par l’Académie Jean Van de Velde.</p>
<section><h2>Trouver le programme qui vous correspond</h2>
${table(['Programme', 'Pour qui', 'Durée', 'Tarif'], [
 ['[[bba|BBA golf et management]]', 'Bacheliers et bac+2 qui veulent étudier le management sans arrêter le golf', '4 ans', `${e(T.bbaUE)} par an (étudiants de l’UE)`],
 ['[[prepa|Année préparatoire USA]]', 'Golfeurs d’index WHS inférieur à 20 qui visent une université américaine', 'De septembre à avril', `${e(T.prepa)}, ou ${e(T.prepa + T.prepaOption)} avec l’option internationale`],
 ['[[alternance|Alternance golf]]', 'Titulaires d’un bac+2 qui veulent travailler dans un club', 'Rythme de 4 jours en entreprise et 1 jour de cours', 'Sans frais de formation pour l’apprenti'],
 ['[[stage|Stage golf et anglais]]', 'Jeunes de moins de 18 ans et adultes', '1 semaine', `${e(S.tarif)} en pension complète (${S.reference})`]
], `Programmes et tarifs ${T.annee}`)}
<p>Vous découvrez ce type de cursus ? Commencez par notre page [[pilier|sport-études golf après le bac]].</p></section>
<section><h2>Étudier et s’entraîner au même endroit</h2>
<p>Passer ses journées entre une école et un golf éloignés fait perdre un temps précieux. À PGB School, les salles de cours, le practice et le parcours sont sur le même domaine de 90 hectares. Le [[campus|campus de Roissy]] comprend un parcours de 18 trous, un practice de 26 postes et un parcours pitch and putt de 6 trous.</p>
<p>Les étudiants s’entraînent sur deux simulateurs TrackMan et analysent leur putting avec SAM PuttLab. Le [[golf|programme golf]] est dirigé par Daniel Duchêne, professionnel PGA.</p>
${i('trackman')}</section>
<section><h2>Des infrastructures d’entraînement complètes, sur votre campus</h2>
<p>Paris Golf Business School s’appuie sur les infrastructures du Golf International de Roissy et de l’Académie Jean Van de Velde : parcours 18 trous, practice de 26 postes en partie couvert, pitch and putt, simulateurs et plateforme de putting, sans quitter le campus.</p>
<ul class="equipements">
<li><strong>TrackMan et analyse du swing</strong> Deux simulateurs TrackMan associés à la vidéo et à l’analyse de données pour mesurer le vol de balle, le mouvement du club et suivre chaque progrès séance après séance.</li>
<li><strong>Putting sur pentes réelles</strong> Plateforme de putting montée sur vérins, qui reproduit différentes pentes, avec rétroprojecteur et analyse SAM PuttLab : le petit jeu se travaille dans des conditions proches du parcours, toute l’année.</li>
<li><strong>Préparation physique intégrée</strong> Une salle de sport sur place, intégrée au programme d’entraînement, pour tenir le rythme de la compétition.</li>
<li><strong>Académie Jean Van de Velde</strong> Un encadrement par l’académie du golfeur professionnel Jean Van de Velde, dirigée par Daniel Duchêne, professionnel PGA : petits groupes, suivi individuel, entraînement quotidien.</li>
</ul>
<p>Le détail des installations est sur la page [[campus|campus de Roissy]], et leur usage au quotidien sur la page [[golf|programme golf]].</p></section>
<section><h2>Un positionnement haut de gamme, tout sur place</h2>
<p>Paris Golf Business School s’adresse à des golfeurs compétiteurs passionnés, pas au grand public. Les frais de scolarité du BBA sont de ${e(T.bbaUE)} par an pour les étudiants de l’Union européenne (${T.annee}), avec un accès aux infrastructures sportives du campus (practice, parcours et zones d’entraînement, selon les horaires du golf).</p>
<p>Cours, entraînement et vie de campus sont réunis au même endroit, à quelques minutes les uns des autres : pas de navette quotidienne d’une heure trente à deux heures entre l’école et le golf, comme dans d’autres cursus. Les étudiants travaillent en petits groupes, avec un accompagnement personnalisé, sportif comme académique.</p>
<p>Pour découvrir ce cadre avant de candidater, l’école organise une [[jpo|journée d’immersion]] sur le campus. Les [[tarifs|tarifs et financements]] détaillent le budget complet.</p></section>
<section><h2>Ce que racontent nos étudiants</h2><p>En début d’année ou après trois mois sur le campus, nos étudiants racontent leur progression, l’accompagnement et la vie de la promotion, face caméra. Cliquez sur une vidéo pour la regarder avec le son.</p>${temoignages(L)}<p>Retrouvez [[avis|tous les témoignages vidéo de nos étudiants]] sur la page avis et résultats.</p></section>

<section><h2>Nos étudiants en images</h2><p>Entraînement, coaching et vie de campus au Golf International de Roissy, en tenue de l’école.</p><div class="galerie">${i('etudianteCampus',0,'galerie')}${i('etudiantsPractice',0,'galerie')}${i('swingSilhouette',0,'galerie')}${i('etudiantPortrait',0,'galerie')}${i('etudiantes',0,'galerie')}${i('teesDetail',0,'galerie')}</div>${v('vie-voiturette-campus','La vie de campus, entre cours et parcours.','Vidéo : un étudiant en voiturette sur le parcours du Golf International de Roissy')}</section>
<section><h2>Une formation tournée vers l’international</h2>
<p>Tous les cours du BBA sont donnés en anglais. Chaque année d’études comprend six semaines à l’étranger : Royaume-Uni, Dubaï, Espagne et Italie, puis États-Unis. Le détail est sur la page [[international|séjours golf à l’étranger]].</p></section>
<section><h2>À quoi ressemble une année à PGB School ?</h2>
<p>L’année commence en septembre et se termine en juin. Elle alterne trois temps : environ sept mois de cours et d’entraînement à Roissy, un séjour à l’étranger, puis une période de projet personnel. Pendant cette dernière phase, l’étudiant peut faire un stage, jouer des tournois ou s’engager dans une association.</p>
<p>Sur le campus, l’entraînement de golf et les cours s’enchaînent dans la même journée, avec des temps réservés à la compétition. Le rythme précis est construit avec l’équipe sportive, en fonction du niveau et des objectifs de chaque étudiant.</p></section>
<section><h2>Que devient-on après PGB School ?</h2>
<p>La formation vise des fonctions de gestion, de vente et de développement, dans le golf ou ailleurs : responsable commercial, chargé d’affaires, manager, entrepreneur ou directeur d’une structure golfique. Notre page sur les [[metiers|métiers du golf et leurs formations]] indique quel diplôme mène à quel poste, y compris ceux que l’école ne prépare pas.</p></section>
<section><h2>Pour les parents</h2>
<p>Trois points méritent une vérification avant toute inscription : le diplôme délivré, le budget complet et l’équilibre entre études et sport. Nos [[faq|réponses aux questions fréquentes]] les abordent un par un. Le guide pour [[g-choisir|choisir une école de golf après le bac]] vous aide à comparer plusieurs établissements.</p></section>
<section><h2>Une équipe identifiée</h2>
<p>L’école est dirigée par Cédric Bouvier. Elle a pour parrains Jean Van de Velde, golfeur professionnel, Adrien Zavaroni, directeur du Golf International de Roissy, et Vincent Helly, champion de France de paragolf. Découvrez [[ecole|l’école et son équipe]].</p></section>
<section><h2>Intégrer l’école</h2>
<p>L’admission se fait hors Parcoursup, sur dossier et parfois après un entretien. Le comité se réunit le premier mardi de chaque mois, de septembre à juillet. Avant de candidater, venez vivre une [[jpo|journée d’immersion]] sur le campus : le train ou l’avion est pris en charge et un chauffeur vous accueille à la gare ou à l’aéroport. Consultez les [[admission|étapes d’admission]] et les [[tarifs|tarifs et solutions de financement]].</p></section>
${cta(L)}`),

P('pilier', '/fr/sport-etudes-golf/', 'Sport-études golf',
 'Sport-études golf post-bac près de Paris : cursus, admission',
 'Continuer le golf après le bac sans sacrifier ses études : rythme, diplômes, prix et admission du sport-études golf de PGB School, à Roissy près de Paris.',
 'Sport-études golf après le bac, près de Paris', `
<p>Un sport-études golf post-bac permet de suivre une formation supérieure avec un entraînement de golf intégré à l’emploi du temps. À PGB School, il s’organise autour d’un BBA en management de quatre ans, avec jusqu’à 12 heures de golf encadré par semaine au Golf International de Roissy, en Île-de-France.</p>
<section><h2>L’essentiel en un coup d’œil</h2>
${table(['Critère', 'Sport-études golf de PGB School'], [
 ['Niveau d’entrée', 'Bac ou équivalent, ou bac+2'],
 ['Formation', '[[bba|BBA (bac+4) en management et entrepreneuriat]], cours en anglais'],
 ['Volume de cours', '260 à 300 heures par an'],
 ['Volume de golf', 'Jusqu’à 12 heures par semaine, soit environ 300 heures par an hors tournois'],
 ['Encadrement', 'Académie Jean Van de Velde'],
 ['Lieu', 'Golf International de Roissy, près de Paris'],
 ['International', '6 semaines à l’étranger chaque année'],
 ['Tarif', `${e(T.bbaUE)} par an pour les étudiants de l’UE (${T.annee})`],
 ['Admission', 'Hors Parcoursup, sur dossier']
])}</section>
<section><h2>Comment s’organise le rythme ?</h2>
<p>L’entraînement de golf et les cours de management sont intégrés dans la même journée, sur le même campus, avec des temps réservés à la compétition. Réveil sportif, travail technique, petit jeu, parcours, préparation physique et cours en anglais s’enchaînent sans trajet entre l’école et le golf.</p>
<p>Ce rythme évite le principal piège des études supérieures classiques : devoir s’entraîner le soir et le week-end, quand il reste du temps. Le contenu des séances évolue avec l’index de chaque étudiant, en petits groupes. Le [[golf|programme golf]] détaille les séances et le matériel. L’emploi du temps précis est construit avec l’équipe sportive et n’est pas publié : il fait partie de l’accompagnement personnalisé de chaque étudiant.</p>
${i('practiceCouvert')}</section>
<section><h2>Le calendrier de l’année</h2>
<p>La formation se déroule de septembre à juin et s’organise en trois périodes :</p>
<ul><li><strong>Sept mois à Roissy :</strong> cours l’après-midi, golf le matin.</li><li><strong>Un [[international|séjour d’études et de golf à l’étranger]] :</strong> langues, entraînement, visites d’entreprises et bénévolat.</li><li><strong>Deux à quatre mois de projet personnel :</strong> stage facultatif, tournois ou engagement associatif.</li></ul></section>
<section><h2>À qui s’adresse ce cursus ?</h2>
<ul><li><strong>Au compétiteur</strong> qui veut garder un vrai volume d’entraînement pendant ses études.</li>
<li><strong>Au futur professionnel du secteur</strong> qui veut travailler dans un club, chez un équipementier ou dans l’événementiel, et parler le même langage que les joueurs.</li>
<li><strong>Au joueur tenté par les États-Unis</strong> qui préfère commencer en France. S’il vise une université américaine, l’[[prepa|année préparatoire]] est plus adaptée.</li></ul>
<p>Ce cursus convient moins à un joueur qui veut enseigner le golf, car il faut alors un diplôme d’État. Il ne convient pas non plus à un élève en difficulté avec l’anglais, puisque tous les cours sont donnés dans cette langue.</p></section>
<section><h2>Sport-études au lycée ou après le bac : quelle différence ?</h2>
<p>Au lycée, un sport-études aménage la scolarité pour préparer le bac. Après le bac, l’enjeu change : il faut obtenir un diplôme utile sur le marché du travail et garder un volume d’entraînement suffisant pour progresser. PGB School s’adresse aux étudiants du supérieur et ne propose pas de classe de lycée.</p></section>
<section><h2>Quelles options pour un golfeur après le bac ?</h2>
${table(['Voie', 'Atout principal', 'Point de vigilance'], [
 ['École post-bac avec golf intégré', 'Entraînement et études coordonnés', 'Coût, et diplôme à vérifier avant de s’engager'],
 ['Université ou école classique avec club', 'Large choix de diplômes', 'Entraînement à organiser soi-même'],
 ['Université américaine', 'Compétition universitaire de haut niveau', 'Sélection, budget et règles à venir pour les joueurs internationaux'],
 ['Alternance dans un golf', 'Expérience et salaire', 'Peu de temps pour s’entraîner'],
 ['Diplôme d’État (BPJEPS, DEJEPS)', 'Permet d’enseigner le golf', 'Oriente vers l’encadrement sportif']
])}
<p>Pour comparer en détail, lisez nos guides [[g-choisir|choisir son école de golf après le bac]] et [[g-bourse|obtenir une bourse de golf aux États-Unis]]. Si vous visez un métier précis, consultez [[metiers|les métiers et formations du golf]].</p></section>
<section><h2>Combien coûte un sport-études golf ?</h2>
<p>Les frais de scolarité du BBA sont de ${e(T.bbaUE)} par an pour un étudiant de l’Union européenne et de ${e(T.bbaHorsUE)} hors UE (tarifs ${T.annee}). Il faut y ajouter les frais de dossier, le logement, l’équipement, les compétitions et les transports. La page [[tarifs|tarifs et financement]] présente le budget complet, les paiements échelonnés et la bourse au mérite.</p></section>
<section><h2>Ce que les parents doivent vérifier</h2>
<h3>Le diplôme</h3><p>Demandez son intitulé exact, l’organisme qui le délivre et les poursuites d’études possibles. Le programme complet, matière par matière, est publié sur la page [[bba|BBA golf et management]].</p>
<h3>Le budget réel</h3><p>Demandez une estimation écrite du logement, des compétitions et des transports. Ces postes s’ajoutent aux frais de scolarité.</p>
<h3>L’équilibre de l’emploi du temps</h3><p>L’entraînement quotidien et la compétition demandent un vrai rythme. Assurez-vous que votre enfant y est prêt et qu’il garde du temps pour le travail personnel.</p></section>
<section><h2>Quand et comment s’y prendre ?</h2><ol>
<li><strong>En première :</strong> comparez les écoles et testez le campus pendant un [[stage|stage golf et anglais]].</li>
<li><strong>À l’automne de terminale :</strong> venez vivre une [[jpo|journée d’immersion]] sur le campus et préparez votre dossier.</li>
<li><strong>De septembre à juillet :</strong> le comité d’admission étudie les dossiers le premier mardi de chaque mois.</li>
<li><strong>Après l’admission :</strong> préparez le logement et le financement, car l’échéancier de paiement débute en juillet.</li></ol>
<p>Les pièces à fournir et les critères du jury sont sur la page [[admission|admission]].</p></section>
<section><h2>Pourquoi l’Île-de-France ?</h2>
<p>Le Golf International de Roissy est proche des grands axes et de l’aéroport Paris-Charles-de-Gaulle, ce qui facilite les départs en compétition et les séjours à l’étranger. Le [[campus|campus]] permet de s’entraîner toute l’année, avec des postes couverts et des simulateurs.</p></section>
<section><h2>Le dossier sportif : ce qui compte</h2>
<p>L’école demande un index WHS inférieur à ${E.indexMinimumBBA || 20}. L’index ne dit pourtant pas tout. Le jury examine aussi vos attestations sportives, vos classements et votre envie de progresser. Rassemblez vos résultats de la saison, votre licence et, si vous en avez une, une recommandation de votre entraîneur.</p>
<p>Un joueur proche de la limite a intérêt à montrer sa progression : l’évolution de l’index sur deux ans parle davantage qu’un chiffre isolé.</p></section>
<section><h2>Après la formation</h2>
<p>Le double profil golf et gestion intéresse les clubs, les équipementiers et les organisateurs d’événements. Il ne vous enferme pas dans ce secteur, car le programme couvre toutes les bases du management. Les postes accessibles et les diplômes requis sont détaillés sur la page [[metiers|travailler dans le golf]].</p></section>
${faq(L, [
 ['Où dorment les étudiants ?', 'Le logement n’est pas compris dans les frais de scolarité. L’école indique qu’une option est disponible : demandez le prix et l’emplacement avant de vous inscrire.'],
 ['Quel niveau de golf faut-il ?', E.indexMinimumBBA ? `L’index WHS doit être inférieur à ${E.indexMinimumBBA} pour le BBA comme pour l’[[prepa|année préparatoire]].` : `Un index minimum est demandé pour le BBA. Contactez les admissions à ${mailA} pour connaître le seuil de l’année. Pour l’[[prepa|année préparatoire]], l’index WHS doit être inférieur à 20.`],
 ['Faut-il passer par Parcoursup ?', 'Non. La candidature se fait directement auprès de l’école. Notre guide [[g-parcoursup|golf et Parcoursup]] explique comment mener les deux démarches en parallèle.'],
 ['Que se passe-t-il si j’arrête la compétition ?', 'La formation en management ne prépare pas seulement à une carrière de joueur : elle couvre la gestion, le marketing, la finance et l’entrepreneuriat. Parlez de votre situation avec l’équipe lors de l’entretien.'],
 ['La formation est-elle ouverte aux golfeurs en situation de handicap ?', 'Oui. La formation est ouverte aux paragolfeurs et le campus est accessible.']
])}
${cta(L)}`,
 { cours: { name: 'Sport-études golf post-bac : BBA golf et management', description: 'BBA en management de quatre ans, enseigné en anglais, avec jusqu’à 12 heures de golf encadré par semaine (environ 300 heures par an, hors tournois) au Golf International de Roissy.', inLanguage: 'en', offers: [offre(T.bbaUE, `Frais annuels UE ${T.annee}`), offre(T.bbaHorsUE, `Frais annuels hors UE ${T.annee}`)], hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Onsite', location: 'Golf International de Roissy' } } }),

P('bba', '/fr/le-parcours-academique/', 'BBA golf et management',
 'Bachelor golf (BBA) : management et golf en 4 ans',
 'Le BBA de PGB School associe management, entrepreneuriat et golf sur 4 ans. Programme année par année, cours en anglais, débouchés, tarif et admission post-bac.',
 'BBA golf et management : le bachelor en 4 ans', `
<p>Le Bachelor in Business Administration (BBA) de PGB School est une formation en management et entrepreneuriat de quatre ans, de niveau bac+4. Les cours sont donnés en anglais et l’entraînement de golf fait partie de l’emploi du temps.</p>
${table(['Point clé', 'Détail'], [
 ['Durée', '4 ans après le bac, avec une entrée possible après un bac+2'],
 ['Langue', '100 % en anglais'],
 ['Volume de cours', '1 120 heures sur 4 ans'],
 ['Golf', 'Jusqu’à 12 heures encadrées par semaine'],
 ['Étranger', '6 semaines par an'],
 ['Stage en entreprise', 'Facultatif, de 2 à 6 mois'],
 ['Tarif', `${e(T.bbaUE)} par an (UE), ${e(T.bbaHorsUE)} hors UE, année ${T.annee}`]
], 'Le BBA en bref')}
<section><h2>Programme du BBA année par année</h2>
<h3>1re année : découvrir (300 heures)</h3><p>Culture générale, marketing, modèles économiques, vente, gestion de projet, expression orale, compétences numériques, introduction au droit des affaires et à la comptabilité, communication interculturelle.</p>
<h3>2e année : renforcer (300 heures)</h3><p>Marketing avancé, économie d’entreprise, techniques de vente, gestion financière, droit des affaires, gestion de projet, stratégie digitale et e-business, éthique des affaires.</p>
<h3>3e année : se spécialiser (260 heures)</h3><p>Management stratégique, gestion de projet avancée, opérations et logistique, analyse de données, finance d’entreprise, commerce international, gestion des risques, leadership.</p>
<h3>4e année : entreprendre et diriger (260 heures)</h3><p>Innovation, management général, performance d’une unité, financement des start-up, stratégie d’entreprise, responsabilité sociétale, transformation numérique, marketing pour entrepreneurs, négociation et gestion des conflits.</p></section>
<section><h2>Quelles compétences allez-vous acquérir ?</h2>
${table(['Domaine', 'Ce que vous apprenez à faire'], [
 ['Gestion et finance', 'Lire des comptes, construire un budget, évaluer un investissement, financer une création d’entreprise'],
 ['Marketing et vente', 'Étudier un marché, définir une offre, vendre, piloter une présence en ligne'],
 ['Management', 'Conduire un projet, animer une équipe, négocier et gérer un conflit'],
 ['Droit et éthique', 'Comprendre un contrat et les règles qui encadrent une activité'],
 ['Numérique et données', 'Analyser des données et choisir les bons outils'],
 ['International', 'Travailler en anglais avec des interlocuteurs de cultures différentes']
])}
<p>Ces compétences s’appliquent directement au golf. Un club gère un chiffre d’affaires, des abonnements, un restaurant, une boutique et des équipes. Il fonctionne comme une entreprise de services.</p></section>
<section><h2>Apprendre par les projets</h2>
<h3>Organiser un vrai tournoi</h3><p>Chaque année, les étudiants participent à la mise en place du PGB Open, un tournoi destiné aux golfeurs de 16 à 18 ans. Ils y découvrent l’organisation d’un événement sportif : planning, accueil des joueurs, communication et partenaires.</p>
<h3>Mener un projet personnel</h3><p>Rechercher des sponsors, gérer un site ou animer des réseaux sociaux font partie des projets possibles. Ils servent ensuite d’exemples concrets en entretien d’embauche.</p>
<h3>S’engager dans l’association sportive</h3><p>Les étudiants rejoignent l’Association sportive du Golf International de Roissy (ASGIR) et peuvent s’impliquer dans ses activités.</p>
<h3>Faire un stage</h3><p>Le stage est facultatif. La brochure de l’école situe la période de juin à septembre. Un stage dans un club, chez un distributeur ou dans l’événementiel permet de vérifier que le métier visé vous plaît.</p></section>
<section><h2>Des cours reliés au terrain</h2>
<p>L’équipe enseignante réunit des professeurs et des professionnels en activité. Les premiers apportent le cadre théorique, les seconds leur expérience de l’entreprise. Un comité de perfectionnement, composé de dirigeants et de cadres, se réunit chaque année pour faire évoluer le programme. En savoir plus sur le [[reseau|réseau de l’école]].</p>${i('coursGroupe')}${i('salle')}</section>
<section><h2>Et le golf dans tout ça ?</h2>
<p>L’entraînement avec l’Académie Jean Van de Velde est intégré à la journée d’études, avec des temps réservés à la compétition. Consultez le [[golf|programme golf]] et les [[international|séjours à l’étranger]]. Pour une vue d’ensemble, lisez [[pilier|sport-études golf post-bac]].</p></section>
<section><h2>Quels débouchés après un BBA golf ?</h2>
<p>Le BBA prépare à des fonctions de management général et de développement d’affaires. Dans le golf, elles existent chez les gestionnaires de clubs, les équipementiers, les distributeurs, les organisateurs d’événements et les agences de voyages spécialisées. Comme la formation est généraliste, elle ouvre aussi à d’autres secteurs.</p>
<p>Pour enseigner le golf, il faut un diplôme d’État distinct. Le point complet est sur la page [[metiers|métiers et formations du golf]].</p></section>
${D.reconnaissanceFr ? `<section id="reconnaissance"><h2>Reconnaissance du diplôme</h2><p>${D.reconnaissanceFr}${D.lienPreuve ? ` <a href="${D.lienPreuve}" rel="noopener">Consulter la fiche officielle</a>.` : ''}</p></section>` : ''}
<section><h2>BBA, bachelor, licence : quelles différences ?</h2>
${table(['Formation', 'Durée après le bac', 'À savoir'], [
 ['Licence', '3 ans', 'Diplôme national délivré par une université'],
 ['BUT', '3 ans', 'Diplôme national à orientation professionnelle'],
 ['Bachelor', 'Souvent 3 ans', 'Le mot n’est pas réservé à un seul type de diplôme : vérifiez qui le délivre'],
 ['BBA', 'Souvent 4 ans', 'Programme de management tourné vers l’international, au statut variable selon l’école']
])}
<p>Avant de choisir, comparez l’intitulé exact, l’organisme qui délivre le diplôme et les poursuites d’études. Notre guide pour [[g-choisir|comparer les écoles de golf]] donne la méthode.</p></section>
<section><h2>Comment entrer en BBA ?</h2>
<p>Il faut le bac ou un diplôme équivalent, un index WHS inférieur à ${E.indexMinimumBBA || 20} et un bon niveau d’anglais. Les candidats qui vivent dans un pays francophone joignent un justificatif de niveau d’anglais, issu d’un examen officiel. Le détail figure sur la page [[admission|conditions d’admission]].</p></section>
${faq(L, [
 ['Le stage est-il obligatoire ?', 'Non, il est facultatif. Il reste recommandé pour découvrir un métier et se constituer un réseau.'],
 ['Combien d’heures de cours par semaine ?', 'Le programme prévoit 300 heures par an les deux premières années, puis 260 heures, réparties surtout sur sept mois de présence à Roissy, en alternance avec l’entraînement de golf.'],
 ['Quel bac faut-il ?', 'Le bac ou un diplôme équivalent de fin d’études secondaires. Aucune série n’est imposée dans les critères publiés par l’école.'],
 ['Quel niveau d’anglais faut-il ?', 'Un bon niveau est nécessaire, car tous les cours sont en anglais. Un [[stage|stage golf et anglais]] peut vous aider à vous préparer.'],
 ['Peut-on entrer après un BTS ou un BUT ?', 'L’école accueille les titulaires d’un bac+2. L’année d’entrée est à voir avec les admissions.'],
 D.reconnaissanceFr ? null : ['Quel diplôme est délivré à la fin du BBA ?', `Demandez aux admissions, à ${mailA}, l’intitulé exact du diplôme et l’organisme qui le délivre. C’est une question à poser à toute école avant de s’inscrire.`]
])}
${cta(L)}`,
 { cours: { name: 'BBA golf et management', description: 'Bachelor in Business Administration en 4 ans, enseigné en anglais, avec entraînement de golf encadré.', inLanguage: 'en', offers: [offre(T.bbaUE, `Frais annuels UE ${T.annee}`), offre(T.bbaHorsUE, `Frais annuels hors UE ${T.annee}`)], hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Onsite', location: 'Golf International de Roissy' } } }),

P('golf', '/fr/programme-golf/', 'Programme golf',
 'Entraînement golf intensif à Roissy, Académie Van de Velde',
 'Technique, petit jeu, parcours, physique et mental : le programme golf de PGB School avec l’Académie Jean Van de Velde, sur TrackMan, SAM PuttLab et Smart2Move.',
 'Programme golf avec l’Académie Jean Van de Velde', `
<p>Les étudiants de PGB School s’entraînent jusqu’à 12 heures par semaine au Golf International de Roissy. Le programme est dirigé par Daniel Duchêne, professionnel PGA et directeur sportif. Il vise trois choses : progresser, scorer et tenir la pression en compétition.</p>
${i('trackman')}
<section><h2>Un entraînement quotidien, en petits groupes</h2>
<p>L’entraînement est intégré à la journée d’études : réveil sportif, travail technique, petit jeu, parcours, préparation physique et temps de compétition. Les étudiants travaillent en petits groupes, avec un plan adapté à leur index et à leurs objectifs. L’emploi du temps précis est construit avec l’équipe de l’Académie Jean Van de Velde et n’est pas publié.</p>
<p>Le niveau de départ va d’intermédiaire à avancé. Le contenu évolue ensuite avec l’index de l’étudiant.</p></section>
<section><h2>Ce que vous travaillez</h2><ul>
<li><strong>Le swing :</strong> séances techniques, vidéo et données de vol de balle.</li>
<li><strong>Le petit jeu :</strong> approches, wedging et putting.</li>
<li><strong>Le parcours :</strong> stratégie, choix de clubs et évaluation en situation.</li>
<li><strong>Le physique :</strong> une préparation chaque semaine.</li>
<li><strong>Le mental :</strong> gestion de la pression, avec la préparatrice Karine Espinasse.</li>
<li><strong>La nutrition :</strong> des conseils avec des consultants.</li></ul>
<p>Des tournois en stroke play et en match play complètent l’année, ainsi que des séances avec des joueurs et entraîneurs invités.</p></section>
<section><h2>Deux niveaux de travail</h2>
<h3>Intermédiaire : gagner en régularité</h3><p>Ce niveau vise des coups plus constants, plus de précision et une meilleure condition physique. L’étudiant installe une routine, réduit les écarts entre ses bons et ses mauvais coups, et apprend à analyser ses parties.</p>
<h3>Avancé : performer en compétition</h3><p>L’objectif est d’affiner chaque secteur de jeu et de garder sa lucidité sous pression. Le travail se rapproche des conditions de tournoi : stratégie de parcours, préparation d’une partie, gestion des temps faibles.</p>
<p>Le passage de l’un à l’autre dépend de la progression du joueur. L’index sert de repère, avec l’avis des entraîneurs.</p></section>
<section><h2>Le matériel d’analyse</h2>
<h3>TrackMan</h3><p>Deux simulateurs mesurent le vol de balle et le mouvement du club. L’étudiant suit ses données d’une séance à l’autre.</p>
<h3>SAM PuttLab et plateforme de putting</h3><p>SAM PuttLab analyse le geste au putting. La plateforme WellPutt, montée sur vérins, reproduit différentes pentes avec rétroprojecteur pour travailler les putts de 2 à 5 mètres dans des conditions proches du parcours.</p>
<h3>Salle de sport intégrée</h3><p>La préparation physique fait partie du programme, dans la salle de sport du campus, sans déplacement supplémentaire.</p>
<h3>Smart2Move</h3><p>Ces plaques de force mesurent les appuis et l’équilibre pendant le swing.</p></section>
<section><h2>Un suivi individuel</h2><p>Les entraîneurs de l’Académie analysent les progrès de chaque joueur et adaptent les séances. Le groupe apporte l’émulation, le plan de travail reste personnel. Les installations sont présentées sur la page [[campus|campus golf de Roissy]].</p>${i('practice')}<div class="galerie">${i('swingPractice',0,'galerie')}${i('practiceObservation',0,'galerie')}${i('practiceCoaching',0,'galerie')}</div><div class="videos-duo">${v('vie-coaching-practice','Coaching individuel au practice couvert.','Vidéo : séance de coaching entre un entraîneur et un étudiant au practice')}${v('programme-swing-driver','Fin de swing au driver, plein pied.','Vidéo : un étudiant termine son swing au driver sur le parcours')}</div></section>
<section><h2>Comment mesurer ses progrès ?</h2>
<p>L’index donne une tendance, mais il ne dit pas où vous perdez des coups. Un suivi utile combine plusieurs repères :</p>
<ul><li><strong>Les scores en tournoi,</strong> plus parlants que les parties amicales.</li><li><strong>Les fairways et greens touchés,</strong> pour juger le grand jeu.</li><li><strong>Le nombre de putts et les sauvetages de par,</strong> pour juger le petit jeu.</li><li><strong>Les données de vol de balle,</strong> pour vérifier qu’un changement technique tient dans le temps.</li></ul>
<p>Ces repères préparent aussi un dossier pour les États-Unis, où les entraîneurs regardent d’abord les résultats. Voir notre guide sur la [[g-bourse|bourse de golf universitaire]].</p></section>
<section><h2>Compétitions et vie de club</h2>
<p>Des temps sont réservés à la compétition : Grand Prix, tournoi extérieur ou épreuve interne sur 9 trous. Les étudiants rejoignent aussi l’Association sportive du Golf International de Roissy (ASGIR). Les frais liés aux compétitions s’ajoutent aux frais de scolarité : prévoyez-les dans votre [[tarifs|budget de l’année]].</p></section>
<section><h2>Quel niveau pour commencer ?</h2>
<p>L’index WHS doit être inférieur à ${E.indexMinimumBBA || 20}, car le programme démarre à un niveau intermédiaire. Si vous n’y êtes pas encore, contactez l’équipe avant de renoncer : ${mail}. Un [[stage|stage de golf d’une semaine]] permet aussi de situer votre jeu.</p></section>
${faq(L, [
 ['Combien d’heures de golf par an ?', 'Environ 300 heures de pratique sportive et golfique par an, sans compter les tournois.'],
 ['Peut-on s’entraîner en dehors des séances ?', 'Oui. Chaque étudiant a accès aux infrastructures sportives du campus, selon les horaires du golf, et dispose d’un casier personnel.'],
 ['Qui encadre les étudiants ?', 'L’Académie Jean Van de Velde, sous la direction de Daniel Duchêne. Voir [[ecole|l’équipe de l’école]].'],
 ['Peut-on suivre l’entraînement sans faire d’études ?', 'Le programme annuel est lié au [[bba|BBA]] ou à l’[[prepa|année préparatoire]]. Pour une semaine seulement, il existe le [[stage|stage golf et anglais]].'],
 ['Ce programme prépare-t-il à devenir joueur professionnel ?', 'Il offre un cadre d’entraînement et de compétition exigeant. Peu de joueurs vivent de leur jeu, c’est pourquoi le programme est associé à un diplôme.']
])}
${cta(L)}`,
 { cours: { name: 'Programme golf de PGB School (Académie Jean Van de Velde)', description: 'Entraînement de golf encadré intégré au BBA et à l’année préparatoire : environ 300 heures par an hors tournois, jusqu’à 12 heures par semaine, dirigé par Daniel Duchêne, professionnel PGA.', inLanguage: ['fr', 'en'], hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Onsite', location: 'Golf International de Roissy' } } }),

P('prepa', '/fr/lannee-preparatoire/', 'Année préparatoire USA',
 'Année prépa golf USA : viser une université américaine',
 'Une année à Roissy pour préparer SAT, TOEFL et niveau de golf avant une université américaine. Programme, rythme, tarif et point sur les règles à venir.',
 'Année préparatoire golf pour les universités américaines', `
<p>L’année préparatoire « Objectif USA » s’adresse aux golfeurs qui veulent rejoindre une université américaine. De septembre à avril, elle combine cours d’anglais, préparation aux tests, golf encadré et compétitions.</p>
${table(['Point clé', 'Détail'], [
 ['Période', 'De septembre à avril'],
 ['Golf', '6 heures d’entraînement par semaine, plus les compétitions'],
 ['Études', 'Préparation au SAT et au TOEFL, anglais, raisonnement mathématique'],
 ['Niveau demandé', 'Index WHS inférieur à 20, sans condition de diplôme'],
 ['Tarif', `${e(T.prepa)} (${T.annee})`],
 ['Option internationale', `6 semaines à l’étranger, ${e(T.prepaOption)} en plus`]
], 'L’année préparatoire en bref')}
<section><h2>Le rythme de l’année</h2>${i('coursEnseignant')}
<p>Préparation au SAT et au TOEFL, entraînement de golf personnalisé, compétitions internes et tournois extérieurs s’enchaînent chaque semaine sur le campus, en petits groupes. L’emploi du temps précis est construit avec l’équipe sportive et n’est pas publié.</p></section>
<section><h2>SAT et TOEFL : à quoi servent ces tests ?</h2>
${table(['Test', 'Ce qu’il évalue', 'Pourquoi il compte'], [
 ['TOEFL', 'L’anglais universitaire : lire, écouter, parler, écrire', 'Il prouve que vous pouvez suivre des cours en anglais'],
 ['SAT', 'La lecture, l’écriture et les mathématiques', 'Certaines universités le demandent, d’autres le rendent facultatif']
])}
<p>Les exigences changent d’une université à l’autre. Relevez-les sur le site de chaque établissement visé dès le début de l’année, puis fixez vos dates d’examen en gardant une marge pour un second essai.</p></section>
<section><h2>Le calendrier à prévoir</h2><ol>
<li><strong>Avant septembre :</strong> dossier d’admission, premier choix d’universités, bilan de votre niveau d’anglais.</li>
<li><strong>De septembre à décembre :</strong> préparation aux tests, tournois, vidéo de swing et premiers messages aux entraîneurs.</li>
<li><strong>De janvier à avril :</strong> candidatures, échanges avec les équipes et comparaison des offres.</li>
<li><strong>Après avril :</strong> inscription, démarches de visa et préparation du départ.</li></ol>
<p>Ce calendrier est indicatif. Les dates limites varient selon les universités, et les meilleures places partent souvent tôt.</p></section>
<section><h2>Ce que l’année vous apporte</h2>
<h3>Un dossier scolaire plus solide</h3><p>Les cours préparent aux tests que demandent de nombreuses universités, dont le TOEFL pour prouver son niveau d’anglais.</p>
<h3>Un meilleur niveau de jeu</h3><p>Les entraîneurs américains regardent les scores en tournoi. L’objectif est donc de jouer souvent et de faire baisser votre index. L’entraînement suit la même méthode que le [[golf|programme golf]] de l’école.</p>
<h3>Une année qui n’est pas perdue</h3><p>Si votre projet change, l’anglais et le golf restent utiles pour d’autres études, dont le [[bba|BBA de PGB School]].</p></section>
<section><h2>L’option internationale : six semaines au Royaume-Uni</h2>
<p>En option, vous rejoignez les étudiants du BBA pendant six semaines au Royaume-Uni. Le séjour associe langue anglaise et golf. Il convient surtout à ceux qui veulent gagner en aisance à l’oral avant de vivre sur un campus américain. Son prix est de ${e(T.prepaOption)}, en plus de l’année préparatoire. Découvrez les [[international|séjours golf organisés par l’école]].</p></section>
<section><h2>À qui convient cette année ?</h2>
<ul><li><strong>Elle est utile</strong> si votre anglais, votre dossier ou vos scores ne suffisent pas encore pour l’équipe que vous visez.</li><li><strong>Elle est moins utile</strong> si une université vous a déjà fait une offre ferme.</li><li><strong>Elle n’est pas adaptée</strong> si vous cherchez avant tout un diplôme français : regardez plutôt le [[pilier|sport-études golf post-bac]].</li></ul></section>
<section id="regles-2029"><h2>À savoir : une limite de joueurs internationaux prévue en 2029</h2>
<p>Le 20 décembre 2026, le Congrès américain a adopté le Protect College Sports Act. Au 22 décembre, le texte attendait la signature du président. Il plafonnerait le nombre de sportifs internationaux par équipe universitaire à partir du 1er juillet 2029. Pour une équipe de moins de dix joueurs, comme la plupart des équipes de golf de première division, la limite serait d’un seul joueur international.</p>
<p>Un étudiant qui part en 2027 ou 2028 pour quatre ans pourrait donc être concerné pendant son cursus. Demandez à chaque université comment elle compte s’y préparer. Notre guide sur la [[g-bourse|bourse de golf aux États-Unis]] suit ce sujet.</p>
<p>Source : <a href="https://www.jacksonlewis.com/insights/congress-passes-protect-college-sports-act-presidents-desk" rel="noopener">analyse du cabinet Jackson Lewis (en anglais)</a>.</p></section>
${faq(L, [
 ['Combien d’heures par semaine ?', 'L’école annonce 6 heures d’entraînement sportif et 6 heures de préparation aux examens d’entrée par semaine, auxquelles s’ajoutent les compétitions.'],
 ['Peut-on rejoindre le BBA ensuite ?', 'Vous pouvez y candidater. Il faut alors remplir les conditions du [[bba|BBA golf et management]], dont le bac.'],
 ['L’année préparatoire garantit-elle une bourse ?', 'Non. La décision revient à chaque université et dépend du niveau de golf, du dossier scolaire et des places disponibles.'],
 ['Peut-on s’inscrire sans le bac ?', 'L’année est accessible sans condition de diplôme. Les universités américaines, elles, demandent un diplôme de fin d’études secondaires.'],
 ['Comment demander un dossier ?', `Écrivez à ${mailA} ou passez par la page [[admission|admission]].`]
])}
${cta(L)}`,
 { cours: { name: 'Année préparatoire golf USA', description: 'Préparation au SAT, au TOEFL et au golf universitaire américain, de septembre à avril.', inLanguage: ['fr', 'en'], offers: [offre(T.prepa, `Année préparatoire ${T.annee}`), offre(T.prepa + T.prepaOption, `Avec option internationale ${T.annee}`)], hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Onsite', location: 'Golf International de Roissy' } } }),

P('alternance', '/fr/alternance-golf/', 'Alternance golf',
 'Alternance golf : formation bac+3 en club après un bac+2',
 'Travailler dans un golf et obtenir un titre de niveau bac+3 : missions, rythme 4 jours en club et 1 jour de cours, profil recherché et candidature en alternance.',
 'Alternance dans le golf : un bac+3 en travaillant en club', `
<p>PGB School propose une formation en apprentissage pour travailler dans un golf tout en préparant un titre professionnel de niveau bac+3. L’apprenti passe quatre jours par semaine en entreprise et un jour en cours, en ligne.</p>
${table(['Point clé', 'Détail'], [
 ['Contrat', 'Contrat d’apprentissage'],
 ['Poste', 'Chargé de clientèle et de vente dans un golf'],
 ['Rythme', '4 jours en entreprise, 1 jour en cours'],
 ['Cours', 'En ligne'],
 ['Titre préparé', 'Responsable d’établissement marchand, niveau 6 (bac+3), RNCP 38666'],
 ['Niveau d’entrée', 'Bac+2 ou équivalent'],
 ['Coût pour l’apprenti', 'Aucun frais de formation']
], 'L’alternance golf en bref')}
<section><h2>Quelles missions dans un golf ?</h2><ul>
<li>Accueillir les joueurs sur place et au téléphone.</li><li>Conseiller et vendre les produits et services du golf.</li><li>Gérer les réservations et les encaissements.</li><li>Fidéliser les clients et développer la clientèle.</li><li>Participer à la gestion sportive et administrative.</li></ul></section>
<section><h2>Un titre inscrit au RNCP</h2>
<p>Le titre professionnel « Responsable d’établissement marchand » est délivré par le ministère du Travail. Il est enregistré au répertoire national des certifications professionnelles jusqu’au 3 mars 2029. Il porte sur l’activité commerciale, la performance économique et le management d’équipe. Vous pouvez consulter la <a href="https://www.francecompetences.fr/recherche/rncp/38666/" rel="noopener">fiche officielle RNCP 38666</a>.</p>
<p>PGB School y ajoute des modules propres au golf, dont le fitting (l’ajustement des clubs au joueur) et l’assemblage de clubs.</p></section>
<section><h2>Ce que vous saurez faire à la fin</h2>
${table(['Bloc de compétences du titre', 'Exemple dans un golf'], [
 ['Coordonner et améliorer l’activité commerciale', 'Gérer les stocks du pro-shop, construire l’offre d’abonnements, améliorer l’accueil'],
 ['Optimiser la performance économique', 'Établir un prévisionnel, suivre les ventes, proposer des actions correctives'],
 ['Manager les salariés', 'Participer à un recrutement, former un nouveau collègue, animer l’équipe d’accueil']
])}
<p>Les trois blocs viennent de la fiche officielle du titre. Les exemples montrent comment ils peuvent s’appliquer dans un club.</p></section>
<section><h2>Quel salaire pour un apprenti ?</h2>
<p>Le salaire minimum dépend de votre âge et de l’année d’exécution du contrat. Voici les montants bruts mensuels publiés par Service Public au 1er décembre 2026 :</p>
${table(['Âge', '1re année', '2e année'], [
 ['18 à 20 ans', '43 % du Smic, soit 815,86 €', '51 % du Smic, soit 967,65 €'],
 ['21 à 25 ans', '53 % du Smic, soit 1 005,60 €', '61 % du Smic, soit 1 157,38 €'],
 ['26 ans et plus', '100 % du Smic, soit 1 897,35 €', '100 % du Smic, soit 1 897,35 €']
], 'Rémunération minimale d’un apprenti')}
<p>À partir de 21 ans, le salaire minimum de la convention collective s’applique s’il est plus favorable. Le Smic est révisé régulièrement : vérifiez les montants sur <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2918" rel="noopener">la fiche officielle du contrat d’apprentissage</a>.</p></section>
<section><h2>Comment se déroule la candidature ?</h2><ol>
<li><strong>Candidater auprès de l’école</strong> avec le formulaire en ligne.</li>
<li><strong>Trouver un employeur,</strong> parmi les postes proposés ou dans un golf que vous contactez vous-même.</li>
<li><strong>Signer le contrat d’apprentissage</strong> avec l’employeur. Il est transmis à l’opérateur de compétences (OPCO), qui étudie la prise en charge.</li>
<li><strong>Commencer la formation :</strong> quatre jours en entreprise et un jour de cours en ligne.</li></ol>
<p>L’apprentissage est ouvert de 16 à 29 ans révolus. Des exceptions existent, par exemple pour les personnes reconnues travailleurs handicapés ou les sportifs de haut niveau.</p></section>
<section><h2>Dans quels golfs ?</h2>
${E.offresAlternance.length ? `<ul>${E.offresAlternance.map(o => `<li><strong>${o.ville} (${o.departement})</strong> : ${o.poste}, début ${o.debut}</li>`).join('')}</ul>` : `<p>Des postes ont été proposés dans des golfs partenaires dans toute la France, par exemple à Marly (57), Fuveau (13), Strasbourg (67), Tanlay (89), Nice (06), Vasles (79), Le Castellet (83), Chaussy (95), Gonfreville-l’Orcher (76) et Fontainebleau (77).</p><p>Les cours étant en ligne, vous pouvez chercher un golf près de chez vous. Contactez l’école pour connaître les postes ouverts pour la prochaine session.</p>`}
<p><a href="${E.lienAlternance}" rel="noopener">Envoyer votre candidature en alternance</a></p></section>
<section><h2>Quel profil ?</h2><p>Il faut un bac+2, le sens du contact et l’envie d’apprendre la vente et la gestion. Connaître le golf est un plus, pas une obligation.</p></section>
<section><h2>Alternance ou BBA : comment choisir ?</h2>
${table(['Critère', 'Alternance golf', 'BBA golf et management'], [
 ['Entrée', 'Bac+2', 'Bac, ou bac+2'], ['Temps de golf', 'Selon votre temps libre', 'Jusqu’à 12 heures encadrées par semaine'], ['Expérience professionnelle', 'Quatre jours par semaine', 'Stage facultatif'], ['Coût', 'Aucun frais, et un salaire', `${e(T.bbaUE)} par an (UE, ${T.annee})`], ['Lieu', 'Dans un golf en France, cours en ligne', 'Campus de Roissy']
])}
<p>L’alternance convient à celui qui veut travailler vite. Le [[pilier|sport-études golf]] convient à celui qui veut garder un volume d’entraînement élevé.</p></section>
<section><h2>Vous dirigez un golf ?</h2><p>PGB School peut vous présenter des candidats et assurer la formation. Écrivez à ${mail} ou appelez le ${tel}.</p></section>
${faq(L, [
 ['L’école est-elle certifiée Qualiopi ?', 'L’Annuaire des entreprises, service de l’État, signale Paris Golf Business School comme organisme de formation certifié Qualiopi. Vous pouvez le vérifier sur <a href="https://annuaire-entreprises.data.gouv.fr/entreprise/939424727" rel="noopener">sa fiche officielle</a>.'],
 ['Combien de temps dure un contrat d’apprentissage ?', 'La loi prévoit de six mois à trois ans, selon la formation. Demandez à l’école la durée exacte de la prochaine session.'],
 ['Combien gagne un apprenti ?', 'La rémunération minimale dépend de l’âge et de l’année de contrat. Elle est fixée en pourcentage du Smic. Les montants à jour sont sur <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2918" rel="noopener">service-public.gouv.fr</a>.'],
 ['Peut-on faire le BBA en alternance ?', 'L’alternance concerne le titre de niveau bac+3 décrit ici. Le [[bba|BBA]] se suit à temps plein sur le campus.'],
 ['Cette formation permet-elle d’enseigner le golf ?', 'Non. L’enseignement demande un diplôme d’État, expliqué sur la page [[metiers|métiers et formations du golf]].']
])}`,
 { cours: { name: 'Alternance golf : Responsable d’établissement marchand', description: 'Titre professionnel de niveau 6 (RNCP 38666) en apprentissage dans un golf, avec modules fitting et assemblage de clubs. Sans frais de formation pour l’apprenti : la formation est financée par l’OPCO de l’entreprise.', inLanguage: 'fr', hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Blended' } } }),

P('stage', '/fr/stage-anglais-golf/', 'Stage golf et anglais',
 'Stage golf et anglais, ados et adultes, près de Paris',
 'Une semaine de golf et d’anglais au Golf International de Roissy, en pension complète : programme jour par jour, prix, dates et inscription pour ados et adultes.',
 'Stage golf et anglais à Roissy, pour ados et adultes', `
<p>Le stage associe des cours de golf et des cours d’anglais pendant une semaine, au Golf International de Roissy, à environ 30 minutes de Paris. Il existe en deux formules : moins de 18 ans et adultes.</p>
${i('practiceCouvert')}
<section><h2>Prochaines dates</h2>
${stages.length ? `<ul>${stages.map(s => `<li>${s.nom} : du <time datetime="${s.debut}">${dateLongue(s.debut, L)}</time> au <time datetime="${s.fin}">${dateLongue(s.fin, L)}</time></li>`).join('')}</ul>` : `<p>Les prochaines dates seront publiées ici. Pour être prévenu à l’ouverture des inscriptions, écrivez à ${mail} ou appelez le ${tel}.</p>`}</section>
<section><h2>Programme de la semaine</h2>
${table(['Jour', 'Matin', 'Après-midi'], [
 ['Lundi', 'Accueil et ouverture du stage', 'Test de niveau en anglais, cours de golf, temps libre'],
 ['Mardi', 'Cours de golf', 'Cours d’anglais, practice libre'],
 ['Mercredi', 'Cours de golf', 'Cours d’anglais, practice libre'],
 ['Jeudi', 'Cours de golf', 'Cours d’anglais, practice libre'],
 ['Vendredi', 'Cours d’anglais', 'Tournoi de clôture et remise des prix'],
 ['Samedi', 'Départ', '']
], `Programme du stage (${S.reference})`)}</section>
<section><h2>Pourquoi associer golf et anglais ?</h2>
<p>Le golf crée des occasions simples de parler : expliquer un coup, demander un conseil, commenter une partie. Un cours d’anglais le matin ou l’après-midi donne le vocabulaire, et la pratique permet de l’utiliser le jour même.</p>
<p>L’anglais est aussi la langue de travail du golf international. C’est celle des règles, des tournois et des universités américaines. Un lycéen qui vise une [[prepa|année de préparation aux États-Unis]] peut ainsi tester sa motivation pendant une semaine.</p></section>
<section><h2>Ce que vous travaillez au golf</h2>${i('coachingPractice')}
<ul><li><strong>Le grand jeu :</strong> posture, contact de balle et régularité.</li><li><strong>Le petit jeu :</strong> approches, sorties de bunker et putting.</li><li><strong>Le parcours :</strong> choix des clubs, étiquette et stratégie.</li></ul>
<p>Le practice est en accès libre en fin de journée du mardi au jeudi. Vous pouvez y répéter ce que vous avez vu en cours. Le vendredi, le tournoi de clôture permet de le mettre en pratique.</p></section>
<section><h2>Prix du stage</h2><p>Le tarif du stage de la ${S.reference} était de ${e(S.tarif)} TTC en pension complète, ou ${e(S.tarifAnticipe)} TTC pour une réservation anticipée. Le tarif des prochaines sessions sera confirmé à l’ouverture des inscriptions.</p></section>
<section><h2>Stage pour ados</h2><p>La formule jeunes s’adresse aux moins de 18 ans. Le test du premier jour permet d’adapter les cours d’anglais au niveau de chacun. C’est aussi une façon de découvrir le campus avant d’envisager un [[pilier|sport-études golf après le bac]].</p><p><a href="${S.formJeunes}" rel="noopener">Formulaire d’inscription, moins de 18 ans</a></p></section>
<section><h2>Stage pour adultes</h2><p>La formule adultes suit le même principe : progresser au golf et reprendre confiance à l’oral en anglais, dans un cadre propice à la pratique.</p><p><a href="${S.formAdultes}" rel="noopener">Formulaire d’inscription, adultes</a></p></section>
<section><h2>Comment réserver ?</h2><ol>
<li>Vérifiez les dates de la prochaine session, ou demandez à être prévenu.</li><li>Remplissez le formulaire qui correspond à l’âge du participant.</li><li>Indiquez l’index ou le niveau de golf, le niveau d’anglais et les besoins particuliers : régime alimentaire, santé, handicap.</li><li>Attendez la confirmation de l’école avant d’acheter vos billets de train ou d’avion.</li></ol></section>
<section><h2>Que mettre dans la valise ?</h2>
<ul><li>Chaussures de golf ou de sport, gant et casquette.</li><li>Vêtements de pluie et une couche chaude, surtout en automne.</li><li>Votre série de clubs, si vous en avez une. Sinon, demandez si un prêt est possible.</li><li>De quoi prendre des notes pour les cours d’anglais.</li><li>Pour un mineur : l’autorisation parentale et les documents de santé demandés par l’organisateur.</li></ul></section>
<section><h2>Où se déroule le stage ?</h2><p>Au Golf International de Roissy, avec les installations de l’Académie Jean Van de Velde : practice de 26 postes en partie couvert, putting greens, pitch and putt et parcours de 18 trous. Voir le [[campus|campus de Roissy]].</p></section>
${faq(L, [
 ['Le stage convient-il à un débutant en anglais ?', 'Un test de niveau est prévu le premier jour pour adapter les cours. Signalez votre niveau dès l’inscription.'],
 ['Qui encadre les cours de golf ?', 'Le stage utilise les installations de l’Académie Jean Van de Velde, partenaire sportif de l’école. Le nom des entraîneurs est à demander pour chaque session.'],
 ['Peut-on venir en famille ?', 'Il existe une formule pour les moins de 18 ans et une pour les adultes. Demandez à l’école si elles ont lieu aux mêmes dates.'],
 ['Faut-il déjà savoir jouer au golf ?', `Précisez votre niveau à l’inscription. L’équipe vous confirmera que le groupe vous convient : ${mail}.`],
 ['L’hébergement est-il compris ?', `Le stage de la ${S.reference} était proposé en pension complète. Les conditions des prochaines sessions seront précisées à l’inscription.`]
])}`,
 { cours: { name: 'Stage golf et anglais (une semaine)', description: 'Une semaine de cours de golf et de cours d’anglais au Golf International de Roissy, pour les moins de 18 ans et les adultes, en pension complète lors de la session de référence.', inLanguage: ['fr', 'en'], offers: [offre(S.tarif, `Stage en pension complète (${S.reference})`), offre(S.tarifAnticipe, `Stage en pension complète, réservation anticipée (${S.reference})`)], hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Onsite', location: 'Golf International de Roissy' } } }),

P('metiers', '/fr/metiers-formations-golf/', 'Métiers et formations du golf',
 'Métiers du golf : quelles formations pour y travailler ?',
 'Moniteur, entraîneur, directeur de golf, vente, événementiel : les métiers du golf, les diplômes utiles (BPJEPS, DEJEPS, bachelor, alternance) et les voies d’accès.',
 'Travailler dans le golf : métiers et formations', `
<p>Le golf emploie des enseignants, mais aussi des gestionnaires, des commerciaux, des jardiniers et des organisateurs d’événements. La bonne formation dépend d’abord d’une question : voulez-vous enseigner le golf, ou faire vivre un club ou une marque ?</p>
<section><h2>Quel diplôme pour quel métier ?</h2>
${table(['Métier', 'Formation adaptée', 'Proposée par PGB School'], [
 ['Moniteur de golf', 'BPJEPS éducateur sportif, mention golf (niveau bac)', 'Non'],
 ['Entraîneur de golf', 'DEJEPS perfectionnement sportif, mention golf (niveau bac+2)', 'Non'],
 ['Entraîneur de haut niveau', 'DESJEPS performance sportive, mention golf (niveau bac+3)', 'Non'],
 ['Accueil et vente en club', 'Titre professionnel en commerce, souvent en alternance', 'Oui : [[alternance|alternance golf]]'],
 ['Direction ou gestion de golf', 'Formation en management, puis expérience en club', 'Oui : [[bba|BBA golf et management]]'],
 ['Marketing, événementiel, équipementiers', 'Bachelor en management ou marketing', 'Oui : [[bba|BBA golf et management]]']
])}
<p>Sources : fiches Onisep <a href="https://www.onisep.fr/ressources/univers-formation/formations/lycees/bpjeps-specialite-educateur-sportif-mention-golf" rel="noopener">BPJEPS golf</a>, <a href="https://www.onisep.fr/ressources/univers-formation/formations/post-bac/dejeps-specialite-perfectionnement-sportif-mention-golf" rel="noopener">DEJEPS golf</a> et <a href="https://www.onisep.fr/ressources/univers-formation/formations/post-bac/desjeps-specialite-performance-sportive-mention-golf" rel="noopener">DESJEPS golf</a>.</p></section>
<section><h2>Devenir moniteur ou entraîneur de golf</h2>
<p>Pour enseigner contre rémunération, il faut un diplôme d’État ou un titre qui donne ce droit. Le BPJEPS mention golf dure environ un an et permet d’encadrer la pratique jusqu’au premier niveau de compétition fédérale. Le DEJEPS mention golf dure environ 1 200 heures et prépare au métier d’entraîneur.</p>
<p>PGB School ne prépare pas à ces diplômes. Son [[bba|BBA]] ne permet donc pas, à lui seul, de donner des cours de golf rémunérés.</p></section>
<section><h2>Devenir directeur de golf</h2>
<p>Un directeur de golf gère un budget, une équipe, un parcours et une clientèle. Aucun diplôme unique n’est imposé. Les recruteurs recherchent surtout des compétences en gestion, en commerce et en management, avec une expérience en club.</p>
<p>Un parcours logique consiste à suivre une formation en management, à faire ses stages dans des golfs, puis à passer par un poste d’accueil, de vente ou d’adjoint de direction.</p></section>
<section><h2>Travailler dans la vente et l’accueil d’un club</h2>
<p>Accueil, pro-shop, réservations, abonnements : ce sont les postes les plus accessibles pour débuter. L’[[alternance|alternance golf]] permet d’y entrer après un bac+2, avec un titre de niveau bac+3 et des modules de fitting.</p></section>
<section><h2>Les autres métiers du golf</h2><ul>
<li><strong>Intendant de parcours et jardinier de golf :</strong> l’entretien du terrain, avec des formations du secteur agricole et paysager.</li>
<li><strong>Clubfitter :</strong> l’ajustement du matériel au joueur.</li>
<li><strong>Chef de produit ou commercial :</strong> chez un équipementier ou un distributeur.</li>
<li><strong>Organisateur de compétitions et de voyages :</strong> événements d’entreprise, séjours et tournois.</li></ul></section>
<section><h2>Focus : le métier de directeur de golf</h2>
<p>Selon <a href="https://www.onisep.fr/ressources/univers-metier/metiers/directeur-directrice-de-golf" rel="noopener">la fiche métier de l’Onisep</a>, le niveau minimum d’accès est bac+3. Le directeur veille à la rentabilité du golf, anime l’équipe, organise les animations et assure les relations publiques. La maîtrise de deux langues étrangères est souvent recommandée.</p>
<h3>Les qualités attendues</h3><ul><li>Savoir gérer un budget et des plannings.</li><li>Aimer le contact, car le directeur va à la rencontre des joueurs.</li><li>Être disponible : les journées sont longues en saison, et le travail le week-end est fréquent.</li></ul>
<h3>Les parcours d’études cités par l’Onisep</h3><p>L’Onisep mentionne le DESJEPS golf, plusieurs licences professionnelles liées au sport et, à bac+5, les écoles de commerce ou les masters de management du sport.</p></section>
<section><h2>Comment entrer dans le secteur ?</h2><ol>
<li><strong>Commencez par un club près de chez vous.</strong> Un emploi saisonnier à l’accueil, au practice ou au pro-shop montre la réalité du travail.</li>
<li><strong>Choisissez votre famille de métiers :</strong> enseignement, gestion, commerce ou entretien du parcours.</li>
<li><strong>Vérifiez le diplôme demandé</strong> dans plusieurs offres d’emploi avant de vous inscrire quelque part.</li>
<li><strong>Soignez votre anglais.</strong> Il ouvre les postes dans les golfs touristiques, chez les marques et à l’étranger.</li>
<li><strong>Construisez votre réseau.</strong> Tournois, salons et stages comptent beaucoup dans un secteur de taille limitée.</li></ol></section>
<section><h2>Reconversion : travailler dans le golf à l’âge adulte</h2>
<p>Une expérience dans la vente, l’hôtellerie, la gestion ou l’événementiel se transfère bien vers un club. Pour enseigner, le passage par un diplôme d’État reste nécessaire. Si vous avez un bac+2 et l’âge requis, l’[[alternance|apprentissage dans un golf]] est une option. Sinon, renseignez-vous sur la validation des acquis de l’expérience et sur les financements de la formation professionnelle.</p></section>
${faq(L, [
 ['Quel est le salaire dans le golf ?', 'Il varie beaucoup selon le poste, la taille du club et la région. Consultez les offres d’emploi du moment et la convention collective applicable plutôt qu’une moyenne nationale.'],
 ['Le BPJEPS golf est-il accessible avec n’importe quel index ?', 'Non, des tests d’entrée évaluent le niveau de jeu. Les exigences exactes sont à demander au centre de formation.'],
 ['Peut-on travailler dans le golf sans être bon joueur ?', 'Oui, dans la gestion, la vente, la communication ou l’événementiel. Une bonne connaissance du jeu aide à comprendre les clients.'],
 ['Quel bac choisir ?', 'Aucun bac n’est réservé au golf. Choisissez une filière dans laquelle vous réussissez, et soignez l’anglais.'],
 ['Existe-t-il une formation de golf à distance ?', 'Les cours de notre [[alternance|formation en alternance]] ont lieu en ligne, avec quatre jours par semaine en entreprise.']
])}
${cta(L)}`),

P('tarifs', '/fr/tarifs-financements/', 'Tarifs et financement',
 'Prix d’un sport-études golf : tarifs et financement',
 `Combien coûte PGB School ? Tarifs ${T.annee} du BBA, de l’année préparatoire et des stages, frais à prévoir en plus, paiement échelonné, prêt et bourse au mérite.`,
 'Tarifs et financement de PGB School', `
<p>Le BBA coûte ${e(T.bbaUE)} par an pour un étudiant de l’Union européenne. L’année préparatoire coûte ${e(T.prepa)}. Ces tarifs sont ceux de l’année ${T.annee}. Pour une rentrée ultérieure, demandez confirmation à ${mailA}.</p>
<section><h2>Frais de scolarité ${T.annee}</h2>
${table(['Programme', 'Étudiants de l’UE', 'Étudiants hors UE'], [
 ['[[bba|BBA]], par an', e(T.bbaUE), e(T.bbaHorsUE)],
 ['BBA, total sur 4 ans à tarif constant', e(T.bbaUE * 4), e(T.bbaHorsUE * 4)]
], `Tarif du BBA, année ${T.annee}`)}
${table(['Programme', 'Tarif'], [
 ['[[prepa|Année préparatoire]]', e(T.prepa)],
 ['Année préparatoire avec option internationale', e(T.prepa + T.prepaOption)],
 [`[[stage|Stage golf et anglais]] (${S.reference})`, `${e(S.tarif)} TTC, ou ${e(S.tarifAnticipe)} en réservation anticipée`],
 ['[[alternance|Alternance]]', 'Aucun frais de formation pour l’apprenti']
], 'Autres programmes')}</section>
<section><h2>Ce qu’il faut prévoir en plus</h2><ul>
<li><strong>Frais de dossier :</strong> ${e(T.dossier)}, non remboursables, demandés après l’admissibilité.</li>
<li><strong>Logement :</strong> non compris, une option est disponible.</li><li><strong>Équipement de golf.</strong></li><li><strong>Compétitions :</strong> les dépenses liées à la participation.</li><li><strong>Transports.</strong></li></ul>
<p>Demandez une estimation de ces postes avant de vous engager. Ils peuvent peser lourd dans le budget d’une année.</p></section>
<section><h2>Payer en plusieurs fois</h2><p>Les frais de scolarité peuvent être réglés en 1, 3 ou 5 fois. L’échéancier débute en juillet, avant la rentrée.</p></section>
<section><h2>Exemple de paiement échelonné</h2>
${table(['Nombre de versements', 'BBA, étudiant de l’UE', 'BBA, étudiant hors UE'], [
 ['1 fois', e(T.bbaUE), e(T.bbaHorsUE)], ['3 fois', e(Math.round(T.bbaUE / 3)) + ' environ', e(Math.round(T.bbaHorsUE / 3)) + ' environ'], ['5 fois', e(Math.round(T.bbaUE / 5)), e(Math.round(T.bbaHorsUE / 5))]
], `Montant de chaque versement, tarifs ${T.annee}`)}
<p>Ce calcul suppose des versements égaux. L’échéancier exact est fixé par l’école lors de l’inscription.</p></section>
<section><h2>Construire son budget complet</h2>
<p>Les frais de scolarité ne sont qu’une partie du coût. Recopiez cette liste et demandez un chiffre pour chaque ligne :</p>
${table(['Poste', 'À qui demander'], [
 ['Logement et repas', 'À l’école pour l’option proposée, et aux résidences du secteur'], ['Transport quotidien', 'Selon votre adresse'], ['Séjour à l’étranger : billets, hébergement, visa', 'À l’école'], ['Licence, inscriptions aux tournois, déplacements', 'À l’Académie et à votre ligue'], ['Matériel de golf et informatique', 'À estimer selon votre équipement'], ['Mutuelle et assurance', 'À votre assureur']
])}
<p>Les frais de scolarité ne comprennent ni le logement, ni l’équipement, ni les compétitions, ni les transports.</p></section>
<section><h2>Bourse au mérite</h2><p>L’école attribue une bourse au mérite selon trois critères : les résultats scolaires, les performances sportives et l’implication dans des projets. Le dossier comprend une lettre de motivation, les relevés de notes et les justificatifs utiles.</p></section>
<section><h2>Prêt étudiant</h2><p>PGB School travaille avec des établissements bancaires et aide les étudiants à constituer leur dossier. Un crédit engage l’emprunteur et doit être remboursé : comparez plusieurs offres.</p></section>
<section><h2>Trouver des sponsors</h2><p>Un tutorat hebdomadaire aide les étudiants à chercher des sponsors et des mécènes : prospection, financement participatif et argumentaire.</p></section>
<section><h2>Autres pistes</h2><p>Selon votre situation, renseignez-vous aussi auprès de votre club, de votre ligue, de votre région et des fondations. Si le budget est un frein, l’[[alternance|alternance golf]] permet de se former sans frais de scolarité et en étant rémunéré.</p></section>
<section><h2>Le bon moment pour préparer son financement</h2><ol>
<li><strong>À l’automne :</strong> demandez les tarifs de la prochaine rentrée et le budget complet.</li>
<li><strong>En hiver :</strong> déposez votre dossier d’[[admission|admission à PGB School]] et préparez celui de la bourse au mérite.</li>
<li><strong>Au printemps :</strong> comparez les prêts et contactez d’éventuels sponsors.</li>
<li><strong>Avant juillet :</strong> validez l’échéancier, car le premier versement intervient à cette période.</li></ol></section>
${faq(L, [
 ['Peut-on payer PGB School en plusieurs fois ?', 'Oui, en 1, 3 ou 5 fois. L’échéancier débute en juillet.'],
 ['Existe-t-il un parcours sans frais de scolarité ?', 'Oui, l’[[alternance|alternance dans un golf]], accessible après un bac+2. L’apprenti ne paie pas sa formation et reçoit un salaire.'],
 ['Pourquoi le tarif hors UE est-il différent ?', `L’école applique deux grilles pour le BBA. L’écart est de ${e(T.bbaHorsUE - T.bbaUE)} par an sur les tarifs ${T.annee}.`],
 ['Les frais de dossier sont-ils remboursés en cas de désistement ?', `Non. Les conditions complètes figurent dans les <a href="${PDF.cgv}">conditions générales de vente (PDF)</a>.`],
 ['Les séjours à l’étranger sont-ils compris ?', 'La grille tarifaire exclut le logement, l’équipement, les compétitions et les transports. Faites-vous préciser ce qui est inclus pour les séjours à l’étranger.'],
 ['Quel est le prix de l’année préparatoire avec le séjour ?', `${e(T.prepa + T.prepaOption)}, avec six semaines à l’étranger.`]
])}
${cta(L)}`),

P('international', '/fr/parcours-international/', 'Séjours golf à l’étranger',
 'Golf et études à l’étranger : 6 semaines par an',
 'Royaume-Uni, Dubaï, Espagne, Italie, États-Unis : chaque année du BBA de PGB School comprend six semaines d’immersion golf et études à l’étranger.',
 'Étudier et jouer au golf à l’étranger chaque année', `
<p>Chaque année du BBA comprend six semaines d’immersion à l’étranger. Les étudiants y découvrent d’autres parcours, travaillent leur anglais et rencontrent des professionnels. Les destinations peuvent changer d’une promotion à l’autre.</p>
<div class="galerie">${i('swingEtudiante',0,'galerie')}${i('etudiantCampusPgb',0,'galerie')}</div>
<section><h2>Royaume-Uni : les origines du jeu</h2>${i('uk')}<p>Le séjour britannique plonge les étudiants dans le berceau du golf. Les journées se partagent entre le golf et les cours de langue. Le jeu sur links, avec le vent et les sols fermes, oblige à varier les trajectoires.</p></section>
<section><h2>Dubaï : le golf comme industrie</h2>${i('dubai')}<p>Dubaï accueille la finale du DP World Tour. La destination permet d’observer comment le golf se développe avec le tourisme, l’immobilier et l’événementiel.</p></section>
<section><h2>Espagne et Italie : sur les traces de la Ryder Cup</h2>${i('ryder')}<p>Ce séjour prévu en troisième année se divise en deux étapes de trois semaines. La première passe par l’Andalousie et Valderrama, hôte de la Ryder Cup 1997. La seconde se déroule en Italie, avec le Marco Simone Golf &amp; Country Club. Le travail porte surtout sur le petit jeu. Les étudiants réalisent aussi un vlog pour exercer leurs compétences numériques.</p></section>
<section><h2>États-Unis : la dernière étape</h2>${i('usa')}<p>Le séjour américain conclut le cursus avec du perfectionnement technique et des échanges avec des professionnels. La cérémonie de remise des diplômes a lieu à cette occasion.</p></section>
<section><h2>Comment se passe une semaine à l’étranger ?</h2>
${table(['Activité', 'Rythme'], [['Cours de langue', 'Par demi-journées'], ['Entraînement de golf', 'Par demi-journées, dont un travail physique'], ['Bénévolat', 'Par demi-journées, auprès d’une association sportive ou d’une ONG'], ['Visites d’entreprises et sorties culturelles', 'À la journée']])}
<p>Le séjour n’est donc pas une simple série de parcours. Il sert à parler anglais au quotidien, à observer d’autres façons de travailler et à créer des contacts. L’école indique collaborer avec des universités locales.</p></section>
<section><h2>Bien préparer son départ</h2><ul>
<li><strong>Passeport et visa :</strong> vérifiez la validité et les formalités plusieurs mois avant, selon votre nationalité.</li><li><strong>Santé :</strong> demandez quelle assurance couvre les soins et la pratique sportive sur place.</li><li><strong>Matériel :</strong> renseignez-vous sur le transport des clubs en avion et sur son prix.</li><li><strong>Budget :</strong> faites préciser par écrit ce que l’école prend en charge.</li></ul></section>
<section><h2>Partir étudier toute l’année aux États-Unis</h2><p>Ces séjours sont des immersions courtes. Pour intégrer une université américaine, regardez plutôt l’[[prepa|année préparatoire USA]] et notre guide sur la [[g-bourse|bourse de golf universitaire]].</p></section>
${faq(L, [
 ['Dans quel ordre se font les destinations ?', 'Le séjour en Espagne et en Italie est prévu en troisième année et les États-Unis clôturent le cursus. Le programme de chaque promotion est confirmé par l’école.'],
 ['Faut-il bien parler anglais avant de partir ?', 'Les cours du campus sont déjà en anglais. Le séjour sert à gagner en aisance, avec des cours de langue sur place.'],
 ['Les séjours font-ils partie du BBA ?', 'Oui, chaque année du [[bba|BBA]] prévoit six semaines à l’étranger. Demandez ce qui est inclus dans les [[tarifs|frais de scolarité]].'],
 ['L’année préparatoire comprend-elle un séjour ?', `Il est en option, pour ${e(T.prepaOption)}.`]
])}
${cta(L)}`),

P('campus', '/fr/campus-golf-roissy/', 'Campus de Roissy',
 'Campus golf à Roissy, près de Paris : les installations',
 'Parcours 18 trous, practice de 26 postes, pitch and putt, TrackMan et salles de cours : le campus de PGB School au Golf International de Roissy, près de Paris.',
 'Le campus golf de PGB School à Roissy', `
<p>Le campus de PGB School se trouve au Golf International de Roissy, dans la Vallée Verte, un domaine de 90 hectares proche de Paris et de l’aéroport Charles-de-Gaulle. Cours et entraînement ont lieu sur le même site.</p>
${i('domaine', 1)}
<section><h2>Les installations de golf</h2>
${table(['Équipement', 'Caractéristiques'], [
 ['Parcours', '18 trous, par 72, 6 515 mètres, dessiné par Michel Niedbala'],
 ['Practice', '26 postes, sur tapis et sur herbe, en partie couverts'],
 ['Pitch and putt', '6 trous'],
 ['Greens d’entraînement', '2 putting greens et une zone d’approche'],
 ['Analyse', '2 simulateurs TrackMan, SAM PuttLab, WellPutt, Smart2Move'],
 ['Préparation physique', 'Salle de sport équipée']
])}
<p>Le golf a ouvert en septembre 2020 et se joue toute l’année. Le détail des séances est sur la page [[golf|programme golf]].</p>${i('practice')}</section>
<section><h2>Les espaces d’études</h2><p>Le club-house abrite des salles de formation, un restaurant, un bar et l’Académie Jean Van de Velde. Chaque étudiant a accès aux infrastructures sportives du campus, selon les horaires du golf, et dispose d’un casier personnel.</p>${i('salle')}${i('restaurant')}<div class="galerie">${i('practiceCouvertPgb',0,'galerie')}${i('panierBalles',0,'galerie')}</div></section>
<section><h2>Pourquoi un campus sur un golf change le quotidien</h2>
<ul><li><strong>Moins de trajets :</strong> l’étudiant passe du practice à la salle de cours à pied.</li><li><strong>Plus de pratique :</strong> il peut travailler son putting entre deux cours ou en fin de journée.</li><li><strong>Un terrain d’observation :</strong> accueil, boutique, restauration, entretien du parcours et événements se déroulent sous ses yeux.</li></ul>
<p>Cette proximité sert autant le [[pilier|cursus sport-études golf]] que la découverte des métiers d’un club.</p></section>
<section><h2>S’entraîner toute l’année</h2>
<p>Une partie du practice est couverte et la structure intérieure abrite les simulateurs. Les séances peuvent donc continuer quand il pleut ou que les journées raccourcissent. En intérieur, le travail porte sur les données de vol de balle et le putting. En extérieur, il porte sur les trajectoires, les approches et la stratégie.</p></section>
<section><h2>Se loger près du campus</h2>
<p>Le logement n’est pas compris dans les frais de scolarité. L’école indique qu’une option est disponible. Demandez le type de logement, le prix, la distance au golf et les moyens de transport avant de signer un bail. Pensez à intégrer cette dépense à votre [[tarifs|budget d’études]].</p></section>
<section><h2>Un campus accessible</h2><p>Les installations sont accessibles aux joueurs en situation de handicap. L’engagement de l’école est détaillé dans sa <a href="${PDF.accessibilite}">politique d’accessibilité (PDF)</a>.</p></section>
<section><h2>Adresse du campus</h2><p>Golf International de Roissy<br>Allée du Golf<br>95700 Roissy-en-France</p></section>
<section><h2>Venir au campus</h2><p>Le golf est à proximité des grands axes et de l’aéroport Paris-Charles-de-Gaulle. Pour découvrir le campus en conditions réelles, participez à une [[jpo|journée d’immersion]] : train ou avion pris en charge et chauffeur à la gare ou à l’aéroport pour les candidats à l’admission. Vous pouvez aussi [[contact|contacter l’équipe]].</p></section>
${cta(L)}`),

P('reseau', '/fr/le-reseau-pgb-school/', 'Réseau et entreprises',
 'Réseau golf et entreprises de PGB School',
 'Clubs, équipementiers, marques et dirigeants : comment le réseau de PGB School aide les étudiants à trouver un stage, une alternance ou un premier emploi.',
 'Le réseau de PGB School dans le golf et l’entreprise', `
<p>Le golf est un secteur où les recrutements passent beaucoup par les relations. PGB School met ses étudiants en contact avec des clubs, des équipementiers et des dirigeants tout au long de la formation.</p>
<section><h2>Les acteurs du golf</h2><p>L’école travaille avec des golfs, des équipementiers, des revendeurs et des médias spécialisés. Ses étudiants s’entraînent dans un golf en activité, avec les équipes qui le font fonctionner. C’est un poste d’observation concret sur les [[metiers|métiers du golf]].</p></section>
<section><h2>Le comité de perfectionnement</h2><p>Des chefs d’entreprise, des cadres dirigeants et des entrepreneurs se réunissent une fois par an avec l’école. Ils examinent le programme, l’insertion professionnelle et le volet sportif, afin de garder la formation proche des besoins du marché.</p></section>
<section><h2>Les contacts à l’étranger</h2><p>Les séjours au Royaume-Uni, à Dubaï, en Europe et aux États-Unis sont l’occasion de rencontrer des professionnels du golf et des entrepreneurs. Voir les [[international|séjours à l’étranger]].</p></section>
<section><h2>Stages et alternance</h2><p>Les étudiants du [[bba|BBA]] peuvent faire un stage facultatif de 2 à 6 mois chaque année. Les titulaires d’un bac+2 peuvent choisir l’[[alternance|alternance en club]], proposée dans des golfs partenaires dans toute la France.</p></section>
<section><h2>Le PGB Open : organiser un tournoi</h2>
<p>Les étudiants participent chaque année à l’organisation du PGB Open, un tournoi réservé aux golfeurs de 16 à 18 ans. Ils rencontrent à cette occasion des clubs, des partenaires et des familles. C’est un premier projet concret à présenter à un recruteur dans l’événementiel sportif.</p></section>
<section><h2>L’association sportive du golf</h2>
<p>Les étudiants rejoignent l’Association sportive du Golf International de Roissy (ASGIR). Ils y côtoient des membres du club aux métiers variés. Une partie de golf dure plusieurs heures : elle laisse le temps de vraies conversations.</p></section>
<section><h2>Comment tirer parti de ce réseau ?</h2><ul>
<li><strong>Préparez une présentation courte :</strong> qui vous êtes, ce que vous étudiez, ce que vous cherchez.</li><li><strong>Demandez un conseil avant un stage.</strong> La réponse est plus souvent positive.</li><li><strong>Gardez le contact :</strong> un message après une rencontre suffit, s’il est précis.</li><li><strong>Tenez vos engagements.</strong> Dans un secteur où beaucoup de gens se connaissent, la réputation circule vite.</li></ul></section>
<section><h2>Devenir partenaire</h2><p>Vous dirigez un golf, une marque ou une entreprise liée au sport ? Vous pouvez accueillir un stagiaire, recruter un alternant, intervenir en cours ou soutenir un étudiant. Écrivez à ${mail}.</p></section>
${cta(L)}`),

P('ecole', '/fr/ecole/', 'L’école et l’équipe',
 'L’école et l’équipe de Paris Golf Business School',
 'Projet pédagogique, direction, encadrement sportif et parrains : qui est derrière PGB School, l’école qui associe management et golf aux portes de Paris.',
 'L’école : son projet et son équipe', `
<p>Paris Golf Business School, ou PGB School, est une école supérieure qui associe management et golf. Elle accompagne des jeunes golfeurs qui veulent un diplôme et un niveau de jeu, sans devoir choisir entre les deux.</p>
<section><h2>Trois piliers</h2><h3>Le golf</h3><p>Environ 300 heures de pratique encadrée par an, hors tournois, avec l’Académie Jean Van de Velde. Voir le [[golf|programme golf]].</p>
<h3>Le management et l’entrepreneuriat</h3><p>De 260 à 300 heures de cours par an, en anglais, dans le cadre du [[bba|BBA]].</p>
<h3>L’international</h3><p>Six semaines d’immersion par an. Voir les [[international|séjours à l’étranger]].</p></section>
<section><h2>La direction et l’encadrement</h2>
<h3>Cédric Bouvier, directeur</h3>${i('bouvier')}<p>Il dirige PGB School et sa pédagogie. Il est aussi le référent handicap de l’école.</p>
<h3>Daniel Duchêne, directeur sportif</h3>${i('duchene')}<p>Professionnel PGA, il dirige l’Académie Jean Van de Velde et le programme d’entraînement des étudiants.</p>
<h3>Karine Espinasse, préparation mentale</h3><p>Elle accompagne les étudiants dans la gestion de la pression et la préparation des compétitions.</p></section>
<section><h2>Les parrains de l’école</h2>
<h3>Jean Van de Velde</h3>${i('vandevelde')}<p>Golfeur professionnel international et fondateur de l’académie qui porte son nom.</p>
<h3>Adrien Zavaroni</h3>${i('zavaroni')}<p>Directeur du Golf International de Roissy, où se trouve le [[campus|campus]].</p>
<h3>Vincent Helly</h3>${i('helly')}<p>Champion de France de paragolf.</p></section>
<section><h2>Les valeurs de l’école</h2>${i('intervenantParcours')}
<h3>L’excellence</h3><p>Le golf et les études demandent la même chose : un travail régulier, mesuré et corrigé.</p>
<h3>L’écoute</h3><p>Chaque étudiant arrive avec un niveau de jeu et un projet différents. L’école met en avant un accompagnement personnalisé.</p>
<h3>L’esprit d’entreprise</h3><p>Les étudiants apprennent à créer et à diriger une activité, dans le sport ou dans un autre domaine.</p></section>
<section><h2>Fiche d’identité</h2>
${table(['Information', 'Détail'], [
 ['Nom', 'Paris Golf Business School, ou PGB School'], ['Statut', 'Établissement d’enseignement supérieur technique privé, selon l’école'], ['Société', 'SAS, SIREN 939 424 727'], ['Campus', 'Golf International de Roissy, Allée du Golf, 95700 Roissy-en-France'], ['Partenaire sportif', 'Académie Jean Van de Velde'], ['Langue des cours du BBA', 'Anglais'], ['Certification', 'Organisme de formation signalé comme certifié Qualiopi par <a href="https://annuaire-entreprises.data.gouv.fr/entreprise/939424727" rel="noopener">l’Annuaire des entreprises</a>']
])}</section>
<section><h2>À ne pas confondre</h2><p>PGB School n’est ni un club de golf, ni un centre de formation de moniteurs. C’est une école de management dont le cursus intègre l’entraînement. Pour enseigner le golf, consultez les [[metiers|diplômes de l’enseignement du golf]].</p></section>
<section><h2>Une école ouverte aux paragolfeurs</h2><p>La formation est accessible aux golfeurs en situation de handicap. Pour préparer votre venue, contactez l’école au ${tel}.</p></section>
<section><h2>Ils parlent de nous</h2><p><a href="https://golfbusinessnews.com/news/training-and-education/paris-golf-business-school-tees-off-for-2026-academic-year/" rel="noopener">Golf Business News : la rentrée 2026 de Paris Golf Business School (en anglais)</a></p></section>
${cta(L)}`),

P('admission', '/fr/processus-dadmission/', 'Admission',
 'Admission PGB School : étapes, critères et dates',
 'Candidater à PGB School hors Parcoursup : pièces du dossier, étapes, critères du jury, dates du comité d’admission et conditions pour les bacheliers et bac+2.',
 'Admission à PGB School : étapes et critères', `
<p>La candidature à PGB School se fait directement auprès de l’école, hors Parcoursup. Le comité d’admission se réunit le premier mardi de chaque mois, de septembre à juillet, hors vacances scolaires.</p>
<section><h2>Les quatre étapes</h2>${i('etudiantePortrait')}
<h3>1. Préparer le dossier</h3><p>Réunissez votre CV, une lettre de motivation et votre diplôme le plus élevé ou votre dernier relevé de notes. Remplissez ensuite le [[dossier|formulaire de candidature]].</p>
<h3>2. Étude du dossier</h3><p>Un dossier complet est transmis au comité suivant. S’il manque une pièce, vous recevez un e-mail et disposez de 14 jours ouvrés pour le compléter.</p>
<h3>3. Entretien éventuel</h3><p>Le jury peut demander un entretien en visioconférence de 25 à 45 minutes. Il s’appuie sur un test de personnalité et sert à comprendre vos motivations.</p>
<h3>4. Décision</h3><p>Vous recevez la décision par e-mail, avec les étapes d’inscription. En cas de refus, l’école vous propose une autre orientation. Un dossier jugé non conforme aux critères ne peut pas être représenté la même année.</p></section>
<section><h2>Conditions d’entrée</h2>
${table(['Programme', 'Condition'], [
 ['[[bba|BBA]] après le bac', 'Bac ou diplôme équivalent'],
 ['[[bba|BBA]] après un bac+2', 'BTS, BUT (ex-DUT) ou diplôme équivalent'],
 ['[[prepa|Année préparatoire]]', 'Index WHS inférieur à 20, sans condition de diplôme'],
 ['[[alternance|Alternance]]', 'Bac+2 ou équivalent']
])}
<p>${E.indexMinimumBBA ? `Pour le BBA aussi, l’index WHS doit être inférieur à ${E.indexMinimumBBA}. Si vous n’avez pas encore ce niveau, contactez les admissions : ${mailA}.` : `Un index minimum est aussi demandé pour le BBA. Renseignez-vous auprès des admissions : ${mailA}.`}</p></section>
<section><h2>Les pièces à préparer</h2>
<ul><li>CV et lettre de motivation.</li><li>Relevés de notes des années précédentes.</li><li>Diplôme du bac ou équivalent, dès que vous l’avez.</li><li>Attestations sportives : licence, index, classements.</li><li>Pièce d’identité.</li><li>Justificatif de niveau d’anglais, issu d’un examen officiel, si vous résidez dans un pays francophone.</li></ul>
<p>Le [[dossier|formulaire de candidature en ligne]] demande les pièces principales. Gardez les autres prêtes : le comité peut les réclamer.</p></section>
<section><h2>La journée d’immersion, obligatoire avant l’inscription</h2>
<p>Avant toute inscription, chaque candidat vit une [[jpo|journée d’immersion]] sur le campus du Golf International de Roissy : entraînement avec l’Académie Jean Van de Velde, cours, déjeuner au club-house et échange avec l’équipe. C’est le meilleur moyen de vérifier que le rythme et le cadre vous conviennent.</p>
<p>Le déplacement est pris en charge par l’école : billet de train ou d’avion et chauffeur à l’arrivée, à la gare ou à l’aéroport. Les modalités exactes vous sont confirmées avec l’invitation, une fois votre dossier déposé.</p></section>
<section><h2>Calendrier conseillé</h2>
${table(['Période', 'À faire'], [['Septembre à novembre', 'Vivre une journée d’immersion sur le campus, passer un test d’anglais, réunir les bulletins'], ['Décembre à février', 'Déposer le dossier et passer l’entretien si le jury le demande'], ['Mars à mai', 'Finaliser l’inscription et chercher un logement'], ['Juin à juillet', 'Transmettre les résultats du bac et valider l’échéancier'], ['Septembre', 'Rentrée']])}
<p>Des dossiers sont étudiés jusqu’en juillet. Candidater tôt laisse simplement plus de temps pour le logement, le financement et un éventuel visa.</p></section>
<section><h2>Ce que regarde le jury</h2><ul>
<li><strong>La motivation :</strong> votre engagement dans le golf et votre envie de progresser.</li><li><strong>Le projet :</strong> la cohérence entre vos objectifs sportifs et professionnels.</li><li><strong>Le niveau scolaire :</strong> votre capacité à suivre un programme exigeant.</li><li><strong>L’anglais :</strong> un bon niveau, car les cours sont en anglais.</li></ul></section>
<section><h2>Réussir sa lettre de motivation</h2><p>Expliquez pourquoi vous choisissez cette école et pas une autre. Donnez des faits : index, tournois joués, projets menés, expériences en club. Montrez aussi ce que vous voulez faire si votre carrière de joueur ne se concrétise pas.</p></section>
<section><h2>Candidats en situation de handicap</h2><p>La formation est ouverte aux paragolfeurs. Signalez vos besoins d’aménagement dès la candidature.</p></section>
<section><h2>Préparer l’entretien</h2>
<p>L’entretien dure de 25 à 45 minutes, en visioconférence. Entraînez-vous à répondre simplement à ces questions :</p>
<ul><li>Pourquoi associer le golf et le management ?</li><li>Quel est votre objectif sportif pour les douze prochains mois ?</li><li>Racontez un échec en compétition et ce que vous en avez fait.</li><li>Où vous voyez-vous si le golf de haut niveau ne marche pas ?</li></ul>
<p>Les cours étant en anglais, préparez aussi une courte présentation dans cette langue.</p></section>
<section><h2>Étudiants internationaux</h2>
<p>Les cours étant en anglais, il n’est pas nécessaire de parler français pour suivre le BBA. Si vous venez d’un pays hors Union européenne, renseignez-vous tôt sur le visa étudiant auprès de <a href="https://www.campusfrance.org/fr" rel="noopener">Campus France</a>. Le tarif est différent : voir les [[tarifs|frais de scolarité UE et hors UE]].</p></section>
${faq(L, [
 ['Quel index faut-il pour entrer à PGB School ?', `Un index WHS inférieur à ${E.indexMinimumBBA || 20}, pour le BBA comme pour l’année préparatoire.`],
 ['Peut-on refaire une demande après un refus ?', 'Un dossier jugé non conforme aux critères ne peut pas être représenté la même année. Vous pouvez candidater à nouveau l’année suivante.'],
 ['Quand faut-il candidater ?', 'Dès le début de l’année scolaire qui précède la rentrée. Le comité se réunit chaque mois de septembre à juillet.'],
 ['Peut-on candidater en gardant ses vœux Parcoursup ?', 'Oui, les deux démarches sont indépendantes. Lisez notre guide [[g-parcoursup|golf et Parcoursup]].'],
 ['Combien coûte la candidature ?', `Des frais de dossier de ${e(T.dossier)}, non remboursables, sont demandés après l’admissibilité. Voir les [[tarifs|tarifs]].`]
])}
${cta(L)}`),

P('jpo', '/fr/live-webinar-jpo/', 'Journée d’immersion',
 'Journée d’immersion PGB School, campus golf de Roissy',
 'Vivre une journée d’immersion sur le campus golf de Roissy avant de candidater : entraînement, cours, équipe, train ou avion pris en charge et chauffeur à l’arrivée.',
 'Journée d’immersion sur le campus de Roissy', `
<p>Plutôt qu’une simple visite, Paris Golf Business School vous invite à vivre une journée d’immersion complète sur le campus du Golf International de Roissy, avant toute inscription. Vous partagez le quotidien des étudiants : entraînement avec l’Académie Jean Van de Velde, cours en anglais, déjeuner au club-house et échange avec l’équipe pédagogique et sportive.</p>
<p>Cette journée est obligatoire pour les candidats à l’admission. Le déplacement est pris en charge par l’école : billet de train ou d’avion et chauffeur qui vous accueille à la gare ou à l’aéroport. Les modalités exactes vous sont confirmées avec l’invitation, une fois votre dossier déposé.</p>
<section><h2>Prochaines dates</h2>${jpoFutures().length ? `<ul>${jpoFutures().map(j => `<li><time datetime="${j.debut}">${dateLongue(j.debut.slice(0, 10), L)}</time>${j.detail ? ' : ' + j.detail : ''}</li>`).join('')}</ul>` : `<p>La prochaine date sera annoncée ici. Laissez vos coordonnées dans le formulaire pour être prévenu, ou <a href="${E.rendezVous}" rel="noopener">réservez un appel de 30 minutes</a> avec l’école.</p>`}</section>
<section><h2>S’inscrire ou être prévenu</h2>${form('jpo', L)}</section>
<section><h2>Ce que vous pourrez voir</h2>${i('etudiantsTravail')}<ul><li>Le parcours, le practice et les simulateurs TrackMan.</li><li>Les salles de cours et le club-house.</li><li>L’équipe de l’école et de l’Académie Jean Van de Velde.</li></ul><p>Avant la visite, vous pouvez parcourir la page du [[campus|campus de Roissy]].</p></section>
<section><h2>Pour qui ?</h2><p>La journée d’immersion s’adresse aux lycéens, aux étudiants en réorientation et aux golfeurs étrangers qui envisagent de candidater. Les parents peuvent échanger avec l’équipe pendant la journée. Venez avec vos derniers bulletins et votre index : les échanges seront plus précis.</p></section>
<section><h2>Vous habitez loin ?</h2><p>C’est justement pour cela que le train ou l’avion est pris en charge, avec un chauffeur à l’arrivée. En attendant votre journée d’immersion, un appel de 30 minutes permet d’obtenir les premières informations. Vous pouvez aussi profiter d’un [[stage|stage golf et anglais sur le campus]] pour découvrir les lieux pendant une semaine.</p></section>
<section><h2>Les questions à préparer</h2><ul><li>Quel est l’intitulé exact du diplôme et qui le délivre ?</li><li>Combien d’étudiants compte chaque promotion ?</li><li>Que sont devenus les anciens étudiants ?</li><li>Quel est le budget complet d’une année, logement et compétitions compris ?</li></ul><p>Pour vous préparer, consultez les [[tarifs|tarifs]], les [[admission|étapes d’admission]] et le guide [[g-choisir|choisir son école de golf]].</p></section>`),

P('brochure', '/fr/telecharger-la-brochure/', 'Brochure',
 'Brochure PGB School : programmes golf et management',
 'Recevez la brochure de Paris Golf Business School : BBA golf et management, année préparatoire USA, programme d’entraînement, campus de Roissy et admission.',
 'Recevoir la brochure de PGB School', `
<p>La brochure présente les programmes de l’école, l’encadrement sportif et le campus. Remplissez le formulaire pour la recevoir.</p>${form('brochure', L)}
<section><h2>Ce que contient la brochure</h2><ul><li>Le [[bba|BBA golf et management]].</li><li>L’[[prepa|année préparatoire USA]].</li><li>Le [[golf|programme golf]] de l’Académie Jean Van de Velde.</li><li>Le [[campus|campus de Roissy]].</li></ul></section>
<section><h2>Ce que la brochure ne remplace pas</h2><p>Les tarifs, les destinations et les dates peuvent changer après l’impression. En cas de différence, demandez une confirmation écrite aux admissions. Les réponses les plus demandées sont réunies dans la [[faq|foire aux questions]].</p></section>
<section><h2>Vous préférez échanger de vive voix ?</h2><p><a href="${E.rendezVous}" rel="noopener">Réservez un appel de 30 minutes</a> ou appelez le ${tel}. Les prix sont aussi publiés sur la page [[tarifs|tarifs et financement]].</p></section>`),

P('dossier', '/fr/soumettre-votre-dossier-dadmission/', 'Dossier de candidature',
 'Déposer un dossier de candidature | PGB School',
 'Formulaire de candidature à Paris Golf Business School pour le BBA golf et management et l’année préparatoire. Préparez CV, lettre et relevés de notes.',
 'Déposer votre dossier de candidature', `
<p>Préparez votre CV, votre lettre de motivation et votre dernier diplôme ou relevé de notes. Les étapes sont expliquées sur la page [[admission|admission]].</p>${form('dossier', L)}<p>Une question ? Écrivez à ${mailA}.</p>`, { index: false }),

P('merci', '/fr/confirmation-reception-de-votre-brochure/', 'Demande reçue',
 'Votre demande de brochure est bien reçue | PGB School',
 'Votre demande de brochure a bien été reçue par Paris Golf Business School. Découvrez les prochaines étapes pour rejoindre l’école ou échanger avec l’équipe.',
 'Votre demande est bien reçue', `<p>Merci, vous allez recevoir la brochure par e-mail. Pensez à vérifier vos courriers indésirables.</p>${cta(L)}`, { index: false }),

P('communication', '/fr/ameliorer-sa-communication-et-son-organisation/', 'Formation communication',
 'Formation communication et organisation : 1 jour, 200 €',
 'Formation courte de 7 heures en présentiel pour mieux s’organiser et prendre la parole avec impact : objectifs, programme des 4 modules, tarif et inscription.',
 'Formation : améliorer sa communication et son organisation', `
<p>Cette formation d’une journée aide les professionnels à mieux organiser leur travail et à communiquer à l’oral avec plus de clarté. Elle s’adresse aux salariés, aux indépendants et aux porteurs de projet.</p>
${table(['Point clé', 'Détail'], [['Durée', '7 heures, soit 1 journée en présentiel'], ['Tarif', '200 € net de taxes'], ['Prérequis', 'Maîtrise de base des outils numériques et situation professionnelle qui demande de communiquer ou de gérer des activités'], ['Délai d’accès', 'Au moins 10 jours après la signature du contrat ou de la convention']])}
<section><h2>Objectifs</h2><ul><li>Planifier son travail avec des méthodes et des outils adaptés.</li><li>Atteindre des objectifs concrets et mesurables.</li><li>Prendre la parole avec aisance et structurer son message.</li><li>Renforcer son impact par le pitch, la voix et le langage non verbal.</li></ul></section>
<section><h2>Programme</h2>
<h3>Module 1 : structurer son organisation</h3><p>Construire un planning hebdomadaire avec un outil numérique, repérer ses freins et définir un objectif SMART.</p>
<h3>Module 2 : gérer ses priorités</h3><p>Appliquer une méthode comme la matrice d’Eisenhower, répartir ses tâches et suivre leur avancement.</p>
<h3>Module 3 : communiquer à l’oral</h3><p>Prendre la parole, construire un message en trois parties et réaliser un pitch de 30 secondes.</p>
<h3>Module 4 : consolider ses acquis</h3><p>Présenter un pitch de 3 minutes, recevoir un retour personnalisé et écrire son plan d’action.</p></section>
<section><h2>Méthodes et évaluation</h2><p>La journée alterne méthode, démonstrations, exercices et mises en situation. L’évaluation finale est orale. Un certificat de réalisation est remis à la fin.</p></section>
<section><h2>À qui sert cette formation ?</h2><ul><li>Au salarié qui passe d’une urgence à l’autre et veut reprendre la main sur son agenda.</li><li>À l’indépendant qui doit présenter son activité en peu de temps.</li><li>Au porteur de projet qui prépare un rendez-vous avec un partenaire ou un financeur.</li></ul>
<p>Elle est distincte des formations longues de l’école, comme l’[[alternance|alternance dans un golf]].</p></section>
<section><h2>Ce que vous rapportez au bureau</h2><p>Un planning hebdomadaire déjà construit, une liste de priorités classées, un pitch testé devant le groupe et un plan d’action écrit. Vous pouvez les utiliser dès le lendemain.</p></section>
<section><h2>Annulation et report</h2><p>Une annulation ou un report doit être demandé par e-mail au moins 10 jours calendaires avant la formation. Au-delà, des pénalités peuvent s’appliquer. Consultez les <a href="${PDF.cgv}">conditions générales de vente (PDF)</a>.</p></section>
<section><h2>Accessibilité et inscription</h2><p>La formation est accessible aux personnes en situation de handicap. Le référent est Cédric Bouvier, joignable au ${tel}. Pour vous inscrire, écrivez à ${mail} : un entretien permet de préciser vos besoins et de vérifier les prérequis.</p></section>`,
 { cours: { name: 'Améliorer sa communication et son organisation', description: 'Formation courte de 7 heures en présentiel : organisation du travail, gestion des priorités, prise de parole et pitch.', inLanguage: 'fr', offers: offre(200, 'Formation d’une journée, net de taxes'), hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Onsite', courseWorkload: 'PT7H' } } }),

P('contact', '/fr/contact/', 'Contact',
 'Contacter Paris Golf Business School (PGB School)',
 'Téléphone, e-mail, adresse et prise de rendez-vous : contactez PGB School pour une question sur le BBA golf, l’année préparatoire, l’alternance ou les stages.',
 'Contacter PGB School', `
<p>L’équipe répond aux futurs étudiants, aux parents, aux golfs et aux entreprises.</p>
${table(['Votre besoin', 'Contact'], [['Question générale', `${mail} ou ${tel}`], ['Candidature et admission', mailA], ['Échange de 30 minutes', `<a href="${E.rendezVous}" rel="noopener">Réserver un appel</a>`], ['Journée d’immersion', '[[jpo|Vivre une journée sur le campus]]'], ['Documentation', '[[brochure|Recevoir la brochure]]']])}
<section><h2>Le campus</h2>${i('ballesDetail')}<p>Paris Golf Business School est installée au Golf International de Roissy, Allée du Golf, 95700 Roissy-en-France, aux portes de Paris et à proximité de l’aéroport Paris-Charles-de-Gaulle. Voir le [[campus|campus golf de Roissy]] et la [[jpo|journée d’immersion]] pour venir le découvrir en conditions réelles.</p></section>
<section><h2>Pour recevoir une réponse utile</h2><p>Précisez votre situation en quelques lignes :</p><ul><li>Classe ou diplôme en cours, et année d’entrée souhaitée.</li><li>Index de golf et niveau d’anglais.</li><li>Programme visé : BBA, année préparatoire, alternance ou stage.</li><li>Vos questions sur le budget, le logement ou un aménagement lié à un handicap.</li></ul><p>Votre question est peut-être déjà traitée dans les [[faq|questions fréquentes sur PGB School]].</p></section>
<section><h2>Personnes en situation de handicap</h2><p>Le référent handicap est Cédric Bouvier. Vous pouvez le joindre au ${tel} pour préparer votre journée d’immersion ou votre candidature.</p></section>
<section><h2>Vous êtes un golf ou une entreprise</h2><p>Pour recruter un [[alternance|alternant]] ou proposer un partenariat, écrivez à ${mail}. La page [[reseau|réseau]] présente les différentes formes de collaboration.</p></section>`),

P('avis', '/fr/avis-temoignages/', 'Avis et résultats',
 'Avis sur Paris Golf Business School : témoignages vidéo',
 'Cinq étudiants de PGB School racontent en vidéo leur début d’année, leur progression d’index et leur projet universitaire aux États-Unis.',
 'Avis et témoignages sur PGB School', `<p>Plutôt que de résumer leur expérience à leur place, nous laissons la parole à nos étudiants. Ces vidéos ont été tournées sur le campus, en début d’année pour les unes, après trois mois de cours et d’entraînement pour les autres. Cliquez sur une vidéo pour la regarder avec le son : rien ne se lance tout seul.</p>
<section><h2>Cinq étudiants racontent leur année</h2><p>Progression d’index, accompagnement des entraîneurs, ambiance de la promotion, projet d’université américaine : chacun raconte ce qui compte le plus pour lui, avec ses mots.</p>${temoignages(L, true)}</section>
<section><h2>Ce que ces témoignages montrent</h2><p>Trois fils reviennent d’une vidéo à l’autre. D’abord la progression mesurée : un index qui descend de 14,7 à 9,9, de 12,9 à 10,7 ou de 4,7 à 2,9, chiffres donnés par les étudiants eux-mêmes. Ensuite l’encadrement : Daniel, l’entraîneur, est cité nommément pour ses conseils et sa pédagogie, dans le cadre du [[golf|programme golf encadré au quotidien]]. Enfin la vie de promotion : des étudiants qui se connaissent, s’entraînent ensemble et créent des liens dès les premières semaines, comme le montre aussi la page [[ecole|l’école et son équipe]].</p><p>Ces résultats sont ceux de ces étudiants, sur la période qu’ils décrivent : ils ne promettent pas la même progression à tout le monde. Le niveau de départ, l’assiduité à l’entraînement et les objectifs de compétition comptent autant que les infrastructures.</p></section>
<section><h2>Vérifier sur place plutôt que nous croire</h2><p>Un témoignage donne une idée de l’ambiance, pas une certitude. Le meilleur moyen de vous faire votre propre avis reste de passer une journée avec nos étudiants et nos entraîneurs, sur le practice et le parcours de Roissy, lors d’une [[jpo|journée d’immersion sur le campus]]. Vous pourrez leur poser vos questions directement, ainsi qu’à l’équipe pédagogique, avant de déposer votre dossier.</p></section>
${cta(L)}`),

P('mentions', '/fr/mentions-legales/', 'Mentions légales', 'Mentions légales | Paris Golf Business School',
 'Mentions légales du site de Paris Golf Business School (PGB School) : éditeur, contact, hébergement, propriété intellectuelle et conditions d’utilisation.', 'Mentions légales', `
<section><h2>Éditeur du site</h2><p>${[M.raisonSociale || E.nom, M.formeJuridique, M.capital && `capital : ${M.capital}`, M.siren && `SIREN : ${M.siren}`, M.tva && `TVA : ${M.tva}`, M.nda && `Déclaration d’activité enregistrée sous le numéro ${M.nda}. Cet enregistrement ne vaut pas agrément de l’État.`].filter(Boolean).join('<br>')}<br>${E.adresse.rue}, ${E.adresse.cp} ${E.adresse.ville}<br>${mail}<br>${tel}</p>${M.directeurPublication ? `<p>Directeur de la publication : ${M.directeurPublication}</p>` : ''}</section>
${M.hebergeur ? `<section><h2>Hébergeur</h2><p>${M.hebergeur}</p></section>` : ''}
<section><h2>Propriété intellectuelle</h2><p>Les textes, images et logos de ce site sont protégés. Toute reproduction demande une autorisation préalable.</p></section>
<section><h2>Conditions générales</h2><p><a href="${PDF.cgv}">Conditions générales de vente (PDF)</a></p></section>`, { index: false }),

P('confidentialite', '/fr/politique-confidentialite/', 'Confidentialité', 'Politique de confidentialité | Paris Golf Business School',
 'Comment Paris Golf Business School utilise les données transmises par les formulaires du site, les cookies de mesure d’audience, et comment exercer vos droits.', 'Politique de confidentialité', `
<section><h2>Données collectées</h2><p>Nous recevons les informations que vous saisissez dans nos formulaires : identité, coordonnées, niveau d’études et message. Elles servent à répondre à votre demande et à traiter votre candidature.</p></section>
<section><h2>Outils utilisés</h2><p>Les formulaires sont fournis par HubSpot et Google Forms. Les rendez-vous passent par Calendly. La mesure d’audience passe par Google Tag Manager, uniquement après votre accord.</p></section>
<section><h2>Cookies</h2><p>Vous pouvez accepter ou refuser les cookies de mesure d’audience, puis changer d’avis avec le bouton « Gérer les cookies » en bas de page.</p></section>
<section><h2>Vos droits</h2><p>Vous pouvez demander l’accès, la rectification ou l’effacement de vos données à ${mail}. Vous pouvez aussi saisir la <a href="https://www.cnil.fr/" rel="noopener">CNIL</a>.</p></section>`, { index: false }),

P('404', '/404.html', 'Page introuvable', 'Page introuvable | Paris Golf Business School', 'Cette page n’existe pas ou plus. Retrouvez les programmes golf et études de Paris Golf Business School depuis cette page.', 'Page introuvable', `
<p>Cette page n’existe plus ou a changé d’adresse. Voici les pages les plus utiles pour retrouver votre chemin.</p>
<section><h2>En français</h2><ul><li>[[home|Accueil de Paris Golf Business School]]</li><li>[[pilier|Sport-études golf post-bac]]</li><li>[[bba|BBA golf et management]]</li><li>[[brochure|Recevoir la brochure]]</li><li>[[dossier|Déposer un dossier de candidature]]</li><li>[[contact|Contact]]</li></ul></section>
<section lang="en"><h2>In English</h2><p lang="en">This page no longer exists or has moved. Start again from the English pages below.</p><ul lang="en"><li><a href="/" hreflang="en">English home page</a></li><li><a href="/the-academic-journey/" hreflang="en">BBA in business and golf</a></li><li><a href="/download-the-brochure/" hreflang="en">Get the brochure</a></li><li><a href="/contact/" hreflang="en">Contact us in English</a></li></ul></section>`, { index: false })
];
