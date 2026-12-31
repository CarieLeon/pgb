# Notice pour le design et la mise en ligne

## Ce que vous pouvez changer librement

Couleurs, typographies, mise en page, icônes, animations, ordre visuel, photos. Vous pouvez ajouter des `div`, des classes et des images dans `src/`.

## Ce qu'il ne faut pas casser

1. **Le texte reste dans le HTML.** Pas de texte dans une image, pas de contenu chargé en JavaScript.
2. **Un seul H1 par page**, et des titres dans l'ordre (H2, puis H3). Pour changer une taille, utilisez le CSS, pas un autre niveau de titre.
3. **Les adresses ne changent pas.** Si c'est indispensable, ajoutez l'ancienne dans `content/redirections.csv`.
4. **Les liens du menu, du pied de page et des textes restent de vrais liens `<a href>`.** Un menu mobile peut les masquer, mais ils doivent rester dans le HTML.
5. **Les blocs `<head>` et JSON-LD restent en place**, comme l'attribut `lang`.
6. **Le contenu est le même sur mobile et sur ordinateur.** Google lit la version mobile. Des blocs repliables conviennent.
7. **Pas de pop-up plein écran** à l'arrivée sur une page.
8. **Le fil d'Ariane reste visible**, en haut de chaque page, sur mobile aussi.
9. **Les blocs « À lire ensuite » et « Sommaire » restent en place.** Ils portent une partie du maillage interne.
10. **Le bouton « Plan du site » reste dans le pied de page.** Donnez-lui l'apparence d'un bouton, mais gardez la balise `<a>`.

## Les classes disponibles

`.fil-ariane`, `.sommaire`, `.suite` (À lire ensuite), `.faq`, `.question` (une question et sa réponse), `.cta`, `.formulaire`, `.bouton`.

## Vitesse : les objectifs

LCP sous 2,5 s, INP sous 200 ms, CLS sous 0,1, sur mobile.

- **Images :** les photos actuelles font 2 048 px de large. Créez des versions WebP ou AVIF de 480, 960 et 1 600 px, puis utilisez `srcset` et `sizes`. Les fichiers et leurs `alt` sont listés dans `src/images.mjs`.
- **Image principale :** gardez `fetchpriority="high"` et n'y mettez pas `loading="lazy"`.
- **Dimensions :** gardez `width` et `height`, avec `height: auto` en CSS.
- **Polices :** deux familles au maximum, hébergées sur le site, en WOFF2 avec `font-display: swap`.
- **Formulaires :** donnez une hauteur minimale à `.formulaire` pour que la page ne saute pas au chargement.
- **Image de partage :** `OG` dans `src/images.mjs` pointe vers une photo. Remplacez-la par un visuel de 1 200 × 630 px.

Contrastes, tailles de boutons (24 px minimum) et focus visible au clavier sont aussi à prévoir.

## Après chaque modification

    node build.mjs
    node check.mjs

Le contrôle doit afficher « Erreurs (0) ». La liste « À compléter » dépend de l'école. Le contrôle couvre aussi le fil d'Ariane, le maillage (au moins trois liens reçus par page), la profondeur (deux clics au maximum), les titres et la FAQ.

## Mise en ligne

### Avant

1. Sauvegardez le WordPress actuel, fichiers et base de données.
2. Faites valider `2-A-VALIDER-PAR-L-ECOLE.md`.
3. Sur un site de préproduction, mettez un mot de passe. N'utilisez pas robots.txt pour le cacher, et ne laissez aucun `noindex` au passage en production.

### Option A : remplacer WordPress par ce site (recommandé)

1. **Conservez le dossier `/wp-content/uploads/` (critique).** 19 fichiers référencés par le site n'existent pas dans `dist/` et vivent uniquement là : logo SVG et favicon PNG (toutes les pages), PDF CGV et politique d'accessibilité (pied de page), 8 photos campus/international 2048/1800 px (dont l'image principale des pages campus) et 5 portraits d'équipe. Aucun équivalent local propre n'existe pour le logo/favicon (vérifié le 31/12/2026) : ne les remplacez pas par un visuel approximatif. Deux options propres : (a) conserver `/wp-content/uploads/` tel quel à la bascule, puis tester les 19 URLs une à une ; (b) rapatrier ces fichiers depuis le serveur actuel dans `static/assets/` (WebP responsive 480/960/1600 pour les photos, logo SVG local, PDF dans `static/assets/pdf/`), mettre à jour `src/images.mjs` et les favicons de `src/gabarit.mjs`, rebuild + `check.mjs`, et seulement ensuite supprimer l'ancien dossier. Tant que (b) n'est pas fait, `check.mjs` exclut volontairement `/wp-content/` : un contrôle vert ne prouve pas que ces fichiers existent.
2. Retirez les autres fichiers de WordPress, dont l'ancien `.htaccess` et `index.php`.
3. Envoyez tout le contenu de `dist/`, y compris le fichier caché `.htaccess`.

Le `.htaccess` est prévu pour Apache, le serveur actuel. **Ses règles ont été simulées, pas exécutées sur un vrai Apache** : testez-les sur la préproduction.

### Option B : garder WordPress

1. Recréez les pages avec les mêmes adresses, titres, descriptions, H1 et textes que dans `dist/`.
2. Importez `content/redirections.csv` dans une extension de redirection. L'astérisque signifie « tout ce qui suit ».
3. Passez l'adresse du site et WPML en https, désactivez les archives d'auteurs et de catégories dans Yoast.
4. Supprimez les pages de test et vérifiez que Yoast ne crée pas un second bloc de données structurées contradictoire.

### Juste après

1. Testez à la main cinq anciennes adresses, dont `/fr/home/`, `/fr/affiches2025/` et `/nos-offres-dalternance/`.
2. Testez `http://` et `www.` : une seule redirection doit suffire.
3. Envoyez une demande test dans chaque formulaire et vérifiez sa réception.
4. Search Console : envoyez `https://golfbusiness-school.com/sitemap.xml`, puis demandez l'indexation des pages principales.
5. Vérifiez quelques pages avec PageSpeed Insights et le test des résultats enrichis de Google.
6. Suivez le rapport d'indexation chaque semaine pendant deux mois.

## Points techniques à connaître

- **Publicités et QR codes :** `/fr/landing-meta-ads/`, `/fr/newsletterffgolf/` et `/fr/affiches2025/` sont redirigées. Si une campagne est active, changez son adresse finale.
- **Mesure :** Google Tag Manager se charge seulement après accord. Chaque envoi de formulaire HubSpot déclenche l'événement `formulaire_envoye`, à relier à une conversion.
- **Page de confirmation :** gardez `/fr/confirmation-reception-de-votre-brochure/`, HubSpot peut y renvoyer.
- **Contact :** l'ancien formulaire d'accueil dépendait de WordPress. Il est remplacé par l'e-mail, le téléphone, la prise de rendez-vous et les formulaires HubSpot. Un formulaire HubSpot « Contact » peut être ajouté.
- **Balisage FAQ :** seules les pages `/fr/faq/` et `/faq/` portent le type `FAQPage`, pour décrire leur contenu. Google n'affiche plus de résultat enrichi pour les FAQ depuis mai 2026, n'en attendez donc pas.
- **FAQ repliable :** possible avec `<details>`, à condition que les réponses restent dans le HTML. Gardez les `id` des questions, ils servent de liens directs.
- **GEO / moteurs IA (31/12/2026, priorité demandée par Mael) :** `robots.txt` autorise explicitement GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, anthropic-ai, Google-Extended et CCBot (choix assumé : visibilité maximale dans ChatGPT/Perplexity/Gemini/Claude). `llms.txt` et `llms-full.txt` sont générés par `build.mjs` depuis `content/ecole.json` et les pages clés : ne les éditez pas à la main dans `dist/`. Aucun effet garanti sur Google ; l'objectif est la citabilité par les IA. Ne bloquez jamais ces agents sans décision explicite.
- **Langues :** l'anglais reste à la racine et le français sous `/fr/`, comme aujourd'hui, pour ne pas perdre les positions acquises.
