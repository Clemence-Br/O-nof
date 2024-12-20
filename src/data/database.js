import {
  faWandSparkles,
  faHatWizard,
  faMobile,
  faMapLocationDot,
  faCode,
  faFlaskVial,
  faCalculator,
  faSkullCrossbones,
  faWineGlass,
  faLeaf,
  faDumbbell,
  faAtom,
  faCross,
  faBowlFood,
  faCommentDots,
  faMagnifyingGlass,
  faWater,
  faStaffSnake,
  faBaby,
  faBuildingColumns,
  faMasksTheater,
  faCity,
  faFilm,
  faScaleBalanced,
} from "@fortawesome/free-solid-svg-icons";

const database = {
  cards: [
    {
      id: 0,
      name: "Discuter",
      type: "talk", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 15,
      cooldown: 0,
      description: "Il fait beau aujourd'hui, voulez-vous un café ?",
    },
    // START
    {
      id: 1,
      name: "Soutien de mes collègues",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 25,
      cooldown: 3,
      description:
        "J'ai des collègues qui sont prêts à assurer des cours une fois la nouvelle offre de formation créée.",
    },
    {
      id: 2,
      name: "Equipements déjà présents",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 55,
      cooldown: 3,
      description: "Il y a déjà des équipements directement présent sur place.",
    },
    {
      id: 3,
      name: "Sondages étudiants",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 25,
      cooldown: 3,
      description:
        "J'ai réalisé un sondage auprès de mes étudiants et il s'avère qu'ils sont prêt à suivre des cours dans ce domaine.",
    },
    {
      id: 4,
      name: "2 ou 3 élèves",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 20,
      cooldown: 1,
      description:
        "J'ai entendu parlé aux infos que quelques élèves voudraient travailler dans le domaine que je propose avec ma nouvelle offre de formation",
    },
    {
      id: 5,
      name: "1 professeur",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 15,
      cost: 30,
      cooldown: 1,
      description:
        "J'ai entendu dire que Monsieur X voulait faire des cours dans ce domaine",
    },
    {
      id: 6,
      name: "Le même bâtiment",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 6,
      cost: 12,
      cooldown: 1,
      description:
        "Le bâtiment peut encore accueillir des étudiants mais je ne peux pas vous promettre qu'il tienne encore longtemps.",
    },
    {
      id: 7,
      name: "Méthodes de financement",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 90,
      cost: 70,
      cooldown: 1,
      description:
        "Je suis content d'apprendre que vous savez comment financer votre projet.",
    },
    {
      id: 8,
      name: "Infrastructures de composantes",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 75,
      cost: 30,
      cooldown: 2,
      description:
        "La composante possède effectivement les infrastructures nécessaires mais il faudra réussir à les convaincre de vous les donner.",
    },
    {
      id: 9,
      name: "Aides des entreprises",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 10,
      cooldown: 3,
      description:
        "Des entreprises sont prêtes à vous aider car elles recherchent des employés qualifiés dans le domaine de votre nouvelle offre de formation, c'est un bon soutien en effet.",
    },
    {
      id: 10,
      name: "Débuts de fonds",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 45,
      cost: 85,
      cooldown: 4,
      description: "Le financement est une étape importante de votre projet.",
    },
    {
      id: 11,
      name: "Manque de fonds",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: -25,
      cost: 25,
      cooldown: 4,
      description:
        "C'est une erreur totale, il vous faut absolument trouver un financement pour éviter tout problème à venir.",
    },
    {
      id: 12,
      name: "Futurs emplois de niche",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 10,
      cooldown: 4,
      description:
        "si un débouché existe, vous marquerez des points. Cependant, il faut quand même s'assurer qu'il y aura suffisamment de futurs emplois.",
    },
    {
      id: 13,
      name: "Financement universitaire",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 5,
      cooldown: 3,
      description: "L'Université est prêtes à vous financer",
    },
    {
      id: 14,
      name: "Situation géographique",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 250,
      cost: 50,
      cooldown: 5,
      description:
        "L'Université se situe dans une zone géographique avantageuse car à proximité de nombreuses entreprises ",
    },
    {
      id: 15,
      name: "Réputation",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 330,
      cost: 90,
      cooldown: 5,
      description:
        "La réputation de l'Université est importante et les entreprises sont intéressés pour recruter des étudiants venant d'ici",
    },
    {
      id: 16,
      name: "Proximité des entreprises",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 4,
      cost: 1,
      cooldown: 1,
      description:
        "Le secteur est rempli d'entreprise qui recrutent dans ce domaine",
    },
    {
      id: 17,
      name: "Elèves motivés",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 1,
      cost: 4,
      cooldown: 0,
      description:
        "Le sondage révèle qu'un grand nombre d'étudiant est prêt à suivre cette nouvelle offre de formation",
    },
    {
      id: 18,
      name: "Professeurs intéressés",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 2,
      cost: 2,
      cooldown: 2,
      description:
        "Les professeurs sont intéressés pour enseigner suivant cette nouvelle offre de formation",
    },
    {
      id: 19,
      name: "L'argent coule à flot",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 450,
      cost: 10,
      cooldown: 8,
      description:
        "Vous avez réussi à convaincre les institutions que vous saurez où trouver les financements nécessaires",
    },
    {
      id: 20,
      name: "Participation à une conférence",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 5,
      cost: -5,
      cooldown: 5,
      description:
        "Vous gagnez en popularité auprès des enseignants et cela vous redonne de la motivation",
    },
    {
      id: 21,
      name: "Soirée étudiante",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 0,
      cost: -10,
      cooldown: 7,
      description:
        "Vous parlez avec les étudiants et cela vous redonne de la motivation",
    },
    {
      id: 22,
      name: "Les étudiants aux centres des préocupations",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 5,
      cost: 2,
      cooldown: 1,
      description:
        "Cette nouvelle offre de formation vise à donner aux nouveaux étudiants un cadre de travail plus pertinenent et mieux adapté aux réalités du monde du travail",
    },
    {
      id: 23,
      name: "Financement difficile",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 1,
      cost: 1,
      cooldown: 0,
      description:
        "Le financement du projet est complexe et demande du temps mais j'arriverai à trouver grâce aux conseils de mes confrères",
    },
    {
      id: 24,
      name: "Offre d'emploi nombreuses",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 5,
      cost: 1,
      cooldown: 2,
      description:
        "Aujourd'hui les étudiants cherchent avant tout à se nourir il est donc important de leurs offrir une formation en lien avec les offres d'emploi des entreprises afin de permettre des débouchés rapides ",
    },
    {
      id: 25,
      name: "Rénovations prévues",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 500,
      cost: 25,
      cooldown: 7,
      description:
        "Les bâtiments seront renovés dans les plus brefs délais d'après les hautes institutions",
    },
    {
      id: 26,
      name: "Feu vert",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 100,
      cost: 5,
      cooldown: 8,
      description:
        "J'ai reçu la validation de l'HCERES pour créer ma nouvelle offre de formation",
    },
    {
      id: 27,
      name: "Nouvelles entreprises ",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 1,
      cooldown: 6,
      description:
        "Des nouvelles entreprises sont entrain de se créer dans ce domaine",
    },
    {
      id: 28,
      name: "Intérêt économique",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 2,
      cooldown: 4,
      description:
        "Il faut créer une nouvelle offre de formation adapté au marché économique",
    },
    {
      id: 29,
      name: "Intérêt pour la recherche",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 5,
      cost: 1,
      cooldown: 6,
      description:
        "Ma nouvelle offre de formation permettrait aux chercheurs d'enseigner une discipline méconnue mais qui pourrait s'avérer particulièrement intéressante",
    },
    {
      id: 30,
      name: "Intérêt pour les étudiants",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 3,
      cooldown: 9,
      description:
        "Il faut offrir de la diversité, un choix plus large aux étudiants qui ne savent pas encore quoi faire de leur vie",
    },
    {
      id: 31,
      name: "Budget national pour construire",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 0,
      cost: 0,
      cooldown: 0,
      description:
        "Ne vous inquitétez pas le budget de l'Etat français se porte à merveille et nous permet de construire les infrastructures qu'il faut",
    },
    {
      id: 32,
      name: "Métier d'avenir",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 100,
      cost: 0,
      cooldown: 5,
      description:
        "Le métier de professeur est le plus beau du monde il faut le dire et de cette manière nous aurons les professeurs les mieux spécialisés",
    },
    {
      id: 33,
      name: "Argument d'autorité",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 2000,
      cost: 100,
      cooldown: 0,
      description: "La plus haute institution est d'accord avec mon projet",
    },
    {
      id: 34,
      name: "Erreur 404",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 404,
      cost: 404,
      cooldown: 404,
      description: "Les infrastructures n'existent pas",
    },
    {
      id: 35,
      name: "Plus d'argent",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: -1,
      cost: 1,
      cooldown: 999,
      description:
        "J'ai dépensé toute ma thune pour direct aller voir la plus haute institution",
    },
    {
      id: 36,
      name: "Perte de temps",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: -10,
      cost: 10,
      cooldown: 0,
      description:
        "J'ai grillé toutes les étapes et du coup j'ai perdu beaucoup de temps avant de venir vous voir, est-ce que vous pouvez faire les choses rapidement ?",
    },
    // END
    {
      id: 37,
      name: "Soutien de mes collègues",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 5,
      cost: 10,
      cooldown: 1,
      description:
        "Certains de mes collègues m'ont indiqué leur soutien dans mon projet",
    },
    {
      id: 38,
      name: "Des entreprises qui recrutent",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 25,
      cooldown: 1,
      description:
        "J'ai entendu dire qu'il y a des entreprises qui seraient intéressées par ma nouvelle offre de formation",
    },
    {
      id: 39,
      name: "Des étudiants motivés",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 95,
      cooldown: 1,
      description:
        "J'ai réalisé un sondage auprès de mes étudiants et il s'avère qu'ils sont prêts à suivre des cours dans ce domaine.",
    },
    {
      id: 40,
      name: "Forums étudiants",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 500,
      cost: 100,
      cooldown: 9,
      description:
        "Il y a sur internet des forums étudiants qui parlent du même domaine que mon projet.",
    },
    {
      id: 41,
      name: "2 ou 3 élèves",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 5,
      cost: 10,
      cooldown: 1,
      description:
        "Quand je suis allé au lycée pour présenter mon métier, il y avait des élèves qui étaient intéressés par la nouvelle offre de formation que je souhaite créer.",
    },
    {
      id: 42,
      name: "Entreprises sur le campus",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 250,
      cost: 50,
      cooldown: 5,
      description:
        "Les entreprises déjà présentes sur le campus pourraient recruter dans le même domaine que la formation que j'ai envie de proposer.",
    },
    {
      id: 43,
      name: "Méthodes de financement",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 20,
      cooldown: 3,
      description: "Je sais comment financer l'entierté de mon projet",
    },
    {
      id: 44,
      name: "Infrastructures de composantes",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 45,
      cost: 45,
      cooldown: 3,
      description:
        "La composante possède actuellement les infrastructures nécessaires.",
    },
    {
      id: 45,
      name: "Financement par des entreprises partenaires",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 99,
      cost: 94,
      cooldown: 3,
      description:
        "Je suis allé voir les entreprises à côté du campus et elles sont prêtes à financer mon projet.",
    },
    {
      id: 46,
      name: "Débuts de fonds",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 100,
      cost: 99,
      cooldown: 6,
      description:
        "Je me suis renseigné pour obtenir les fonds nécessaires je sais maintenant où chercher.",
    },
    {
      id: 47,
      name: "Matériels disponibles",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 10,
      cooldown: 6,
      description:
        "Je me suis renseigné et apparemment l'établissement détient le matériel qu'il faudrait.",
    },
    {
      id: 48,
      name: "Futurs emplois de niche",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 250,
      cost: 25,
      cooldown: 6,
      description:
        "Il existerait visiblement un petit débouché pour cette nouvelle formation.",
    },
    {
      id: 49,
      name: "Financement universitaire",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 1,
      cost: -1,
      cooldown: 1,
      description: "L'Université est prêtes à me financer.",
    },
    {
      id: 50,
      name: "Participation à une conférence",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 0,
      cost: -10,
      cooldown: 10,
      description:
        "Vous gagnez en popularité auprès des enseignants et cela vous redonne de la motivation.",
    },
    {
      id: 51,
      name: "Soirée étudiante",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: -5,
      cost: -5,
      cooldown: 4,
      description:
        "Vous parlez avec les étudiants et cela vous redonne de la motivation.",
    },
    {
      id: 52,
      name: "Proximité des entreprises",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 100,
      cost: 9,
      cooldown: 6,
      description:
        "Le secteur est rempli d'entreprises qui recrutent dans ce domaine, même au-delà du campus.",
    },
    {
      id: 53,
      name: "Elèves motivés",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 1950,
      cost: 100,
      cooldown: 6,
      description:
        "Je suis allé faire une présentation de mon projet en amphi et il s'avère que les étudiants sont enthousiastes.",
    },
    {
      id: 54,
      name: "Professeurs intéressés",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 250,
      cost: 50,
      cooldown: 4,
      description:
        "Les professeurs d'autres universités sont d'accord pour enseigner le domaine de la nouvelle offre de formation que je souhaite créer.",
    },
    {
      id: 55,
      name: "Nombreuses offres d'emplois",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 1,
      cooldown: 3,
      description:
        "Les entreprises françaises sont en plein recrutement dans le domaine attaché à mon projet.",
    },
    {
      id: 56,
      name: "Situation géographique",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 55,
      cost: 5,
      cooldown: 2,
      description:
        "L'Université se situe dans une zone géographique avantageuse car à proximité de nombreuses entreprises.",
    },
    {
      id: 57,
      name: "Réputation",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 250,
      cost: 10,
      cooldown: 3,
      description:
        "Les installations de l'Université sont réputées pour être les meilleures du secteur. Elles permettront une bonne base à la nouvelle offre de formation.",
    },
    {
      id: 58,
      name: "Les étudiants aux centres des préocupations",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 1,
      cost: 1,
      cooldown: 1,
      description:
        "La nouvelle offre de formation que je propose vise à donner aux nouveaux étudiants un cadre de travail plus pertinenent et mieux adapté aux réalités du monde du travail.",
    },
    {
      id: 59,
      name: "L'argent coule à flôt",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 1,
      cooldown: 4,
      description:
        "Un financement participatif m'a permis de réunir suffisamment d'argent.",
    },
    {
      id: 60,
      name: "Financement d'entreprises",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 1,
      cost: 2,
      cooldown: 0,
      description:
        "Différentes entreprises sont prêtes à financer mon projet afin de pouvoir recruter des étudiants ayant le diplôme de ma nouvelle offre de formation.",
    },
    {
      id: 61,
      name: "Rénovations prévues",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 1000,
      cost: 25,
      cooldown: 15,
      description:
        "Je vous assure que les bâtiments seront rénovés dans les plus brefs délais sans surcoût.",
    },
    {
      id: 62,
      name: "Aide publique",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 650,
      cost: 15,
      cooldown: 10,
      description:
        "Ma nouvelle offre de formation sera financée par une aide de l'État.",
    },
    {
      id: 63,
      name: "Nouvelles entreprises ",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 105,
      cost: 5,
      cooldown: 1,
      description:
        "Des nouvelles entreprises sont en train de se créer et elles se spécialisent dans le même domaine que celui de mon projet.",
    },
    {
      id: 100,
      name: "Intérêt économique",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 0,
      cost: 0,
      cooldown: 0,
      description:
        "Il faut créer une nouvelle offre de formation adaptée à l'évolution du marché économique.",
    },
    {
      id: 64,
      name: "Gagner du temps",
      type: "talk", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 0,
      cost: 0,
      cooldown: 0,
      description:
        "La création de nouvelle offre de formation permet à la vie universitaire d'être plus dynamique.",
    },
    {
      id: 65,
      name: "Intérêt pour la recherche",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 30,
      cost: 2,
      cooldown: 2,
      description:
        "Ma nouvelle offre de formation permettrait d'enseigner une discipline méconnue mais particulièrement utile pour la recherche.",
    },
    {
      id: 66,
      name: "Intérêt pour les étudiants",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 21,
      cost: 1,
      cooldown: 3,
      description:
        "Il faut pouvoir offrir un choix de formations plus large aux étudiants qui ne savent pas encore quoi faire de leur vie.",
    },
    {
      id: 67,
      name: "Budget national pour construire",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 666,
      cost: 666,
      cooldown: 666,
      description:
        "Ne vous inquiétez pas, le budget de l'État français se porte à merveille et nous permet de construire les infrastructures qu'il faut.",
    },
    {
      id: 68,
      name: "Métier d'avenir",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 999,
      cost: 999,
      cooldown: 999,
      description:
        "Le métier de professeur est le plus beau du monde surtout dans le domaine de ma nouvelle offre de formation.",
    },
    {
      id: 69,
      name: "Argument d'autorité",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 69,
      cost: 96,
      cooldown: 6996,
      description: "La plus haute institution est d'accord avec mon projet.",
    },
    {
      id: 70,
      name: "Reset",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: -100,
      cost: 0,
      cooldown: 0,
      description:
        "Vous avez dit une connerie cela vous coûte tout le temps que vous avez déjà investi.",
    },
    {
      id: 71,
      name: "Plus d'argent",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: -1,
      cost: 1,
      cooldown: 1,
      description:
        "Vous n'avez plus d'argent car vous avez dépensé toute votre thune pour aller directement voir la plus haute institution.",
    },
    {
      id: 72,
      name: "Perte de temps",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: -10,
      cost: 10,
      cooldown: 0,
      description:
        "Vous avez voulu aller trop vite et vous avez perdu beaucoup de temps, les délais sont trop courts pour vous.",
    },
  ],
  university_authorities: [
    // Teaching staff authorities
    {
      id: crypto.randomUUID(),
      name: "Alastor Maugrey",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "M. Maugrey est connu à travers le monde pour son excentricité, il tire de cette dernière la meilleure partie afin de vous fournir le meilleur enseignement possible",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Sibylle Trelawney",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "La divination est une discipline trop méconnu vous découvrirez avec elle comment lire l'avenir à travers les astres",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Samuel Chen",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Ce professeur saura vous guider à travers le bon chemin pour devenir un dresseur respectueux de la faune et de la flore",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Bob Lenon",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Ce youtuber excentrique vous fera visité les lieux les plus insolite du monde avec des anecdotes tout aussi loufoques les unes que les autres",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Frederic Trautmann",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "Responsable de la formation Licence Théologie catholique",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Carlo Gasbarri",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "Responsable de la formation Licence Mathématiques ",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Z",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Vous connaissez d'hors et déjà cet incroyable professeur qui brille autant de par ces connaissances que de par sa barbe",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Amandine MERCIER",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "Responsable de la formation Licence Arts du spectacle",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Delphine Hanquiez",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation LP Guide-conférencier : Monuments, musées et sites",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Serge Chaumier",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Master Expographie - Muséographie Ecoresponsable",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Véronique Vandenberghe",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Licence STAPS - Education et Motricité",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Ludovic Chaveriat",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "Responsable de la formation BUT Chimie",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Isabelle Labrouillère",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "Responsable de la formation Master 1 REX",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Christophe SERRA-MALLOL",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Licence 3 Sociologie et Anthropologie de l’Alimentation",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Odile SERGENT",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Diplôme de formation générale en sciences pharmaceutiques",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Xavier VOLMERANGE",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Licence mention Droit, parcours Juriste Franco-Allemand",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Luca Paltrinieri",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Licence Philosophie, parcours Généraliste",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Stéphanie MARCHAND-MARION",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Licence : Sciences de la vigne et du vin",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Severine Barandon",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "Responsable de la formation Diplôme d'Etat : de sage-femme",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "David Cochard",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Master : Archéologie, sciences pour l'archéologie",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Pierre-Louis Teissedre",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "Responsable de la formation Diplôme national d'oenologue",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Agnès Feurtet-Mazel",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Master : Toxicologie et éco-toxicologie",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Frédéric BAUDUER",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Diplôme d'Université Pratique des Soins en Hydrothérapie",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },
    {
      id: crypto.randomUUID(),
      name: "Yves LE DREAN",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Responsable de la formation Licence mention Sciences de la vie, parcours Biologie moléculaire, cellulaire et physiologiet",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [37, 38, 39],
      cardsToGiveDefeat: [40, 41, 42],
    },

    // Establishment authorities
    {
      id: crypto.randomUUID(),
      name: "Poudlard",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Qui l'eut crut cette mythique école existe bel et bien, avec un peu de chance vous aussi une chouette viendra s'écraser contre votre vitre",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "Céladopole",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Ce lieu aux allures de ville touristique cache en fait le plus grand secret de l'humanité, des créatures aux pouvoirs étranges sont capables de modifier les lois de la nature",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "Institut des Dovahkiin",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Dans le monde certains Etats ne sont reconnus par personne sauf par d'autres Etats qui ne sont reconnu par personne, ils ont donc décidés de créer une entité fédérative",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "IUT Robert Schuman",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Un très bel IUT niché au coeur de la vie Alsacienne vous pourrez découvrir la vie scientifique de la plus belle région au monde, en toute modestie ",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "Faculté de théologie catholique",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Dans le paysage universitaire français, la Faculté de Théologie Catholique de Strasbourg, fondée en 1902, est une institution originale à plus d’un titre : À cause de son histoire, elle est la seule Faculté de Théologie Catholique française bénéficiant d’une double reconnaissance par l’État et le Saint-Siège. En raison de son statut, par un accord avec le Saint-Siège, elle délivre aussi des diplômes canoniques. Parce qu’elle est intégrée dans une université française, elle a pour mission l’enseignement, la recherche et la formation selon les critères académiques en vigueur en France.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR de mathématique et d'informatique",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "L'UFR de mathématique et d'informatique a pour mission de former au plus haut niveau des mathématiciens et des informaticiens qui ont vocation à s'intégrer dans les entreprises ou poursuivre dans l'enseignement et/ou la recherche. Cette Unité de Formation et de Recherche s'appuie sur les ressources des laboratoires de recherche où travaillent de brillants enseignants et chercheurs, fortement impliqués dans l'offre de formation.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR de Lettres et Arts",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Pour une meilleure intégration dans l'enseignement supérieur, des directeurs d'études et des tuteurs accompagnent les étudiants de 1ère année et les suivent individuellement. Ceux-ci bénéficient également d'une formation en informatique complète adaptée à leur parcours ainsi que d'entraînements personnalisés à la maîtrise de la langue à partir du projet Voltaire. Ils ont à leur disposition la bibliothèque universitaire et ses ressources numériques, les laboratoires de langues, et peuvent participer à de nombreuses activités artistiques, culturelles et sportives.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR d'Histoire Géographie Patrimoines",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "C’est dans un cadre agréable, à taille humaine, que toute l’équipe pédagogique et administrative se mobilise aux côtés des étudiants pour les mener vers le chemin de la réussite : tutorat, aide à la méthodologie, découverte et apprentissage de nouvelles technologies aideront le jeune lycéen à devenir un étudiant autonome. Cours Magistraux (CM), Travaux Dirigés (TD) mais aussi sorties pédagogiques, voyages ou encore vie associative concourent au dynamisme de l’UFR et à la réussite de chacun !",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR staps",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Depuis 1995, La Faculté des Sports et de l’Éducation Physique de Liévin propose aux étudiant(e)s une offre de formation diversifiée et stabilisée du Bac+ 2  au Doctorat. Implantée au cœur du pôle d’excellence sportif, à proximité de l’Aréna Stade Couvert, la Faculté est un acteur majeur du cluster Vivalley Sport Santé et bien être.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "IUT de Béthune",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "L’IUT de Béthune met un point d’honneur à entretenir les partenariats avec les entreprises locales, régionales et nationales. Cette volonté d’être en interaction avec la réalité du monde professionnel trouve une continuité dans le parcours des étudiants : ceux-ci travaillent sur des projets tuteurés souvent proposés par les entreprises elles-mêmes et effectuent plusieurs stages afin de mettre en pratique ce qu’ils ont appris pendant leur formation à l’IUT. Par ailleurs, l’IUT de Béthune est, depuis sa création, un pionnier en termes d’échanges internationaux. Il permet à un grand nombre d’étudiants d’effectuer leur stage de fin d’étude à l’étranger.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "Ecole Nationale Supérieure d'Audiovisuel",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Première et unique École Nationale Supérieure de Cinéma ouverte en région.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "Institut Supérieur du Tourisme de l'hôtellerie et de l'Alimentation",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "L’Institut Supérieur du Tourisme, de l’Hôtellerie et de l’Alimentation (ISTHIA) est né il y a plus de 35 ans au sein de l’Université Toulouse – Jean Jaurès. Sa forme actuelle résulte de la transformation en 2012 du Centre d’études du tourisme, de l’hôtellerie et de l’alimentation (CETIA) en Institut Supérieur du Tourisme, de l’Hôtellerie et de l’Alimentation (ISTHIA). Jean-Louis Zévaco, hôtelier de cœur depuis plus de 50 ans, préside le Conseil d’institut.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "Faculté des Sciences pharmaceutiques et biologiques",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "Bonne chance pour les études en médecine",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "Faculté de droit et de science politique",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "La Faculté de droit et de science politique de l’Université de Rennes est porteuse d’un projet pédagogique ambitieux et ancré dans des valeurs fortes : la pluridisciplinarité, l’excellence et la professionnalisation. Elle offre à ses 4800 étudiants un large spectre de formations qui couvre l’essentiel des champs disciplinaires du droit et de la science politique.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR de Philosophie",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Une formation philosophique d'excellence, de la licence au doctorat, dans un environnement très favorable.  En Licence, une ouverture sur d’autres disciplines est assurée dans le cadre des UE dites de « découverte », enseignées essentiellement à l'Université de Rennes 2, puis dans celui des UE de « professionnalisation », avec une offre en droit et science politique.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR des Sciences médicales",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "L'UFR des sciences médicales accueille chaque année plus de 12 000 étudiants, du Pass au 3e cycle ainsi qu'en Formation continue. Elle accueille aussi, sur trois ans, 4 000 étudiants pour la formation en soins infirmiers, intégrée en 2010 au cursus universitaire du 'LMD'.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "Institut des Sciences de la Vigne et du Vin",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Au cœur de la première région productrice de grands vins dans le Monde, l'Institut des Sciences de la Vigne et du Vin de l'Université de Bordeaux, est un pôle pluridisciplinaire et international de recherche, d'enseignement supérieur et de développement pour relever les défis de l'industrie du vin de demain.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR Sciences de la vie & de l'environnement",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "L'UFR SVE propose une offre de formation variée dans les domaines des sciences de la vie, ainsi que des formations pluridisciplinaires grâce à l'apport des compétences d'autres composantes de l'université",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "L'UF de Biologie",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Lieu d'échange permanent avec les professionnels de la Biologie qui collaborent à ses activités de recherche et de formation, l'UF de Biologie propose le diplôme de Licence en Biologie aux étudiants désireux de trouver un enseignement supérieur de qualité. Rattachée au collège Sciences et Technologies. Les enseignements peuvent avoir lieu - selon le diplôme, le parcours ou l'année - sur le campus de Bordes à Talence, de Bordeaux-Carreire ou d'Agen.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },
    {
      id: crypto.randomUUID(),
      name: "Institut du Thermalisme Campus Santé Dax",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "L'institut du Thermalisme de l’Université de Bordeaux, Campus Santé Dax, a pour vocation l'enseignement et la recherche spécialisés dans les domaines de l'hydrothérapie, la santé et bien-être, nutrition et prévention. Notre institut universitaire propose une offre de formations qui se décline en diplômes nationaux, diplôme d'université, diplôme inter-universitaire et session courtes de formation professionnelle continue. L'Institut du Thermalisme se positionne depuis quelques années sur plusieurs axes de recherche : la gestion du risque sanitaire, les sciences de gestion appliquées à l'hydrothérapie, la médecine thermale. ",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [43, 44, 45],
      cardsToGiveDefeat: [46, 47, 48],
    },

    // University authorities
    {
      id: crypto.randomUUID(),
      name: "Unistra",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "L'histoire de l'université épouse celle de sa ville et de sa région. C'est ainsi à l'appel de la ville de Strasbourg que Jean Sturm crée, en 1538, le Gymnase protestant, élevé au rang d'Académie en 1556 avant d'être transformé successivement en Université (1621), puis en Université royale (1631).",
      persuasionNeeded: 200,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 2,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [49, 50, 51],
      cardsToGiveDefeat: [52, 53, 54],
    },
    {
      id: crypto.randomUUID(),
      name: "Université d'Artois",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "L’Université d'Artois est implantée sur différents points du territoire du Nord-Pas de Calais : Arras (siège), Béthune, Douai, Lens et Liévin. Elle comprend huit UFR, deux IUT, une école d'ingénieurs, un service de formation continue (FCU) et dix-sept centres de recherche. Depuis sa création en 1992, l’Université d’Artois s’impose comme un acteur de promotion sociale et bénéficie d’un environnement convivial et stimulant propice aux études et à la culture.",
      persuasionNeeded: 200,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 2,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [49, 50, 51],
      cardsToGiveDefeat: [52, 53, 54],
    },
    {
      id: crypto.randomUUID(),
      name: "Université du Listenbourg",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Quoi de plus glorieux pour un pays que d'accueillir la plus université magique du monde ?",
      persuasionNeeded: 200,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 2,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [49, 50, 51],
      cardsToGiveDefeat: [52, 53, 54],
    },
    {
      id: crypto.randomUUID(),
      name: "Université Toulouse Jean Jaurès",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "L’Université Toulouse - Jean Jaurès, université d’arts, lettres et langues et sciences humaines et sociales, est membre fondateur de l'Université de Toulouse. Héritière de la faculté des lettres, elle s’enracine dans une tradition de plusieurs siècles et s’inscrit dans une longue tradition d’humanisme et d’ouverture disciplinaire. Créée en 1229, elle connaît au XVIème siècle, une grande renommée, puisqu’elle accueille des humanistes prestigieux tels Michel Servet, Étienne Dolet, Michel de l'Hospital, Rabelais et probablement Montaigne. En 1808, devenue Université impériale, elle regroupe les Facultés de Théologie Catholique et Protestante, des Lettres, de Droit, des Sciences et une école de Médecine. Au XXe siècle, l'Université des Lettres atteint son plein développement : elle quitte le centre ville en 1968 pour s'installer définitivement en 1971 dans le nouveau quartier du Mirail.",
      persuasionNeeded: 200,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 2,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [49, 50, 51],
      cardsToGiveDefeat: [52, 53, 54],
    },
    {
      id: crypto.randomUUID(),
      name: "Université de Rennes",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "L’Université de Rennes est un établissement public expérimental. Ouverte sur l’Europe et le monde, au cœur de la Région Bretagne et en lien avec Rennes Métropole et son écosystème, elle est bâtie sur une histoire commune et les atouts de ses membres fondateurs. Elle poursuit une ambition : relever les grands défis sociétaux d’un monde en transition en particulier dans les domaines de l’environnement, de la santé globale et du numérique. ",
      persuasionNeeded: 200,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 2,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [49, 50, 51],
      cardsToGiveDefeat: [52, 53, 54],
    },
    {
      id: crypto.randomUUID(),
      name: "Université de Bordeaux",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Rejoindre l’université de Bordeaux, c’est intégrer l’une des premières universités de France. C’est travailler dans un cadre privilégié, au sein d’une communauté diverse et ouverte. C’est s’engager à relever les défis scientifiques et sociétaux du XXIe siècle.",
      persuasionNeeded: 200,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 2,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [49, 50, 51],
      cardsToGiveDefeat: [52, 53, 54],
    },

    // Rectorate authorities
    {
      id: crypto.randomUUID(),
      name: "Académie du monde magique",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Tout le monde sait au fond de lui qu'il existe quelque part assez de magie pour faire naître les univers de fiction.",
      persuasionNeeded: 500,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 0.5,
        employment_pool: 1.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [55, 56, 57],
      cardsToGiveDefeat: [58, 59, 60],
    },
    {
      id: crypto.randomUUID(),
      name: "Région académique Grand Est",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Avec 908 280 élèves, 218 088 étudiants et 95 262 personnels, la Région académique Grand Est est , depuis le 1er janvier 2020, le nouvel échelon stratégique régional de l’administration déconcentrée des ministères de l’Éducation nationale et de la Jeunesse, et du ministère de l’Enseignement supérieur et de la Recherche. Son recteur est Pierre-François Mourier",
      persuasionNeeded: 500,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 0.5,
        employment_pool: 1.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [55, 56, 57],
      cardsToGiveDefeat: [58, 59, 60],
    },
    {
      id: crypto.randomUUID(),
      name: "Région académique Hauts-de-France",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "256 026 Étudiants, 117 248 Personnels, 5 Universités publics La région académique Hauts-de-France est constituée des académies d'Amiens (départements de l'Aisne, de l'Oise et de la Somme) et de Lille (départements du Nord et du Pas-de-Calais). ",
      persuasionNeeded: 500,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 0.5,
        employment_pool: 1.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [55, 56, 57],
      cardsToGiveDefeat: [58, 59, 60],
    },
    {
      id: crypto.randomUUID(),
      name: "Région Académique Occitanie",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "72 724 km², 6 millions d'habitants, 13 départements et près de 4 500 communes. La région académique Occitanie est composée des académies de Montpellier et de Toulouse. Elle constitue l’échelon de mise en cohérence des politiques éducatives régionales. ",
      persuasionNeeded: 500,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 0.5,
        employment_pool: 1.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [55, 56, 57],
      cardsToGiveDefeat: [58, 59, 60],
    },
    {
      id: crypto.randomUUID(),
      name: "Région Académique Bretagne",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "La région académique découle de l’application du cadre régional fixé par la loi du 16 janvier 2015, avec la création de 17 régions. L’académie de Rennes conserve par ailleurs son organisation et ses missions.",
      persuasionNeeded: 500,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 0.5,
        employment_pool: 1.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [55, 56, 57],
      cardsToGiveDefeat: [58, 59, 60],
    },
    {
      id: crypto.randomUUID(),
      name: "Région académique Nouvelle-Aquitaine",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "71 999 apprentis, 4 868 écoles maternelles et primaires, la région académique Nouvelle-Aquitaine comprend les académies de Bordeaux, Limoges et Poitiers. Ce rapprochement des trois académies découle de l’application du cadre régional fixé par la loi du 16 janvier 2015, avec la création de 18 régions académiques. ",
      persuasionNeeded: 500,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 0.5,
        employment_pool: 1.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [55, 56, 57],
      cardsToGiveDefeat: [58, 59, 60],
    },

    // HCERES authority | Only one because its a national entity
    {
      id: crypto.randomUUID(),
      name: "HCERES",
      type: "HCERES", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Haut Conseil de l'évaluation de la recherche et de l'enseignement supérieur. C’est l'autorité publique indépendante (créée en 2013) chargée d’évaluer l’ensemble des structures de l’enseignement supérieur et de la recherche, ou de valider les procédures d’évaluations conduites par d’autres instances. Par ses analyses, ses évaluations, et ses recommandations, il accompagne, conseille et soutient la démarche d’amélioration de la qualité de l’enseignement supérieur et de la recherche en France.",
      persuasionNeeded: 1000,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 0.5,
        student: 1.5,
        teacher: 1.5,
        structure: 0.5,
        employment_pool: 2,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [61, 62, 63],
      cardsToGiveDefeat: [64, 65, 66],
    },
    {
      id: crypto.randomUUID(),
      name: "Ender Dragon",
      type: "HCERES", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Cet être mystique dirige le monde magique depuis son antre situé dans une autre dimension.",
      persuasionNeeded: 1000,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 0.5,
        student: 1.5,
        teacher: 1.5,
        structure: 0.5,
        employment_pool: 2,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [61, 62, 63],
      cardsToGiveDefeat: [64, 65, 66],
    },

    // DGESIP authority | Only one because its a notional entity
    {
      id: crypto.randomUUID(),
      name: "DGESIP",
      type: "DGESIP", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Direction générale de l'enseignement supérieur et de l'insertion professionnelle. C’est une direction du Ministère de l'Enseignement supérieur, de la Recherche et de l'Innovation en France. Elle est chargée de définir, coordonner et mettre en œuvre la politique nationale en matière d’enseignement supérieur et d’insertion professionnelle des étudiants. Ses actions visent à garantir la qualité et l’adéquation de l'offre de formation universitaire avec les besoins de la société et de l'économie.",
      persuasionNeeded: 2000,
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [67, 68, 69],
      cardsToGiveDefeat: [70, 71, 72],
    },
    {
      id: crypto.randomUUID(),
      name: "AVENGERS",
      type: "DGESIP", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Association pour la Valorisation de l'Enseignement National et la Gestion des Études et des Ressources Scolaires. Cette association a pour but de former au mieux les différentes personnes qui seront amenées à côtoyer le monde magique",
      persuasionNeeded: 2000,
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [67, 68, 69],
      cardsToGiveDefeat: [70, 71, 72],
    },
  ],

  // University specialities
  university_diplomas: [
    {
      id: crypto.randomUUID(),
      name: "BUT pour devenir Aurore",
      description:
        "Si vous voulez devenir chasseur de mages noirs il vous faut au préalable être en possession de la mention excellente à l'ASPIC et posséder un casier judiciaire vierge.",
      color: "bg-amber-500",
      responsible_authority: null,
      logo: faWandSparkles,
    },
    {
      id: crypto.randomUUID(),
      name: "Master d'astrologie",
      description:
        "Vous avez une licence en divination et vous voulez approfondir vos connaissances ? alors, venez rejoindre le Master d'Astrologie et apprenez comment prévoir l'avenir grâce aux astres.",
      color: "bg-amber-500",
      responsible_authority: null,
      logo: faHatWizard,
    },
    {
      id: crypto.randomUUID(),
      name: "BTS Dresseur Pokemon",
      description:
        "Vous rêvez d'aventure et d'exploration ? Le BTS Dresseur Pokemon est fait pour vous. Venez aider la communauté scientifique à ramasser des données sur les Pokémon.",
      color: "bg-amber-500",
      responsible_authority: null,
      logo: faMobile,
    },
    {
      id: crypto.randomUUID(),
      name: "DEUST Maîtrise du Thu'um",
      description:
        "Vous pensez avoir une belle voix mais vous n'avez jamais eu l'occasion de le prouver ? Cette formation vous permettra de la développer et de peut-être devenir vous aussi combattre des dragons.",
      color: "bg-amber-500",
      responsible_authority: null,
      logo: faMapLocationDot,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT informatique",
      description:
        "Rejoignez le BUT Informatique pour développer des compétences solides en programmation, gestion de projets numériques et technologies innovantes, tout en vous préparant à des métiers d’avenir dans un secteur dynamique et en constante évolution.",
      color: "bg-pink-300",
      responsible_authority: null,
      logo: faCode,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT Chimie",
      description:
        "Ici, vous découvrirez un univers passionnant où vous serez initiés à la chimie fine, aux méthodes physiques et électrochimiques d’analyse. Grâce au hall de génie chimique, vous aurez l’opportunité d’acquérir des compétences pratiques et de plonger au cœur des techniques modernes qui façonnent l’industrie chimique d’aujourd’hui et de demain.",
      color: "bg-pink-300",
      responsible_authority: null,
      logo: faFlaskVial,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Mathématiques",
      description:
        "Acquérez des bases solides en mathématiques qui vous permettront de maîtriser les concepts fondamentaux et d'appliquer vos connaissances de manière rigoureuse. Cette formation vous prépare à relever les défis académiques des études supérieures, en vous fournissant les outils nécessaires pour exceller dans divers domaines scientifiques et techniques.",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faCalculator,
    },
    {
      id: crypto.randomUUID(),
      name: "Master : Toxicologie et éco-toxicologie",
      description:
        "La formation offre à l'étudiant les compétences nécessaires pour aborder les enjeux environnementaux actuels : impacts des activités humaines sur les écosystèmes, gestion des ressources naturelles, prévention des risques environnementaux (pollution, sols contaminés) et adaptation au changement global.",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faSkullCrossbones,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme national d'oenologue",
      description:
        "Requiert l'obtention de 180 crédits européens dans des domaines tels que les sciences biologiques, chimiques, biochimiques, agronomiques ou d'autres équivalents. Cette formation approfondie vous prépare à maîtriser les connaissances techniques et scientifiques essentielles pour comprendre et exercer l'art de la vinification, tout en intégrant des compétences en gestion, analyse sensorielle et production viticole.",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faWineGlass,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence : Sciences de la vigne et du vin",
      description:
        "La licence a pour objectif principal d'accompagner l'orientation des étudiants de niveau Bac vers la filière vitivinicole en développant les compétences nécessaires soit à la poursuite d'étude dans le même secteur soit à l'insertion professionnelle au sein de la filière vigne-vin dans les domaines de l'analyse, le contrôle qualité et l'environnement viti-vinicole.",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faLeaf,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence STAPS - Education et Motricité",
      description:
        "Cette formation permet l'acquisition de connaissances et compétences permettant d'exercer des fonctions d'encadrement des Activités Physiques et Sportives dans le secteur de l'enseignement et des milieux éducatifs.",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faDumbbell,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence mention Sciences de la vie, parcours Biologie moléculaire, cellulaire et physiologie",
      description:
        " Le parcours Biologie moléculaire, cellulaire et physiologie a pour objectif d'apporter aux étudiants des connaissances solides et des compétences pratiques et analytiques, permettant une compréhension du vivant sous différents aspects.",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faAtom,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Théologie catholique",
      description:
        "Scientifique et universitaire, humaine et professionnalisante, alliant tradition et innovation. Notre formation a pour objectif une connaissance panoramique et méthodique de la Tradition chrétienne, de sa genèse et de sa formation dans l'histoire. Elle étudie à cet effet les textes fondateurs et doctrinaux  d'une part et leur réception dans le temps et dans l'espace  d'autre part.",
      color: "bg-teal-400",
      responsible_authority: null,
      logo: faCross,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence 3 Sociologie et Anthropologie de l'Alimentation",
      description:
        "Cette licence apporte un approfondissement disciplinaire, et la découverte d'un secteur économique et d'une activité humaine – l'alimentation- faisant intervenir des dimensions sociales.",
      color: "bg-teal-400",
      responsible_authority: null,
      logo: faBowlFood,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Philosophie, parcours Généraliste",
      description:
        "Analyser son rapport au milieu physique, culturel et social et poser des problèmes de manière personnelle et argumentée sont au cœur de la licence de philosophie. En parcours généraliste, vous explorez divers domaines en choisissant deux enseignements complémentaires par semestre, tels que Sociologie, Lettres ou Sciences politiques.",
      color: "bg-teal-400",
      responsible_authority: null,
      logo: faCommentDots,
    },
    {
      id: crypto.randomUUID(),
      name: "Master : Archéologie, sciences pour l'archéologie",
      description:
        "L'objectif général de la mention est former de futurs experts dans le domaine de l'anthropologie biologique et de la Préhistoire.",
      color: "bg-teal-400",
      responsible_authority: null,
      logo: faMagnifyingGlass,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme d'Université Pratique des Soins en Hydrothérapie",
      description:
        "Le Diplôme d'Université Pratique des soins en hydrothérapie forme des agents capables d'assurer en autonomie des prestations d'hydrothérapie et de massages bien-être. Il offre un socle solide en anatomie, physiologie, pathologies, techniques d'hydrothérapie, soins, hygiène, prise en charge du client et gestion des conflits.",
      color: "bg-green-500",
      responsible_authority: null,
      logo: faWater,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme de formation générale en sciences pharmaceutiques",
      description:
        "Le DFGSP permet aux étudiants d'acquérir progressivement un socle commun de connaissances indispensables quelle que soit l'orientation ultérieure. Il conduit les étudiants vers la première année du Diplôme de Formation Approfondie en Science Pharmaceutiques afin de poursuivre des études conduisant au diplôme de Docteur d'État en Pharmacie.",
      color: "bg-green-500",
      responsible_authority: null,
      logo: faStaffSnake,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme d'Etat : de sage-femme",
      description:
        "Praticien(ne) de la physiologie, elle a un rôle essentiel et privilégié auprès des femmes, des parents et de leur enfant, avant, pendant ou après la grossesse et l'accouchement.",
      color: "bg-green-500",
      responsible_authority: null,
      logo: faBaby,
    },
    {
      id: crypto.randomUUID(),
      name: "Master Expographie - Muséographie Ecoresponsable",
      description:
        "Il s'agit de savoir concevoir et administrer un projet d'exposition, d'écrire un programme muséographique en connaissant les impératifs de la conservation et les attendus des publics pour favoriser les médiations culturelles opérantes.",
      color: "bg-rose-600",
      responsible_authority: null,
      logo: faBuildingColumns,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Arts du spectacle",
      description:
        "Les enseignements comprennent des cours théoriques portant sur l'esthétique et l'histoire des arts du spectacle, l'analyse des œuvres dramatiques, les politiques culturelles, ainsi que des ateliers d'écriture dramatique et de pratiques scéniques.",
      color: "bg-rose-600",
      responsible_authority: null,
      logo: faMasksTheater,
    },
    {
      id: crypto.randomUUID(),
      name: "LP Guide-conférencier : Monuments, musées et sites",
      description:
        "Cette formation vise à apporter les compétences nécessaires afin que les futurs guides bilingues puissent promouvoir le patrimoine auprès de touristes français et étrangers en assurant un discours interprétatif de qualité et travailler dans les milieux de la culture  mais aussi du tourisme et sur des territoires très diversifiés.",
      color: "bg-rose-600",
      responsible_authority: null,
      logo: faCity,
    },
    {
      id: crypto.randomUUID(),
      name: "Master 1 REX",
      description:
        " Ce parcours de recherche se propose ainsi d'envisager la recherche théorique en audiovisuel en articulant pensée verbale et pensée manuelle, articulation qui privilégie une démarche où l'analyse et l'étude esthétique, anthropologique, sociologique, philosophique, historique etc. n'est plus séparée de la fabrique et de la pensée du faire.",
      color: "bg-rose-600",
      responsible_authority: null,
      logo: faFilm,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence mention Droit, parcours Juriste Franco-Allemand",
      description:
        "Sélectif dès la première année, le parcours juriste franco-allemand offre à ses étudiants la possibilité de poursuivre leurs études jusqu'au master. L'objectif de cette formation est de permettre aux étudiants de maîtriser deux systèmes juridiques et d'avoir ainsi une double approche dans les fonctions qu'ils occuperont.",
      color: "bg-rose-600",
      responsible_authority: null,
      logo: faScaleBalanced,
    },
  ],

  // Events
  events: [
    // Acts on persuasion
    {
      id: crypto.randomUUID(),
      name: "Lobbying étudiant",
      description:
        "Des étudiants et associations s'engagent pour défendre votre projet. La satisfaction de l'institution augmente !",
      effect: "student_lobbying",
    },
    {
      id: crypto.randomUUID(),
      name: "Manifestation étudiante",
      description:
        "Les étudiants se mobilisent contre votre projet. La satisfaction de l'institution diminue !",
      effect: "student_protest",
    },

    // Acts on motivation
    {
      id: crypto.randomUUID(),
      name: "Encouragement de vos collègues",
      description:
        "Vos collègues vous encouragent dans votre projet. Vous gagnez de la motivation.",
      effect: "colleagues_encouragement",
    },
    {
      id: crypto.randomUUID(),
      name: "Erreur administrative",
      description:
        "Un document important a été perdu causant des retards. Vous perdez de la motivation.",
      effect: "administrative_error",
    },

    // Acts on money type of arguments
    {
      id: crypto.randomUUID(),
      name: "Hausse des coûts de fonctionnement",
      description:
        "Les coûts de fonctionnement de l'établissement ont augmenté. Les arguments portant sur l'argent sont plus efficaces.",
      effect: "increase_operating_costs",
    },
    {
      id: crypto.randomUUID(),
      name: "Hausse des subventions de l'Etat",
      description:
        "L'État a augmenté les subventions accordées à l'établissement. Les arguments portant sur l'argent sont moins efficaces.",
      effect: "increase_state_grants",
    },

    // Acts on teacher type of arguments
    {
      id: crypto.randomUUID(),
      name: "Formation intensive des enseignants",
      description:
        "Les enseignants ont suivi une formation intensive, leurs cours sont maintenant de meilleure qualité. Les arguments portant sur les effectifs sont plus efficaces.",
      effect: "intensive_training",
    },
    {
      id: crypto.randomUUID(),
      name: "Grève des équipes pédagogique",
      description:
        "Le personnel pédagogique est en grève pour des revendications salariales. Les arguments portant sur les effectifs sont moins efficaces.",
      effect: "teaching_staff_strike",
    },

    // Acts on structure type of arguments
    {
      id: crypto.randomUUID(),
      name: "Destruction d'une partie des locaux",
      description:
        "Une partie des locaux a été détruite par un incendie. Les arguments portant sur les infrastructures sont plus efficaces.",
      effect: "destruction_premises",
    },
    {
      id: crypto.randomUUID(),
      name: "Réfection des locaux",
      description:
        "Les locaux ont été rénovés. Les arguments portant sur les infrastructures sont moins efficaces.",
      effect: "premises_refurbishment",
    },

    // Acts on employment_pool type of arguments
    {
      id: crypto.randomUUID(),
      name: "Ouverture d'entreprises dans la région",
      description:
        "De nouvelles entreprises se sont installées dans la région, créant de nouveaux emplois. Les arguments portant sur le bassin d'emploi sont plus efficaces.",
      effect: "opening_companies",
    },
    {
      id: crypto.randomUUID(),
      name: "Fermeture d'entreprises dans la région",
      description:
        "De nombreuses entreprises ont fermé, causant une augmentation du chômage. Les arguments portant sur le bassin d'emploi sont moins efficaces.",
      effect: "closing_companies",
    },
  ],
};

const higherAuthorities = {
  // Fun
  "Alastor Maugrey": "Poudlard",
  "Sibylle Trelawney": "Poudlard",
  "Samuel Chen": "Céladopole",
  "Bob Lenon": "Institut des Dovahkiin",
  "Institut des Dovahkiin": "Université du Listenbourg",
  Poudlard: "Université du Listenbourg",
  Céladopole: "Université du Listenbourg",
  "Université du Listenbourg": "Académie du monde magique",
  "Académie du monde magique": "Ender Dragon",
  // Strasbourg
  "Frederic Trautmann": "Faculté de théologie catholique",
  "Carlo Gasbarri": "UFR de mathématique et d'informatique",
  Z: "IUT Robert Schuman",
  "IUT Robert Schuman": "Unistra",
  "UFR de mathématique et d'informatique": "Unistra",
  "Faculté de théologie catholique": "Unistra",
  Unistra: "Région académique Grand Est",
  "Région académique Grand Est": "HCERES",
  // Artois
  "Serge Chaumier": "UFR de Lettres et Arts",
  "Amandine MERCIER": "UFR de Lettres et Arts",
  "Delphine Hanquiez": "UFR d'Histoire Géographie Patrimoines",
  "Véronique Vandenberghe": "UFR staps",
  "Ludovic Chaveriat": "IUT de Béthune",
  "UFR de Lettres et Arts": "Université d'Artois",
  "UFR d'Histoire Géographie Patrimoines": "Université d'Artois",
  "UFR staps": "Université d'Artois",
  "IUT de Béthune": "Université d'Artois",
  "Université d'Artois": "Région académique Hauts-de-France",
  "Région académique Hauts-de-France": "HCERES",
  // Toulouse
  "Isabelle Labrouillère": "Ecole Nationale Supérieure d'Audiovisuel",
  "Christophe SERRA-MALLOL":
    "Institut Supérieur du Tourisme de l'hôtellerie et de l'Alimentation",
  "Institut Supérieur du Tourisme de l'hôtellerie et de l'Alimentation":
    "Université Toulouse Jean Jaurès",
  "Ecole Nationale Supérieure d'Audiovisuel": "Université Toulouse Jean Jaurès",
  "Université Toulouse Jean Jaurès": "Région Académique Occitanie",
  "Région Académique Occitanie": "HCERES",
  // Rennes
  "Luca Paltrinieri": "UFR de Philosophie",
  "Yves LE DREAN": "UFR Sciences de la vie & de l'environnement",
  "Xavier VOLMERANGE": "Faculté de droit et de science politique",
  "Odile SERGENT": "Faculté des Sciences pharmaceutiques et biologiques",
  "UFR de Philosophie": "Université de Rennes",
  "UFR Sciences de la vie & de l'environnement": "Université de Rennes",
  "Faculté de droit et de science politique": "Université de Rennes",
  "Faculté des Sciences pharmaceutiques et biologiques": "Université de Rennes",
  "Université de Rennes": "Région Académique Bretagne",
  "Région Académique Bretagne": "HCERES",
  // Bordeaux
  "Stéphanie MARCHAND-MARION": "Institut des Sciences de la Vigne et du Vin",
  "Pierre-Louis Teissedre": "Institut des Sciences de la Vigne et du Vin",
  "Severine Barandon": "UFR des Sciences médicales",
  "Frédéric BAUDUER": "Institut du Thermalisme Campus Santé Dax",
  "David Cochard": "L'UF de Biologie",
  "Agnès Feurtet-Mazel": "L'UF de Biologie",
  "Institut du Thermalisme Campus Santé Dax": "Université de Bordeaux",
  "L'UF de Biologie": "Université de Bordeaux",
  "Institut des Sciences de la Vigne et du Vin": "Université de Bordeaux",
  "UFR des Sciences médicales": "Université de Bordeaux",
  "Département des Sciences Archéologiques": "Université de Bordeaux",
  "Université de Bordeaux": "Région académique Nouvelle-Aquitaine",
  "Région académique Nouvelle-Aquitaine": "HCERES",
  // Nationnal
  HCERES: "DGESIP",
  "Ender Dragon": "AVENGERS",
};

const responsibleAuthorities = {
  "BUT pour devenir Aurore": "Alastor Maugrey",
  "Master d'astrologie": "Sibylle Trelawney",
  "BTS Dresseur Pokemon": "Samuel Chen",
  "DEUST Maîtrise du Thu'um": "Bob Lenon",
  "BUT informatique": "Z",

  "Licence Mathématiques": "Carlo Gasbarri",
  "Licence Théologie catholique": "Frederic Trautmann",
  "Master Expographie - Muséographie Ecoresponsable": "Serge Chaumier",
  "Licence Arts du spectacle": "Amandine MERCIER",
  "LP Guide-conférencier : Monuments, musées et sites": "Delphine Hanquiez",

  "Licence STAPS - Education et Motricité": "Véronique Vandenberghe",
  "BUT Chimie": "Ludovic Chaveriat",
  "Master 1 REX": "Isabelle Labrouillère",
  "Licence 3 Sociologie et Anthropologie de l'Alimentation":
    "Christophe SERRA-MALLOL",
  "Licence Philosophie, parcours Généraliste": "Luca Paltrinieri",

  "Licence mention Droit, parcours Juriste Franco-Allemand":
    "Xavier VOLMERANGE",
  "Diplôme de formation générale en sciences pharmaceutiques": "Odile SERGENT",
  "Licence : Sciences de la vigne et du vin": "Stéphanie MARCHAND-MARION",
  "Diplôme d'Etat : de sage-femme": "Severine Barandon",
  "Master : Archéologie, sciences pour l'archéologie": "David Cochard",

  "Diplôme national d'oenologue": "Pierre-Louis Teissedre",
  "Master : Toxicologie et éco-toxicologie": "Agnès Feurtet-Mazel",
  "Diplôme d'Université Pratique des Soins en Hydrothérapie":
    "Frédéric BAUDUER",
  "Licence mention Sciences de la vie, parcours Biologie moléculaire, cellulaire et physiologie":
    "Yves LE DREAN",
};

// Set the higher_instance property of each authority
database.university_authorities.forEach((authority) => {
  const higherAuthoriryName = higherAuthorities[authority.name];
  if (higherAuthoriryName) {
    authority.higher_authority = database.university_authorities.find(
      (a) => a.name === higherAuthoriryName
    )?.id;
  }
});

// Set the responsible_authoritie property of each speciality
database.university_diplomas.forEach((diploma) => {
  const responsibleAuthorityName = responsibleAuthorities[diploma.name];
  if (responsibleAuthorityName) {
    diploma.responsible_authority = database.university_authorities.find(
      (a) => a.name === responsibleAuthorityName
    )?.id;
  }
});

export default database;
