window.__pgbJS=1;
/* Consentement, GTM, formulaires HubSpot, hero vidéo, vidéos verticales, WhatsApp.
   Aucun contenu de page ne dépend de ce fichier. */
(function () {
  var d = document, b = d.body, KEY = 'pgb-consent', SIX_MOIS = 6 * 30 * 24 * 3600 * 1000;
  function read() {
    try {
      var v = localStorage.getItem(KEY);
      if (!v) return null;
      if (v === 'oui' || v === 'non') { write(v); return v; } /* ancien format : daté à la première lecture */
      var o = JSON.parse(v);
      if (!o || Date.now() - o.date > SIX_MOIS) return null; /* consentement expiré : on redemande */
      return o.choix;
    } catch (e) { return null; }
  }
  function write(v) { try { localStorage.setItem(KEY, JSON.stringify({ choix: v, date: Date.now() })); } catch (e) {} }
  function loadGTM() {
    var id = b.dataset.gtm;
    if (!id || window.__gtm) return;
    window.__gtm = 1;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = d.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
    d.head.appendChild(s);
  }
  var box = d.getElementById('consentement');
  function montrerBanniere(o) { if (!box) return; box.hidden = !o; b.classList.toggle('consentement-visible', o); }
  if (read() === 'oui') loadGTM(); else if (read() !== 'non') montrerBanniere(true);

  /* Formulaires HubSpot en façade : chargés seulement après consentement ou clic explicite */
  var forms = Array.prototype.slice.call(d.querySelectorAll('[data-hs-form]'));
  function mount(el) {
    if (el.dataset.hsMonte) return;
    el.dataset.hsMonte = '1';
    function go() {
      window.hbspt.forms.create({ region: b.dataset.hsRegion, portalId: b.dataset.hsPortal, formId: el.dataset.hsForm, target: '#' + el.id,
        onFormReady: function () { var a = el.querySelector('.formulaire-attente'); if (a) a.remove(); },
        onFormSubmitted: function () { (window.dataLayer = window.dataLayer || []).push({ event: 'formulaire_envoye', formulaire: el.dataset.nom }); } });
    }
    if (window.hbspt) return go();
    var s = d.querySelector('script[data-hs]');
    if (!s) { s = d.createElement('script'); s.src = 'https://js.hsforms.net/forms/embed/v2.js'; s.dataset.hs = '1'; d.head.appendChild(s); }
    s.addEventListener('load', go);
  }
  function monterProches() {
    if (read() !== 'oui') return;
    forms.forEach(function (f) { if (f.getBoundingClientRect().top < window.innerHeight + 300) mount(f); });
  }
  if ('IntersectionObserver' in window) {
    var ioF = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting && read() === 'oui') { ioF.unobserve(x.target); mount(x.target); } }); }, { rootMargin: '300px' });
    forms.forEach(function (f) { ioF.observe(f); });
  }
  monterProches();

  d.addEventListener('click', function (e) {
    var charge = e.target.closest('[data-hs-load]');
    if (charge) { var f = charge.closest('[data-hs-form]'); if (f) mount(f); return; }
    var t = e.target.closest('[data-consent]');
    if (!t) return;
    if (t.dataset.consent === 'ouvrir') { montrerBanniere(true); return; }
    var before = read();
    write(t.dataset.consent); montrerBanniere(false);
    if (t.dataset.consent === 'oui') { loadGTM(); monterProches(); }
    else if (before === 'oui') location.reload();
  });
})();

(function () {
  var d = document;
  var sobre = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    (navigator.connection && navigator.connection.saveData);

  /* Hero vidéo : poster LCP d'abord, vidéo en différé, pause manuelle et hors écran */
  var fig = d.querySelector('.hero-video'), vid = fig && fig.querySelector('video[data-hero-video]');
  if (vid && !sobre) {
    var pauseBtn = fig.querySelector('.hero-video-pause'), enPauseManuelle = false;
    function demarrerHero() {
      if (vid.src) return;
      vid.src = vid.dataset.heroVideo;
      vid.addEventListener('canplay', function () {
        vid.play().then(function () {
          fig.classList.add('video-active');
          if (pauseBtn) pauseBtn.hidden = false;
        }).catch(function () {});
      }, { once: true });
      vid.load();
    }
    /* Différé réel : après le chargement complet, en temps idle (le poster
       reste le LCP, la vidéo de 915 Ko ne concurrence plus le premier écran) */
    function programmerHero() {
      if ('requestIdleCallback' in window) requestIdleCallback(demarrerHero, { timeout: 3000 });
      else setTimeout(demarrerHero, 1500);
    }
    if (d.readyState === 'complete') programmerHero();
    else window.addEventListener('load', programmerHero, { once: true });
    if (pauseBtn) pauseBtn.addEventListener('click', function () {
      var fr = d.documentElement.lang === 'fr';
      if (vid.paused) { enPauseManuelle = false; vid.play().catch(function () {}); pauseBtn.textContent = '❚❚'; pauseBtn.setAttribute('aria-label', fr ? 'Mettre la vidéo en pause' : 'Pause the video'); }
      else { enPauseManuelle = true; vid.pause(); pauseBtn.textContent = '▶'; pauseBtn.setAttribute('aria-label', fr ? 'Reprendre la vidéo' : 'Play the video'); }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (x) {
          if (!x.isIntersecting && !vid.paused) vid.pause();
          else if (x.isIntersecting && vid.paused && !enPauseManuelle && fig.classList.contains('video-active')) vid.play().catch(function () {});
        });
      }, { threshold: 0.15 }).observe(fig);
    }
  }

  /* Vidéos verticales et témoignages : façade poster + bouton lecture,
     gérée par l'IIFE « façades vidéo » en fin de fichier (clic uniquement). */

  /* Panneau WhatsApp : parcours conversationnel dans whatsapp-chat.js */
})();

/* Élévation design 30/12/2026 : révélations au scroll, header compact, compteurs,
   parallaxe légère, FAQ accordéon. Amélioration progressive : sans ce fichier,
   tout le contenu reste visible et utilisable. */
(function () {
  var d = document;
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header qui se resserre après 90 px de scroll (hystérésis anti-clignotement) */
  var entete = d.querySelector('.entete'), compacte = false;
  function majHeader() {
    if (!window.matchMedia('(min-width: 1360px)').matches) { if (compacte) { compacte = false; entete.classList.remove('compacte'); } return; }
    var y = window.scrollY;
    if (!compacte && y > 90) { compacte = true; entete.classList.add('compacte'); }
    else if (compacte && y < 40) { compacte = false; entete.classList.remove('compacte'); }
  }

  /* Révélations : uniquement les éléments hors écran au chargement (aucun flash,
     le LCP et le haut de page ne sont jamais masqués). Stagger sur les groupes.
     La section témoignages elle-même n'est pas masquée : ce sont ses cartes
     (.temoignages > figure) qui se révèlent en cascade. */
  if (!reduit && 'IntersectionObserver' in window) {
    var cibles = d.querySelectorAll(
      '.corps > section, .corps > blockquote, .corps > .table-scroll, .suite, .cta,' +
      '.equipements > li, .galerie > img, .chiffres > li, .videos-duo > figure, .corps > .video-verticale,' +
      '.temoignages > figure');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (x.isIntersecting) { var el = x.target; el.classList.add('is-visible'); io.unobserve(el);
          /* Après la révélation, on retire la classe : les hovers retrouvent leur réactivité */
          setTimeout(function () { el.classList.remove('reveal', 'is-visible'); el.style.removeProperty('--d'); }, 1250); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
    var compteursParents = new Map();
    cibles.forEach(function (el) {
      if (el.querySelector && el.querySelector('.temoignages')) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; /* déjà à l'écran : visible, point */
      var parent = el.parentElement, n = compteursParents.get(parent) || 0;
      compteursParents.set(parent, n + 1);
      if (el.matches('li, img, figure')) el.style.setProperty('--d', (n % 6) * 80 + 'ms');
      el.classList.add('reveal');
      io.observe(el);
      setTimeout(function(){el.classList.add('is-visible')},3000);
    });
  }

  /* Compteurs chiffres clés : « Bac+4 », « 100 % », « ~300 h », « 6 semaines ».
     Le texte final est restauré à l'identique ; chiffres tabulaires en CSS. */
  var chiffres = d.querySelectorAll('.chiffres strong');
  if (chiffres.length && !reduit && 'IntersectionObserver' in window) {
    var ioC = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (!x.isIntersecting) return;
        ioC.unobserve(x.target);
        var el = x.target, texte = el.textContent, m = texte.match(/^(.*?)(\d+)(.*)$/);
        if (/^Bac/.test(texte)) return; /* un diplôme ne se compte pas */
        if (!m) return;
        var cible = +m[2], debut = null, duree = 1300;
        function pas(t) {
          if (!debut) debut = t;
          var p = Math.min((t - debut) / duree, 1), e = 1 - Math.pow(1 - p, 3);
          el.textContent = m[1] + Math.round(cible * e) + m[3];
          if (p < 1) requestAnimationFrame(pas); else el.textContent = texte;
        }
        requestAnimationFrame(pas);
      });
    }, { threshold: 0.4 });
    chiffres.forEach(function (el) { ioC.observe(el); });
  }

  /* Parallaxe très légère : hero (média agrandi, aucun bord visible) et images
     pleine largeur (décalage du recadrage, aucun déplacement de mise en page).
     Desktop pointeur fin uniquement, rAF, transform/object-position seulement. */
  var hero = d.querySelector('.hero-video');
  var images = Array.prototype.slice.call(d.querySelectorAll('.corps > img'));
  var parallaxe = !reduit && window.matchMedia('(min-width: 900px) and (pointer: fine)').matches;
  function majParallaxe() {
    if (hero) {
      var r = hero.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) {
        var decalage = Math.max(-22, Math.min(22, -r.top * 0.08));
        hero.querySelectorAll('img, video').forEach(function (m) {
          m.style.transform = 'translateY(' + decalage.toFixed(1) + 'px) scale(1.12)';
        });
      }
    }
    images.forEach(function (img) {
      var r = img.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      var centre = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.objectPosition = 'center calc(30% + ' + (centre * -18).toFixed(1) + 'px)';
    });
  }

  var tick = false;
  function auScroll() {
    if (tick) return;
    tick = true;
    requestAnimationFrame(function () {
      tick = false;
      majHeader();
      if (parallaxe) majParallaxe();
    });
  }
  window.addEventListener('scroll', auScroll, { passive: true });
  window.addEventListener('resize', auScroll, { passive: true });
  majHeader();
  if (parallaxe) majParallaxe();

  /* FAQ accordéon : .question (page FAQ) et .faq > h3 + p (pages programmes).
     Contenu toujours dans le DOM (SEO/ancres intacts), première question ouverte,
     ancre #question ciblée ouverte automatiquement. */
  var paires = [];
  d.querySelectorAll('.question').forEach(function (q) {
    var h = q.querySelector('h3'), p = q.querySelector('p');
    if (h && p) paires.push([h, p]);
  });
  d.querySelectorAll('.faq > h3').forEach(function (h) {
    var p = h.nextElementSibling;
    if (p && p.tagName === 'P') paires.push([h, p]);
  });
  paires.forEach(function (paire, i) {
    var h = paire[0], p = paire[1];
    var reponse = d.createElement('div');
    reponse.className = 'faq-reponse';
    reponse.id = 'faq-reponse-' + i;
    var interieur = d.createElement('div');
    p.parentNode.insertBefore(reponse, p);
    interieur.appendChild(p);
    reponse.appendChild(interieur);
    var bouton = d.createElement('button');
    bouton.type = 'button';
    bouton.className = 'faq-bouton';
    bouton.setAttribute('aria-expanded', 'false');
    bouton.setAttribute('aria-controls', reponse.id);
    bouton.innerHTML = h.innerHTML;
    h.textContent = '';
    h.appendChild(bouton);
    function basculer(ouvrir) {
      bouton.setAttribute('aria-expanded', String(ouvrir));
      if (ouvrir) {
        reponse.removeAttribute('hidden');
        requestAnimationFrame(function () { reponse.classList.add('ouverte'); });
      } else {
        reponse.classList.remove('ouverte');
        /* hidden=until-found : réponse fermée mais trouvable au Ctrl+F
           (beforematch l'ouvre), contrairement à visibility:hidden */
        setTimeout(function () {
          if (bouton.getAttribute('aria-expanded') !== 'true') reponse.setAttribute('hidden', 'until-found');
        }, reduit ? 0 : 470);
      }
    }
    reponse.addEventListener('beforematch', function () { basculer(true); });
    bouton.addEventListener('click', function () {
      basculer(bouton.getAttribute('aria-expanded') !== 'true');
    });
    if (i === 0 || (location.hash && h.id === location.hash.slice(1))) basculer(true);
    paire.push(basculer);
  });
  if (location.hash) {
    var visee = paires.filter(function (paire) { return paire[0].id === location.hash.slice(1); })[0];
    if (visee) { visee[2](true); visee[0].scrollIntoView(); }
  }
})();

/* Façades vidéo (témoignages + vidéos verticales) : poster <img> et bouton
   lecture visibles d'emblée, vidéo chargée et lue au clic uniquement
   (témoignages avec le son, verticales muettes en boucle), une seule vidéo
   à la fois, pause quand elle sort de l'écran. Sans ce fichier, la façade
   est masquée en CSS (html:not(.js)) et les contrôles natifs suffisent. */
(function () {
  var facades = document.querySelectorAll('.video-facade');
  var videos = document.querySelectorAll('.video-facade video');
  facades.forEach(function (facade) {
    var bouton = facade.querySelector('[data-video-lire]');
    var video = facade.querySelector('video');
    if (!bouton || !video) return;
    bouton.addEventListener('click', function () {
      facade.classList.add('is-playing');
      video.play().catch(function () { facade.classList.remove('is-playing'); });
    });
  });
  videos.forEach(function (v) {
    v.addEventListener('play', function () {
      videos.forEach(function (autre) { if (autre !== v && !autre.paused) autre.pause(); });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (x) { if (!x.isIntersecting && !v.paused) v.pause(); });
      }, { threshold: 0.15 }).observe(v);
    }
  });
})();

/* Correctifs responsive 31/12/2026 : WhatsApp mobile après scroll, nav
   courante visible + fondu de fin, indice tableaux, pause marquee,
   impression (révélations et FAQ ouvertes). */
(function () {
  var d = document, b = d.body;
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function majWhatsApp() { b.classList.toggle('whatsapp-visible', window.scrollY > 400); }
  window.addEventListener('scroll', majWhatsApp, { passive: true });
  majWhatsApp();

  /* Nav défilante : page courante centrée au chargement, fondu retiré en fin */
  var nav = d.querySelector('.nav-principale ul');
  if (nav) {
    var courant = nav.querySelector('a[aria-current]');
    if (courant && nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft = Math.max(0, courant.offsetLeft - (nav.clientWidth - courant.offsetWidth) / 2);
    }
    var majNav = function () {
      nav.classList.toggle('nav-fin', nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 4);
    };
    nav.addEventListener('scroll', majNav, { passive: true });
    window.addEventListener('resize', majNav, { passive: true });
    majNav();
  }

  /* Tableaux : indice masqué quand tout tient ou en fin de défilement ;
     tabindex retiré quand il n'y a rien à faire défiler */
  d.querySelectorAll('.table-wrap').forEach(function (wrap) {
    var zone = wrap.querySelector('.table-scroll');
    if (!zone) return;
    var maj = function () {
      var deborde = zone.scrollWidth > zone.clientWidth + 4;
      wrap.classList.toggle('table-fin', !deborde || zone.scrollLeft + zone.clientWidth >= zone.scrollWidth - 4);
      if (deborde) zone.setAttribute('tabindex', '0'); else zone.removeAttribute('tabindex');
    };
    zone.addEventListener('scroll', maj, { passive: true });
    window.addEventListener('resize', maj, { passive: true });
    maj();
  });

  /* Marquee : pause tactile/clavier + pause hors écran (perf) */
  var marquee = d.querySelector('.marquee');
  if (marquee) {
    var pause = marquee.querySelector('.marquee-pause');
    if (pause) pause.addEventListener('click', function () {
      var enPause = marquee.classList.toggle('en-pause');
      pause.setAttribute('aria-pressed', String(enPause));
      pause.textContent = enPause ? '▶' : '❚❚';
      var fr = d.documentElement.lang === 'fr';
      pause.setAttribute('aria-label', enPause
        ? (fr ? 'Reprendre le défilement des destinations' : 'Resume the destinations ticker')
        : (fr ? 'Mettre le défilement des destinations en pause' : 'Pause the destinations ticker'));
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (x) { marquee.classList.toggle('hors-ecran', !x.isIntersecting); });
      }).observe(marquee);
    }
  }

  /* Impression : tout révéler, FAQ ouvertes */
  window.addEventListener('beforeprint', function () {
    d.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
    d.querySelectorAll('.faq-reponse').forEach(function (el) {
      el.removeAttribute('hidden'); el.classList.add('ouverte');
    });
  });
  void reduit;
})();
