# Modèles de réponse pour la modération

Ces réponses types servent de base aux commentaires de relecture. Remplacer les éléments entre chevrons et toujours ajouter au moins une remarque propre à la contribution : une réponse purement générique décourage les contributeurs.

## Bienvenue (première contribution)

> Bonjour @<auteur>, et merci pour votre première contribution à Pull&Share ! 🎉
> Chaque contenu est relu par un membre de l'équipe avant publication. Vous trouverez notre retour ci-dessous.

## Prête à fusionner

> Merci @<auteur> pour ce <cours / article / message> ! <Remarque positive précise : clarté des exemples, qualité des sources…>
> Tout est en ordre de notre côté : la contribution sera publiée dès sa fusion par un mainteneur.

## Modifications demandées

> Merci @<auteur> pour cette contribution, le sujet est tout à fait pertinent pour le site. Avant de la publier, nous vous proposons quelques modifications :
>
> - <correction 1, avec le passage concerné>
> - <correction 2>
>
> Il vous suffit de pousser un nouveau commit sur la même branche : la pull request se mettra à jour automatiquement. N'hésitez pas à répondre ici si une remarque n'est pas claire.

Commande associée : `/request-changes <motif résumé>`

## CI en échec

> Merci @<auteur> ! Les vérifications automatiques ont relevé un problème :
>
> ```text
> <message d'erreur de la CI>
> ```
>
> <Explication de l'erreur en une phrase et de la façon de la corriger.> Une fois la correction poussée, la relecture pourra commencer.

## Refus : doublon

> Merci @<auteur> pour cette proposition. Le site contient déjà un contenu sur ce sujet : <lien vers le contenu existant>.
> Plutôt que d'en publier un second, nous vous invitons à compléter celui-ci par une nouvelle pull request, par exemple en ajoutant <piste concrète>. Nous fermons donc cette PR.

## Refus : hors-sujet

> Merci @<auteur> pour cette contribution. Pull&Share est consacré à l'apprentissage de la programmation, et ce contenu sort de ce cadre : <motif>.
> Si vous souhaitez l'adapter, n'hésitez pas à ouvrir une issue avec le formulaire « Proposer un contenu » pour en discuter. Nous fermons cette PR.

## Refus : plagiat ou droits non respectés

> Bonjour @<auteur>. Une partie de ce contenu semble reprise de <source> sans autorisation ni citation. Nous ne pouvons pas publier de contenu qui ne respecte pas les droits d'auteur.
> Vous pouvez proposer une nouvelle version rédigée avec vos propres mots, en citant vos sources. Nous fermons cette PR.

## Refus : spam ou contenu publicitaire

> Cette pull request ne correspond pas aux règles de contribution de Pull&Share (contenu publicitaire ou sans rapport avec l'apprentissage de la programmation). Nous la fermons.

## Problème de sécurité

> Bonjour @<auteur>. Cette contribution contient <du HTML brut / un script / un lien `javascript:` / un secret>, ce que le site n'accepte pas pour des raisons de sécurité. Merci de le retirer et d'utiliser uniquement du Markdown.

Si un secret (clé, jeton, mot de passe) a été poussé, ajouter :

> ⚠️ Ce secret est désormais visible publiquement dans l'historique Git : pensez à le révoquer dès maintenant auprès du service concerné.

## Signalement traité

> Merci @<auteur du signalement> pour ce signalement. <Le contenu a été corrigé dans #<PR> / Le contenu a été retiré / Après relecture, nous avons décidé de le conserver, car <motif>.> Nous fermons cette issue.
