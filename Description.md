# BUT24-T3-D -- Les indécis

## Objectifs pédagogiques

- Identifier les différentes institutions impliquées dans le processus de validation d’une nouvelle offre de formation.

- Élaborer des arguments ciblés en fonction des attentes spécifiques des institutions.

- Ajuster sa stratégie en temps réel pour maintenir la progression du projet malgré ces aléas.

- Se rendre compte de l'importance de se renseigner auprès de toutes les institutions avant de commencer à toutes les convaincre.

- Découvrir les différents enjeux de la nouvelle offre de formation grâce aux types d'arguments.

## Description du jeu

O'nof est un jeu qui propose une expérience centrée sur la conception de formations universitaires. Le joueur y incarne un professeur dont la mission est de faire valider sa nouvelle offre de formation.

Pour y parvenir, il doit présenter et défendre son projet devant 6 institutions différentes, chacune ayant ses propres critères et attentes.

Ces interactions sont représentées par un jeu de cartes. Chaque carte correspondant à un argument spécifique, avec un impact particulier sur la satisfaction de l’interlocuteur.

Le joueur doit réfléchir aux choix de ses arguments et les utiliser de manière intelligente durant les échanges afin d'obtenir l’approbation de chaque institution, franchir les étapes et mener son projet à terme.

## Gameplay

### Boucle de jeu

#### Choix de la formation à créer :

![Choix de la formation](img/game_mode.png)

#### Présentation aux différentes institutions :

![Choix de l'institution](img/institution_choice.png)

Lorsque l'institution a été convaincue en respectant le bon ordre, elle s'affiche en **vert** et ne peut plus être choisie.

Les institutions en **orange** sont celles que vous avez théoriquement convaincues, mais l'ordre de validation n'a pas été respecté; il faut donc s'attarder sur les précédentes (à vous de les trouver) !

Les institutions passent au **rouge** après au moins une tentative infructueuse pour les convaincre, et il est toujours nécessaire de les persuader.

![Choix de l'institution](img/institution_choice2.png)

La partie se termine lorsque toutes les institutions ont été convaincues, et ce dans l'ordre.

#### Argumenter avec l'instance :

Une fois l'instition à convaincre choisi il faut utiliser ses arguments.

![Boucle de jeu](img/game_loop.png)

### Arguments :

Les arguments sont représentés par des cartes possédant une valeur de satisfaction et de motivation, qui, respectivement, augmentent la barre de satisfaction de l'institution et diminuent votre barre de motivation.  
De plus, les cartes présentent une durée de récupération en nombre de tours, le nombre d'arguments utilisés entre-temps et un type.

Après une "victoire" ou une "défaite" face à une institution le joueur gagne un nouvelle argument pour un maximum de 3.

![Défaite](img/loose_popUp.png)
![Victoire](img/win_popUp.png)

Lors de la rencontre avec une institution le joueur ne peut posséder que 9 arguments. S'il en a gagné plus au cours de son parcours, il est possible de modifier sa sélection.

![Sélection des cartes](img/deck_selection.png)

Quand le joueur utilise une carte un message s'affiche explicitant l'argument qu'il vient d'utiliser.

#### Types d'arguments

Les types d'arguments utilisés sont : argent, attractivité, infrastructures, effectif et bassin d'emploi. Ils influencent plus ou moins la satisfaction des instances en fonction des critères qu'elles recherchent.

### Institutions :

Toutes les institutions du jeu sont listées sur une page, accompagnées d'une brève description.

![Institutions](img/bestiary.png)
![Institutions détails](img/details_bestiary.png)

Chaque instance peut posséder des forces et des faiblesses basées sur les types de cartes, augmentant ou diminuant l'impact de vos différents arguments.

Il est possible de les consulter en survolant le point d'interrogation.

![Point d'interrogation](img/question_mark.png)

![Table des types](img/type_table.png)

### Evénements

Pendant les combats, des événements aléatoires impactant le gameplay peuvent survenir.

![Evénements aléatoires](img/event.png)

Les événements aléatoires illustrent les imprévus qui peuvent survenir tout au long du processus de création d'une formation, affectant ainsi la progression du projet et la prise de décision du joueur.

## Sources du projet

- https://iut-bethune.univ-artois.fr/?page_id=4163
- https://mathinfo.unistra.fr/formations/licence/mathematiques/?tab=presentation
- https://biologie.u-bordeaux.fr/formation/master/master-toxicologie-et-eco-toxicologie
- https://www.isvv.u-bordeaux.fr/fr/diplome-national-doenologue.html
- https://www.isvv.u-bordeaux.fr/fr/licence-sciences-de-la-vigne-et-du-vin.html
- https://formations.univ-artois.fr/fr/formations/feuilleter-le-catalogue/licence-lmd-XA/licence-staps-education-et-motricite-LJ6UH688.html
- https://formations.univ-rennes.fr/parcours/licence-mention-sciences-de-la-vie-parcours-biologie-moleculaire-cellulaire-et-physiologie
- https://formations.unistra.fr/fr/formations/licence-LIG/licence-theologie-catholique-ME25.html
- https://www.univ-tlse2.fr/accueil/formation-insertion/licence-sociologie-et-anthropologie-de-lalimentation
- https://formations.univ-rennes.fr/parcours/licence-mention-philosophie
- https://biologie.u-bordeaux.fr/formation/master/master-archeologie-sciences-pour-larcheologie
- https://sante.u-bordeaux.fr/Formation-continue/Diplomes-d-universite/DU-DIU-Thermalisme
- https://formations.univ-rennes.fr/diplome-de-formation-generale-en-sciences-pharmaceutiques-dfgsp
- https://sante.u-bordeaux.fr/Espace-etudiant/Tout-sur-vos-etudes/Maieutique-sage-femme
- https://formations.univ-artois.fr/fr/formations/feuilleter-le-catalogue/master-lmd-XB/master-expographie-museographie-ecoresponsable-LJ6WGYZJ.html
- https://www.lettres.univ-artois.fr/sites/default/files/2024-12/fiche_licence_Arts%20du%20spectacle_2024_BD.pdf
- https://formations.univ-artois.fr/fr/formations/feuilleter-le-catalogue/licence-professionnelle-23/lp-guide-conferencier-monuments-musees-et-sites-LJ6VHVZM.html
- https://www.ensav.fr/formations/masters/master-1-rex/
- https://formations.univ-rennes.fr/parcours/licence-mention-droit-parcours-juriste-franco-allemand-jfa

## Crédits

#### Développé par

- Clémence BOUCHER
- Clément CHRETIEN
- Arno PAUMIER

#### Technologies

- Electron
- React
- Node
- Tailwind CSS

Bonne chance
