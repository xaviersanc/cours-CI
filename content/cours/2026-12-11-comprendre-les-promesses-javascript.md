---
title: "Comprendre les promesses JavaScript"
author: "Exemple Pull&Share"
date: 2026-12-11
tags: [javascript, asynchrone]
difficulty: 2
---

## Introduction

Une promesse représente une valeur disponible plus tard. Ce cours d'exemple montre `async` et `await`.

## Contenu

```js
async function charger(url) {
    const reponse = await fetch(url);
    if (!reponse.ok) {
        throw new Error(`erreur ${reponse.status}`);
    }
    return reponse.json();
}
```

Pensez toujours à vérifier `response.ok` avant de lire la réponse.
