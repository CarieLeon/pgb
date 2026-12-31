import { E, euro, table, faq, cta } from './outils.mjs';
const T = E.tarifs, L = 'fr', e = n => euro(n);
const G = (id, slug, court, title, desc, h1, corps) => ({ id, url: `/fr/guides/${slug}/`, court, title, desc, h1, corps, lang: L, article: true, publie: '2026-12-28' });
export default [
{ id: 'guides', url: '/fr/guides/', lang: L, court: 'Guides', title: 'Guides golf et études : orientation après le bac', desc: 'Choisir une école de golf, viser une bourse aux États-Unis, gérer Parcoursup : des guides pratiques pour les golfeurs, les lycéens et leurs parents.', h1: 'Guides golf et études', corps: `
<p>Ces guides répondent aux questions que se posent les lycéens golfeurs et leurs parents au moment de l’orientation. Ils citent leurs sources et signalent ce qui reste incertain.</p>
<section><h2>Choisir ses études</h2><h3>[[g-choisir|Choisir son école de golf après le bac]]</h3><p>Les dix questions à poser avant de signer, et un tableau pour comparer les écoles sur des critères objectifs : diplôme, encadrement, budget complet.</p><h3>[[g-parcoursup|Golf et Parcoursup]]</h3><p>Comment mener en parallèle ses vœux et une candidature dans une école hors plateforme, sans se retrouver sans solution.</p></section>
<section><h2>Partir à l’étranger</h2><h3>[[g-bourse|Bourse de golf aux États-Unis]]</h3><p>Le fonctionnement des bourses, les étapes et la limite de joueurs internationaux votée fin 2026.</p></section>
<section><h2>Préparer sa carrière</h2><h3>[[metiers|Métiers et formations du golf]]</h3><p>Moniteur, entraîneur, directeur, vente : quel diplôme pour quel métier.</p></section>
<section><h2>Découvrir les programmes de l’école</h2><p>PGB School propose un [[pilier|sport-études golf post-bac]], une [[prepa|année préparatoire pour les universités américaines]], une [[alternance|alternance en club]] et des [[stage|stages golf et anglais]].</p></section>` },

G('g-choisir', 'choisir-ecole-golf-post-bac', 'Choisir son école', 'École de golf après le bac : 10 critères pour choisir', 'Diplôme, encadrement, volume d’entraînement, budget réel, débouchés : 10 questions à poser avant de choisir une école de golf ou un sport-études post-bac.', 'Comment choisir son école de golf après le bac ?', `
<p>Vérifiez d’abord le diplôme, ensuite le golf, enfin le budget complet. Une belle installation ne compense pas un diplôme flou. Voici dix questions à poser à toute école, y compris la nôtre.</p>
<section><h2>Le diplôme</h2>
<h3>1. Quel est l’intitulé exact, et qui le délivre ?</h3><p>Demandez un document écrit. Les mots « bachelor » et « BBA » ne garantissent pas, à eux seuls, une reconnaissance officielle.</p>
<h3>2. Existe-t-il une fiche RNCP active ?</h3><p>Le numéro se vérifie en une minute sur le site de <a href="https://www.francecompetences.fr/" rel="noopener">France Compétences</a>. Regardez le certificateur, le niveau et la date de fin d’enregistrement.</p>
<h3>3. Quelles poursuites d’études sont possibles ?</h3><p>Demandez des exemples d’anciens étudiants admis ailleurs, avec l’année et l’établissement.</p></section>
<section><h2>Le golf</h2>
<h3>4. Combien d’heures encadrées par semaine ?</h3><p>Distinguez les heures avec un entraîneur de l’accès libre au practice.</p>
<h3>5. Qui entraîne, et avec quel diplôme ?</h3><p>Un enseignant rémunéré doit détenir une carte professionnelle d’éducateur sportif.</p>
<h3>6. Combien de joueurs par entraîneur ?</h3><p>C’est souvent plus révélateur que la liste du matériel.</p>
<h3>7. Quel programme de compétition ?</h3><p>Demandez le calendrier de l’année passée, et qui paie les engagements et les déplacements.</p></section>
<section><h2>Le budget et la suite</h2>
<h3>8. Quel est le coût complet d’une année ?</h3><p>Ajoutez le logement, les repas, le matériel, les tournois et les voyages aux frais de scolarité.</p>
<h3>9. Que se passe-t-il en cas de blessure ou d’arrêt du golf ?</h3><p>Vérifiez que vous pouvez terminer vos études, et lisez les conditions de remboursement.</p>
<h3>10. Que font les anciens ?</h3><p>Demandez à parler à deux ou trois étudiants, sans intermédiaire.</p></section>
<section><h2>Grille de comparaison</h2><p>Recopiez ce tableau et remplissez une colonne par école. Voici les réponses déjà publiées par PGB School.</p>
${table(['Critère', 'PGB School', 'École B'], [
 ['Formation', '[[bba|BBA en 4 ans]]', ''], ['Golf encadré', 'Jusqu’à 12 heures par semaine', ''], ['Encadrement', 'Académie Jean Van de Velde', ''], ['Compétition', 'Vendredi réservé aux tournois', ''],
 ['Frais de scolarité', `${e(T.bbaUE)} par an (UE, ${T.annee})`, ''], ['Frais non compris', 'Logement, équipement, compétitions, transports', ''], ['Langue des cours', 'Anglais', ''], ['Admission', 'Hors Parcoursup', '']
])}</section>
<section><h2>Les signaux qui doivent vous alerter</h2><ul>
<li>L’école ne communique pas l’intitulé exact du diplôme par écrit.</li><li>Elle annonce des taux de réussite sans préciser le nombre d’étudiants.</li><li>Elle vous presse de verser un acompte avant d’avoir répondu à vos questions.</li><li>Elle promet une bourse américaine ou une carrière professionnelle.</li><li>Les prix affichés ne précisent pas l’année concernée.</li></ul>
<p>Un seul de ces points ne condamne pas une école. Il justifie une question précise, et une réponse écrite.</p></section>
<section><h2>Comment organiser votre comparaison ?</h2><ol><li>Fixez d’abord votre but : diplôme, niveau de jeu ou métier.</li><li>Retenez trois écoles au maximum.</li><li>Posez les mêmes questions à chacune, dans le même ordre.</li><li>Visitez-les, si possible un jour de cours.</li><li>Comparez le coût total sur la durée du cursus, pas seulement celui de la première année.</li></ol></section>
<section><h2>Quels types d’écoles comparer ?</h2><p>En France, plusieurs modèles existent : écoles de management avec golf intégré, académies de golf associées à des cours à distance, cursus universitaires aménagés et centres qui préparent aux diplômes d’État. Ils ne visent pas le même but. Si vous voulez enseigner, regardez les [[metiers|formations aux métiers du golf]]. Si vous voulez un diplôme de management, comparez les [[pilier|sport-études golf post-bac]].</p></section>
${faq(L, [['Quand commencer à chercher ?', 'Dès la première. Vous aurez le temps de visiter, de faire un stage et de travailler votre index.'], ['Faut-il visiter ?', 'Oui, un jour de cours plutôt qu’un jour d’événement si c’est possible. Vous pouvez aussi venir vivre une [[jpo|journée d’immersion]] sur le campus.']])}`),

G('g-bourse', 'bourse-golf-universite-americaine', 'Bourse de golf aux USA', 'Bourse de golf aux USA : conditions, étapes, règles 2029', 'Comment obtenir une bourse de golf dans une université américaine : niveau, dossier, étapes, calendrier, et la limite de joueurs internationaux prévue en 2029.', 'Bourse de golf aux États-Unis : comment ça marche ?', `
<p>Une bourse de golf est une aide accordée par une université américaine à un joueur de son équipe. Elle peut couvrir une partie ou la totalité des frais. Elle dépend du niveau de jeu, du dossier scolaire et des places dans l’équipe. Rien n’est automatique.</p>
<section><h2>Ce qui change : la limite de joueurs internationaux</h2>
<p>Le Congrès américain a voté le Protect College Sports Act le 20 décembre 2026. Au 22 décembre, le texte attendait encore la signature du président. Il prévoit une limite de sportifs internationaux par équipe à partir du 1er juillet 2029.</p>
${table(['Taille de l’équipe', 'Joueurs internationaux autorisés'], [['Moins de 10 joueurs', '1'], ['10 à 14 joueurs', '2'], ['Plus de 14 joueurs', '20 % de l’équipe']])}
<p>Les équipes de golf de première division ayant adhéré au nouveau cadre sont limitées à neuf joueurs. La plupart n’auraient donc plus qu’une place pour un joueur international. La règle toucherait aussi les autres divisions, dans les établissements qui reçoivent des aides fédérales.</p>
<p><strong>Concrètement :</strong> si vous partez en 2027 pour quatre ans, vos dernières saisons tombent après cette date. Posez la question à chaque entraîneur avant de choisir. Des élus ont annoncé vouloir rediscuter cette limite, la situation peut donc évoluer.</p>
<p>Sources : <a href="https://www.jacksonlewis.com/insights/congress-passes-protect-college-sports-act-presidents-desk" rel="noopener">Jackson Lewis</a> et <a href="https://www.amateurgolf.com/golf-tournament-news/art_d347c28c-3009-4b72-a146-d30c458ea926/college-golf-international-player-cap-protect-college-sports-act" rel="noopener">AmateurGolf.com</a>, en anglais.</p></section>
<section><h2>Les étapes pour candidater</h2><ol>
<li><strong>Évaluer votre niveau.</strong> Rassemblez vos scores en tournoi. Ils comptent plus que l’index.</li>
<li><strong>Préparer l’anglais et les tests.</strong> De nombreuses universités demandent un test d’anglais comme le TOEFL, certaines aussi le SAT.</li>
<li><strong>Cibler des universités.</strong> Comparez vos scores à ceux des joueurs de l’équipe, publiés sur les sites de résultats.</li>
<li><strong>Contacter les entraîneurs.</strong> Envoyez un message court avec vos scores, une vidéo de swing et votre dossier scolaire.</li>
<li><strong>Valider votre éligibilité.</strong> Pour les divisions I et II de la NCAA, le <a href="https://www.ncaa.org/eligibility-center/international-student-athletes/" rel="noopener">NCAA Eligibility Center</a> examine votre dossier. Il demande les bulletins à partir de la troisième, avec leur traduction en anglais.</li>
<li><strong>Comparer les offres.</strong> Regardez le reste à payer, pas seulement le montant de la bourse.</li></ol></section>
<section><h2>Quel niveau faut-il ?</h2><p>Il n’existe pas de seuil unique. Les meilleures équipes recrutent parmi les meilleurs amateurs du monde, d’autres ont des exigences plus accessibles. La seule méthode fiable est de comparer vos scores à ceux des joueurs de l’équipe visée.</p></section>
<section><h2>NCAA, NAIA, NJCAA : quelles différences ?</h2>
${table(['Organisation', 'Profil', 'Bourses sportives'], [
 ['NCAA division I', 'Le niveau universitaire le plus relevé', 'Oui'], ['NCAA division II', 'Bon niveau, avec un équilibre entre sport et études', 'Oui, souvent partielles'], ['NCAA division III', 'Priorité aux études', 'Non, mais d’autres aides existent'], ['NAIA', 'Universités souvent plus petites', 'Oui'], ['NJCAA', 'Établissements en deux ans, avec transfert possible ensuite', 'Selon la division']
])}
<p>Une équipe moins connue où vous jouez chaque semaine peut mieux vous faire progresser qu’une équipe prestigieuse où vous restez remplaçant.</p></section>
<section><h2>Écrire à un entraîneur américain</h2>
<p>Un bon premier message tient en dix lignes. Il contient :</p><ul><li>Votre nom, votre pays et votre année d’entrée souhaitée.</li><li>Vos trois meilleurs résultats en tournoi, avec le score, le par et le lien vers le classement.</li><li>Votre moyenne scolaire et votre score au TOEFL ou au SAT, si vous l’avez.</li><li>Un lien vers une vidéo courte de votre swing et de votre petit jeu.</li><li>Une phrase qui explique pourquoi cette université vous intéresse.</li></ul>
<p>Écrivez à l’entraîneur par son nom, relancez une fois après deux semaines et mettez vos résultats à jour après chaque tournoi important.</p></section>
<section><h2>Quel budget prévoir ?</h2><p>Même avec une bourse, comptez le visa, l’assurance santé, les billets d’avion et la vie quotidienne. Demandez à l’université une estimation écrite du coût annuel, puis retirez l’aide proposée.</p></section>
<section><h2>Se préparer en France</h2><p>L’[[prepa|année préparatoire de PGB School]] combine préparation au SAT et au TOEFL, entraînement et compétitions, de septembre à avril. Elle coûte ${e(T.prepa)} (${T.annee}). Elle ne garantit pas l’obtention d’une bourse. Si le projet américain ne se concrétise pas, un [[pilier|sport-études golf en France]] reste une solution.</p></section>
${faq(L, [['Les bourses sont-elles réservées aux meilleurs joueurs ?', 'Les plus importantes, oui. Un bon dossier scolaire peut aussi ouvrir droit à une aide académique, selon l’université.'], ['La division III donne-t-elle des bourses de golf ?', 'La division III de la NCAA ne propose pas de bourses sportives. Ses universités peuvent accorder d’autres aides.'], ['Faut-il passer par une agence ?', 'Ce n’est pas obligatoire. Une agence peut faire gagner du temps, mais comparez son prix et demandez des références.']])}
${cta(L)}`),

G('g-parcoursup', 'golf-et-parcoursup', 'Golf et Parcoursup', 'Golf et Parcoursup : concilier vœux et école de golf', 'Quelles formations liées au golf passent par Parcoursup, lesquelles sont hors plateforme, et comment mener les deux candidatures sans perdre sa place.', 'Golf et Parcoursup : comment s’y prendre ?', `
<p>Certaines formations utiles pour travailler dans le golf passent par Parcoursup, d’autres non. PGB School recrute hors Parcoursup. Vous pouvez donc y candidater tout en gardant vos vœux sur la plateforme.</p>
<section><h2>Dans Parcoursup ou en dehors ?</h2>
${table(['Formation', 'Voie de candidature'], [
 ['Licence, BUT, BTS', 'Parcoursup'], ['BPJEPS et DEJEPS mention golf', 'Selon le centre : Parcoursup, avec le bac, ou candidature directe'], ['[[bba|BBA de PGB School]]', 'Candidature directe'], ['[[prepa|Année préparatoire USA]]', 'Candidature directe'], ['Universités américaines', 'Candidature directe auprès de chaque université']
])}
<p>Pour les autres écoles, vérifiez leur présence dans le moteur de recherche de <a href="https://www.parcoursup.gouv.fr/" rel="noopener">parcoursup.gouv.fr</a>. Les dates changent chaque année : fiez-vous au calendrier officiel.</p></section>
<section><h2>Mener les deux démarches en parallèle</h2><ol>
<li><strong>À l’automne :</strong> listez les formations, visitez les écoles et déposez vos candidatures directes.</li>
<li><strong>En hiver :</strong> créez votre dossier Parcoursup et formulez vos vœux.</li>
<li><strong>Au printemps :</strong> comparez les réponses des écoles directes avant la phase d’admission.</li>
<li><strong>En fin d’année :</strong> gardez un vœu de sécurité tant que votre inscription ailleurs n’est pas ferme.</li></ol>
<p>À PGB School, le comité se réunit le premier mardi du mois, de septembre à juillet. Les pièces à fournir sont listées sur la page [[admission|admission]].</p></section>
<section><h2>Valoriser le golf dans son dossier</h2><p>Parlez de ce que le golf vous a appris, avec des faits : heures d’entraînement, tournois, arbitrage, bénévolat au club, rôle de capitaine. Reliez-les aux qualités attendues dans la formation, comme l’autonomie, la régularité et l’organisation.</p></section>
<section><h2>Et si je suis sportif de haut niveau ?</h2><p>Les étudiants inscrits sur les listes ministérielles peuvent demander des aménagements dans le supérieur. Renseignez-vous auprès du service des sports de l’établissement et de la Fédération française de golf.</p></section>
<section><h2>Trois stratégies selon votre profil</h2>
<h3>Vous êtes sûr de vouloir un sport-études golf</h3><p>Candidatez tôt dans les écoles hors plateforme et gardez deux ou trois vœux Parcoursup comme sécurité. Vous pouvez comparer les cursus à partir de notre page [[pilier|sport-études golf après le bac]].</p>
<h3>Vous hésitez entre le golf et des études classiques</h3><p>Formulez des vœux dans des filières de gestion, de sport ou de commerce proches d’un bon club. Vérifiez si l’établissement accepte un emploi du temps aménagé.</p>
<h3>Vous visez les États-Unis</h3><p>Les calendriers ne coïncident pas toujours. Gardez une solution en France jusqu’à l’obtention d’une offre écrite et du visa. Notre guide sur la [[g-bourse|bourse de golf aux États-Unis]] détaille les étapes.</p></section>
<section><h2>Avant de payer des arrhes</h2><p>Une école hors plateforme peut demander un paiement avant les réponses de Parcoursup. Lisez les conditions de remboursement. À PGB School, les frais de dossier de ${e(T.dossier)} ne sont pas remboursables : le détail est sur la page [[tarifs|tarifs]].</p></section>
${faq(L, [['Une école hors Parcoursup est-elle moins sérieuse ?', 'Ni plus ni moins. Le critère utile est le diplôme : utilisez notre guide [[g-choisir|pour choisir son école de golf]].'], ['Dois-je renoncer à mes vœux si je suis admis ailleurs ?', 'Oui, une fois votre inscription confirmée, afin de libérer les places pour d’autres candidats.']])}`)
];
