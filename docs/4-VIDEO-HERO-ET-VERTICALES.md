# Vidéos du site (note interne, ne pas publier)

État au 30/12/2026, intégration finale :

- `static/assets/video/hero-etudiants.mp4` : hero home FR/EN, étudiant qui tape la balle
  au practice couvert (source shoot octobre IMG_5557), 1280×720 H.264 muet, boucle 2,47 s,
  915 Ko. Poster assorti `hero-poster.jpg` (élément LCP, fetchpriority high).
  Chargement différé, désactivé si reduced-motion/économie de données, bouton pause.
- Verticales 720×1280 muettes, poster assorti, chargement à l'approche de l'écran :
  `vie-voiturette-campus.mp4` (home, vie étudiante), `vie-coaching-practice.mp4` et
  `programme-swing-driver.mp4` (programme golf FR/EN).
- Alternatives hero non intégrées, conservées hors site dans
  `~/workspace/pgb-school/media-work/hero/` (swing 3468, coaching 5554) si l'école
  préfère un autre plan.
- Ce fichier vit dans `docs/` ; `build.mjs` exclut aussi tout `.md` de `dist/`.
