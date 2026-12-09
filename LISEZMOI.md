# Site Marsollier Video — HTML / CSS / JS

Site statique, sans framework ni dépendance. Ouvrir `index.html` dans un navigateur suffit pour le consulter.

## Pages
- `mentions-legales.html` et `confidentialite.html` : structure prête, champs **à compléter** surlignés en jaune (SIRET, adresse, hébergeur, date). Exclues des moteurs de recherche (`noindex`).
- `index.html` — Accueil (hero vidéo, offres, sélection, méthode, qui je suis, contact)
- `motion-design.html` — Motion design
- `contenus-de-marque.html` — Contenus de marque
- `creatif.html` — Films & création (page sombre)
- `contact.html` — Contact : formulaire (envoi via Formspree), email, téléphone. Tous les boutons « Me contacter », « Demander un devis » et « Décrire mon projet » y mènent ; `?projet=motion|marque|creation` préremplit le type de projet.

Toutes les pages sont responsives (passage en mise en page mobile sous 900 px de large).

## Fichiers
- `assets/css/style.css` — une seule feuille de style. Les couleurs et les polices sont en variables en haut du fichier (`:root`).
- `assets/img/logos/` — logos clients en SVG (TotalEnergies, Enedis, Procivis, Green Opinion, Initiative Occitanie, L'Interférence), recadrés et passés en noir pellicule. Leur taille est réglée pour un même poids visuel.

## Charte
- Blanc chaud `#F7F6F2` : fond principal des pages commerciales (fond secondaire `#EFECE5`).
- Noir pellicule `#1B1917` : titres, texte, fonds immersifs (page Créatif, pied de page).
- Bordeaux profond `#70272F` : boutons principaux, liens, page active du menu.
- Ocre doré `#B69A65` : couleur identitaire (bouton « Me contacter » sur fond sombre, bandes d'appel, soulignement de la page active, séparateurs, titres sur fond noir). Jamais en petit texte sur fond clair ; texte noir sur fond ocre.
- Gris chaud `#D8D0C4` : traits et séparateurs. Texte secondaire `#4A423B`.
- Polices hébergées dans `assets/fonts/` (licence SIL OFL jointe), aucune requête vers Google Fonts. Bodoni Moda pour le titre du hero, les sections sombres et la page Créatif (italique). Figtree 700 pour les titres sur fond clair. Figtree pour la navigation, les textes, les boutons et les légendes. Polices de secours : Georgia et system-ui. Le choix se fait par variables CSS (`--titre`, `--titre-poids`) selon la section.
- Vignettes avec contour lumineux ambre doré (`#B69A65`, 1,5 px) : halo doux sur fond clair, plus marqué sur fond sombre (`--halo`, `--halo-sombre`). Ratios d'origine, léger zoom au survol.
- `assets/js/main.js` — la vidéo du hero (version 16:9 sur ordinateur, 9:16 sur mobile) et le lecteur en pop-up.
- `assets/img/` — posters des vidéos, photo, image de partage, favicon.
- `assets/video/` — les deux boucles du hero (`hero.mp4`, `hero-mobile.mp4`).

## Le lecteur vidéo
Toute vignette qui a la classe `film` ouvre le lecteur au clic. Les vidéos sont sur **Vimeo** : la vignette porte l'identifiant Vimeo et le format. Une vidéo non répertoriée porte aussi son code de partage (`data-vimeo-h`).

```html
<a class="film" href="https://vimeo.com/1252166043"
   data-vimeo="1252166043" data-ratio="9/16"
   data-poster="assets/img/new-beteille.jpg"
   data-titre="New Béteille" data-meta="Lancement d'un programme immobilier, 1 min 07">…</a>
```

Une vignette avec `data-video="assets/video/xxx.mp4"` à la place de `data-vimeo` lirait un fichier du site ; aujourd'hui toutes les vidéos sont sur Vimeo.
Échap ferme, les flèches ← → passent d'une vidéo à l'autre de la page, sur mobile on glisse vers le bas pour fermer.

Réglages Vimeo à vérifier : intégration autorisée sur marsolliervideo.fr (sinon le lecteur reste noir), et titre / portrait / auteur masqués.

## La boucle du hero
`hero.mp4` (16:9) et `hero-mobile.mp4` (9:16) restent dans le site : elles démarrent instantanément, sans bouton ni logo Vimeo. Les boucles mises en ligne sur Vimeo (1252166024 et 1252166039) ne sont pas utilisées.

## À compléter avant la mise en ligne
- Compléter les pages Mentions légales et Confidentialité (SIRET, adresse professionnelle, hébergeur). Ajouter LinkedIn dans le pied de page si besoin.
- Logos clients : en place. Si besoin, distinguer les expériences salariées des missions freelance (à valider).
- Témoignages : section prête, en commentaire dans `index.html`.
- Mise en ligne : voir la section GitHub Pages ci-dessous.
- Formulaire de contact : désactiver reCAPTCHA dans Formspree et faire un envoi test après la mise en ligne (voir ci-dessous).

## Formulaire de contact (Formspree)
Le formulaire est relié à Formspree (`https://formspree.io/f/moewjdrd`, formulaire « Marsollier Vidéo Contact »). Les demandes arrivent par email sur l'adresse du compte Formspree ; « Répondre » écrit directement au visiteur, car le champ Email sert d'adresse de réponse.

À régler une fois dans Formspree (onglet Settings du formulaire) :
- **reCAPTCHA : désactivé.** Le site envoie le formulaire sans quitter la page ; avec reCAPTCHA activé, Formspree refuserait ces envois. La page Confidentialité indique qu'aucun reCAPTCHA n'est utilisé.
- Si l'option est proposée, ajouter `marsolliervideo.fr` aux domaines autorisés.

Après la mise en ligne : envoyer un message test depuis marsolliervideo.fr/contact.html, confirmer le formulaire si Formspree le demande par email, et vérifier la réception dans Gmail (et le dossier spam).

Pour changer de formulaire : `MV_FORMSPREE=nouvelidentifiant python3 build_site.py`, ou modifier l'attribut `action` de la balise `<form class="formulaire">` dans `contact.html`.

Comportement : message de confirmation seulement si Formspree répond OK ; en cas d'erreur ou de coupure réseau, le texte saisi est conservé et un lien ouvre le même message dans la messagerie du visiteur. Sans JavaScript, le formulaire s'envoie normalement et Formspree affiche sa propre page de remerciement.

## Mise en ligne (GitHub Pages + domaine OVH)
Le dossier contient déjà `CNAME` (marsolliervideo.fr) et `.nojekyll`.
1. Dans le dépôt GitHub du site : remplacer les fichiers par ceux de ce dossier (garder `CNAME` et `.nojekyll`).
2. Settings → Pages : source = branche `main`, dossier `/ (root)` ; domaine personnalisé = marsolliervideo.fr ; cocher « Enforce HTTPS ».
3. Chez OVH, zone DNS de marsolliervideo.fr (seulement si le domaine ne pointe pas déjà vers GitHub) :
   - 4 enregistrements A sur le domaine nu : 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (supprimer les autres A et AAAA du domaine nu)
   - CNAME `www` → `<compte-github>.github.io.`
   - Ne pas toucher aux enregistrements MX (emails).

## Référencement
- Chaque page a son titre, sa description, son URL canonique (https://marsolliervideo.fr/…) et ses balises Open Graph.
- `sitemap.xml` et `robots.txt` à la racine. Une fois le site en ligne, déclarer le sitemap dans Google Search Console.

## Lecteurs Vimeo
Au premier clic sur une vidéo, un message explique que le lecteur Vimeo va se charger, avec deux choix : « Lire la vidéo » ou « Voir sur vimeo.com ». L'accord est gardé pour la session (stockage de session du navigateur) et peut être retiré depuis la page Confidentialité. Sous chaque vidéo du lecteur, un lien « Ouvrir sur Vimeo » sert de solution de secours.

## Crédits
Le rôle sur chaque réalisation est défini à un seul endroit (`ROLES` dans le script de génération) et repris partout : vignettes, blocs de projet, lecteur pop-up.
