# Paris Golf Business School — site officiel

Site vitrine SEO/GEO de Paris Golf Business School (BBA business & golf, campus de Roissy), en français et en anglais. **HTML statique + JavaScript vanilla**, généré par un script Node sans dépendance. 50 pages (41 indexables), assistant WhatsApp de qualification, témoignages vidéo étudiants, données structurées schema.org, `llms.txt` / `llms-full.txt` pour les moteurs IA (GEO).

## Démarrage

Prérequis : Node.js 18 ou plus. Aucune dépendance à installer.

```bash
node build.mjs     # génère le site dans dist/
node check.mjs     # contrôle SEO/technique (doit afficher « Erreurs (0) »)
node serve.mjs     # prévisualisation locale : http://localhost:4321/fr/
```

> ⚠️ Ne jamais modifier `dist/` à la main : il est régénéré à chaque build. Le dossier `dist/` est versionné dans ce repo pour permettre un déploiement direct sans build ; après toute modification des sources, relancer `node build.mjs` puis committer sources **et** `dist/`.

## Structure

| Dossier / fichier | Contenu |
|---|---|
| `dist/` | Site généré, prêt à déployer (racine = version EN, `/fr/` = version FR) |
| `src/` | Textes et gabarits : `pages-fr.mjs`, `pages-en.mjs`, `guides-fr.mjs`, `faq.mjs`, `temoignages.mjs`, `gabarit.mjs` (HTML), `maillage.mjs` (liens internes), `plan.mjs`, `schema.mjs` (données structurées), `images.mjs` |
| `content/ecole.json` | **Source unique** : tarifs, coordonnées, dates, formulaires, numéro WhatsApp. Une modification ici met à jour toutes les pages |
| `content/redirections.csv` | Anciennes URL WordPress → nouvelles URL (301) |
| `static/assets/` | CSS, JS, images (EXIF/XMP SEO), vidéos, logo officiel, favicon |
| `docs/` | Notice de mise en ligne, points à valider par l'école, plan de mots-clés, vidéo hero |

## Déploiement Vercel (compte du client)

Le site est statique : aucun build nécessaire côté Vercel si on déploie `dist/`.

1. Importer ce repo dans le compte Vercel du client.
2. Réglages projet : **Root Directory = `dist`**, Framework Preset = **Other**, Build Command = *(vide)*, Output Directory = *(vide / racine)*.
3. Déployer, vérifier la préproduction (logo, images, témoignages, assistant WhatsApp, formulaires).
4. Brancher le domaine `golfbusiness-school.com` (DNS chez le registrar), activer HTTPS.
5. Après bascule : vérifier les redirections 301 (`content/redirections.csv`), soumettre le sitemap dans Google Search Console, tester les formulaires HubSpot en réel.

Alternative avec build : Root Directory = racine du repo, Build Command = `node build.mjs`, Output Directory = `dist`. Dans ce cas, penser à committer après chaque changement de contenu.

## Assistant WhatsApp

Bouton vert en bas à droite : parcours de qualification conversationnel (Admissions, Programmes, Tarifs, Immersion, Golf, International, Autre), puis ouverture de WhatsApp avec message prérempli structuré. Aucune API externe.

- Tout le contenu conversationnel est dans l'objet `CONFIG` en tête de `static/assets/js/whatsapp-chat.js` — c'est le seul endroit à éditer quand l'école fournit sa FAQ définitive.
- Le numéro WhatsApp vient de `content/ecole.json`.

## Images et EXIF

Chaque image porte des métadonnées EXIF/XMP SEO (titre, description, mots-clés, copyright Paris Golf Business School), sans coordonnée GPS. Si vous ajoutez des images, reprenez le même principe et un texte alternatif descriptif dans le HTML.

## Points à valider par l'école avant mise en ligne définitive

Voir `docs/2-A-VALIDER-PAR-L-ECOLE.md`. En résumé :

- Tarifs de l'année en cours (actuellement 2025-2026 : BBA 24 500 € UE / 28 500 € hors UE, prépa 12 000 €, dossier 1 000 €)
- Nature exacte de la reconnaissance du BBA / RNCP (rien n'est inventé dans le site)
- Mentions légales complètes (hébergeur, capital, TVA, adresse du siège)
- Dates des journées d'immersion et des stages
- Heures de golf hebdomadaires et taille des groupes (formulations prudentes en attendant)
- FAQ WhatsApp définitive
- Orthographe des prénoms étudiants (Anaël confirmé) et droits à l'image des 5 témoignages
- Réseaux sociaux officiels et fiche Google Business (Roissy)
- Licence de la police Mencken si elle remplace Playfair Display

## SEO / GEO

- 1 H1 par page, titles/meta uniques, canonicals, hreflang FR/EN, sitemap (41 URL), robots.txt ouvrant les crawlers IA (GPTBot, ClaudeBot, PerplexityBot…).
- JSON-LD : école, programmes, FAQ, vidéos témoignages, personnes.
- `/llms.txt` et `/llms-full.txt` générés depuis `content/ecole.json`.
- `node check.mjs` doit toujours afficher **Erreurs (0)** avant un déploiement.
