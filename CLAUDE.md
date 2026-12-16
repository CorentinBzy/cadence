# Cadence

Petit studio de musique dans le navigateur (modèle Ableton, très épuré), pour Corentin. Interface en français.
En ligne : https://corentinbzy.github.io/cadence/ — installable comme appli (PWA), utilisée surtout sur iPhone 17 en paysage.

## Fichiers
- `index.html` : toute l'appli (HTML + CSS + JS dans un seul fichier, aucun outil de build).
- `sounds/` : 128 instruments enregistrés (banque FluidR3 GM, via midi-js-soundfonts). Un `.mp3` par instrument = notes concaténées (une sur trois, de 21 à 108) ; `sounds/index.json` donne pour chaque instrument `[midi, début, longueur]` en octets. Les notes manquantes sont obtenues en transposant la plus proche.
- `sw.js` : service worker (page en « réseau d'abord », sons en cache). **Incrémenter `VERSION` si on change la liste des fichiers mis en cache.**
- `manifest.webmanifest`, `icons/` : appli installable (orientation paysage).

## Deux versions à garder synchronisées
1. Ce dépôt (site GitHub Pages) : projets enregistrés dans le navigateur (localStorage), micro disponible.
2. Une copie dans Claude (artifact `6a47ffc3-b37e-42e3-b6d5-aadcfcd153b8`) : même `index.html`, projets enregistrés dans le compte Claude (capacité `db`), pas de micro. À republier après chaque modification de `index.html`.
Le code détecte la version Claude avec `window.claude` (`inArtifact`).

## Fonctions en place
Piano roll avec clavier français (Do3 = do central), durées ronde → double croche (la grille se redécoupe, le zoom ne change pas), mesures 2/4 à 12/8, tempo, nombre de mesures saisi ; 141 sons en 18 familles (batteries de synthèse : acoustique, 808, 909, lo-fi) ; pistes multiples + vue d'ensemble ; sélection de zone (copier, coller, dupliquer = boucle, effacer, déplacer), aussi sur plusieurs pistes en vue d'ensemble ; ↶ ↷ ; curseur de lecture sur la règle, lecture depuis le début ou le curseur, Boucle (sur la sélection si elle existe), Suivre ; zoom (− +, pincement, Ctrl+molette) ; enregistrement automatique + reprise ; export MP3 (lamejs) et fichier projet .json ; « Chanter » : détection de hauteur YIN dans le navigateur, notes calées sur la grille.

## Règles d'interface
- Rester épuré : ajouter les options une par une, à la demande.
- Trois mises en page : ordinateur ; téléphone portrait (`max-width:760px` et `min-height:561px`) ; téléphone paysage (`max-height:560px`, deux lignes en haut, colonne des pistes repliée en pastilles). Tester les trois.
- iPhone en paysage : marge seulement du côté de la Dynamic Island (`isl-l` / `isl-r`).
- Appli installée sur téléphone : écran « Tournez votre téléphone » en portrait (iOS ne permet pas de verrouiller l'orientation).
- Bouton maison → `/` (menu « Mes applis », dépôt `CorentinBzy/corentinbzy.github.io`).

## Idées pour plus tard
Agent compositeur (décrire la musique en mots), synchronisation entre appareils (Supabase/Firebase, ou le NAS Synology de Corentin), chant en direct dans la version Claude impossible (micro bloqué).
