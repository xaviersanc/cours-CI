---
title: "Débuter avec Git : vos premiers commits"
author: "Emma G."
date: 2026-12-02
tags: [git, versionnage, debutant]
difficulty: 1
---

<!-- Exemple de cours conforme, joint à la skill « contribution ». Il serait publié sous content/cours/2026-12-02-debuter-avec-git.md. -->

## Introduction

Ce cours s'adresse à celles et ceux qui n'ont jamais utilisé Git. À la fin, vous saurez créer un dépôt, enregistrer vos modifications sous forme de commits et consulter leur historique.

## Prérequis

- Savoir ouvrir un terminal et s'y déplacer avec `cd`.
- Avoir installé Git : la commande `git --version` doit afficher un numéro de version.

## Créer un dépôt

Un dépôt est un dossier dont Git suit l'historique. Placez-vous dans le dossier de votre projet, puis initialisez-le :

```bash
git init
```

Git crée alors un dossier caché `.git` qui contiendra tout l'historique du projet.

## Enregistrer une modification

Enregistrer une modification se fait en deux temps. On choisit d'abord les fichiers à inclure, puis on crée le commit avec un message qui explique ce qui a changé :

```bash
git add index.html
git commit -m "Ajoute la page d'accueil"
```

Un bon message de commit décrit le changement en une phrase courte, au présent.

## Consulter l'historique

La commande suivante affiche la liste des commits, du plus récent au plus ancien :

```bash
git log --oneline
```

## Pour aller plus loin

- [Pro Git, le livre officiel, en français](https://git-scm.com/book/fr/v2)
- Le cours suivant, « Travailler avec des branches », est de difficulté 2.
