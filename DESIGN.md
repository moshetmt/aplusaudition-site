---
name: A+ Audition
description: Site vitrine d'un audioprothésiste indépendant à Cannes, sable et blanc, une seule police, premium épuré, lisible par un public senior.
colors:
  blanc: "#ffffff"
  ecru: "#fbf8f1"
  sable-clair: "#f4ecd9"
  filet-sable: "#e8d9b6"
  sable-doux: "#dcc48e"
  or-enseigne: "#d8b676"
  or-survol: "#c49e58"
  or-sur-blanc: "#7a5c24"
  brun-texte: "#4a3a1e"
  brun-sable: "#3b2f1c"
  encre: "#1e1811"
  voile-leger: "rgba(30, 24, 17, 0.42)"
  voile-fort: "rgba(30, 24, 17, 0.64)"
  voile-page: "rgba(30, 24, 17, 0.76)"
typography:
  display:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(38px, 10vw, 48px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(30px, 7.5vw, 38px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(30px, 7vw, 36px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.5
  nav:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.2em"
rounded:
  photo: "4px"
  base: "10px"
  pilule: "9999px"
spacing:
  gouttiere-mobile: "20px"
  gouttiere-bureau: "32px"
  section-mobile: "80px"
  section-bureau: "128px"
  conteneur: "1200px"
  cible-tactile: "48px"
components:
  button-or:
    backgroundColor: "{colors.or-enseigne}"
    textColor: "{colors.encre}"
    typography: "{typography.button}"
    rounded: "{rounded.pilule}"
    padding: "0 32px"
    height: "54px"
  button-or-hover:
    backgroundColor: "{colors.or-survol}"
  button-blanc:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.encre}"
    typography: "{typography.button}"
    rounded: "{rounded.pilule}"
    padding: "0 32px"
    height: "54px"
  button-blanc-hover:
    backgroundColor: "{colors.ecru}"
  button-header:
    backgroundColor: "{colors.or-enseigne}"
    textColor: "{colors.encre}"
    typography: "{typography.button}"
    rounded: "{rounded.pilule}"
    padding: "0 20px"
    height: "48px"
  link-action:
    textColor: "{colors.encre}"
    typography: "{typography.button}"
    height: "48px"
  nav-link:
    textColor: "{colors.brun-texte}"
    typography: "{typography.nav}"
  nav-link-hover:
    textColor: "{colors.encre}"
  header:
    backgroundColor: "{colors.blanc}"
    textColor: "{colors.encre}"
    height: "64px"
  footer:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.blanc}"
    typography: "{typography.body}"
  photo:
    rounded: "{rounded.photo}"
---

# Design System: A+ Audition

## Overview

**Direction : premium épuré, en sable et en blanc.** Le mot vient du client (09/09, après le rejet de la v3 « trop ton sur ton »), et la référence qu'il cite est un site médical sobre : bandeaux, filets, photo pleine largeur. Le blanc porte toute la page. L'or de l'enseigne (#d8b676) n'apparaît que par touches. Une seule famille de police, Source Sans 3, du titre à la mention légale.

Le public est senior et le métier est réglementé (audioprothèse, dispositif médical). La lisibilité passe avant l'effet : ETAT.md du 02/08 pose 18 px minimum en corps de texte, contraste AAA sur le texte courant, zones tactiles de 48 px, zéro carrousel, zéro parallaxe. Aucune copie ne promet de résultat médical, aucun prix n'est affiché.

La structure suit celle d'un site de santé : bandeau d'en-tête blanc collant, bannière photo, rangées séparées par des filets sable, photos aux angles de 4 px, une seule zone sombre en bas de page. Les photos sont celles du vrai centre et de Gabriel.

**Key Characteristics:**
- Fond blanc partout sauf deux aplats clairs (écru #fbf8f1, sable clair #f4ecd9) et une zone sombre unique (pied de page).
- Or rare : un bouton or par écran, le « + » du nom, les filets, les icônes en trait.
- Zéro dégradé, zéro ombre, zéro effet lumineux.
- Boutons en pilule de 54 px, lien d'action souligné en or.
- Une police, trois graisses (400, 600, 700).

## Colors

Une échelle sable du blanc pur à l'encre brun-noir, dérivée de l'enseigne (v5 du 09/09). Aucune couleur importée d'un site tiers : le marine de francoisaudition.fr a été refusé le 04/09.

### Primary
- **Or d'enseigne** (#d8b676) : fond du bouton principal, filets de 1 px, icônes en trait, étoiles d'avis, « + » du nom sur photo et sur fond sombre. Rare par décision.
- **Or sur blanc** (#7a5c24) : le « + » sur fond blanc (le beige y fait 1,93:1), étiquettes, icônes de coche, texte secondaire. Anneau de focus par défaut du thème (`--ring`).

### Secondary
- **Or au survol** (#c49e58) : fond du bouton or au survol.

### Neutral
- **Blanc** (#ffffff) : fond de page, d'en-tête, de bannière sur ordinateur, bouton blanc.
- **Écru** (#fbf8f1) : aplat de section (bilan, pourquoi), survol du bouton blanc.
- **Sable clair** (#f4ecd9) : aplat de la section offres 100 % santé.
- **Filet sable** (#e8d9b6) : filets de séparation, bordures d'en-tête, texte secondaire sur fond sombre.
- **Sable doux** (#dcc48e) : texte d'étiquette sur fond sombre, signature du pied de page.
- **Brun de texte** (#4a3a1e) : texte courant et introductions (`--foreground`).
- **Brun-sable** (#3b2f1c) : fond du lien d'évitement au focus.
- **Encre** (#1e1811) : titres, texte des boutons, zone sombre du pied de page, base des trois voiles.
- **Voiles de bannière** : encre à 42 % (page par défaut), 64 % (accueil mobile), 76 % (pages intérieures sur photo claire). Plats, un seul niveau par bannière.

### Named Rules
**La règle du blanc.** Le blanc porte tout. Les aplats écru et sable clair rythment les sections, ils ne remplacent jamais le blanc comme fond de lecture.

**La règle de l'or rare.** L'or (#d8b676) se compte : un bouton par écran, un mot (le « + »), les filets. Un texte courant n'est jamais en or.

**La règle du « + ».** Le « + » du nom vaut #d8b676 sur photo ou sur fond sombre, #7a5c24 sur blanc.

**La règle de la zone sombre unique.** Une seule zone sombre par page : le contact et le pied de page fusionnés, en encre #1e1811.

## Typography

**Display Font:** Source Sans 3 (avec system-ui, sans-serif), chargée par next/font en 400, 600, 700, `display: swap`
**Body Font:** Source Sans 3, la même famille
**Label/Mono Font:** aucune

**Character:** une humaniste sans empattement, sobre et ouverte, qui sert de voix unique. La hiérarchie vient de la taille et de la graisse (600 pour les titres), jamais d'une seconde famille. Titres en interlettrage resserré de -0.02em.

### Hierarchy
- **Display** (600, clamp(38px, 10vw, 48px) sur mobile, clamp(48px, 4.6vw, 64px) dès 768 px, 1.05) : « A+ Audition » dans le H1 de l'accueil, sous le sur-titre « Audioprothésiste à Cannes ».
- **Page title** (600, clamp(30px, 7.5vw, 38px), clamp(36px, 3.4vw, 50px) dès 768 px, 1.08) : H1 des pages intérieures.
- **Headline** (600, clamp(30px, 7vw, 36px), 46px dès 768 px, 1.1) : H2 de section, `text-balance`.
- **Title** (600, 22px, 24px dès 768 px, 1.25) : H3, noms de portes ; le nom de gamme monte à 32 px puis 36 px.
- **Lead** (400, 18px, 20px dès 768 px, 1.625, brun de texte) : introduction sous un titre, largeur 640 à 760 px.
- **Body** (400, 18px, 1.5) : base du `body` ; le texte de liste et de carte descend souvent à 17 px.
- **Button** (600, 18px) : boutons et liens d'action.
- **Nav** (400, 17px) : menu principal, téléphone en 600.
- **Label** (600, 13px, 0.2em, majuscules) : étiquettes de section et de définition.

### Named Rules
**La règle de la police unique.** Source Sans 3 partout. Aucune serif, aucune seconde famille, jamais Instrument Serif.

## Layout

Mobile d'abord, puis deux points de bascule : 768 px (bannière en deux colonnes, grilles) et 1024 px (menu complet, en-tête de 96 px).

- **Conteneur** : largeur `min(1200px, 100% - 40px)`, puis `100% - 64px` dès 768 px.
- **Rythme vertical** : sections de 80 px de padding haut et bas sur mobile, 128 px sur ordinateur. Groupes serrés, séparations larges, filets sable de 1 px entre les rangées.
- **En-tête** : collant, blanc, 64 px sur mobile, 96 px dès 1024 px, bordure basse sable. Marque à gauche, menu centré, téléphone puis bouton or à droite ; sur mobile, téléphone et menu burger (cibles de 48 px) ouvrent un panneau plein écran.
- **Bannière** : sur mobile, photo plein écran sous un voile plat, texte centré en bas. Sur ordinateur, deux colonnes : texte sur blanc à gauche, photo entière à droite sans voile. Le texte ne recouvre jamais un visage.
- **Portes** (accueil) : trois lignes sur mobile (vignette carrée de 92 px, phrase courte, flèche), trois colonnes de photos 4:5 dès 768 px (écart de 40 px).
- **Repères en bande** : deux colonnes sur mobile, quatre dès 768 px, séparées par des filets.
- **Contact** : colonnes 7 pour 5 dans le pied de page, deux colonnes égales sur la page d'accès.
- **Colonne de lecture** : FAQ à 860 px, titres à 760 px au plus.

## Elevation & Depth

Le système est plat. La profondeur vient de la hiérarchie des fonds (blanc, écru, sable clair, encre) et de filets de 1 px, jamais d'une ombre ni d'un dégradé. Le seul état qui se déplace est la flèche des portes (4 px vers la droite au survol).

### Named Rules
**La règle du plat.** Zéro ombre, zéro dégradé, zéro effet lumineux (halo, `text-shadow`, lueur). Un voile sur photo est un aplat uni.

## Shapes

Deux familles de formes et pas de troisième.

- **Pilule** (9999px) : tous les boutons et le lien d'évitement. Décision du 08/09, qui remplace le « pas de pastilles arrondies » du 04/09.
- **Angle de 4 px** : toutes les photos (`rounded-[4px]`). Les portes gardent leur format 4:5 entier.
- **Filets** : 1 px, couleur filet sable, pour séparer. Les filets or de 32 px sous un sur-titre et de 28 px de part et d'autre du slogan existent dans le code et le slogan B les a validés.
- Le rayon de base du thème (10 px) ne sert qu'aux primitives du panneau mobile et de l'accordéon.

## Components

### Buttons
- **Shape:** pilule (9999px), hauteur 54 px (48 px dans l'en-tête), padding horizontal 32 px.
- **Primary (or):** fond or d'enseigne (#d8b676), texte encre (#1e1811, 9,11:1), 18 px en 600. Toujours accompagné du logo Doctolib : le bouton de rendez-vous se lit « Rendez-vous sur [logo] ».
- **Blanc:** fond blanc, texte encre, pour les zones où l'or ne se détache pas (bannière mobile sur photo).
- **Hover / Focus:** le fond passe à or au survol (#c49e58) ou à écru ; transition de couleur seule. Le focus n'a pas de style propre : il suit l'anneau par défaut du thème.

### Lien d'action
- Texte encre 18 px en 600, soulignement or de 2 px décalé de 6 px, zone de 48 px de haut minimum. Au survol, le soulignement passe à #7a5c24. Variante claire : texte blanc sur fond sombre, soulignement or puis blanc au survol.

### Cards / Containers
- Pas de carte. Les portes, gammes, étapes et repères sont des colonnes ou des rangées séparées par des filets de 1 px. Pas d'ombre, pas de bordure arrondie.

### Inputs / Fields
- Aucun champ de formulaire sur le site : Doctolib est le seul canal de rendez-vous en ligne. Ne pas en inventer sans décision.

### Navigation
- **Desktop (dès 1024 px):** liens de 17 px en brun de texte, 4 entrées (Accueil, Nos offres, Le centre, Contact). Au survol et sur la page courante, le texte passe à l'encre et un filet or de 1 px se déploie sous le lien en 200 ms.
- **Mobile:** icône téléphone et icône menu de 48 px ; le panneau occupe tout l'écran, liens de 26 px en 600 séparés par des filets, bouton Doctolib, téléphone et horaires en bas.
- **Marque:** pictogramme (40 px, 48 px dès 768 px) suivi de « A+ Audition » en 600, 21 px, 23 px dès 768 px.

### Accordéon (FAQ)
- Questions de 19 px, 21 px dès 768 px, en 600, réponses de 17 px, 18 px dès 768 px, filets sable entre les entrées, sans soulignement au survol.

### Pied de page et contact
- Seule zone sombre : fond encre, texte blanc, informations en sable clair. Tableau d'horaires à filets blancs à 10 %, bouton Doctolib, téléphone, e-mail, itinéraire.

## Do's and Don'ts

### Do:
- **Do** garder le blanc comme fond de lecture et l'encre #1e1811 pour les titres ; le texte courant est en #4a3a1e.
- **Do** compter l'or : un bouton or par écran, un mot, les filets (ETAT.md, v5 du 09/09).
- **Do** poser le « + » en #d8b676 sur photo ou sur fond sombre, en #7a5c24 sur blanc.
- **Do** viser 18 px minimum en corps de texte, un contraste AAA sur le texte courant et 48 px de zone tactile (décision du 02/08).
- **Do** rendre chaque lien visible comme cliquable sans le toucher : soulignement, flèche ou forme de bouton au repos (fiche `feedback_cliquable-visible-sans-cliquer`).
- **Do** donner au logo toute la place du bandeau : bandeau de 76 px, logo de 50 px, ratio minimal 0,6 (fiche `feedback_logo-toujours-au-maximum-texte-lisible`, `charte.json`).
- **Do** garder une place fixe au logo d'un gabarit à l'autre (fiche `feedback_logo-place-fixe`).
- **Do** cadrer les photos en CSS seulement et les montrer entières, 4:5 pour les portes.
- **Do** garder la couleur d'origine du « G » de Google : c'est une marque.
- **Do** réserver, le jour où un bandeau de cookies existe, la hauteur du bandeau pour qu'il ne recouvre ni le titre ni le bouton du premier écran au téléphone. Le site n'en a aucun aujourd'hui.

### Don't:
- **Don't** utiliser Instrument Serif, ni une serif italique « élégante » par réflexe (fiche `feedback_jamais-instrument-serif`).
- **Don't** mettre de glow, de halo ni de `text-shadow` lumineux sur un texte ou un encart (fiche `feedback_jamais-de-glow-sur-le-texte`).
- **Don't** ajouter de dégradé, d'ombre, de carte flottante ni de surlignage marqueur (ETAT.md du 04/09 et du 09/09).
- **Don't** ouvrir une deuxième zone sombre : une seule par page, le contact et le pied de page.
- **Don't** introduire une seconde police ni une couleur hors de l'échelle sable, ni un marine ou une teinte copiée d'un site tiers.
- **Don't** poser de pastille ni de chip (texte court dans une capsule) comme élément de mise en page (fiche `feedback_mishpacha-jamais-de-pastilles`). Les boutons en pilule sont la seule capsule.
- **Don't** ajouter de tiret ni de trait décoratif nouveau avant ou après un mot (fiche `feedback_jamais-de-tiret-decoratif`).
- **Don't** mettre le « + » en #d8b676 sur fond blanc (1,93:1).
- **Don't** inventer ni générer une photo, ni recadrer un fichier sans ordre : cadrage CSS seulement (fiche `feedback_jamais-de-photo-inventee-retouche-legere-seulement`, ETAT.md).
- **Don't** rendre l'icône WhatsApp verte, si un jour elle apparaît : elle prend la couleur du texte du bouton (fiche `feedback_cookies-jamais-sur-le-titre-whatsapp-pas-vert`).
- **Don't** utiliser de carrousel ni de parallaxe (décision du 02/08).
- **Don't** écrire de promesse de résultat médical ni afficher un prix : métier réglementé, offre 100 % santé en information neutre.
