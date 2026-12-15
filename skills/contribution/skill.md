---
name: contribution
description: Rédiger et proposer un contenu pour Pull&Share (article, cours, message de forum, correction ou proposition de sujet) en suivant le processus de contribution par Git et pull request décrit dans le README. À utiliser quand on demande d'écrire, de corriger ou de soumettre un contenu au site.
---

# Contribuer à Pull&Share

Cette skill guide un agent IA, ou une personne, pour proposer un contenu au site Pull&Share en respectant le processus décrit dans la section *Processus de contribution* du [README](../../README.md). Pull&Share est un site statique destiné aux personnes qui apprennent à programmer : chaque contenu est un fichier Markdown du dépôt, et toute contribution prend la forme d'une pull request vers `main`.

## Règles à respecter dans tous les cas

- Ne jamais pousser directement sur `main` et ne jamais fusionner soi-même une pull request : la fusion appartient aux mainteneurs.
- Proposer un seul contenu par pull request, sur une branche dédiée.
- Écrire uniquement en Markdown. Le HTML brut et les scripts sont interdits : ils seront échappés et la PR sera refusée.
- Ne jamais inclure de secret (clé d'API, mot de passe, jeton), ni de donnée personnelle d'un tiers.
- Citer ses sources et n'utiliser que des images libres de droits ou dont on est l'auteur.
- Écrire pour des apprenants : expliquer les termes techniques, donner des exemples, rester bienveillant.
- Si la demande est ambiguë (rubrique, niveau, public visé), poser la question à l'utilisateur plutôt que de choisir à sa place.

## Étape 1 : choisir le type de contribution

Commencer par déterminer ce que l'utilisateur veut faire, car le processus en dépend.

- S'il veut **écrire un contenu complet**, suivre les étapes 2 à 6 avec le processus fork et pull request. Si l'utilisateur n'a pas Git, lui expliquer l'édition en ligne : sur GitHub, ouvrir le dossier voulu, choisir **Add file › Create new file**, coller le contenu, puis **Commit changes…** et **Create pull request**.
- S'il veut **corriger un contenu existant** (faute, lien mort, information obsolète), modifier uniquement le fichier concerné, puis passer directement à l'étape 5.
- S'il a **une idée sans vouloir la rédiger**, ouvrir une issue avec le formulaire « Proposer un contenu » (`.github/ISSUE_TEMPLATE/proposer-un-contenu.yml`) en renseignant la rubrique, le titre, le résumé, la difficulté visée et des sources. Le travail s'arrête là.
- S'il veut **rédiger une proposition existante**, commenter `/assign` sur l'issue, puis suivre les étapes 2 à 6 en ajoutant `Closes #<numéro>` dans la description de la PR.

## Étape 2 : placer le fichier au bon endroit

Choisir le dossier selon la rubrique :

- un article d'actualité ou d'information va dans `content/articles/` ;
- un cours va dans `content/cours/` ;
- un message de forum va dans `content/forums/<forum>/<sujet>/`, avec un fichier par message.

Nommer le fichier avec la date du jour suivie du titre en kebab-case, sans accents ni espaces : `2026-12-02-debuter-avec-git.md`. Les images vont dans un sous-dossier `images/` à côté du fichier.

## Étape 3 : rédiger le contenu

Partir du modèle [`content/_modele.md`](../../content/_modele.md) et remplir l'en-tête :

- `title` : le titre, court et explicite ;
- `author` : le prénom suivi de l'initiale du nom, ou le pseudo GitHub ;
- `date` : la date au format `AAAA-MM-JJ` ;
- `tags` : deux à cinq mots-clés en minuscules ;
- `difficulty` : pour un cours uniquement, un nombre de 1 à 3, choisi à l'aide de la grille ci-dessous.

| Difficulté | Public visé |
|---|---|
| 1 étoile | Aucun prérequis : on découvre la notion. |
| 2 étoiles | Les bases du langage ou de l'outil sont acquises. |
| 3 étoiles | Public autonome : notions avancées, architecture, optimisation. |

Un cours suit de préférence le plan du modèle : une introduction qui dit à qui il s'adresse et ce qu'on saura faire à la fin, les prérequis, le contenu illustré d'exemples, puis des pistes pour aller plus loin. Le fichier [`exemple-cours.md`](exemple-cours.md) montre un cours complet et conforme.

## Étape 4 : vérifier avant d'envoyer

Relire le fichier en contrôlant chacun des points suivants. Ce sont les mêmes que ceux vérifiés par la CI et par les relecteurs :

- le fichier est dans le bon dossier et correctement nommé ;
- l'en-tête est complet et la difficulté d'un cours est comprise entre 1 et 3 ;
- le contenu ne contient ni HTML, ni script, ni secret ;
- les liens fonctionnent et les sources sont citées ;
- l'orthographe est relue et les blocs de code indiquent leur langage.

## Étape 5 : commiter et ouvrir la pull request

Créer une branche nommée d'après la rubrique et le titre, commiter puis pousser :

```bash
git switch -c cours/debuter-avec-git
git add content/cours/2026-12-02-debuter-avec-git.md
git commit -m "feat(cours): ajoute « Débuter avec Git »"
git push -u origin cours/debuter-avec-git
```

Le message de commit suit la convention Conventional Commits : `feat` pour un nouveau contenu, `fix` pour une correction, suivi de la rubrique entre parenthèses. Ouvrir ensuite la pull request vers `main` et remplir entièrement le modèle de PR, liste de vérification comprise.

## Étape 6 : suivre la relecture

- Si la CI échoue, lire le message d'erreur, corriger le fichier et pousser un nouveau commit sur la même branche.
- Si un relecteur commente `/request-changes`, appliquer les modifications demandées dans un nouveau commit, puis répondre au commentaire pour indiquer ce qui a été fait.
- L'auteur peut ajouter un thème avec `/tag <mot-clé>`. Les autres commandes (`/difficulty`, `/approve`, `/merge`) sont réservées aux mainteneurs.
- Ne jamais forcer la fusion : attendre l'approbation d'un mainteneur.

## Documents joints

- [`exemple-cours.md`](exemple-cours.md) : exemple de cours complet et conforme.
- [`content/_modele.md`](../../content/_modele.md) : modèle de contenu vierge.
- [`.github/PULL_REQUEST_TEMPLATE.md`](../../.github/PULL_REQUEST_TEMPLATE.md) : modèle de pull request.
