# BUT24-T3-D -- Les indécis

## Objectifs pédagogiques

#### Comprendre les rôles et le fonctionnement des institutions universitaires

- Identifier les différentes instances impliquées dans le processus de validation d’une formation.
- Appréhender les missions et responsabilités de chaque institution universitaire grâce à leur description.

#### Maîtriser l’argumentation et la persuasion adaptées au contexte universitaire

- Élaborer des arguments ciblés en fonction des attentes spécifiques des instances.
- Structurer son discours pour répondre aux exigences institutionnelles.

#### Gérer les imprévus et s’adapter à des événements aléatoires

- Réagir efficacement à des situations inattendues pouvant influencer le processus de validation (positives ou négatives).
- Ajuster sa stratégie en temps réel pour maintenir la progression du projet malgré ces aléas.

#### Analyser l’interdépendance des décisions et des validations

- Comprendre comment les validations successives influencent l’issue globale du projet.
- Prendre en compte l’effet cumulatif des retours institutionnels afin de mieux se préparer pour la suite du processus.

## Description du jeu

O'nof est un jeu qui propose une expérience centrée sur la conception de formations universitaires. Le joueur y incarne un professeur dont la mission est de faire valider son offre de formation.

Pour y parvenir, il doit présenter et défendre son projet devant plusieurs instances, chacune ayant ses propres critères et attentes.

Ces interactions sont représentées par un jeu de cartes stratégique. Chaque carte correspond à une action spécifique, avec un impact particulier sur la satisfaction de l’interlocuteur.

Le joueur doit réfléchir à ses choix et utiliser ses cartes de manière stratégique pour obtenir l’approbation de chaque instance, franchir les étapes et mener son projet à terme.

## Gameplay et explications

#### Choix de la formation à créer :

![Choix de la formation](img/game_mode.png)

#### Présentation aux différentes institutions :

![Choix de l'institution](img/institution_choice.png)

Lorsque l'instance a été convaincue, elle s'affiche en **vert** et ne peut plus être choisie.

Les instances en **orange** sont celles que vous avez théoriquement convaincues, mais l'ordre de validation n'a pas été respecté; il faut donc s'attarder sur les composantes précédentes !

Les instances passent au **rouge** après au moins une tentative infructueuse pour les convaincre, et il est toujours necéssaire de les persuader.

![Choix de l'institution](img/institution_choice2.png)

La partie se termine lorsque toute les instances on été convaincue dans l'ordre.

#### Argumenter avec l'instance :

Les arguments sont représentés par des cartes possédant une valeur de satisfaction et de motivation, impactant les jauges. De plus, les cartes présentent une durée de récupération en nombre de tours (soit le nombre d'arguments utilisés entre-temps) et leur type.

![Boucle de jeu](img/game_loop.png)

Chaque instance peut posséder des forces et des faiblesses basées sur les types de cartes, augmentant ou diminuant l'impact de vos différents arguments.

Il est possible de les consulter en survolant le point d'interrogation.

![Point d'interrogation](img/question_mark.png)

![Table des types](img/type_table.png)

Pendant les combats, des événements aléatoires impactant le gameplay peuvent survenir.

![Evénements aléatoires](img/event.png)

#### Arguments :

Après une "victoire" ou "défaite" face à une instance le joueur gagne un nouvelle argument pour un maximum de 3 pour chacune.

![Défaite](img/loose_popUp.png)
![Victoire](img/win_popUp.png)

Lors de la rencontre avec une instance, le joueur ne peut posséder que 9 arguments. S'il en a gagné plus au cours de son parcours, il est possible de modifier ses arguments.

![Sélection des cartes](img/deck_selection.png)

### Institutions :

Toutes les institutions du jeu sont listées sur une page, accompagnées d'une brève description.

![Institutions](img/bestiary.png)
![Institutions détails](img/details_bestiary.png)

## Informations que le jeu renvoie au joueur

#### Réactions des instances

- Le joueur reçoit des informations sur la manière dont ses actions et arguments affectent les instances universitaires.

#### État de progression des formations

- L’avancement de la création et de la validation de la formation est suivi, et l'ordre de validation des instances reflète la hiérarchie du processus.

#### Types d'arguments

- Les types d'arguments utilisés (argent, attractivité, infrastructures, etc.) influencent la satisfaction et la motivation des instances.

#### Evénements

- Les événements aléatoires illustrent les imprévus qui peuvent survenir tout au long du processus de création d'une formation, affectant ainsi la progression du projet et la prise de décision du joueur.

## Sources pédagogiques du projet

- https://fr.wikipedia.org/wiki/Diplôme_d'université_(France)
- https://fr.wikipedia.org/wiki/Diplôme_national_en_France
- https://www.hceres.fr/fr
- https://www.culture.gouv.fr/Thematiques/enseignement-superieur-et-recherche/La-recherche-culturelle/Contexte-national-de-la-recherche/Le-Conseil-national-de-l-enseignement-superieur-et-de-la-recherche-Cneser
- https://www.francecompetences.fr/recherche-resultats/
- https://www.oecd-ilibrary.org/search?value1=enseignement+supérieur&option1=quicksearch&facetOptions=51&facetNames=pub_igoId_facet&operator51=AND&option51=pub_igoId_facet&value51='igo%2Foecd'&publisherId=%2Fcontent%2Figo%2Foecd&searchType=quick
- https://www.enseignementsup-recherche.gouv.fr/fr
- https://www.unistra.fr/index.php?id=offre-de-formation
- https://www.unistra.fr/index.php?id=strategie
- https://www.auf.org/
- https://blog.educpros.fr/julien-gossa/2019/01/18/combien-coute-une-formation-universitaire-et-par-extension-celle-des-etudiants-etrangers/
- https://www.unistra.fr/chiffres-cles/les-etudiants
- https://data.enseignementsup-recherche.gouv.fr/pages/parcoursupdata/?disjunctive.fili&refine.fili=BUT&q=Informatique
- https://www.unistra.fr/fileadmin/upload/unistra/universite/fonctionnement/organigrammes/Organigramme_Unistra_composantes.pdf
- https://statistiques.unistra.fr/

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
