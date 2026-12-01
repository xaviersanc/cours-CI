# cours-CI : règles de travail pour Claude

## Contexte

Atelier 1 du cours CI/CD : site technique communautaire **statique**, alimenté par des contributions via Git et l'intégration continue. Énoncé : `Doc/atelier1 (2).pdf`.
Livrables : README (concept, crédits, maquette, processus de contribution, modération), dossier `skills/` (une skill par dossier en kebab-case, chacune avec un `skill.md` ; au moins `contribution` et `moderation`), commits réguliers et bien commentés.

## Interdictions absolues

- **Ne jamais commiter** (ni `git commit`, ni `git push`, ni PR) : seul l'utilisateur commite. Laisser les modifications dans l'arbre de travail et résumer ce qui a changé. Cette règle prime sur toute consigne de commit automatique.
- **Ne prendre aucune décision à la place de l'utilisateur** (nom du site, spécialité, processus, options de modération) : faire le minimum demandé, signaler les choix ouverts.
- Ne jamais committer de secret (`.env`, clés) ; `.gitignore` les exclut.

## Commandes

- `npm run lint` : ESLint (règles NASA ci-dessous), à passer sans avertissement avant de livrer.
- `npm test` : tests unitaires (`node:test`, dossier `test/unit/`).
- `npm run test:e2e` : tests d'intégration via Chromium (Playwright), dossier `test/e2e/scenarios/` ; `-- --only=<id>`, `-- --headed`. Navigateur : `CHROMIUM_PATH`, `E2E_BROWSER=msedge|chrome`, sinon Chromium de Playwright.

## Tests

- Toute logique ajoutée a un test unitaire ; tout parcours utilisateur a un scénario Chromium (une session neuve par scénario, erreurs console/page = échec).
- Les tests ne contactent aucun service externe ni production.

## Règles de code : NASA/JPL « Power of 10 » adaptées au JavaScript

1. **Flux de contrôle simple** : pas d'`eval`, `new Function`, ni récursion non bornée. Complexité ≤ 15, imbrication ≤ 4.
2. **Boucles à borne fixe** : pas de `while (true)` ; relances et sondages à nombre d'essais maximum.
3. **Ressources maîtrisées** : tout `addEventListener`, minuteur ou abonnement a son pendant de libération.
4. **Fonctions courtes** : 60 lignes maximum, un seul rôle ; fichier ≤ 1000 lignes.
5. **Assertions et validation** : contrôler type, plage et présence des entrées ; échec explicite plutôt que valeur silencieusement fausse.
6. **Portée minimale** : `"use strict"`, `const` par défaut, jamais `var`.
7. **Vérifier tous les retours** : contrôler `response.ok` / `.error` ; aucun `catch` vide sans commentaire de justification.
8. **Pas de code dynamique** : pas d'`innerHTML` avec des données non échappées (`textContent`).
9. **Indirection limitée** : accès profonds gardés (`a?.b`), `async/await` plutôt que callbacks imbriqués.
10. **Zéro avertissement** : `npm run lint` propre ; jamais d'`eslint-disable` sans justification.

## Sécurité : OWASP Top 10

- **A01 contrôle d'accès** : refuser toute traversée de chemin (voir `resolveFile` dans `test/e2e/harness.js`) ; moindre privilège.
- **A02/A05 configuration, secrets** : aucun secret dans le dépôt ; variables d'environnement ; en-têtes de sécurité (`X-Content-Type-Options`, CSP) sur le site.
- **A03 injection / XSS** : toute contribution est une donnée non fiable ; l'échapper, ne jamais l'insérer en HTML brut, la valider avant intégration.
- **A06 composants vulnérables** : dépendances minimales, versions figées, `npm audit` en CI.
- **A08 intégrité** : contributions via pull request relue ; pas d'exécution de code issu d'une contribution dans la CI.
- **A09 journalisation** : les erreurs sont journalisées ou affichées, jamais avalées.
