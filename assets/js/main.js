/* ==========================================================================
   Marsollier Video — scripts
   1. Vidéo du hero : version 16:9 ou 9:16 selon l'écran, réduction des animations respectée
   2. Lecteur vidéo en pop-up (clic sur toute vignette .film), Vimeo chargé après accord
   3. Copie de l'adresse email
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Hero
     ------------------------------------------------------------------------ */
  var hero = document.querySelector('.hero__video');
  if (hero) {
    var mobile = window.matchMedia('(max-width: 900px)');
    var reduit = window.matchMedia('(prefers-reduced-motion: reduce)');
    var majHero = function () {
      var src = mobile.matches ? hero.dataset.srcMobile : hero.dataset.src;
      var poster = mobile.matches ? hero.dataset.posterMobile : hero.dataset.poster;
      if (poster && hero.getAttribute('poster') !== poster) hero.setAttribute('poster', poster);
      hero.muted = true;
      if (reduit.matches) {
        // Animations réduites : on reste sur l'image fixe, quelle que soit la taille d'écran
        hero.removeAttribute('autoplay');
        if (!hero.paused) hero.pause();
        if (hero.getAttribute('src')) { hero.removeAttribute('src'); hero.load(); }
        return;
      }
      if (hero.getAttribute('src') !== src) hero.src = src;
      var lecture = hero.play();
      if (lecture && lecture.catch) lecture.catch(function () {});  // le poster reste affiché
    };
    majHero();
    [mobile, reduit].forEach(function (mq) {
      if (mq.addEventListener) mq.addEventListener('change', majHero);
      else if (mq.addListener) mq.addListener(majHero);
    });
  }

  /* ------------------------------------------------------------------------
     3. Copie de l'adresse email (boutons [data-copier])
     ------------------------------------------------------------------------ */
  Array.prototype.forEach.call(document.querySelectorAll('[data-copier]'), function (btn) {
    btn.addEventListener('click', function () {
      var texte = btn.getAttribute('data-copier');
      var ok = function () {
        var initial = btn.getAttribute('data-libelle') || btn.textContent;
        btn.setAttribute('data-libelle', initial);
        btn.textContent = 'Adresse copiée';
        setTimeout(function () { btn.textContent = initial; }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texte).then(ok, function () { window.prompt('Adresse email :', texte); });
      } else {
        window.prompt('Adresse email :', texte);
      }
    });
  });


  /* ------------------------------------------------------------------------
     4. Page contact : envoi réel via Formspree (fetch, réponse JSON).
        Si aucun identifiant Formspree n'est configuré, le formulaire
        ne prétend jamais avoir envoyé quoi que ce soit : il propose
        d'écrire directement par email.
     ------------------------------------------------------------------------ */
  var form = document.querySelector('.formulaire');
  if (form) {
    var PROJETS = { motion: 'Motion design', marque: 'Contenus de marque', creation: 'Films & création', autre: 'Autre' };
    var param = new URLSearchParams(window.location.search).get('projet');
    if (param && PROJETS[param]) form.elements.projet.value = PROJETS[param];

    var note = form.querySelector('.formulaire__note');
    var bouton = form.querySelector('button[type="submit"]');
    var email = form.getAttribute('data-email');
    var actif = form.getAttribute('data-service') === 'formspree';
    var ouverture = Date.now();
    var v = function (n) { return (form.elements[n].value || '').trim(); };

    var mailtoSecours = function () {
      var lignes = ['Bonjour Alexandre,', '', v('message'), ''];
      if (v('projet')) lignes.push('Type de projet : ' + v('projet'));
      if (v('budget')) lignes.push('Budget : ' + v('budget'));
      if (v('echeance')) lignes.push('Échéance : ' + v('echeance'));
      if (v('telephone')) lignes.push('Téléphone : ' + v('telephone'));
      lignes.push('', v('nom') + (v('entreprise') ? ' (' + v('entreprise') + ')' : ''));
      return 'mailto:' + email + '?subject=' + encodeURIComponent('Projet vidéo' + (v('projet') ? ' : ' + v('projet') : '')) +
             '&body=' + encodeURIComponent(lignes.join('\n'));
    };
    var afficher = function (etat, html) {
      note.className = 'formulaire__note' + (etat ? ' formulaire__note--' + etat : '');
      note.innerHTML = html;
    };
    var echec = function (raison) {
      afficher('erreur', raison + ' Votre texte est conservé ci-dessus. Vous pouvez réessayer ou <a href="' +
        mailtoSecours().replace(/"/g, '&quot;') + '">m\'écrire directement à ' + email + '</a>.');
    };
    var verifier = function () {
      var champs = [['nom', 'votre nom'], ['email', 'votre adresse email'], ['message', 'quelques mots sur votre projet']];
      var manquants = [];
      champs.forEach(function (c) {
        var el = form.elements[c[0]];
        var ok = v(c[0]) && (c[0] !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')));
        if (ok) el.removeAttribute('aria-invalid'); else { el.setAttribute('aria-invalid', 'true'); manquants.push(c); }
      });
      if (!manquants.length) return true;
      afficher('erreur', 'Il manque ' + manquants.map(function (c) {
        return c[0] === 'email' && v('email') ? 'une adresse email valide' : c[1];
      }).join(', ') + '.');
      form.elements[manquants[0][0]].focus();
      return false;
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!verifier()) return;
      /* Antispam : champ piège rempli ou envoi en moins de 3 secondes = robot. */
      if (v('_gotcha') || Date.now() - ouverture < 3000) {
        afficher('erreur', 'L\'envoi a été bloqué par le filtre antispam. Si vous n\'êtes pas un robot, patientez quelques secondes et réessayez.');
        return;
      }
      if (!actif) {
        afficher('erreur', 'L\'envoi direct n\'est pas encore activé sur ce site : votre message n\'a pas été envoyé. Votre texte est conservé ; vous pouvez <a href="' +
          mailtoSecours().replace(/"/g, '&quot;') + '">l\'envoyer depuis votre messagerie</a> ou m\'écrire à ' + email + '.');
        return;
      }
      form.elements._subject.value = 'Projet vidéo' + (v('projet') ? ' : ' + v('projet') : '') + ', ' + v('nom') + (v('entreprise') ? ' (' + v('entreprise') + ')' : '');
      bouton.disabled = true;
      bouton.textContent = 'Envoi en cours…';
      afficher('', 'Envoi en cours…');
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (data) { return { ok: r.ok, data: data }; });
        })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            afficher('succes', '<strong>Merci, votre message est bien envoyé.</strong> Je vous réponds dans les meilleurs délais à l\'adresse indiquée.');
            note.setAttribute('tabindex', '-1');
            note.focus();
          } else {
            var detail = res.data && res.data.errors && res.data.errors.length
              ? res.data.errors.map(function (x) { return x.message; }).join(' ') : '';
            echec('Le message n\'a pas pu être envoyé.' + (detail ? ' (' + detail + ')' : ''));
          }
        })
        .catch(function () { echec('Le message n\'a pas pu être envoyé : la connexion a échoué.'); })
        .then(function () { bouton.disabled = false; bouton.textContent = 'Envoyer le message'; });
    });
  }

  /* Logo : sur l'accueil, remonte tout en haut de la page au lieu de recharger */
  Array.prototype.forEach.call(document.querySelectorAll('a.logo, .site-footer__logo'), function (logo) {
    logo.addEventListener('click', function (e) {
      var cible = logo.getAttribute('href') || '';
      var ici = window.location.pathname.split('/').pop() || 'index.html';
      if (cible.split('#')[0] === ici || (cible === 'index.html' && document.querySelector('.hero'))) {
        e.preventDefault();
        var doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: doux ? 'smooth' : 'auto' });
        if (history.replaceState) history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });
  });

  /* Accord Vimeo : mémorisé pour la session de navigation uniquement */
  var CLE = 'mv-vimeo-accord';
  var accordVimeo = function () { try { return sessionStorage.getItem(CLE) === 'oui'; } catch (e) { return false; } };
  var donnerAccord = function () { try { sessionStorage.setItem(CLE, 'oui'); } catch (e) {} };
  Array.prototype.forEach.call(document.querySelectorAll('[data-retirer-accord]'), function (btn) {
    btn.addEventListener('click', function () {
      try { sessionStorage.removeItem(CLE); } catch (e) {}
      btn.textContent = 'Accord retiré';
    });
  });

  /* ------------------------------------------------------------------------
     2. Lecteur
     ------------------------------------------------------------------------ */
  var films = Array.prototype.slice.call(document.querySelectorAll('.film[data-video], .film[data-vimeo]'));
  if (!films.length) return;

  var lecteur = document.createElement('div');
  lecteur.className = 'lecteur';
  lecteur.setAttribute('role', 'dialog');
  lecteur.setAttribute('aria-modal', 'true');
  lecteur.setAttribute('aria-label', 'Lecteur vidéo');
  lecteur.innerHTML =
    '<div class="lecteur__boite">' +
      '<div class="lecteur__haut">' +
        '<span class="lecteur__compteur"></span>' +
        '<button type="button" class="lecteur__btn lecteur__fermer" aria-label="Fermer le lecteur">×</button>' +
      '</div>' +
      '<div class="lecteur__scene">' +
        '<button type="button" class="lecteur__btn lecteur__prec" aria-label="Vidéo précédente">←</button>' +
        '<div class="lecteur__cadre"><div class="neon lecteur__ecran"></div></div>' +
        '<button type="button" class="lecteur__btn lecteur__suiv" aria-label="Vidéo suivante">→</button>' +
      '</div>' +
      '<div class="lecteur__infos">' +
        '<div><span class="lecteur__titre"></span><span class="lecteur__meta"></span>' +
          '<a class="lecteur__secours" target="_blank" rel="noopener">Ouvrir sur Vimeo</a></div>' +
        '<span class="lecteur__aide">Échap pour fermer, flèches pour naviguer</span>' +
        '<div class="lecteur__nav-mobile">' +
          '<button type="button" class="btn lecteur__prec">← Précédent</button>' +
          '<button type="button" class="btn lecteur__suiv">Suivant →</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(lecteur);

  var ecran = lecteur.querySelector('.lecteur__ecran');
  var cadre = lecteur.querySelector('.lecteur__cadre');
  var ratioCourant = 16 / 9;
  var titre = lecteur.querySelector('.lecteur__titre');
  var meta = lecteur.querySelector('.lecteur__meta');
  var secours = lecteur.querySelector('.lecteur__secours');
  var compteur = lecteur.querySelector('.lecteur__compteur');
  var fermerBtn = lecteur.querySelector('.lecteur__fermer');
  var precBtns = lecteur.querySelectorAll('.lecteur__prec');
  var suivBtns = lecteur.querySelectorAll('.lecteur__suiv');

  var index = 0;
  var dernierFocus = null;

  function lienVimeo(f) {
    return 'https://vimeo.com/' + f.dataset.vimeo + (f.dataset.vimeoH ? '/' + f.dataset.vimeoH : '');
  }

  function chargerVimeo(f) {
    var iframe = document.createElement('iframe');
    iframe.src = 'https://player.vimeo.com/video/' + f.dataset.vimeo +
      '?' + (f.dataset.vimeoH ? 'h=' + f.dataset.vimeoH + '&' : '') +
      'autoplay=1&muted=0&title=0&byline=0&portrait=0&dnt=1&color=b69a65';
    iframe.title = 'Lecteur Vimeo : ' + (f.dataset.titre || 'vidéo');
    iframe.allow = 'autoplay; fullscreen; picture-in-picture';
    iframe.setAttribute('allowfullscreen', '');
    ecran.innerHTML = '';
    ecran.appendChild(iframe);
  }

  // Avant le premier chargement de Vimeo : information et choix, sans bandeau
  function demanderAccord(f) {
    var poster = f.dataset.poster ? ' style="background-image:url(\'' + f.dataset.poster + '\')"' : '';
    ecran.innerHTML =
      '<div class="accord"' + poster + '><div class="accord__boite">' +
        '<p>Cette vidéo est hébergée par Vimeo. En la lançant, le lecteur Vimeo se charge : il reçoit votre adresse IP et dépose des cookies de sécurité, en mode « Do Not Track ». ' +
        '<a href="confidentialite.html#vimeo">En savoir plus</a></p>' +
        '<div class="accord__actions">' +
          '<button type="button" class="btn primaire accord__ok">Lire la vidéo</button>' +
          '<a class="btn clair" href="' + lienVimeo(f) + '" target="_blank" rel="noopener">Voir sur vimeo.com</a>' +
        '</div>' +
      '</div></div>';
    var ok = ecran.querySelector('.accord__ok');
    ok.addEventListener('click', function () { donnerAccord(); chargerVimeo(f); });
    setTimeout(function () { ok.focus(); }, 30);
  }

  function afficher(i) {
    index = (i + films.length) % films.length;
    var f = films[index];
    vider();
    ratioCourant = lireRatio(f.dataset.ratio);
    if (f.dataset.vimeo) {
      secours.href = lienVimeo(f);
      secours.hidden = false;
      if (accordVimeo()) chargerVimeo(f); else demanderAccord(f);
    } else {
      secours.hidden = true;
      var video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.src = f.dataset.video;
      if (f.dataset.poster) video.poster = f.dataset.poster;
      ecran.appendChild(video);
      var lecture = video.play();
      if (lecture && lecture.catch) lecture.catch(function () {});
    }
    dimensionner();
    titre.textContent = f.dataset.titre || '';
    meta.textContent = f.dataset.meta || '';
    compteur.textContent = (index + 1) + ' sur ' + films.length;
    var seul = films.length < 2;
    Array.prototype.forEach.call(precBtns, function (b) { b.hidden = seul; });
    Array.prototype.forEach.call(suivBtns, function (b) { b.hidden = seul; });
  }

  function lireRatio(r) {
    if (!r) return 16 / 9;
    var p = r.split('/');
    return p.length === 2 ? parseFloat(p[0]) / parseFloat(p[1]) : parseFloat(r) || 16 / 9;
  }

  // Taille de l'écran : le plus grand possible dans le cadre, au ratio de la vidéo
  function dimensionner() {
    if (!lecteur.classList.contains('ouvert')) return;
    var petit = window.innerWidth <= 900;
    var maxH = petit ? window.innerHeight - 260 : window.innerHeight * 0.7;
    var maxW = cadre.clientWidth || window.innerWidth;
    var w = Math.min(maxW, maxH * ratioCourant);
    ecran.style.width = Math.round(w) + 'px';
    ecran.style.height = Math.round(w / ratioCourant) + 'px';
  }
  window.addEventListener('resize', dimensionner);

  function vider() {
    var v = ecran.querySelector('video');
    if (v) v.pause();
    ecran.innerHTML = '';
  }

  function ouvrir(i) {
    dernierFocus = document.activeElement;
    lecteur.classList.add('ouvert');
    document.body.classList.add('lecteur-ouvert');
    afficher(i);
    requestAnimationFrame(dimensionner);
    if (!ecran.querySelector('.accord')) fermerBtn.focus();
  }

  function fermer() {
    vider();
    lecteur.classList.remove('ouvert');
    document.body.classList.remove('lecteur-ouvert');
    if (dernierFocus) dernierFocus.focus();
  }

  films.forEach(function (f, i) {
    // Vignettes sans légende visible : nom accessible explicite. Avec légende, un texte masqué précise l'action.
    if (!f.querySelector('.cap')) { if (!f.getAttribute('aria-label') && f.dataset.titre) f.setAttribute('aria-label', 'Lire la vidéo : ' + f.dataset.titre); }
    else if (!f.querySelector('.sr-only')) { var sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = 'Lire la vidéo : '; f.insertBefore(sr, f.firstChild); }
    f.addEventListener('click', function (e) {
      e.preventDefault();
      ouvrir(i);
    });
  });

  // Liens texte « Voir le film » : ouvrent la vignette voisine
  Array.prototype.forEach.call(document.querySelectorAll('.film-lien'), function (lien) {
    lien.addEventListener('click', function (e) {
      e.preventDefault();
      var bloc = lien.closest('.une') || document;
      var cible = bloc.querySelector('.film[data-video], .film[data-vimeo]');
      if (cible) ouvrir(films.indexOf(cible));
    });
  });

  fermerBtn.addEventListener('click', fermer);
  Array.prototype.forEach.call(precBtns, function (b) { b.addEventListener('click', function () { afficher(index - 1); }); });
  Array.prototype.forEach.call(suivBtns, function (b) { b.addEventListener('click', function () { afficher(index + 1); }); });

  // Clic sur le voile (hors vidéo et boutons) : fermer
  lecteur.addEventListener('click', function (e) {
    if (e.target === lecteur || e.target.classList.contains('lecteur__scene') || e.target.classList.contains('lecteur__cadre')) fermer();
  });

  document.addEventListener('keydown', function (e) {
    if (!lecteur.classList.contains('ouvert')) return;
    if (e.key === 'Escape') fermer();
    else if (e.key === 'ArrowLeft') afficher(index - 1);
    else if (e.key === 'ArrowRight') afficher(index + 1);
    else if (e.key === 'Tab') {
      // Garder le focus dans le lecteur
      var focusables = lecteur.querySelectorAll('button:not([hidden]), a[href]:not([hidden]), video, iframe');
      var visibles = Array.prototype.filter.call(focusables, function (el) { return el.offsetParent !== null; });
      if (!visibles.length) return;
      var premier = visibles[0], dernier = visibles[visibles.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    }
  });

  // Mobile : glisser vers le bas pour fermer
  var departY = null;
  lecteur.addEventListener('touchstart', function (e) { departY = e.touches[0].clientY; }, { passive: true });
  lecteur.addEventListener('touchend', function (e) {
    if (departY === null) return;
    var delta = e.changedTouches[0].clientY - departY;
    departY = null;
    if (delta > 90) fermer();
  });
})();
