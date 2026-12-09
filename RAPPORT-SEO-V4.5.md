# Marsollier Video : audit de référencement naturel (V4.5)

Aucun texte visible, aucune mise en page ni aucun élément de direction artistique n'a été modifié. Toutes les optimisations portent sur le code invisible (balises, données structurées, images, fichiers techniques).

## 1. Optimisations effectuées

### Balises title et meta descriptions
| Page | Title | Description (longueur) |
|---|---|---|
| Accueil | Vidéaste et monteur vidéo à Toulouse \| Marsollier Video | Vidéaste et monteur vidéo freelance à Toulouse : conception, tournage et montage de films pour les entreprises et les marques, motion design, film publicitaire. (156) |
| Motion design | Motion designer à Toulouse \| Marsollier Video | Motion designer freelance à Toulouse : films explicatifs, animations graphiques et présentations de produits, dans votre charte. Offre Express ou sur mesure. (157) |
| Contenus de marque | Vidéo d'entreprise à Toulouse \| Marsollier Video (raccourci, 70 → 48 caractères) | Création de contenus vidéo à Toulouse : film publicitaire, film institutionnel, film événementiel, interview et contenus pour les réseaux sociaux. (146) |
| Films & création | Films & création \| Marsollier Video, vidéaste à Toulouse | Courts-métrages, portrait et générique : les projets personnels et collectifs d'Alexandre Marsollier, vidéaste et monteur vidéo à Toulouse. (135) |

Les deux descriptions trop longues (207 et 178 caractères) sont ramenées autour de 155. Le mot « freelance », absent du site, apparaît désormais dans deux descriptions, sans modifier le texte visible.

### Mots-clés couverts
Chaque requête cible a une page principale : « vidéaste Toulouse » et « monteur vidéo Toulouse » (accueil), « motion designer Toulouse » (Motion design), « vidéo d'entreprise Toulouse », « film publicitaire Toulouse », « création de contenus vidéo Toulouse » (Contenus de marque). Aucun mot-clé n'a été ajouté dans le texte visible.

### Données structurées
- Graphe JSON-LD sur les 4 pages indexables : Person (Alexandre Marsollier), ProfessionalService (Marsollier Video : téléphone, code postal et commune, zone servie Toulouse et Occitanie, logo, image, liens Instagram et Malt), WebSite et WebPage, reliés entre eux.
- L'adresse de rue n'est pas reprise dans les données structurées : une activité exercée depuis un domicile et qui se déplace chez ses clients relève de la « zone desservie » pour Google.
- VideoObject : la génération est prête dans le script, mais désactivée tant que les dates de mise en ligne ne sont pas fournies (propriété obligatoire pour Google, qui ne doit pas être inventée).

### Textes alternatifs
Chaque miniature décrit désormais le film (« Toulouse ma ville, court-métrage collectif », « Green Opinion, explication d'un service en ligne »…). Logos et portrait déjà correctement décrits.

### URL canoniques, sitemap, robots
- URL canoniques absolues sur toutes les pages (https://marsolliervideo.fr/…).
- sitemap.xml : 4 pages indexables avec date de modification. Pages juridiques exclues (noindex).
- robots.txt : tout autorisé, sitemap déclaré.
- Open Graph : texte alternatif de l'image de partage ajouté.

### Performances et Core Web Vitals
- Image principale de Contenus de marque et de Films & création chargée en priorité (au lieu d'un chargement différé alors qu'elle est visible dès l'ouverture).
- Police des titres préchargée sur l'accueil.
- Images allégées : Interférence (242 → 111 Ko), RQTH (138 → 118 Ko), portrait (165 → 140 Ko).
- Dimensions explicites sur toutes les images, logos compris (stabilité de la mise en page).

Mesures de laboratoire (Chromium, mobile, réseau 4G lent simulé et processeur ralenti ×4, cache vide) :
| Page | LCP | CLS |
|---|---|---|
| Accueil | 1,6 s | 0 |
| Motion design | 1,0 s | 0 |
| Contenus de marque | 2,1 s (3,1 s avant) | 0 |
| Films & création | 1,2 s | 0,004 |

Seuils « bons » de Google : LCP inférieur à 2,5 s, CLS inférieur à 0,1. Ces mesures sont simulées : les vraies valeurs viendront des données de terrain dans Search Console, une fois le site en ligne et visité.

### Maillage interne
Chaque page contient 16 à 19 liens internes (menu, pied de page, liens « Voir… », bouton de contact). Aucune page orpheline.

## 2. Vidéos Vimeo : ce qui est possible sans compromettre la confidentialité

- Google ne détecte une vidéo que si elle est intégrée dans la page (iframe, video…) et déconseille de faire dépendre son chargement d'un clic. Le lecteur Vimeo étant volontairement chargé au clic, après accord, Google ne le verra pas dans la page.
- Surtout, Google n'indexe une vidéo que sur une « page de visionnage », dont la vidéo est le contenu principal. Une page qui présente plusieurs vidéos d'importance égale n'en est pas une : c'est le cas des pages actuelles du portfolio.
- Conclusion : charger Vimeo d'office pour l'indexation n'apporterait presque rien et dégraderait la confidentialité. Le chargement au clic est conservé.

## 3. Recommandations futures

### À faire dès la mise en ligne (prioritaire)
1. Search Console : créer une propriété « domaine » marsolliervideo.fr (vérification par un enregistrement TXT dans la zone DNS OVH).
2. Soumettre https://marsolliervideo.fr/sitemap.xml.
3. Inspecter les 4 URL avec l'outil d'inspection et demander leur indexation.
4. Tester l'accueil dans l'outil de test des résultats enrichis (données structurées).
5. Vérifier que http:// et www. redirigent vers https://marsolliervideo.fr/ (réglage « Enforce HTTPS » de GitHub Pages et CNAME www).

### Référencement local
6. Créer une fiche Google Business Profile en entreprise de service (sans adresse affichée, zone desservie Toulouse et environs), catégorie « Vidéaste » ou proche, avec le site, le téléphone et quelques réalisations.
7. Garder le même nom, le même téléphone et le même site partout : Malt, Instagram, LinkedIn, annuaires.
8. Demander des avis Google aux clients satisfaits (ne pas les publier sur le site sans leur accord).

### Vidéos
9. Me transmettre les dates de mise en ligne Vimeo des vidéos : les données VideoObject seront activées.
10. À plus long terme, des pages projet (une par réalisation, avec la vidéo en contenu principal, le contexte et les crédits) permettraient l'indexation des vidéos et un sitemap vidéo. C'est l'occasion d'y placer les études de cas prévues ; à décider ensemble.
11. Sur Vimeo, compléter titre, description et lien vers le site pour chaque vidéo.

### Contenu
12. Ajouter, dans le texte visible et avec votre accord, une mention des communes ou zones servies (Toulouse, Haute-Garonne, Occitanie) et le terme « freelance », recherché par les prospects.
13. Ajouter des liens contextuels entre pages (par exemple depuis les formats de Contenus de marque vers Motion design).
14. Une page 404 personnalisée aiderait les visiteurs arrivant sur une ancienne adresse (les URL de l'ancien site sont à vérifier).

### Performance
15. Servir les miniatures en WebP en plus du JPEG (gain d'environ 25 à 35 %).
16. Après mise en ligne, suivre le rapport Core Web Vitals de Search Console (données réelles).

## 4. Tests effectués
- JSON-LD validé (analyse syntaxique) sur les 4 pages ; aucune donnée structurée sur les pages noindex.
- 1 seul H1 par page, URL canonique présente et absolue sur chaque page.
- 6 pages × 6 largeurs : aucune erreur, aucun fichier manquant, aucun débordement ; audit d'accessibilité sans violation.
- Mesures LCP et CLS ci-dessus.

## 5. Non testé
- Outil de test des résultats enrichis et Search Console (le site n'est pas en ligne).
- Données de terrain Core Web Vitals.
