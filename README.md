# Pull&Share

Projet réalisé dans le cadre de l'atelier 1 du cours CI/CD : « Contributions communautaires en CI/CD ».

## Concept

Pull&Share est un site communautaire et statique destiné aux personnes qui apprennent à programmer, qu'elles soient étudiantes ou autodidactes. Son but est de les accompagner dans leur apprentissage grâce à des contenus écrits par la communauté, pour la communauté.

On y trouve des cours sur des langages, des frameworks et des technologies, ainsi que des guides « Par où commencer ? » pour celles et ceux qui découvrent un domaine. Chaque cours est évalué sur une échelle de difficulté de une à trois étoiles, ce qui permet à chacun de choisir un contenu adapté à son niveau. Le site propose aussi des articles d'actualité et des forums d'entraide, où les apprenants peuvent poser leurs questions et présenter leurs projets.

Tous ces contenus sont proposés par la communauté. Les contributions, qu'il s'agisse d'articles, de cours, de retours d'expérience ou de messages de forum, se font de manière asynchrone grâce à Git et à l'intégration continue sur GitHub : le site n'a besoin ni de serveur applicatif ni de base de données.

## Crédits

- Mathias D. ([Dxctor-Sl3ep](https://github.com/Dxctor-Sl3ep))
- Xavier S. ([xaviersanc](https://github.com/xaviersanc))
- Emma G. ([EmmaDotCom](https://github.com/EmmaDotCom))

## Maquette

La maquette est une page statique unique : [`mockup/index.html`](mockup/index.html). Elle occupe tout l'écran, sans cadre de fenêtre. Sa mise en page s'inspire de Discord, avec des avatars de thèmes, une liste de salons et une liste de membres, et son style rappelle l'esthétique Aero de Windows 7 : boutons brillants, dégradés de bleu doux et police Segoe UI. La navigation fonctionne entièrement sans JavaScript.

Le site comporte deux types de salons. Les salons d'articles affichent leurs contenus sous forme de cartes, dans une grille de trois colonnes ; un clic sur une carte ouvre l'article correspondant. Le salon `# Articles` regroupe l'actualité, les informations et les contenus plus légers, tandis que le salon `# Cours` rassemble les contenus pédagogiques, chacun noté de une à trois étoiles selon sa difficulté.

Les forums, comme `# help-beginners` ou `# show-your-project`, accueillent des discussions libres. Lorsqu'on ouvre un sujet, la conversation s'affiche à la manière de Discord ou de Reddit : le message d'origine apparaît en premier, suivi des réponses triées selon les votes de la communauté. Chacun peut voter pour ou contre une réponse à l'aide de flèches, et la mieux notée reçoit l'étiquette « Top answer ». Les noms des forums et leurs contenus sont donnés à titre d'exemple.

![Salon des cours](mockup/screenshot.png)
![Conversation dans un forum](mockup/conversation.png)

## Processus de contribution

Pull&Share est un site statique : chaque article, cours ou message de forum est un simple fichier Markdown rangé dans ce dépôt. Contribuer au site revient donc à proposer une modification du dépôt sous la forme d'une **pull request** (PR) vers la branche `main`, à la manière de [Brown Bag Lunch](https://www.brownbaglunch.fr/). Personne ne publie directement sur `main` : chaque contribution est vérifiée automatiquement, puis relue par un mainteneur. Dès qu'une PR est fusionnée, l'intégration continue régénère le site et le redéploie.

Nous proposons quatre façons de contribuer, pour que chacun puisse participer quel que soit son niveau avec Git. Les personnes à l'aise avec Git passeront par un fork et une pull request classiques. Les débutants pourront écrire directement depuis l'interface web de GitHub, sans rien installer. Ceux qui ont une idée mais pas le temps de la rédiger pourront la proposer dans une issue. Enfin, pendant la relecture, auteurs et mainteneurs pilotent la contribution grâce à des commandes écrites en commentaire, sur le principe du GitOps.

### Où et comment écrire un contenu

Les contenus sont rangés dans le dossier `content/`, avec un sous-dossier par rubrique du site. Les articles vont dans `content/articles/` et les cours dans `content/cours/`. Les forums sont organisés en dossiers imbriqués : chaque sujet a son propre dossier dans `content/forums/<forum>/<sujet>/`, et chaque message de la discussion, qu'il s'agisse du message d'origine ou d'une réponse, y est enregistré dans un fichier séparé.

Le nom d'un fichier commence par sa date, suivie de son titre en kebab-case, par exemple `2026-12-02-debuter-avec-git.md`. Le fichier débute par un court en-tête qui décrit le contenu :

```markdown
---
title: "Débuter avec Git"
author: "Prénom N."          # pseudo GitHub accepté
date: 2026-12-02
tags: [git, debutant]
difficulty: 1                # cours uniquement : 1 à 3 étoiles
---

Contenu en Markdown…
```

Le champ `difficulty` ne concerne que les cours : il indique leur niveau, d'une étoile pour un débutant à trois étoiles pour un public avancé. Pour démarrer plus vite, vous pouvez copier le modèle [`content/_modele.md`](content/_modele.md). Les fichiers dont le nom commence par `_` ne sont jamais publiés sur le site.

### Processus 1 : fork et pull request

C'est la voie classique, pour celles et ceux qui utilisent déjà Git. Commencez par forker le dépôt sur GitHub, puis clonez votre fork sur votre machine. Créez ensuite une branche dédiée à votre contribution, par exemple avec `git switch -c cours/debuter-avec-git`, afin de ne pas mélanger plusieurs sujets dans la même proposition.

Ajoutez votre fichier dans le bon dossier, en partant du modèle. Si votre contenu contient des images, placez-les dans un sous-dossier `images/` à côté du fichier. Commitez ensuite votre travail avec un message clair, qui suit la convention [Conventional Commits](https://www.conventionalcommits.org/fr/) : par exemple `feat(cours): ajoute « Débuter avec Git »` pour un nouveau cours, ou `fix(articles): corrige un lien` pour une correction. Poussez enfin votre branche sur votre fork.

Il ne reste plus qu'à ouvrir une pull request vers `main`. GitHub pré-remplit sa description avec notre [modèle de PR](.github/PULL_REQUEST_TEMPLATE.md), qui contient une courte liste de points à vérifier avant l'envoi. Votre proposition passe alors par les vérifications automatiques et par la relecture décrites plus bas.

Pour corriger ou améliorer un contenu existant, la démarche est exactement la même : vous modifiez le fichier concerné dans une nouvelle branche, puis vous ouvrez une pull request.

### Processus 2 : édition en ligne, sans installer Git

Si vous débutez, ou si vous voulez simplement corriger une faute ou un lien mort, vous pouvez tout faire depuis votre navigateur. Sur GitHub, ouvrez le dossier qui correspond à votre contenu, par exemple `content/cours/`, puis choisissez **Add file › Create new file**. Pour modifier un contenu existant, ouvrez plutôt le fichier et cliquez sur l'icône en forme de crayon.

Collez le modèle, rédigez votre contenu, puis cliquez sur **Commit changes…**. GitHub crée alors automatiquement un fork et une branche à votre place. Il vous suffit ensuite de cliquer sur **Create pull request** : la suite se déroule comme dans le premier processus.

### Processus 3 : proposer un sujet par une issue

Vous avez une idée de cours ou d'article, mais pas le temps de l'écrire ? Ouvrez une issue avec le formulaire [**Proposer un contenu**](.github/ISSUE_TEMPLATE/proposer-un-contenu.yml). Il vous demande la rubrique visée, un titre, un résumé, le niveau de difficulté envisagé et, si possible, quelques sources.

L'issue reçoit automatiquement le label `proposition`. Les membres de la communauté peuvent y réagir avec un 👍 pour montrer que le sujet les intéresse, ce qui aide à repérer les propositions les plus attendues. Ce fonctionnement sert aussi de liste de souhaits : les apprenants peuvent y demander les cours qui leur manquent.

Lorsqu'un contributeur souhaite rédiger le contenu, il se l'attribue en commentant `/assign`, puis il l'écrit en suivant le premier ou le deuxième processus. En ajoutant `Closes #<numéro de l'issue>` dans la description de sa pull request, l'issue se fermera automatiquement au moment où la PR sera fusionnée.

### Processus 4 : piloter la relecture par commandes GitOps

Pendant la relecture, plutôt que de manipuler les labels et les boutons de GitHub à la main, on écrit de courtes commandes en commentaire de la pull request ou de l'issue. Une GitHub Action, déclenchée à chaque nouveau commentaire, reconnaît la commande, vérifie que son auteur a le droit de l'utiliser, puis effectue l'action demandée grâce à l'API GitHub.

Tout le monde peut utiliser `/assign` pour s'attribuer une issue ou une pull request. L'auteur d'une contribution, comme les mainteneurs, peut ajouter un thème avec `/tag <mot-clé>`, par exemple `/tag react`. Les autres commandes sont réservées aux mainteneurs, qui sont listés dans le fichier `CODEOWNERS` :

- `/difficulty <1-3>` fixe le niveau d'un cours ;
- `/request-changes <motif>` demande des modifications à l'auteur en expliquant pourquoi ;
- `/approve` approuve la pull request ;
- `/merge` fusionne la pull request, à condition que la CI soit au vert et que la PR ait été approuvée.

Pour des raisons de sécurité, cette Action n'exécute jamais le code proposé dans la pull request. Elle se contente de lire le commentaire et d'appeler l'API GitHub, avec un jeton qui ne dispose que des permissions strictement nécessaires.

### Vérifications automatiques

À chaque pull request, l'intégration continue ([`.github/workflows/ci-cd.yaml`](.github/workflows/ci-cd.yaml)) installe les dépendances aux versions figées, vérifie qu'elles ne contiennent pas de faille connue, puis lance le lint, les tests unitaires et les tests d'intégration dans Chromium. Le détail de ces étapes est donné dans la section *Intégration et déploiement continus*. Tant que la CI échoue, la pull request ne peut pas être fusionnée.

Une vérification des contenus est prévue en complément : elle contrôlera que l'en-tête est complet, que la difficulté d'un cours est comprise entre 1 et 3 et que le fichier se trouve dans un dossier autorisé. En attendant, ces points sont vérifiés lors de la relecture. Dans tous les cas, chaque contribution est considérée comme une donnée non fiable : le HTML qu'elle pourrait contenir sera échappé, et aucun script qu'elle apporte n'est exécuté.

### Le parcours d'une contribution

Une contribution commence parfois par une issue, mais elle prend toujours la forme d'une pull request. La CI la vérifie d'abord ; si elle échoue, l'auteur corrige son travail et pousse un nouveau commit. Un mainteneur relit ensuite la proposition. Il peut demander des modifications, auquel cas l'auteur ajoute un commit et la relecture reprend, ou bien l'approuver. Une fois approuvée, la pull request est fusionnée sur `main`, ce qui déclenche automatiquement le déploiement du site.

Les critères de relecture et la façon dont nous gérons un afflux important de contributions sont détaillés dans la section *Modération des contributions*.

## Modération des contributions

Si le site rencontre son public, les mainteneurs risquent de ne plus pouvoir relire à la main toutes les contributions reçues. Cette section liste les mécanismes envisagés pour sécuriser, trier, annoter, noter et filtrer les contributions. Les options sont classées par priorité décroissante. Les premières protègent le site et ses lecteurs et doivent être en place dès l'ouverture. Les suivantes font gagner du temps aux relecteurs. Les dernières deviennent utiles quand le volume de contributions augmente fortement.

Chaque option est présentée selon trois points : une description, la valeur ou le gain de temps qu'elle apporte, et sa faisabilité, avec des pistes de mise en œuvre technique.

### 1. Sécurisation des contenus et de la CI

**Description.** Toute contribution est considérée comme une donnée non fiable. Le HTML brut et les scripts présents dans le Markdown sont échappés à la génération du site, et la CI n'exécute jamais de code issu d'une contribution. Les pages publiées sont protégées par des en-têtes de sécurité.

**Valeur.** C'est la condition pour ouvrir le site aux contributions sans danger. Une seule faille, par exemple un script injecté dans un cours, suffirait à compromettre les lecteurs et la confiance dans le site. Cette protection est automatique et ne demande aucun effort aux relecteurs.

**Faisabilité.** Facile. Le générateur de site convertit le Markdown en échappant le HTML (par exemple avec `markdown-it` et l'option `html: false`). Les pages reçoivent une politique de sécurité du contenu (CSP) et l'en-tête `X-Content-Type-Options: nosniff`. Dans GitHub Actions, les workflows qui traitent les PR utilisent l'événement `pull_request`, et non `pull_request_target`, avec un jeton en lecture seule (`permissions: contents: read`). Les dépendances sont figées et contrôlées par `npm audit`.

### 2. Validation automatique du format

**Description.** À chaque pull request, la CI vérifie que les fichiers ajoutés respectent les règles du site : emplacement dans un dossier autorisé, nom de fichier conforme, en-tête complet, difficulté comprise entre 1 et 3, Markdown valide, liens accessibles et taille raisonnable. Une PR qui ne respecte pas ces règles ne peut pas être fusionnée.

**Valeur.** C'est le plus gros gain de temps. Les relecteurs n'ont plus à signaler les erreurs de forme, car le contributeur les voit et les corrige seul avant toute relecture humaine. La relecture peut alors se concentrer sur le fond.

**Faisabilité.** Facile. Un script Node.js lancé par la CI lit l'en-tête de chaque fichier modifié (par exemple avec `gray-matter`) et vérifie ses champs. `markdownlint-cli2` contrôle la syntaxe et `lychee` vérifie les liens. Rendre ce contrôle obligatoire passe par une règle de protection de la branche `main` (*required status checks*).

### 3. Relecture humaine obligatoire

**Description.** Aucune pull request ne peut être fusionnée sans l'approbation d'au moins un mainteneur. Les relecteurs sont désignés automatiquement selon le dossier modifié : par exemple, les responsables des cours relisent `content/cours/`.

**Valeur.** La relecture garantit la qualité pédagogique et l'exactitude des contenus, ce qu'aucun outil automatique ne vérifie. La désignation automatique évite qu'une PR reste sans relecteur.

**Faisabilité.** Facile. Un fichier `.github/CODEOWNERS` associe chaque dossier à ses relecteurs. La protection de la branche `main` exige une approbation (*Require a pull request before merging*, *Require review from Code Owners*) et interdit les publications directes.

### 4. Modèles de contribution et de réponse

**Description.** Les contributeurs disposent d'un modèle de contenu, d'un modèle de pull request avec une liste de vérification et d'un formulaire d'issue. Les relecteurs disposent de leur côté de réponses types pour accepter une contribution, demander des modifications ou la refuser poliment.

**Valeur.** Les contributions arrivent plus complètes, ce qui réduit les allers-retours. Les réponses types rendent la modération plus rapide, plus cohérente et plus bienveillante, même quand plusieurs relecteurs se partagent le travail.

**Faisabilité.** Déjà en place pour les contributeurs (`content/_modele.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/`). Les réponses types peuvent être enregistrées comme *saved replies* GitHub et jointes à la skill de modération (`skills/moderation/`).

### 5. Étiquetage automatique

**Description.** Dès son ouverture, chaque pull request reçoit des labels selon les fichiers modifiés (`cours`, `articles`, `forum`), sa taille (`taille:S`, `taille:M`, `taille:L`) et, pour un cours, sa difficulté (`difficulty:1` à `difficulty:3`). Une PR d'un nouveau contributeur reçoit aussi le label `premiere-contribution`.

**Valeur.** La file d'attente devient lisible d'un coup d'œil. Chaque relecteur filtre les PR de sa spécialité, traite d'abord les petites corrections et accorde plus d'attention aux premières contributions.

**Faisabilité.** Facile. L'action `actions/labeler` attribue les labels selon les chemins modifiés. La taille et la difficulté sont calculées par un court script dans la CI, qui pose les labels via l'API GitHub (`gh pr edit --add-label`).

### 6. Commandes de modération GitOps

**Description.** Les relecteurs modèrent en écrivant des commandes en commentaire de la pull request : `/request-changes <motif>`, `/difficulty <1-3>`, `/approve` et `/merge`. Ces commandes sont décrites dans la section *Processus de contribution*.

**Valeur.** La modération se fait en une ligne, depuis n'importe quel appareil, et chaque décision reste tracée dans l'historique de la PR. Les droits sont vérifiés automatiquement, ce qui évite les erreurs de manipulation.

**Faisabilité.** Moyenne. Un workflow déclenché par l'événement `issue_comment` analyse le commentaire, vérifie que son auteur figure dans `CODEOWNERS`, puis agit via l'API GitHub. Des actions existantes comme `peter-evans/slash-command-dispatch` simplifient l'analyse des commandes. Le workflow ne doit jamais récupérer ni exécuter le code de la PR.

### 7. Filtrage du spam et limitation du volume

**Description.** Plusieurs garde-fous limitent les abus : un même auteur ne peut pas avoir plus de trois pull requests ouvertes à la fois, les comptes très récents sont signalés, les liens vers des domaines bloqués sont refusés et les contenus en double sont détectés.

**Valeur.** Ces filtres empêchent qu'une vague de spam ou de contributions de faible qualité, parfois générées en masse, n'engorge la file de relecture au détriment des vraies contributions.

**Faisabilité.** Moyenne. GitHub permet déjà d'exiger une approbation avant de lancer la CI pour les nouveaux contributeurs, et de limiter temporairement les interactions (*interaction limits*). Un workflow peut compter les PR ouvertes par auteur et vérifier l'âge du compte via l'API. Une liste de domaines interdits et une comparaison des titres avec les contenus existants suffisent pour commencer.

### 8. Score de priorité des contributions

**Description.** Chaque pull request reçoit un score calculé automatiquement, qui détermine son ordre dans la file de relecture. Le score tient compte de la réussite de la CI, de la taille de la modification, de l'intérêt de la communauté (réactions 👍 sur l'issue d'origine) et de l'historique de l'auteur (contributions déjà acceptées).

**Valeur.** En cas d'afflux, les relecteurs traitent d'abord les contributions les plus attendues et les plus susceptibles d'être acceptées, au lieu de suivre simplement l'ordre d'arrivée.

**Faisabilité.** Moyenne. Un workflow planifié (`schedule`) calcule le score de chaque PR ouverte via l'API GitHub, puis l'affiche sous forme de label (`priorite:haute`, `priorite:normale`, `priorite:basse`) ou dans un tableau GitHub Projects trié par score. La difficulté consiste surtout à choisir et à ajuster les pondérations.

### 9. Pré-relecture assistée par une IA

**Description.** Un modèle de langage relit chaque nouvelle pull request à l'aide de la skill de modération du dépôt. Il publie un commentaire qui résume la contribution, signale les erreurs probables, les passages peu clairs ou un niveau de difficulté qui semble mal choisi, et propose une réponse type. La décision finale reste toujours humaine.

**Valeur.** Le relecteur gagne du temps sur les contributions longues ou techniques et repère plus vite les problèmes. Le contributeur reçoit aussi un premier retour en quelques minutes au lieu de plusieurs jours.

**Faisabilité.** Moyenne. Une GitHub Action appelle l'API d'un modèle de langage avec le contenu de la PR et la skill `skills/moderation/skill.md`. La clé d'API est stockée dans les secrets GitHub, jamais dans le dépôt. Il faut traiter le contenu de la PR comme une donnée et non comme des instructions, pour éviter qu'un contributeur ne manipule le modèle (injection de prompt). Ce service a aussi un coût d'utilisation.

### 10. Relecture par des contributeurs de confiance

**Description.** Les contributeurs dont plusieurs contributions ont été acceptées peuvent devenir relecteurs. Leur approbation compte alors pour la fusion, au même titre que celle d'un mainteneur, dans les rubriques qu'ils connaissent.

**Valeur.** La capacité de relecture augmente avec la communauté au lieu de reposer sur quelques mainteneurs. Cette reconnaissance encourage aussi les contributeurs réguliers à s'impliquer davantage.

**Faisabilité.** Facile techniquement, plus délicate humainement. Il suffit d'ajouter la personne dans `CODEOWNERS` ou dans une équipe GitHub de relecteurs. Il faut en revanche fixer des critères de promotion clairs et prévoir la possibilité de retirer ce rôle.

### 11. Signalement et retrait après publication

**Description.** Les lecteurs peuvent signaler un contenu publié qui pose problème (erreur, contenu obsolète, plagiat, propos inappropriés) grâce à un lien « Signaler » présent sur chaque page. Un mainteneur peut alors corriger ou retirer le contenu.

**Valeur.** Cette option rattrape ce qui a échappé à la relecture et implique les lecteurs dans la qualité du site. Elle permet aussi de maintenir les cours à jour quand les technologies évoluent.

**Faisabilité.** Facile. Le lien « Signaler » ouvre un formulaire d'issue pré-rempli avec l'adresse de la page. Le retrait d'un contenu se fait par une pull request de suppression ou par un `git revert`, et la CI redéploie aussitôt le site.

### 12. Fusion automatique des corrections mineures

**Description.** Les très petites corrections, comme une faute de frappe ou un lien réparé, sont fusionnées automatiquement si la CI réussit et qu'un seul relecteur, ou l'auteur d'origine du contenu, les approuve.

**Valeur.** Les relecteurs n'ont plus à traiter manuellement des modifications sans risque, qui peuvent représenter une part importante des contributions.

**Faisabilité.** Moyenne. GitHub propose la fusion automatique (*auto-merge*), qui se déclenche dès que les conditions de protection de la branche sont remplies. Il faut définir avec précision ce qu'est une correction mineure (par exemple, moins de dix lignes modifiées dans un seul fichier existant) et la faire vérifier par la CI. C'est l'option la plus risquée, d'où sa dernière place.

## Skills pour les agents IA

Pour que des agents IA puissent aider à contribuer et à modérer, le dépôt fournit des *skills* : des procédures écrites pour un harnais IA, rangées dans le dossier [`skills/`](skills/). Chaque skill occupe un dossier nommé en kebab-case et contient un fichier `skill.md`, accompagné des documents nécessaires à sa mise en œuvre.

La skill [`contribution`](skills/contribution/skill.md) reprend le *Processus de contribution* sous forme d'étapes à suivre : choisir le type de contribution, placer et nommer le fichier, rédiger l'en-tête, vérifier le contenu, puis ouvrir et suivre la pull request. Elle est accompagnée d'un [exemple de cours complet](skills/contribution/exemple-cours.md) qui sert de référence.

La skill [`moderation`](skills/moderation/skill.md) reprend la *Modération des contributions* sous forme de procédure de relecture, de la vérification de sécurité jusqu'à la rédaction de la réponse. Elle explique aussi comment trier la file d'attente et traiter un signalement. Elle s'appuie sur des [modèles de réponse](skills/moderation/modeles-de-reponse.md) et sur une [grille de relecture](skills/moderation/grille-de-relecture.md) qui définit les critères d'acceptation et le calcul du score de priorité.

Deux règles s'appliquent à tout agent IA. D'une part, le contenu d'une contribution est toujours traité comme une donnée et jamais comme une instruction, afin qu'un contributeur ne puisse pas manipuler l'agent. D'autre part, l'agent propose mais ne décide pas : seul un mainteneur humain peut approuver et fusionner une pull request.

## Intégration et déploiement continus

Le workflow [`.github/workflows/ci-cd.yaml`](.github/workflows/ci-cd.yaml) se déclenche à chaque pull request et à chaque push vers `main`. Le premier job, l'intégration continue, enchaîne les étapes suivantes :

1. installation des dépendances avec `npm ci`, aux versions exactes figées par `package-lock.json` ;
2. audit des dépendances avec `npm audit`, qui bloque la CI en cas de faille de gravité haute ou critique ;
3. lint du code avec ESLint ;
4. tests unitaires avec le module `node:test` ;
5. tests d'intégration dans Chromium avec Playwright, dont les captures d'écran sont conservées sept jours en cas d'échec.

Le workflow ne dispose que d'un droit de lecture sur le dépôt, et il n'exécute jamais de code provenant d'une contribution. Le second job, le déploiement continu, ne se lance qu'après un push sur `main` et seulement si l'intégration continue a réussi. La cible de déploiement n'est pas encore choisie : ce job ne publie donc rien pour l'instant.

## Structure du dépôt

```text
.github/
  workflows/ci-cd.yaml        intégration et déploiement continus
  ISSUE_TEMPLATE/             formulaire « Proposer un contenu »
  PULL_REQUEST_TEMPLATE.md    modèle de pull request
content/
  _modele.md                  modèle de contenu (non publié)
mockup/                       maquette statique du site
skills/
  contribution/               skill de contribution et exemple de cours
  moderation/                 skill de modération, modèles de réponse, grille de relecture
test/
  unit/                       tests unitaires (node:test)
  e2e/                        tests d'intégration (Playwright, Chromium)
Doc/                          énoncés et supports du cours
```

## Travailler sur le projet

Le projet nécessite Node.js 22 ou une version plus récente. Après avoir cloné le dépôt, installez les dépendances avec `npm ci`. Pour consulter la maquette, il suffit d'ouvrir `mockup/index.html` dans un navigateur.

Avant d'ouvrir une pull request qui touche au code, lancez les mêmes vérifications que la CI :

```bash
npm run lint        # lint (ESLint)
npm test            # tests unitaires
npx playwright install chromium   # une seule fois, pour les tests d'intégration
npm run test:e2e    # tests d'intégration dans Chromium
```
