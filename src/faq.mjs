// Page FAQ, en français et en anglais.
// Chaque réponse se comprend seule : elle nomme l'école, commence par la réponse, puis donne le détail et un lien.
import { E, euro, table, cta } from './outils.mjs';
import { PDF } from './images.mjs';
const T = E.tarifs, S = E.stage, ix = E.indexMinimumBBA || '20';
const mail = `<a href="mailto:${E.email}">${E.email}</a>`, mailA = `<a href="mailto:${E.emailAdmission}">${E.emailAdmission}</a>`;
const ANNUAIRE = 'https://annuaire-entreprises.data.gouv.fr/entreprise/939424727', RNCP = 'https://www.francecompetences.fr/recherche/rncp/38666/', PCSA = 'https://www.jacksonlewis.com/insights/congress-passes-protect-college-sports-act-presidents-desk';
const f = n => euro(n), g = n => euro(n, 'en');

const FR = [
['ecole', 'L’école', [
 ['qu-est-ce-que-pgb-school', 'Qu’est-ce que Paris Golf Business School ?', `Paris Golf Business School, ou PGB School, est une école privée qui associe des études de management et un entraînement de golf encadré. Son programme principal est un BBA de quatre ans, enseigné en anglais. Les étudiants s’entraînent avec l’Académie Jean Van de Velde, au Golf International de Roissy, près de Paris. En savoir plus sur [[ecole|le projet et l’équipe de PGB School]].`],
 ['ou-se-trouve-pgb-school', 'Où se trouve PGB School ?', `Le campus de PGB School est au Golf International de Roissy, Allée du Golf, 95700 Roissy-en-France, près de l’aéroport Paris-Charles-de-Gaulle. Les cours et les entraînements ont lieu sur le [[campus|campus de Roissy]].`],
 ['qui-dirige-pgb-school', 'Qui dirige PGB School ?', 'Cédric Bouvier dirige PGB School. Daniel Duchêne, professionnel PGA, est le directeur sportif et encadre le programme d’entraînement. L’école a pour parrains Jean Van de Velde, Adrien Zavaroni et Vincent Helly.'],
 ['ecole-publique-ou-privee', 'PGB School est-elle une école publique ou privée ?', `PGB School est une école privée, qui se présente comme un établissement d’enseignement supérieur technique privé. La société est une SAS immatriculée sous le SIREN 939 424 727. Ses informations officielles sont consultables dans <a href="${ANNUAIRE}" rel="noopener">l’Annuaire des entreprises</a>.`],
 ['certification-qualiopi', 'PGB School est-elle certifiée Qualiopi ?', `Oui, selon l’Annuaire des entreprises, un service de l’État, qui signale PGB School comme organisme de formation certifié Qualiopi. Cette certification porte sur la qualité du processus de formation. Elle ne signifie pas que le BBA est un diplôme d’État.`],
 ['difference-academie-jean-van-de-velde', 'Quelle est la différence entre PGB School et l’Académie Jean Van de Velde ?', 'PGB School est l’école : elle organise les études, l’admission et le cursus. L’Académie Jean Van de Velde est son partenaire sportif : elle encadre l’entraînement de golf des étudiants. Les deux sont présentes au Golf International de Roissy.']
]],
['formations', 'Les formations et le diplôme', [
 ['formations-proposees', 'Quelles formations propose PGB School ?', `PGB School propose quatre parcours : un [[bba|BBA golf et management]] en quatre ans, une [[prepa|année préparatoire aux universités américaines]], une [[alternance|alternance dans un golf]] après un bac+2 et des [[stage|stages de golf et d’anglais]] d’une semaine. Elle propose aussi une formation courte d’une journée en communication.`],
 ['duree-du-bba', 'Combien de temps dure le BBA de PGB School ?', 'Le BBA de PGB School dure quatre ans après le bac et représente 1 120 heures de cours : 300 heures par an les deux premières années, puis 260 heures par an. Une entrée est possible après un bac+2.'],
 ['diplome-du-bba', 'Quel est le statut du diplôme de BBA ?', E.diplome.reconnaissanceFr || `PGB School présente son BBA comme un diplôme international de niveau bac+4. Avant de vous inscrire, demandez par écrit l’intitulé exact du diplôme, l’organisme qui le délivre et son éventuelle inscription au RNCP. Écrivez pour cela à ${mailA}.`],
 ['matieres-enseignees', 'Quelles matières étudie-t-on à PGB School ?', 'Le BBA de PGB School couvre le marketing, la vente, la finance, le droit des affaires, la gestion de projet, la stratégie, l’analyse de données, le management et l’entrepreneuriat. Les deux dernières années approfondissent le commerce international, la gestion des risques, l’innovation et le financement d’entreprise.'],
 ['langue-des-cours', 'Les cours sont-ils en anglais ?', 'Oui, tous les cours du BBA de PGB School sont donnés en anglais. L’alternance, elle, prépare un titre professionnel français avec des cours en ligne.'],
 ['stage-en-entreprise', 'Y a-t-il des stages en entreprise pendant le BBA ?', 'Oui, mais ils sont facultatifs. L’année comprend une période de projet personnel de deux à quatre mois, que l’étudiant peut utiliser pour un stage, des tournois ou un engagement associatif.'],
 ['sejours-a-l-etranger', 'Les étudiants partent-ils à l’étranger ?', 'Oui, le BBA de PGB School prévoit chaque année environ six semaines à l’étranger. Les destinations présentées sont le Royaume-Uni, Dubaï, l’Espagne et l’Italie, puis les États-Unis. Elles peuvent changer selon les promotions. Voir le programme des [[international|six semaines d’immersion]].']
]],
['golf', 'Le golf et l’entraînement', [
 ['heures-de-golf-par-semaine', 'Combien d’heures de golf par semaine à PGB School ?', 'Les étudiants du BBA ont jusqu’à 12 heures de golf encadré par semaine, soit environ 300 heures par an hors tournois. En année préparatoire, le volume annoncé est de 6 heures d’entraînement par semaine, plus les compétitions.'],
 ['semaine-type', 'À quoi ressemble une semaine à PGB School ?', 'L’entraînement de golf et les cours sont intégrés dans la même journée sur le campus, en petits groupes, avec des temps réservés aux compétitions et aux tournois. Ce rythme concerne les étudiants du BBA pendant leurs sept mois environ de présence à Roissy. L’emploi du temps précis est construit avec l’équipe sportive et n’est pas publié.'],
 ['index-demande', 'Quel index de golf faut-il pour entrer à PGB School ?', `Il faut un index WHS inférieur à ${ix}, pour le BBA comme pour l’année préparatoire. L’alternance en club ne demande pas de niveau de jeu précis. Si votre index est proche de la limite, contactez les admissions avant de renoncer.`],
 ['equipements', 'Quels équipements les étudiants utilisent-ils ?', 'Les étudiants de PGB School disposent d’un parcours de 18 trous, d’un practice de 26 postes en partie couvert, d’un pitch and putt de 6 trous et de deux putting greens. Ils utilisent aussi deux simulateurs TrackMan, SAM PuttLab, WellPutt et une salle de sport. Voir le [[golf|contenu des entraînements]].'],
 ['devenir-golfeur-professionnel', 'Peut-on devenir golfeur professionnel après PGB School ?', 'C’est possible, mais aucune école ne peut le garantir. PGB School offre un cadre d’entraînement et de compétition. Le cursus y associe des études de management, car très peu de joueurs vivent uniquement de leur jeu.'],
 ['paragolf', 'PGB School accueille-t-elle les paragolfeurs ?', `Oui, la formation est ouverte aux paragolfeurs et les locaux sont accessibles aux personnes à mobilité réduite. Cédric Bouvier est le référent handicap, joignable au ${E.telAffiche}. L’école publie sa <a href="${PDF.accessibilite}">politique d’accessibilité (PDF)</a>.`]
]],
['admission', 'L’admission', [
 ['comment-s-inscrire', 'Comment s’inscrire à PGB School ?', 'La candidature se fait directement auprès de PGB School, hors Parcoursup. Vous envoyez un CV, une lettre de motivation et votre dernier diplôme ou relevé de notes. Le comité étudie le dossier et peut vous proposer un entretien en visioconférence. Voir les [[admission|quatre étapes de la candidature]].'],
 ['parcoursup', 'PGB School est-elle sur Parcoursup ?', 'Non, PGB School recrute hors Parcoursup. Vous pouvez candidater à l’école et garder vos vœux sur la plateforme, car les deux démarches sont indépendantes. Notre guide explique comment [[g-parcoursup|combiner Parcoursup et une école de golf]].'],
 ['date-limite', 'Quand faut-il candidater ?', 'Le comité d’admission de PGB School se réunit le premier mardi de chaque mois, de septembre à juillet, hors vacances scolaires. La rentrée a lieu en septembre. Déposer son dossier à l’automne ou en hiver laisse du temps pour le logement et le financement.'],
 ['niveau-d-anglais', 'Quel niveau d’anglais faut-il ?', 'Il faut un bon niveau d’anglais, puisque les cours du BBA sont donnés dans cette langue. PGB School demande un justificatif issu d’un examen officiel aux candidats qui résident dans un pays francophone. Le score minimum n’est pas publié : demandez-le aux admissions.'],
 ['entree-apres-bac-2', 'Peut-on entrer à PGB School après un bac+2 ?', 'Oui, deux voies existent. Le BBA accepte des candidats titulaires d’un BTS, d’un BUT (ex-DUT) ou d’un diplôme équivalent. L’alternance dans un golf s’adresse aussi aux bac+2 et mène à un titre professionnel de niveau bac+3.'],
 ['etudiants-etrangers', 'Les étudiants étrangers peuvent-ils candidater ?', 'Oui, PGB School accueille des étudiants internationaux et le français n’est pas nécessaire pour suivre le BBA. Les candidats hors Union européenne paient un tarif différent et doivent prévoir les démarches de visa.'],
 ['visiter-l-ecole', 'Peut-on visiter l’école avant de s’inscrire ?', 'Oui, et c’est même obligatoire avant l’inscription : PGB School organise une [[jpo|journée d’immersion à Roissy]], avec train ou avion pris en charge et chauffeur à la gare ou à l’aéroport. Vous pouvez aussi demander un appel de 30 minutes avec l’équipe, ou découvrir le campus pendant un stage d’une semaine.']
]],
['tarifs', 'Les prix et le financement', [
 ['prix-de-pgb-school', 'Combien coûte PGB School ?', `Le BBA de PGB School coûte ${f(T.bbaUE)} par an pour un étudiant de l’Union européenne et ${f(T.bbaHorsUE)} hors UE, selon les tarifs ${T.annee}. L’année préparatoire coûte ${f(T.prepa)}, ou ${f(T.prepa + T.prepaOption)} avec l’option internationale. Consultez la [[tarifs|grille complète des tarifs]].`],
 ['frais-non-compris', 'Qu’est-ce qui n’est pas compris dans les frais de scolarité ?', `Les frais de scolarité de PGB School ne comprennent pas le logement, l’équipement, les dépenses de compétition et les transports. Des frais de dossier de ${f(T.dossier)}, non remboursables, s’ajoutent après l’admissibilité.`],
 ['paiement-en-plusieurs-fois', 'Peut-on payer en plusieurs fois ?', 'Oui, les frais de scolarité de PGB School peuvent être réglés en 1, 3 ou 5 fois. L’échéancier débute en juillet, avant la rentrée de septembre.'],
 ['bourses', 'Existe-t-il une bourse à PGB School ?', 'Oui, PGB School attribue une bourse au mérite. Elle prend en compte les résultats scolaires, les performances sportives et l’implication dans des projets. Le montant n’est pas publié. L’école aide aussi à préparer un dossier de prêt et à chercher des sponsors.'],
 ['logement', 'L’école propose-t-elle un logement ?', 'PGB School indique qu’une option de logement est disponible, en plus des frais de scolarité. Le prix et l’emplacement ne sont pas publiés : demandez-les aux admissions avant de vous engager.']
]],
['etats-unis', 'Étudier et jouer aux États-Unis', [
 ['objectif-de-l-annee-preparatoire', 'À quoi sert l’année préparatoire de PGB School ?', 'Elle prépare un golfeur à intégrer une université américaine. De septembre à avril, elle combine la préparation au SAT et au TOEFL, l’entraînement de golf et des compétitions. Elle est ouverte sans condition de diplôme.'],
 ['bourse-americaine-garantie', 'L’année préparatoire garantit-elle une bourse américaine ?', 'Non, aucune préparation ne peut garantir une bourse. Chaque université décide selon les résultats en tournoi, le dossier scolaire et les places dans l’équipe. Notre guide détaille les [[g-bourse|étapes pour obtenir une bourse de golf]].'],
 ['limite-joueurs-internationaux', 'Les équipes américaines vont-elles limiter les joueurs internationaux ?', `C’est probable. Le Congrès américain a adopté le Protect College Sports Act le 20 décembre 2026. Au 22 décembre, le texte attendait la signature du président. À partir du 1er juillet 2029, une équipe de moins de dix joueurs n’aurait droit qu’à un joueur international. Source : <a href="${PCSA}" rel="noopener">Jackson Lewis, en anglais</a>.`]
]],
['metiers', 'L’alternance et les métiers du golf', [
 ['debouches', 'Quels métiers peut-on exercer après PGB School ?', 'Le BBA de PGB School prépare à des postes de gestion, de vente et de développement : responsable commercial, chargé d’affaires, manager, entrepreneur ou, avec de l’expérience, directeur d’une structure golfique. Ces compétences sont aussi utiles hors du golf.'],
 ['devenir-moniteur', 'PGB School forme-t-elle des moniteurs de golf ?', 'Non. Pour enseigner le golf contre rémunération en France, il faut un diplôme adapté, comme le BPJEPS ou le DEJEPS mention golf. PGB School n’y prépare pas. Notre page présente [[metiers|les diplômes et métiers du golf]].'],
 ['alternance-fonctionnement', 'Comment fonctionne l’alternance golf ?', `L’apprenti travaille quatre jours par semaine dans un golf et suit un jour de cours en ligne. Il prépare le titre professionnel « Responsable d’établissement marchand », de niveau bac+3, inscrit au RNCP sous <a href="${RNCP}" rel="noopener">le numéro 38666</a>. La formation est gratuite pour l’apprenti, qui reçoit un salaire.`],
 ['diplome-directeur-de-golf', 'Quelles études pour devenir directeur de golf ?', 'L’Onisep situe le niveau minimum à bac+3 pour le métier de directeur de golf. Une formation en gestion ou en management, complétée par une expérience en club, constitue un parcours cohérent. La maîtrise de deux langues étrangères est souvent recommandée.']
]],
['stages', 'Les stages golf et anglais', [
 ['public-des-stages', 'À qui s’adressent les stages golf et anglais ?', 'Les stages de PGB School existent en deux formules : une pour les moins de 18 ans et une pour les adultes. Ils durent une semaine, au Golf International de Roissy, avec un test d’anglais le premier jour et un tournoi de clôture.'],
 ['prix-du-stage', 'Combien coûte un stage golf et anglais ?', `Le stage de la ${S.reference} coûtait ${f(S.tarif)} TTC en pension complète, ou ${f(S.tarifAnticipe)} en réservation anticipée. Le prix des prochaines sessions sera confirmé à l’ouverture des inscriptions.`]
]]];

const EN = [
['school', 'The school', [
 ['what-is-pgb-school', 'What is Paris Golf Business School?', 'Paris Golf Business School, or PGB School, is a private school near Paris that combines business studies with coached golf training. Its main programme is a four-year BBA taught in English. Students train with the Jean Van de Velde Academy. Read more [[ecole|about the school and its team]].'],
 ['where-is-pgb-school', 'Where is PGB School?', `The PGB School campus is at Golf International de Roissy, Allée du Golf, 95700 Roissy-en-France, close to Paris Charles de Gaulle Airport. Classes and training take place on the [[campus|golf campus near Paris]].`],
 ['who-runs-pgb-school', 'Who runs PGB School?', 'Cédric Bouvier is the director of PGB School. Daniel Duchêne, a PGA professional, is the sports director. Jean Van de Velde, Adrien Zavaroni and Vincent Helly are the school’s patrons.'],
 ['language', 'Are classes at PGB School taught in English?', 'Yes, all BBA classes at PGB School are in English. You do not need French to follow the degree, although basic French helps with daily life around Paris.'],
 ['para-golf', 'Does PGB School welcome para golfers?', `Yes, the programme is open to para golfers and the premises are accessible. Cédric Bouvier is the contact for students with disabilities, on ${E.telIntl}.`]
]],
['programmes', 'Programmes and degree', [
 ['programmes-offered', 'Which programmes does PGB School offer?', 'For international students, PGB School offers three options: a four-year [[bba|BBA in golf and business]], a [[prepa|preparatory year for US universities]] and one-week [[stage|golf and English camps]]. It also runs an apprenticeship in French golf clubs, which leads to a French professional qualification.'],
 ['bba-length', 'How long is the BBA?', 'The PGB School BBA takes four years after high school and includes 1,120 class hours. Students with two years of higher education can also apply.'],
 ['degree-status', 'What is the status of the BBA degree?', E.diplome.reconnaissanceEn || `PGB School presents its BBA as an international degree at bac+4 level, which means four years after high school. Before you enrol, ask ${mailA} for the exact title and the awarding body in writing. Then check how it is recognised in the country where you plan to work or study.`],
 ['trips-abroad', 'Do students travel abroad?', 'Yes, the BBA includes around six weeks abroad every year. The destinations presented are the United Kingdom, Dubai, Spain and Italy, then the United States. They may change between years. See the [[international|yearly golf trips]].'],
 ['internships', 'Are there internships?', 'Yes, internships are possible but optional. Each year includes two to four months for a personal project, which can be an internship, tournaments or volunteer work.'],
 ['careers', 'What jobs can you get with a golf business degree?', 'Graduates can aim for management, sales or business development roles in golf clubs, equipment brands, events and travel. The same skills are useful in other industries. Contacts made through the [[reseau|school’s golf network]] can help with a first job.'],
 ['teaching-golf', 'Can I teach golf in France after the BBA?', 'Not with the BBA alone. Teaching golf for pay in France requires a suitable qualification, such as the BPJEPS or DEJEPS with a golf speciality. PGB School does not prepare students for these diplomas.']
]],
['golf', 'Golf training', [
 ['golf-hours', 'How many hours of golf do students get?', 'BBA students have up to 12 coached hours a week, or around 300 hours a year without tournaments. In the preparatory year, the school announces 6 hours of training a week plus competitions.'],
 ['weekly-schedule', 'What is the weekly schedule?', 'Golf training and classes are integrated into the same day on campus, in small groups, with time set aside for competition. The exact timetable is built with the coaching team and is not published.'],
 ['golf-index', 'What golf index do you need for PGB School?', `You need a WHS index below ${ix} for both the BBA and the preparatory year. If you are close to the limit, contact admissions before you give up.`],
 ['facilities', 'What training facilities are available?', 'Students use an 18-hole course, a 26-bay driving range, a six-hole pitch and putt and two putting greens. Technology includes two TrackMan simulators, SAM PuttLab and WellPutt. See how they fit into the [[golf|weekly golf training]].']
]],
['admission', 'Admission', [
 ['how-to-apply', 'How do I apply to PGB School?', 'You apply directly to PGB School with a CV, a motivation letter and your latest diploma or transcript. The committee reviews your file and may invite you to a video interview. See the [[admission|application steps and documents]].'],
 ['when-to-apply', 'When can I apply?', 'The admissions committee meets on the first Tuesday of each month from September to July, outside school holidays. The academic year starts in September. If you need a visa, apply as early as you can.'],
 ['english-level', 'What level of English do I need?', 'You need a good level, because BBA classes are in English. Applicants who live in a French-speaking country must provide an official test result. The minimum score is not published, so ask the admissions team.'],
 ['visit', 'Can I visit the campus?', 'Yes. Before enrolling, applicants spend an [[jpo|immersion day on the Roissy campus]], with train or flight covered and a driver at the station or airport. You can also book a 30-minute call with the team.']
]],
['fees', 'Fees and housing', [
 ['cost', 'How much does PGB School cost?', `The BBA costs ${g(T.bbaUE)} a year for EU students and ${g(T.bbaHorsUE)} for non-EU students, based on ${T.annee} fees. The USA preparatory year costs ${g(T.prepa)}, or ${g(T.prepa + T.prepaOption)} with the international option. See [[tarifs|all fees and payment options]].`],
 ['not-included', 'What is not included in the fees?', `PGB School tuition does not cover housing, equipment, competition costs or transport. There is also a non-refundable application fee of ${g(T.dossier)}, due once you are eligible.`],
 ['instalments', 'Can I pay in instalments?', 'Yes, PGB School lets students pay tuition in 1, 3 or 5 instalments. Payments start in July, before the September intake.'],
 ['scholarships', 'Does PGB School offer scholarships?', 'Yes, PGB School has a merit scholarship based on academic results, sports performance and project involvement. The amount is not published.'],
 ['housing', 'Is housing available?', 'PGB School says that a housing option is available at extra cost. Ask admissions for the price and location before you commit.']
]],
['usa', 'College golf in the USA', [
 ['preparatory-year', 'What is the USA preparatory year?', 'It is a programme from September to April for golfers who want to join an American university. It combines SAT and TOEFL preparation, coached golf and competitions. No diploma is required to join.'],
 ['scholarship-guarantee', 'Does the preparatory year guarantee a US golf scholarship?', 'No, the PGB School preparatory year cannot guarantee a scholarship. Each American university decides, based on tournament results, grades and the places available on its team.'],
 ['international-cap', 'Will US college teams limit international golfers?', `Probably. Congress passed the Protect College Sports Act on 20 December 2026, and it was awaiting the President’s signature on 22 December. From 1 July 2029, teams of fewer than ten players could have only one international player. Source: <a href="${PCSA}" rel="noopener">Jackson Lewis</a>.`]
]]];

const corps = (l, groupes) => {
  const fr = l === 'fr', e = fr ? f : g;
  const intro = fr
    ? `<p>Paris Golf Business School (PGB School) est une école privée de management située au Golf International de Roissy, près de Paris. Elle associe un BBA de quatre ans en anglais et jusqu’à 12 heures de golf encadré par semaine. Cette page répond aux questions les plus courantes sur l’école, le diplôme, l’admission et les prix.</p>`
    : `<p>Paris Golf Business School (PGB School) is a private business school at Golf International de Roissy, near Paris. It combines a four-year BBA in English with up to 12 hours of coached golf a week. This page answers common questions about the school, the degree, admission and fees.</p>`;
  const faits = fr
    ? table(['Information', 'Réponse'], [['Programme principal', 'BBA golf et management, 4 ans'], ['Langue', 'Anglais'], ['Lieu', 'Golf International de Roissy, 95700 Roissy-en-France'], ['Golf', 'Jusqu’à 12 heures encadrées par semaine'], ['Index demandé', `WHS inférieur à ${ix}`], ['Prix du BBA', `${e(T.bbaUE)} par an (UE), ${e(T.bbaHorsUE)} hors UE, ${T.annee}`], ['Admission', 'Hors Parcoursup, sur dossier'], ['Contact', mailA]])
    : table(['Fact', 'Answer'], [['Main programme', 'BBA in business and golf, 4 years'], ['Language', 'English'], ['Location', 'Golf International de Roissy, 95700 Roissy-en-France'], ['Golf', 'Up to 12 coached hours a week'], ['Golf index', `WHS below ${ix}`], ['BBA fee', `${e(T.bbaUE)} a year (EU), ${e(T.bbaHorsUE)} (non-EU), ${T.annee}`], ['Application', 'Directly to the school'], ['Contact', mailA]]);
  return `${intro}
<section><h2 id="${fr ? 'essentiel' : 'key-facts'}">${fr ? 'PGB School en bref' : 'PGB School at a glance'}</h2>${faits}</section>
${groupes.map(([id, t, qs]) => `<section class="faq"><h2 id="${fr ? 'theme' : 'topic'}-${id}">${t}</h2>\n${qs.map(([a, q, r]) => `<div class="question"><h3 id="${a}">${q}</h3><p>${r}</p></div>`).join('\n')}</section>`).join('\n')}
<section><h2>${fr ? 'D’où viennent ces informations ?' : 'Where does this information come from?'}</h2><p>${fr
    ? `Les réponses reposent sur les documents publiés par l’école (site, brochure et conditions générales) et sur les sources officielles citées. Les tarifs sont ceux de l’année ${T.annee}. Une question sans réponse ? [[contact|Écrivez à l’équipe ou appelez-la]].`
    : `The answers are based on documents published by the school and on the sources cited. Fees are for ${T.annee}. If your question is not here, [[contact|write to or call the team]].`}</p></section>
${cta(l)}`;
};
const page = (lang, url, court, title, desc, h1, groupes) => ({ id: 'faq', lang, url, court, title, desc, h1, corps: corps(lang, groupes), date: true, sommaire: true, qr: groupes.flatMap(x => x[2]) });
export default [
 page('fr', '/fr/faq/', 'FAQ', 'FAQ PGB School : prix, diplôme, admission et golf', 'Prix, diplôme, index demandé, rythme des journées, logement, Parcoursup, États-Unis : toutes les réponses sur Paris Golf Business School, avec les sources.', 'Questions fréquentes sur Paris Golf Business School', FR),
 page('en', '/faq/', 'FAQ', 'PGB School FAQ: fees, degree, admission and golf', 'Fees, degree status, golf index, daily rhythm, housing and US college golf: clear answers about Paris Golf Business School, with sources.', 'Frequently asked questions about PGB School', EN)
];
