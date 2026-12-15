# Grille de relecture et score de priorité

## Grille de relecture du fond

Chaque critère est noté de 0 à 3. Une contribution est prête à fusionner si elle obtient au moins 10 sur 15 **et** aucun 0. Un 0 en exactitude technique entraîne toujours une demande de modification.

| Critère | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **Exactitude technique** | Erreurs graves ou code qui ne fonctionne pas | Plusieurs imprécisions | Une imprécision mineure | Exact et à jour |
| **Clarté pour le public visé** | Incompréhensible pour le niveau annoncé | Termes techniques non expliqués | Globalement clair | Clair, progressif, bien structuré |
| **Exemples** | Aucun exemple | Exemples incomplets ou non commentés | Exemples corrects | Exemples complets, commentés et testables |
| **Sources** | Aucune source ou source douteuse | Sources partielles | Sources fiables | Sources officielles et liens pour aller plus loin |
| **Difficulté annoncée** | Sans rapport avec le contenu | Écart de deux niveaux | Écart d'un niveau | Cohérente |

Pour un article ou un message de forum, le critère « Difficulté annoncée » ne s'applique pas : la note se calcule alors sur 12, et le seuil d'acceptation passe à 8.

Rappel des niveaux de difficulté d'un cours : 1 étoile ne suppose aucun prérequis, 2 étoiles supposent les bases acquises, 3 étoiles s'adressent à un public autonome.

## Score de priorité

Le score de priorité ordonne la file de relecture : plus il est élevé, plus la PR doit être relue tôt. Il se calcule en additionnant les points suivants.

| Élément | Points |
|---|---|
| CI au vert | +3 |
| CI en échec | −3 |
| Taille S (moins de 50 lignes modifiées) | +2 |
| Taille M (50 à 300 lignes) | +1 |
| Taille L (plus de 300 lignes) | 0 |
| Liée à une issue de proposition | +1 |
| Par tranche de 5 réactions 👍 sur l'issue d'origine (plafonné à +3) | +1 |
| Auteur ayant déjà eu au moins une contribution acceptée | +2 |
| Première contribution | +1 (pour ne pas faire attendre les nouveaux venus) |
| Sans activité de l'auteur depuis plus de 14 jours | −2 |

Le score est ensuite traduit en label :

- `priorite:haute` à partir de 6 points ;
- `priorite:normale` de 3 à 5 points ;
- `priorite:basse` en dessous de 3 points.

Ces pondérations sont un point de départ : elles seront ajustées selon l'expérience des relecteurs.
