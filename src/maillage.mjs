// Hiérarchie du fil d'Ariane, liens « À lire ensuite » et résumés du plan du site.
export const PARENT = {
  fr: { bba: 'pilier', golf: 'pilier', international: 'bba', tarifs: 'admission', dossier: 'admission', jpo: 'admission', campus: 'ecole', reseau: 'ecole', avis: 'ecole', merci: 'brochure', 'g-choisir': 'guides', 'g-bourse': 'guides', 'g-parcoursup': 'guides' },
  en: { golf: 'bba', international: 'bba', tarifs: 'admission', dossier: 'admission', jpo: 'admission', campus: 'ecole', reseau: 'ecole', merci: 'brochure' }
};
export const SUITE = {
  fr: {
    home: [['pilier', 'Comprendre le sport-études golf post-bac'], ['faq', 'Toutes les questions sur PGB School'], ['guides', 'Nos guides d’orientation golf et études']],
    pilier: [['g-choisir', 'Les 10 questions à poser à une école de golf'], ['reseau', 'Les clubs et entreprises partenaires'], ['faq', 'Prix, diplôme, logement : la FAQ de l’école'], ['avis', 'Avis et résultats de nos étudiants']],
    bba: [['metiers', 'Les métiers accessibles dans le golf'], ['tarifs', 'Le prix du BBA et les paiements'], ['faq', 'Questions fréquentes sur le diplôme']],
    golf: [['campus', 'Visiter les installations de Roissy'], ['ecole', 'Rencontrer les entraîneurs'], ['pilier', 'Associer golf et études supérieures'], ['avis', 'Leur progression d’index, racontée en vidéo']],
    prepa: [['g-bourse', 'Décrocher une bourse de golf aux États-Unis'], ['tarifs', 'Le coût de l’année préparatoire'], ['golf', 'La méthode d’entraînement']],
    alternance: [['metiers', 'Quels diplômes pour quels métiers du golf'], ['reseau', 'Les golfs et marques du réseau'], ['contact', 'Parler de votre projet d’alternance']],
    stage: [['prepa', 'Préparer une université américaine'], ['jpo', 'Vivre une journée d’immersion'], ['golf', 'Découvrir l’entraînement à l’année']],
    metiers: [['alternance', 'Se former en travaillant dans un golf'], ['bba', 'Étudier le management appliqué au golf'], ['guides', 'Tous les guides golf et études']],
    tarifs: [['g-choisir', 'Comparer le coût de plusieurs écoles'], ['admission', 'Constituer son dossier'], ['faq', 'Bourse, logement, paiement : les réponses']],
    international: [['g-bourse', 'Partir étudier et jouer aux États-Unis'], ['bba', 'Le programme complet sur 4 ans'], ['reseau', 'Les contacts de l’école à l’étranger']],
    campus: [['golf', 'Ce que travaillent les étudiants'], ['jpo', 'Planifier une visite du campus'], ['stage', 'Passer une semaine de golf à Roissy']],
    reseau: [['metiers', 'Explorer les emplois du golf'], ['alternance', 'Recruter ou devenir alternant'], ['communication', 'Former vos équipes à la communication']],
    ecole: [['campus', 'Le Golf International de Roissy'], ['reseau', 'Les partenaires de l’école'], ['communication', 'La formation d’une journée pour les professionnels'], ['avis', 'Écouter les étudiants raconter leur année']],
    avis: [['golf', 'Le programme golf au quotidien'], ['jpo', 'Vivre une journée sur le campus de Roissy'], ['admission', 'Les étapes pour candidater à PGB School']],
    admission: [['g-parcoursup', 'Gérer Parcoursup en parallèle'], ['tarifs', 'Prévoir son budget'], ['jpo', 'Rencontrer l’équipe avant de candidater']],
    jpo: [['campus', 'Les installations à découvrir sur place'], ['guides', 'S’informer avant la visite'], ['admission', 'Déposer sa candidature']],
    brochure: [['pilier', 'Le sport-études golf en détail'], ['tarifs', 'Tous les prix'], ['faq', 'Les réponses à vos questions']],
    communication: [['reseau', 'Les entreprises qui travaillent avec l’école'], ['contact', 'Demander un devis ou une date'], ['ecole', 'Qui organise la formation']],
    contact: [['faq', 'Trouver une réponse tout de suite'], ['admission', 'Comprendre la candidature'], ['jpo', 'S’inscrire à une visite']],
    faq: [['pilier', 'Le guide complet du sport-études golf'], ['g-choisir', 'Comparer les écoles de golf'], ['communication', 'La formation courte en communication']],
    guides: [['faq', 'Les questions fréquentes sur l’école'], ['admission', 'Candidater à PGB School'], ['tarifs', 'Combien coûtent les études de golf']],
    'g-choisir': [['g-parcoursup', 'Que faire de ses vœux Parcoursup'], ['bba', 'Le programme du BBA, année par année'], ['tarifs', 'Les prix pratiqués par PGB School']],
    'g-bourse': [['prepa', 'S’entraîner un an avant de partir'], ['stage', 'Améliorer son anglais en jouant au golf'], ['g-choisir', 'Rester en France : comment choisir']],
    'g-parcoursup': [['pilier', 'Le sport-études golf hors plateforme'], ['g-choisir', 'La grille pour comparer les écoles'], ['admission', 'Les critères du jury de PGB School']]
  },
  en: {
    home: [['bba', 'Explore the four-year BBA'], ['faq', 'Get answers about PGB School'], ['campus', 'Tour the Roissy campus']],
    bba: [['golf', 'See how golf training works'], ['tarifs', 'Check the cost of the BBA'], ['faq', 'Read the degree and career FAQ']],
    golf: [['campus', 'Discover the training facilities'], ['ecole', 'Meet the coaching team'], ['bba', 'Combine golf with a business degree']],
    prepa: [['tarifs', 'Compare programme costs'], ['golf', 'Learn about the coaching method'], ['faq', 'Read the US college golf FAQ']],
    stage: [['prepa', 'Prepare for an American university'], ['campus', 'See where the camp takes place'], ['golf', 'Look at year-round training']],
    tarifs: [['admission', 'Prepare your application'], ['faq', 'Housing, scholarships and payments'], ['bba', 'See what the BBA includes']],
    international: [['bba', 'View the full four-year programme'], ['reseau', 'Meet the school’s partners'], ['prepa', 'Plan a full degree in the USA']],
    campus: [['golf', 'What students work on each week'], ['jpo', 'Plan a campus visit'], ['stage', 'Spend a week on campus']],
    reseau: [['bba', 'Study business with a golf focus'], ['ecole', 'Find out who runs the school'], ['contact', 'Discuss a partnership']],
    ecole: [['campus', 'Visit Golf International de Roissy'], ['reseau', 'Discover the school’s network'], ['admission', 'Join the school']],
    admission: [['tarifs', 'Plan your study budget'], ['jpo', 'Meet the team before applying'], ['faq', 'Check the admission FAQ']],
    jpo: [['campus', 'Preview the golf facilities'], ['admission', 'Learn how to apply'], ['stage', 'Try the golf and English camp']],
    brochure: [['bba', 'Read the BBA curriculum'], ['international', 'Follow the golf trips'], ['faq', 'Find quick answers']],
    contact: [['faq', 'Look for an answer now'], ['admission', 'Understand the application process'], ['tarifs', 'See the fees']],
    faq: [['bba', 'Discover the BBA curriculum'], ['reseau', 'Explore golf industry contacts'], ['stage', 'Join a one-week camp']]
  }
};
export const RESUME = {
  fr: { home: 'présentation générale de l’école', pilier: 'le fonctionnement du cursus, son rythme et son coût', bba: 'le programme de management sur quatre ans', golf: 'l’entraînement, l’encadrement et le matériel', international: 'les destinations et l’organisation des séjours', prepa: 'SAT, TOEFL et golf avant de partir aux États-Unis', alternance: 'un titre bac+3 en travaillant dans un club', stage: 'une semaine pour ados ou adultes', communication: 'une journée de formation pour les professionnels', admission: 'les étapes, les critères et le calendrier', tarifs: 'les prix, les paiements et la bourse au mérite', jpo: 'la journée d’immersion sur le campus', brochure: 'la documentation par e-mail', faq: 'les réponses courtes, classées par thème', contact: 'le téléphone, l’e-mail et le campus', ecole: 'le projet, la direction et les parrains', campus: 'le golf, les salles et l’adresse', reseau: 'les clubs, les marques et les stages', avis: 'les témoignages d’étudiants', guides: 'tous nos articles d’orientation', 'g-choisir': 'dix questions et une grille de comparaison', 'g-bourse': 'le fonctionnement et les règles prévues en 2029', 'g-parcoursup': 'mener deux candidatures en parallèle', metiers: 'quel diplôme pour quel emploi' },
  en: { home: 'an introduction to the school', bba: 'the four-year business curriculum', golf: 'training, coaching and technology', international: 'destinations and how the trips work', prepa: 'SAT, TOEFL and golf before the USA', stage: 'one week for teens or adults', admission: 'steps, criteria and calendar', tarifs: 'prices, payment plans and scholarship', jpo: 'campus visits and information sessions', brochure: 'documentation by email', faq: 'short answers, grouped by topic', contact: 'phone, email and addresses', ecole: 'mission, management and patrons', campus: 'golf course, classrooms and address', reseau: 'clubs, brands and internships' }
};
