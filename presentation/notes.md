# Notes de présentation (≈ 10 min)

Proposition de répartition et de texte : **à adapter**. Le texte est une base à dire avec vos propres mots ; remplacez les « difficultés » par ce que vous avez vécu.

Support : `presentation/index.html` (flèches haut/bas, F11 pour le plein écran). Démo : https://xaviersanc.github.io/cours-CI/

## Partie 1 : Sujet du site (≈ 2 min) - proposé : Mathias

**Diapos 1-2.**
- Pull&Share aide à apprendre à programmer, avec des contenus écrits par la communauté.
- Trois rubriques : cours (1 à 3 étoiles), articles, forums d'entraide avec réponses classées par votes.
- Site statique : pas de serveur ni de base de données, tout passe par Git.
- Montrer la maquette (capture) puis annoncer que le site réel existe.

## Partie 2 : Processus de contribution (≈ 3 min) - proposé : Emma

**Diapos 3-4.**
- Une contribution est un fichier Markdown proposé par pull request. Personne ne publie sur `main`.
- Quatre voies : fork + PR, édition en ligne, issue « Proposer un contenu », commandes GitOps (décrites, pas encore codées : le dire).
- Parcours : PR, CI, relecture humaine, fusion, génération et publication.

## Partie 3 : Pré-traitements (≈ 2 min) - proposé : Emma

**Diapos 5-6.**
- Faits : sécurisation, validation du format, CODEOWNERS, modèles, étiquetage, signalement.
- Non faits et pourquoi : GitOps (temps, gain faible à 3 mainteneurs), IA (coût, clé, injection de prompt), fusion automatique (risque), score (pas d'historique), anti-spam avancé (pas de trafic), liens (CI dépendante du réseau).

## Partie 4 : Pipeline et difficultés (≈ 3 min) - proposé : Xavier

**Diapos 7-9.**
- `content/*.md` vers `npm run build` vers `dist/` vers GitHub Pages.
- Générateur maison : une dépendance, build refusé si une contribution est invalide.
- Workflow : job `ci` sur chaque PR, job `cd` seulement sur `main`.
- Difficultés à raconter (vraies, vécues pendant le projet) :
  - le ruleset de `main` bloquait toute fusion (« Cannot update this protected ref ») à cause de la règle « Restrict updates » ;
  - contenu non fiable : parseur d'en-tête minimal et HTML échappé ;
  - liens relatifs pour fonctionner sous `/cours-CI/` ;
  - avertissement Node 20 des actions, résolu en passant `checkout` et `setup-node` en v5 ;
  - labeler : `pull_request_target` sans checkout.
- Terminer par la démo : montrer une PR, la CI, puis le site mis à jour.

## Avant le jour J

- [ ] Répéter une fois avec un chronomètre (objectif 10 min).
- [ ] Ouvrir le site en ligne et la PR de démo dans des onglets.
- [ ] Prévoir une réponse à : « pourquoi un générateur maison ? » (sécurité, une seule dépendance, rien d'exécutable).
