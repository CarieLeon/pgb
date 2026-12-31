/* ============================================================================
   Assistant WhatsApp PGB School — parcours conversationnel de qualification.
   Arbre de décision 100 % local (aucune API IA externe, aucun coût) :
   la conversation qualifiée part ensuite sur le vrai WhatsApp de l'école
   via un lien wa.me avec message prérempli structuré.

   >>> FAQ DÉFINITIVE DE CÉDRIC : tout se règle dans l'objet CONFIG ci-dessous
       (textes d'accueil, sujets, questions, options, réponses). Aucun autre
       endroit du fichier n'a besoin d'être touché pour ajuster le contenu.
   Les tarifs et le numéro viennent des attributs data-* du panneau,
   générés depuis content/ecole.json : ne pas les écrire en dur ici.
   ========================================================================== */
(function () {
  'use strict';
  var panel = document.getElementById('whatsapp-panneau');
  var btn = document.querySelector('.whatsapp-bouton');
  if (!panel || !btn) return;

  var LANG = panel.dataset.waLang === 'en' ? 'en' : 'fr';
  var TEL = (panel.dataset.waTel || '').replace(/\D/g, '');
  var URL_BROCHURE = panel.dataset.waBrochure || '';
  var URL_DOSSIER = panel.dataset.waDossier || '';
  var TARIFS = {
    annee: panel.dataset.waTarifsAnnee || '',
    bbaUE: panel.dataset.waBbaUe || '',
    bbaHorsUE: panel.dataset.waBbaHorsUe || '',
    dossier: panel.dataset.waFraisDossier || '',
    prepa: panel.dataset.waPrepa || '',
    prepaOption: panel.dataset.waPrepaOption || ''
  };
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================ CONFIG ÉDITABLE ============================ */
  var CONFIG = {
    fr: {
      nom: 'PGB School',
      statut: 'Assistant en ligne · répond tout de suite',
      accueil: 'Bonjour 👋 Bienvenue à Paris Golf Business School. Je suis l’assistant de l’école : dites-moi votre demande, je vous oriente et je transmets à l’équipe sur WhatsApp.',
      questionSujet: 'Quelle est votre demande ?',
      retour: '← Retour',
      recommencer: '↺ Recommencer',
      autreSujet: 'Autre demande',
      envoyer: 'Envoyer',
      placeholderLibre: 'Écrivez votre message…',
      placeholderPrenom: 'Votre prénom',
      passer: 'Passer cette étape',
      recuLibre: 'C’est noté, je l’ajoute à votre demande. 👍',
      recapTitre: 'Parfait, voici le récapitulatif de votre demande :',
      recapSuite: 'Cliquez ci-dessous : la conversation s’ouvre sur WhatsApp avec ce message déjà rédigé, il ne restera qu’à l’envoyer. L’équipe vous répondra directement là-bas.',
      ctaWhatsApp: 'Continuer sur WhatsApp',
      ctaBrochure: 'Recevoir la brochure',
      ctaDossier: 'Déposer un dossier',
      messageIntro: 'Bonjour, je vous contacte depuis le site de Paris Golf Business School.',
      sujets: [
        {
          id: 'admissions', label: '🎓 Admissions & candidature',
          intro: 'Très bien, parlons admission. L’entrée se fait hors Parcoursup, sur dossier, avec un comité d’admission le premier mardi de chaque mois.',
          etapes: [
            { id: 'niveau', resume: 'Niveau actuel', question: 'Quel est le niveau actuel du candidat ?', options: ['Terminale / Bac', 'Bac+1 ou Bac+2', 'Bac+3 et plus', 'Autre situation'] },
            { id: 'rentree', resume: 'Rentrée visée', question: 'Pour quelle rentrée ?', options: ['Septembre prochain', 'Dans 1 an ou plus', 'Je me renseigne'] },
            { id: 'index', resume: 'Index de golf', question: 'Et côté golf, quel est son index approximatif ?', options: ['Moins de 5', 'Entre 5 et 15', 'Entre 15 et 25', 'Plus de 25 / je débute'],
              reponses: { 'Plus de 25 / je débute': 'À noter : le BBA et l’année préparatoire demandent un index WHS inférieur à 20. L’équipe pourra vous dire ce qui est envisageable selon le profil.' } },
            { id: 'prenom', resume: 'Prénom', type: 'texte', question: 'Dernière chose : quel est le prénom du candidat ?', placeholder: 'Prénom du candidat', optionnel: true }
          ],
          fin: 'Merci ! Avec ces éléments, l’équipe admission pourra vous répondre précisément sur les chances d’admission et les prochaines étapes.',
          secondaire: 'dossier'
        },
        {
          id: 'programmes', label: '📚 Programmes',
          intro: 'Avec plaisir. L’école propose un BBA en 4 ans enseigné en anglais, une année préparatoire vers les universités américaines, l’alternance après un bac+2 et des stages golf et anglais.',
          etapes: [
            { id: 'programme', resume: 'Programme visé', question: 'Quel programme vous intéresse le plus ?', options: ['BBA golf & management (4 ans)', 'Année préparatoire USA', 'Alternance golf', 'Stage golf & anglais', 'Je ne sais pas encore'] },
            { id: 'profil', resume: 'Profil', question: 'C’est pour qui ?', options: ['Pour moi', 'Pour mon enfant', 'Pour un élève / un proche'] },
            { id: 'niveau', resume: 'Niveau actuel', question: 'Quel est le niveau actuel ?', options: ['Lycée / Terminale', 'Bac / Bac+1', 'Bac+2 et plus'] }
          ],
          fin: 'Parfait. L’équipe pourra vous détailler le programme, le rythme golf et les débouchés selon ce profil.',
          secondaire: 'brochure'
        },
        {
          id: 'tarifs', label: '💶 Tarifs & financement',
          intro: function () { return 'Bien sûr. Pour le BBA, comptez ' + TARIFS.bbaUE + ' par an pour les étudiants de l’Union européenne et ' + TARIFS.bbaHorsUE + ' hors UE (tarifs ' + TARIFS.annee + ', hors logement et compétitions), plus ' + TARIFS.dossier + ' de frais de dossier.'; },
          etapes: [
            { id: 'programme', resume: 'Programme visé', question: 'Pour quel programme souhaitez-vous le détail ?', options: ['BBA (4 ans)', 'Année préparatoire USA', 'Alternance', 'Stage golf & anglais'],
              reponses: {
                'Année préparatoire USA': function () { return 'L’année préparatoire USA est à ' + TARIFS.prepa + ', ou ' + TARIFS.prepaOption + ' avec l’option internationale (tarifs ' + TARIFS.annee + ').'; },
                'Alternance': 'En alternance, il n’y a pas de frais de formation pour l’apprenti : la formation est financée par l’OPCO de l’entreprise d’accueil.'
              } },
            { id: 'origine', resume: 'Origine', question: 'Le candidat est-il ressortissant de l’Union européenne ?', options: ['Oui, UE', 'Non, hors UE', 'Je préfère en discuter'] },
            { id: 'financement', resume: 'Financement', question: 'Avez-vous déjà une idée du financement ?', options: ['Financement familial', 'Prêt étudiant envisagé', 'Je cherche des solutions'] }
          ],
          fin: 'Merci. L’équipe pourra vous envoyer le détail complet des frais et les modalités de paiement adaptées à votre situation.',
          secondaire: 'brochure'
        },
        {
          id: 'immersion', label: '⛳ Journée d’immersion',
          intro: 'Excellente idée : la journée d’immersion permet de vivre une vraie journée sur le campus de Roissy avant de candidater. Le train ou l’avion est pris en charge et un chauffeur vous attend à la gare ou à l’aéroport, sur dossier d’admission.',
          etapes: [
            { id: 'origine', resume: 'Ville de départ', type: 'texte', question: 'De quelle ville viendrait le candidat ?', placeholder: 'Ex. Lyon, Bordeaux, Bruxelles…', optionnel: true },
            { id: 'transport', resume: 'Transport', question: 'Plutôt train ou avion ?', options: ['Train', 'Avion', 'Je ne sais pas encore'] },
            { id: 'dispos', resume: 'Disponibilités', question: 'Quelles sont vos disponibilités ?', options: ['En semaine', 'Le week-end', 'Pendant les vacances scolaires', 'Flexible'] },
            { id: 'prenom', resume: 'Prénom', type: 'texte', question: 'Et le prénom du candidat ?', placeholder: 'Prénom du candidat', optionnel: true }
          ],
          fin: 'Parfait. L’équipe vous proposera des dates et organisera le transport et l’accueil.',
          secondaire: 'dossier'
        },
        {
          id: 'golf', label: '🏌️ Golf & infrastructures',
          intro: 'Le campus est installé au Golf International de Roissy : parcours 18 trous, practice en partie couvert, simulateurs TrackMan, SAM PuttLab et entraînement encadré par l’Académie Jean Van de Velde, jusqu’à 12 heures par semaine.',
          etapes: [
            { id: 'sujet', resume: 'Sujet golf', question: 'Qu’aimeriez-vous savoir ?', options: ['Le volume d’entraînement', 'Les coachs', 'Les infrastructures', 'Les compétitions'] },
            { id: 'index', resume: 'Index de golf', question: 'Quel est l’index du joueur concerné ?', options: ['Moins de 5', 'Entre 5 et 15', 'Entre 15 et 25', 'Plus de 25 / débutant'] }
          ],
          fin: 'Merci. L’équipe sportive pourra vous répondre en détail sur l’encadrement et la progression visée.',
          secondaire: 'brochure'
        },
        {
          id: 'international', label: '🌍 International & USA',
          intro: 'L’international est au cœur de l’école : cours en anglais, six semaines à l’étranger chaque année, et une année préparatoire dédiée aux universités américaines (SAT, TOEFL, golf universitaire).',
          etapes: [
            { id: 'objectif', resume: 'Objectif', question: 'Quel est l’objectif ?', options: ['Étudier aux États-Unis', 'Bourses golf universitaires', 'Séjours à l’étranger du BBA', 'Améliorer mon anglais'] },
            { id: 'niveau', resume: 'Niveau actuel', question: 'Quel est le niveau actuel ?', options: ['Lycée / Terminale', 'Bac / Bac+1', 'Bac+2 et plus'] }
          ],
          fin: 'Très bien. L’équipe pourra vous expliquer les parcours possibles et les délais à prévoir.',
          secondaire: 'brochure'
        },
        {
          id: 'autre', label: '💬 Autre question',
          intro: 'Bien sûr, je vous écoute.',
          etapes: [
            { id: 'question', resume: 'Question', type: 'texte', question: 'Quelle est votre question ?', placeholder: 'Écrivez votre question…' },
            { id: 'prenom', resume: 'Prénom', type: 'texte', question: 'Et votre prénom, pour que l’équipe sache à qui elle répond ?', placeholder: 'Votre prénom', optionnel: true }
          ],
          fin: 'Merci, c’est noté. L’équipe vous répondra directement sur WhatsApp.',
          secondaire: 'brochure'
        }
      ]
    },
    en: {
      nom: 'PGB School',
      statut: 'Assistant online · replies instantly',
      accueil: 'Hello 👋 Welcome to Paris Golf Business School. I’m the school’s assistant: tell me what you need, I’ll point you in the right direction and pass your request to the team on WhatsApp.',
      questionSujet: 'What can I help you with?',
      retour: '← Back',
      recommencer: '↺ Start over',
      autreSujet: 'Another request',
      envoyer: 'Send',
      placeholderLibre: 'Type your message…',
      placeholderPrenom: 'Your first name',
      passer: 'Skip this step',
      recuLibre: 'Noted, I’ll add it to your request. 👍',
      recapTitre: 'Perfect, here is a summary of your request:',
      recapSuite: 'Click below: WhatsApp opens with this message already written, you just have to send it. The team will reply to you there.',
      ctaWhatsApp: 'Continue on WhatsApp',
      ctaBrochure: 'Get the brochure',
      ctaDossier: 'Submit an application',
      messageIntro: 'Hello, I’m contacting you from the Paris Golf Business School website.',
      sujets: [
        {
          id: 'admissions', label: '🎓 Admissions & applying',
          intro: 'Great, let’s talk about admission. You apply directly to the school, with an admission committee on the first Tuesday of each month.',
          etapes: [
            { id: 'niveau', resume: 'Current level', question: 'What is the candidate’s current level?', options: ['Final year of high school', '1–2 years after high school', 'Bachelor’s degree or more', 'Another situation'] },
            { id: 'rentree', resume: 'Target intake', question: 'Which intake are you aiming for?', options: ['Next September', 'In a year or more', 'Just researching'] },
            { id: 'index', resume: 'Golf handicap', question: 'And golf-wise, what is the approximate handicap index?', options: ['Under 5', 'Between 5 and 15', 'Between 15 and 25', 'Over 25 / beginner'],
              reponses: { 'Over 25 / beginner': 'Please note: the BBA and the preparatory year require a WHS index below 20. The team can tell you what is possible depending on the profile.' } },
            { id: 'prenom', resume: 'First name', type: 'texte', question: 'Last thing: what is the candidate’s first name?', placeholder: 'Candidate’s first name', optionnel: true }
          ],
          fin: 'Thank you! With these details, the admissions team can give you a precise answer on admission chances and next steps.',
          secondaire: 'dossier'
        },
        {
          id: 'programmes', label: '📚 Programmes',
          intro: 'With pleasure. The school offers a four-year BBA taught in English, a preparatory year for US universities, work-study after two years of higher education, and golf and English camps.',
          etapes: [
            { id: 'programme', resume: 'Programme of interest', question: 'Which programme interests you most?', options: ['BBA golf & management (4 years)', 'USA preparatory year', 'Work-study (alternance)', 'Golf & English camp', 'Not sure yet'] },
            { id: 'profil', resume: 'Who it is for', question: 'Who is it for?', options: ['For me', 'For my child', 'For a student / someone else'] },
            { id: 'niveau', resume: 'Current level', question: 'What is the current level?', options: ['High school', 'Just graduated / first year', 'Two years of higher education or more'] }
          ],
          fin: 'Perfect. The team can walk you through the programme, the golf schedule and career outcomes for this profile.',
          secondaire: 'brochure'
        },
        {
          id: 'tarifs', label: '💶 Fees & funding',
          intro: function () { return 'Of course. For the BBA, fees are ' + TARIFS.bbaUE + ' a year for EU students and ' + TARIFS.bbaHorsUE + ' for non-EU students (' + TARIFS.annee + ' fees, excluding housing and competitions), plus a ' + TARIFS.dossier + ' application fee.'; },
          etapes: [
            { id: 'programme', resume: 'Programme of interest', question: 'For which programme would you like the fee details?', options: ['BBA (4 years)', 'USA preparatory year', 'Work-study (alternance)', 'Golf & English camp'],
              reponses: {
                'USA preparatory year': function () { return 'The USA preparatory year is ' + TARIFS.prepa + ', or ' + TARIFS.prepaOption + ' with the international option (' + TARIFS.annee + ' fees).'; },
                'Work-study (alternance)': 'In work-study, there are no tuition fees for the apprentice: training is funded by the host company’s OPCO.'
              } },
            { id: 'origine', resume: 'Origin', question: 'Is the candidate an EU citizen?', options: ['Yes, EU', 'No, non-EU', 'I’d rather discuss it'] },
            { id: 'financement', resume: 'Funding', question: 'Do you already have a funding plan?', options: ['Family funding', 'Student loan considered', 'Looking for options'] }
          ],
          fin: 'Thank you. The team can send you the full fee breakdown and payment terms for your situation.',
          secondaire: 'brochure'
        },
        {
          id: 'immersion', label: '⛳ Immersion day',
          intro: 'Great idea: the immersion day lets you experience a real day on the Roissy campus before applying. Train or flight is covered and a driver meets you at the station or airport, for admission applicants.',
          etapes: [
            { id: 'origine', resume: 'Departure city', type: 'texte', question: 'Which city would the candidate travel from?', placeholder: 'E.g. London, Brussels, Madrid…', optionnel: true },
            { id: 'transport', resume: 'Transport', question: 'Train or flight?', options: ['Train', 'Flight', 'Not sure yet'] },
            { id: 'dispos', resume: 'Availability', question: 'When are you available?', options: ['Weekdays', 'Weekends', 'School holidays', 'Flexible'] },
            { id: 'prenom', resume: 'First name', type: 'texte', question: 'And the candidate’s first name?', placeholder: 'Candidate’s first name', optionnel: true }
          ],
          fin: 'Perfect. The team will suggest dates and organise transport and your welcome.',
          secondaire: 'dossier'
        },
        {
          id: 'golf', label: '🏌️ Golf & facilities',
          intro: 'The campus sits at Golf International de Roissy: 18-hole course, partly covered driving range, TrackMan simulators, SAM PuttLab and coaching by the Jean Van de Velde Academy, up to 12 hours a week.',
          etapes: [
            { id: 'sujet', resume: 'Golf topic', question: 'What would you like to know?', options: ['Training volume', 'The coaches', 'The facilities', 'Competitions'] },
            { id: 'index', resume: 'Golf handicap', question: 'What is the player’s handicap index?', options: ['Under 5', 'Between 5 and 15', 'Between 15 and 25', 'Over 25 / beginner'] }
          ],
          fin: 'Thank you. The sports team can answer in detail about coaching and expected progression.',
          secondaire: 'brochure'
        },
        {
          id: 'international', label: '🌍 International & USA',
          intro: 'International is at the heart of the school: classes in English, six weeks abroad every year, and a preparatory year dedicated to US universities (SAT, TOEFL, college golf).',
          etapes: [
            { id: 'objectif', resume: 'Goal', question: 'What is the goal?', options: ['Study in the United States', 'College golf scholarships', 'BBA trips abroad', 'Improve my English'] },
            { id: 'niveau', resume: 'Current level', question: 'What is the current level?', options: ['High school', 'Just graduated / first year', 'Two years of higher education or more'] }
          ],
          fin: 'Very good. The team can explain the possible pathways and timelines.',
          secondaire: 'brochure'
        },
        {
          id: 'autre', label: '💬 Another question',
          intro: 'Of course, I’m listening.',
          etapes: [
            { id: 'question', resume: 'Question', type: 'texte', question: 'What is your question?', placeholder: 'Type your question…' },
            { id: 'prenom', resume: 'First name', type: 'texte', question: 'And your first name, so the team knows who they are replying to?', placeholder: 'Your first name', optionnel: true }
          ],
          fin: 'Thank you, noted. The team will reply directly on WhatsApp.',
          secondaire: 'brochure'
        }
      ]
    }
  };
  /* ========================== FIN CONFIG ÉDITABLE ========================== */

  var T = CONFIG[LANG];
  var zone = panel.querySelector('.wa-messages');
  var choixZone = panel.querySelector('.wa-choix');
  var form = panel.querySelector('.wa-composer');
  var champ = panel.querySelector('.wa-champ');
  var fermer = panel.querySelector('.whatsapp-fermer');
  if (!zone || !choixZone || !form || !champ) return;

  var etat = null; /* {sujet, etape, reponses:[{resume,valeur}], notes:[], historique:[]} */
  var enTrainDecrire = false;

  function defiler() { zone.scrollTop = zone.scrollHeight; }
  function bulle(texte, qui) {
    var p = document.createElement('p');
    p.className = 'wa-bulle wa-bulle-' + qui;
    p.textContent = texte;
    zone.appendChild(p);
    defiler();
    return p;
  }
  function resoudre(v) { return typeof v === 'function' ? v() : v; }

  /* Message de l'assistant avec indicateur de frappe (sauf reduced-motion) */
  function dire(texte, suite) {
    texte = resoudre(texte);
    if (reduit) { bulle(texte, 'bot'); if (suite) suite(); return; }
    enTrainDecrire = true;
    var frappe = document.createElement('p');
    frappe.className = 'wa-bulle wa-bulle-bot wa-frappe';
    frappe.setAttribute('aria-hidden', 'true');
    frappe.innerHTML = '<span></span><span></span><span></span>';
    zone.appendChild(frappe);
    defiler();
    setTimeout(function () {
      frappe.remove();
      enTrainDecrire = false;
      bulle(texte, 'bot');
      if (suite) suite();
    }, Math.min(900, 380 + texte.length * 2));
  }

  function boutons(liste) {
    choixZone.innerHTML = '';
    liste.forEach(function (b) {
      var el;
      if (b.href) {
        el = document.createElement('a');
        el.href = b.href;
        if (b.externe) { el.target = '_blank'; el.rel = 'noopener'; }
      } else {
        el = document.createElement('button');
        el.type = 'button';
        el.addEventListener('click', b.action);
      }
      el.className = 'wa-choix-btn' + (b.classe ? ' ' + b.classe : '');
      el.textContent = b.label;
      choixZone.appendChild(el);
    });
    defiler();
  }
  function boutonsNav(extra) {
    var nav = [];
    if (etat && etat.historique.length) nav.push({ label: T.retour, classe: 'wa-choix-nav', action: retour });
    if (etat && (etat.sujet || etat.reponses.length)) nav.push({ label: T.recommencer, classe: 'wa-choix-nav', action: recommencer });
    return (extra || []).concat(nav);
  }

  function instantane() {
    return JSON.stringify({
      sujet: etat.sujet ? etat.sujet.id : null,
      etape: etat.etape,
      reponses: etat.reponses,
      notes: etat.notes,
      nbBulles: zone.children.length
    });
  }
  function restaurer(s) {
    var o = JSON.parse(s);
    etat.sujet = o.sujet ? T.sujets.filter(function (x) { return x.id === o.sujet; })[0] : null;
    etat.etape = o.etape;
    etat.reponses = o.reponses;
    etat.notes = o.notes;
    while (zone.children.length > o.nbBulles) zone.lastChild.remove();
  }

  function demarrer() {
    etat = { sujet: null, etape: 0, reponses: [], notes: [], historique: [] };
    zone.innerHTML = '';
    choixZone.innerHTML = '';
    champ.placeholder = T.placeholderLibre;
    dire(T.accueil, function () {
      dire(T.questionSujet, function () {
        boutons(T.sujets.map(function (s) {
          return { label: s.label, action: function () { choisirSujet(s); } };
        }));
        var premier = choixZone.querySelector('button');
        if (premier && !panel.hidden) premier.focus({ preventScroll: true });
      });
    });
  }
  function recommencer() { demarrer(); }
  function retour() {
    if (!etat.historique.length || enTrainDecrire) return;
    restaurer(etat.historique.pop());
    if (!etat.sujet) {
      boutons(T.sujets.map(function (s) {
        return { label: s.label, action: function () { choisirSujet(s); } };
      }));
    } else {
      poserEtape(false);
    }
  }

  function choisirSujet(sujet) {
    if (enTrainDecrire) return;
    etat.historique.push(instantane());
    etat.sujet = sujet;
    etat.etape = 0;
    bulle(sujet.label.replace(/^\S+\s/, ''), 'moi');
    choixZone.innerHTML = '';
    dire(sujet.intro, function () { poserEtape(true); });
  }

  function poserEtape(avecQuestion) {
    var etape = etat.sujet.etapes[etat.etape];
    if (!etape) return terminer();
    var afficher = function () {
      if (etape.type === 'texte') {
        champ.placeholder = etape.placeholder || T.placeholderLibre;
        var liste = [];
        if (etape.optionnel) liste.push({ label: T.passer, action: function () { repondre(etape, ''); } });
        boutons(boutonsNav(liste));
        champ.focus({ preventScroll: true });
      } else {
        champ.placeholder = T.placeholderLibre;
        boutons(boutonsNav(etape.options.map(function (o) {
          return { label: o, action: function () { repondre(etape, o); } };
        })));
      }
    };
    if (avecQuestion) dire(etape.question, afficher);
    else afficher();
  }

  function repondre(etape, valeur) {
    if (enTrainDecrire) return;
    etat.historique.push(instantane());
    if (valeur) {
      bulle(valeur, 'moi');
      etat.reponses.push({ resume: etape.resume, valeur: valeur });
    }
    choixZone.innerHTML = '';
    champ.placeholder = T.placeholderLibre;
    var reaction = etape.reponses && valeur ? etape.reponses[valeur] : null;
    etat.etape += 1;
    if (reaction) dire(reaction, function () { poserEtape(true); });
    else poserEtape(true);
  }

  function messageWhatsApp() {
    var lignes = [T.messageIntro, ''];
    lignes.push((LANG === 'fr' ? 'Demande : ' : 'Request: ') + etat.sujet.label.replace(/^\S+\s/, ''));
    etat.reponses.forEach(function (r) { lignes.push('• ' + r.resume + ' : ' + r.valeur); });
    etat.notes.forEach(function (n) { lignes.push('• ' + (LANG === 'fr' ? 'Précision' : 'Note') + ' : ' + n); });
    return lignes.join('\n');
  }

  function terminer() {
    dire(etat.sujet.fin, function () {
      var recap = document.createElement('div');
      recap.className = 'wa-bulle wa-bulle-bot wa-recap';
      var titre = document.createElement('strong');
      titre.textContent = T.recapTitre;
      recap.appendChild(titre);
      var ul = document.createElement('ul');
      var liSujet = document.createElement('li');
      liSujet.textContent = etat.sujet.label.replace(/^\S+\s/, '');
      ul.appendChild(liSujet);
      etat.reponses.concat(etat.notes.map(function (n) {
        return { resume: LANG === 'fr' ? 'Précision' : 'Note', valeur: n };
      })).forEach(function (r) {
        var li = document.createElement('li');
        li.textContent = r.resume + ' : ' + r.valeur;
        ul.appendChild(li);
      });
      recap.appendChild(ul);
      zone.appendChild(recap);
      defiler();
      dire(T.recapSuite, function () {
        var liste = [{
          label: T.ctaWhatsApp,
          classe: 'wa-choix-cta',
          href: 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(messageWhatsApp()),
          externe: true
        }];
        if (etat.sujet.secondaire === 'dossier' && URL_DOSSIER) {
          liste.push({ label: T.ctaDossier, href: URL_DOSSIER });
        } else if (URL_BROCHURE) {
          liste.push({ label: T.ctaBrochure, href: URL_BROCHURE });
        }
        liste.push({ label: T.autreSujet, classe: 'wa-choix-nav', action: recommencer });
        boutons(boutonsNav(liste));
        var cta = choixZone.querySelector('.wa-choix-cta');
        if (cta) cta.focus({ preventScroll: true });
      });
    });
  }

  /* Saisie libre : réponse à une étape texte, ou précision ajoutée au dossier */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var valeur = champ.value.trim();
    if (!valeur || enTrainDecrire) return;
    champ.value = '';
    if (etat && etat.sujet && etat.sujet.etapes[etat.etape] &&
        etat.sujet.etapes[etat.etape].type === 'texte') {
      repondre(etat.sujet.etapes[etat.etape], valeur);
    } else if (etat && etat.sujet && etat.etape < etat.sujet.etapes.length) {
      etat.historique.push(instantane());
      bulle(valeur, 'moi');
      etat.notes.push(valeur);
      choixZone.innerHTML = '';
      dire(T.recuLibre, function () { poserEtape(true); });
    } else if (etat && etat.sujet) {
      /* Après le récap : la précision régénère le lien WhatsApp */
      etat.historique.push(instantane());
      bulle(valeur, 'moi');
      etat.notes.push(valeur);
      choixZone.innerHTML = '';
      dire(T.recuLibre, terminer);
    } else {
      /* Avant le choix du sujet : on garde la question et on propose les sujets */
      if (!etat) demarrer();
      etat.notes.push(valeur);
      bulle(valeur, 'moi');
    }
  });

  /* Ouverture / fermeture : la conversation reprend où elle en était */
  function ouvrir(o) {
    panel.hidden = !o;
    document.body.classList.toggle('whatsapp-ouvert', o);
    btn.setAttribute('aria-expanded', String(o));
    if (o) {
      if (!etat) demarrer();
      else defiler();
    } else {
      btn.focus();
    }
  }
  btn.addEventListener('click', function () { ouvrir(panel.hidden); });
  if (fermer) fermer.addEventListener('click', function () { ouvrir(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) ouvrir(false);
  });
  document.addEventListener('click', function (e) {
    if (!panel.hidden && !e.target.closest('.whatsapp')) {
      panel.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('whatsapp-ouvert');
    }
  });
})();
