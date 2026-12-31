# À valider par l'école avant la mise en ligne

Rien n'a été inventé : quand une information manquait, la page l'indique ou renvoie vers les admissions. Les réponses se saisissent dans `content/ecole.json`.

## Urgent, dès maintenant sur le site actuel

- [ ] **E-mail cassé.** Le lien pointe vers `contact@pbg-school.com`. Ce domaine n'existe pas : les messages sont perdus. Corrigez le lien et achetez `pbg-school.com`, pour éviter qu'un tiers reçoive des candidatures.

## Bloquant

- [ ] **Diplôme du BBA.** Le site actuel dit « reconnu par l'État » sans preuve. J'ai retiré cette mention. Quel est l'intitulé exact ? Qui le délivre ? Existe-t-il une fiche RNCP ou un visa ? Champs `diplome`.
- [ ] **Tarifs : deux prix circulent.** Le site annonce un BBA à 24 500 € (UE) et 28 500 € (hors UE) pour 2025-2026. La brochure de novembre 2024 annonce 28 500 € et 35 500 €. J'ai repris ceux du site. Confirmez les prix de la prochaine rentrée et corrigez la brochure. Champs `tarifs`.
- [ ] **Mentions légales.** J'ai repris du registre officiel le nom, la forme (SAS), le SIREN et le numéro de déclaration d'activité. J'ai indiqué Cédric Bouvier, président, comme directeur de la publication : à confirmer. Il manque l'hébergeur, le capital et la TVA. C'est une obligation légale.
- [ ] **Politique de confidentialité.** À compléter : durées de conservation, destinataires, transferts hors UE. À faire relire.
- [ ] **Formulaires HubSpot.** Ils sont en anglais, même sur les pages françaises, avec des fautes (« Current Gade », « Profesional »). Celui des portes ouvertes propose encore le « March 29 ». Créez des versions françaises.

## Important pour convaincre et se positionner

- [ ] **Index minimum du BBA.** La brochure de 2024 indique un index WHS inférieur à 20. Je l'ai repris : confirmez qu'il est toujours valable. Champ `indexMinimumBBA`.
- [ ] **Logement.** L'option existe, mais ni le prix ni le lieu ne sont publiés. C'est une question fréquente des parents.
- [ ] **Score d'anglais demandé.** Un justificatif est exigé, sans score minimum publié.
- [ ] **Témoignages.** Nom, profil, texte et accord écrit. La page « Avis » se crée seule dès le premier témoignage. Champs `temoignages` : `nom`, `profil`, `texte`, `resultat`.
- [ ] **Dates des portes ouvertes et des stages.** Elles disparaissent seules une fois passées, à la génération suivante. Champs `journeesPortesOuvertes` (`debut`, `fin`, `detail`) et `stage.prochaines` (`nom`, `debut`, `fin`). Exemple de date : `2027-03-20T09:00:00+01:00`, ou `2027-03-20` pour un stage.
- [ ] **Alternance.** Postes ouverts aujourd'hui. Le dernier affichage connu concerne janvier 2026. Champ `offresAlternance` : `ville`, `departement`, `poste`, `debut`.
- [ ] **Réseaux sociaux et fiche Google.** Champs `reseaux` (`nom`, `url`) et `ficheGoogle`.
- [ ] **Résultats et chiffres.** Taille des promotions, progression d'index, universités intégrées, emplois des anciens.

## Informations contradictoires, à trancher

| Sujet | Site actuel | Autre source | Choix retenu |
|---|---|---|---|
| Destinations | Royaume-Uni, Dubaï, Espagne et Italie, États-Unis | Golf Business News, septembre 2026 : Royaume-Uni, Afrique du Sud ou États-Unis | Site actuel, en précisant que cela peut changer |
| Volume de golf | 300 heures par an | Golf Business News : jusqu'à 12 heures par semaine | Les deux |
| Architecte du parcours | « Michel Nebaldia » | Orthographe habituelle : Michel Niedbala | Michel Niedbala |
| Lieu | Bureaux à Paris 8e, campus à Roissy | | Les deux sont distingués. Donnez l'adresse exacte du campus |
| Séjour à l'étranger | 6 semaines par an | Brochure : 4 à 6 semaines | 6 semaines |
| Stage en entreprise | 2 à 6 mois | Brochure : 4 à 8 semaines, de juin à septembre | 2 à 6 mois, période de juin à septembre |
| Entretien d'admission | Éventuel | Brochure : pour tous les candidats | Éventuel |
| Longueur du parcours | 6 515 m | Brochure : 6 499 m | 6 515 m |
| Adresse des bureaux | 1 rue de Stockholm | CGV : 7 rue de Stockholm | 1 rue de Stockholm, comme au registre officiel |
| Alternance | Cours en ligne, contrat d'apprentissage | | Repris. Confirmez que l'offre existe toujours |

## Affirmations retirées faute de preuve

« Première business school dédiée au golf », « La 1er Sport Étude Français », « la référence », « statistiques de réussite : 100 % (1 apprenant) ». Fournissez une preuve si vous voulez en garder une.

## Conditions générales de vente à corriger

- [ ] **Pénalités incohérentes.** Une annulation 4 à 10 jours avant coûte 50 % du prix, mais seulement 10 % à moins de 3 jours. L'inverse semble voulu.
- [ ] **CGV prévues pour la formation professionnelle.** Elles ne traitent pas des frais de scolarité du BBA ni du désistement d'un étudiant. À faire relire par un juriste.

## À surveiller

- [ ] **Salaires des apprentis :** montants au 1er décembre 2026. À revoir à chaque changement du Smic, sur la page alternance.

- [ ] **Loi américaine sur les sportifs internationaux.** Adoptée par le Congrès le 20 décembre 2026, elle attendait la signature du président au 22 décembre. Dès qu'elle est signée, rejetée ou modifiée, mettez à jour l'année préparatoire (français et anglais) et le guide sur les bourses.
- [ ] **Titre RNCP 38666 :** enregistrement jusqu'au 3 mars 2029.
