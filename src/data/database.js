const database = {
  cards: [
    // Card with specific value for testing only | Will be removed in the final version
    {
      id: 0,
      name: "ONE",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 15,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 1,
      name: "TWO",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 15,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 2,
      name: "THREE",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 40,
      cost: 15,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 3,
      name: "FOUR",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 60,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 4,
      name: "FIVE",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 5,
      name: "SIX",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 0,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 6,
      name: "SEVEN",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 7,
      name: "EIGHT",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 8,
      name: "NINE",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 30,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 9,
      name: "TEN",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 10,
      name: "ELEVEN",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 30,
      cost: 20,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 11,
      name: "TWELVE",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 35,
      cost: 25,
      cooldown: 3,
      description: "I am a card",
    },
    {
      id: 12,
      name: "THIRTEEN",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 40,
      cost: 30,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 13,
      name: "FOURTEEN",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 45,
      cost: 35,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 14,
      name: "FIFTEEN",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 15,
      name: "SIXTEEN",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 55,
      cost: 45,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 16,
      name: "SEVENTEEN",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 60,
      cost: 70,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 17,
      name: "EIGHTEEN",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 65,
      cost: 55,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 18,
      name: "NINETEEN",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 70,
      cost: 60,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 19,
      name: "TWENTY",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 0,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 20,
      name: "TWENTY-ONE",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 30,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 21,
      name: "TWENTY-TWO",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 40,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 22,
      name: "TWENTY-THREE",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 50,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 23,
      name: "TWENTY-FOUR",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 15,
      cost: 20,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 24,
      name: "TWENTY-FIVE",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 100,
      cost: 100,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 25,
      name: "TWENTY-SIX",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 35,
      cost: 25,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 26,
      name: "TWENTY-SEVEN",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 80,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 27,
      name: "TWENTY-EIGHT",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 0,
      cost: 5,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 28,
      name: "TWENTY-NINE",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 100,
      cost: 0,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 29,
      name: "THIRTY",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 60,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 30,
      name: "THIRTY-ONE",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 10,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 31,
      name: "THIRTY-TWO",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 70,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 32,
      name: "THIRTY-THREE",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 50,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 33,
      name: "THIRTY-FOUR",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 0,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 34,
      name: "THIRTY-FIVE",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 30,
      cost: 30,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 35,
      name: "THIRTY-SIX",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 36,
      name: "THIRTY-SEVEN",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 15,
      cost: 5,
      cooldown: 1,
      description: "I am a card",
    },
  ],
  university_authorities: [
    // Teaching staff authorities
    {
      id: crypto.randomUUID(),
      name: "Département Informatique",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Département Mathématiques",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_ufr_math_info_paris_cite.jpg", // link to image
      description:
        "Le département Mathématiques de l'UFR Mathématiques et Informatique de Paris Cité est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines des mathématiques. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 0,
        teacher: 1,
        structure: 2,
        employment_pool: 2,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },

    // Establishment authorities
    {
      id: crypto.randomUUID(),
      name: "IUT Robert Schuman",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 0.5,
        employment_pool: 2,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [7, 8, 9],
      cardsToGiveDefeat: [10, 11, 12],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR Mathématiques et Informatique de Paris Cité",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_ufr_math_info_paris_cite.jpg", // link to image
      description:
        "L'UFR Mathématiques et Informatique de Paris Cité est une composante de l'Université de Paris Cité, située à Paris et en Île-de-France. Elle propose une variété de formations dans les domaines des mathématiques et de l'informatique, offrant ainsi aux étudiants une formation de qualité et des perspectives de carrière variées. L'UFR est reconnue pour son excellence académique et sa recherche de pointe, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 1,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [7, 8, 9],
      cardsToGiveDefeat: [10, 11, 12],
    },

    // University authorities
    {
      id: crypto.randomUUID(),
      name: "Université de Strasbourg",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_unistra.jpg", // link to image
      description:
        "L'Université de Strasbourg est un établissement d'enseignement supérieur situé à Strasbourg, en Alsace. Elle propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      persuasionNeeded: 150,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 2,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [13, 14, 15],
      cardsToGiveDefeat: [16, 17, 18],
    },
    {
      id: crypto.randomUUID(),
      name: "Université de Paris Cité",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      persuasionNeeded: 150,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 0,
        student: 2,
        teacher: 1,
        structure: 2,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [13, 14, 15],
      cardsToGiveDefeat: [16, 17, 18],
    },

    // Rectorate authorities
    {
      id: crypto.randomUUID(),
      name: "Académie de Strasbourg",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_rectorat_strasbourg.jpg", // link to image
      description:
        "Le rectorat de l'Académie de Strasbourg est un service du ministère de l'Éducation nationale, de l'Enseignement supérieur et de la Recherche en France. Il est chargé de mettre en œuvre la politique de l'enseignement supérieur et de la recherche dans l'académie de Strasbourg, de coordonner les actions des établissements d'enseignement supérieur, et d'assurer le suivi des étudiants et des diplômés. Le rectorat est reconnu pour son expertise et son engagement en faveur de la réussite des étudiants et de l'insertion professionnelle.",
      persuasionNeeded: 200,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 0.5,
        teacher: 1,
        structure: 2,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [19, 20, 21],
      cardsToGiveDefeat: [22, 23, 24],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie de Paris",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_rectorat_paris.jpg", // link to image
      description:
        "Le rectorat de l'Académie de Paris est un service du ministère de l'Éducation nationale, de l'Enseignement supérieur et de la Recherche en France. Il est chargé de mettre en œuvre la politique de l'enseignement supérieur et de la recherche dans l'académie de Paris, de coordonner les actions des établissements d'enseignement supérieur, et d'assurer le suivi des étudiants et des diplômés. Le rectorat est reconnu pour son expertise et son engagement en faveur de la réussite des étudiants et de l'insertion professionnelle.",
      persuasionNeeded: 200,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [19, 20, 21],
      cardsToGiveDefeat: [22, 23, 24],
    },

    // HCERES authority | Only one because its a notional entity
    {
      id: crypto.randomUUID(),
      name: "HCERES",
      type: "HCERES", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_hceres.jpg", // link to image
      description:
        "Le Haut Conseil de l'évaluation de la recherche et de l'enseignement supérieur (HCERES) est un organisme indépendant chargé d'évaluer la qualité de la recherche et de l'enseignement supérieur en France. Il évalue les établissements d'enseignement supérieur, les laboratoires de recherche, les écoles doctorales, les formations, et bien d'autres. L'HCERES est reconnu pour son expertise et sa rigueur, garantissant ainsi la qualité de l'enseignement et de la recherche en France.",
      persuasionNeeded: 250,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 1,
        structure: 1,
        employment_pool: 2,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [25, 26, 27],
      cardsToGiveDefeat: [28, 29, 30],
    },

    // DGESIP authority | Only one because its a notional entity
    {
      id: crypto.randomUUID(),
      name: "DGESIP",
      type: "DGESIP", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_dgesip.jpg", // link to image
      description:
        "La Direction générale de l'enseignement supérieur et de l'insertion professionnelle (DGESIP) est un service du ministère de l'Éducation nationale, de l'Enseignement supérieur et de la Recherche en France. Elle est chargée de mettre en œuvre la politique de l'enseignement supérieur et de la recherche, de coordonner les actions des établissements d'enseignement supérieur, et d'assurer le suivi des étudiants et des diplômés. La DGESIP est reconnue pour son expertise et son engagement en faveur de la réussite des étudiants et de l'insertion professionnelle.",
      persuasionNeeded: 300,
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 0.5,
        employment_pool: 2,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [31, 32, 33],
      cardsToGiveDefeat: [34, 35, 36],
    },
  ],
  university_diplomas: [
    {
      id: crypto.randomUUID(),
      name: "BUT Informatique",
      description:
        "Le BUT Informatique est un diplôme universitaire de technologie qui forme des techniciens supérieurs en informatique. Il permet d'acquérir des compétences techniques et professionnelles dans les domaines de la programmation, des réseaux, de la sécurité informatique, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Mathématiques",
      description:
        "La Licence Mathématiques est un diplôme universitaire qui forme des mathématiciens capables de modéliser et de résoudre des problèmes mathématiques. Il permet d'acquérir des compétences théoriques et pratiques dans les domaines de l'algèbre, de l'analyse, de la géométrie, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
    },
    // {
    //   id: crypto.randomUUID(),
    //   name: "Physique",
    //   description:
    //     "La physique est une discipline scientifique qui étudie les propriétés et les interactions de la matière et de l'énergie. Elle regroupe un ensemble de connaissances et de techniques permettant de comprendre et de modéliser les phénomènes naturels. La physique est présente dans de nombreux domaines tels que l'astronomie, la médecine, l'ingénierie, et bien d'autres.",
    // },
    // {
    //   id: crypto.randomUUID(),
    //   name: "Chimie",
    //   description:
    //     "La chimie est une discipline scientifique qui étudie la composition, les propriétés, et les transformations de la matière. Elle regroupe un ensemble de connaissances et de techniques permettant de comprendre et de manipuler les substances chimiques. La chimie est présente dans de nombreux domaines tels que la pharmacie, l'industrie, l'environnement, et bien d'autres.",
    // },
    // {
    //   id: crypto.randomUUID(),
    //   name: "Biologie",
    //   description:
    //     "La biologie est une discipline scientifique qui étudie les êtres vivants et leurs interactions avec leur environnement. Elle regroupe un ensemble de connaissances et de techniques permettant de comprendre et de modéliser les processus biologiques. La biologie est présente dans de nombreux domaines tels que la médecine, l'agriculture, l'écologie, et bien d'autres.",
    // },
    // {
    //   id: crypto.randomUUID(),
    //   name: "Économie",
    //   description:
    //     "L'économie est une discipline scientifique qui étudie la production, la distribution, et la consommation des biens et des services. Elle regroupe un ensemble de connaissances et de techniques permettant de comprendre et de modéliser les comportements économiques. L'économie est présente dans de nombreux domaines tels que la finance, la gestion, les politiques publiques, et bien d'autres.",
    // },
    // {
    //   id: crypto.randomUUID(),
    //   name: "Droit",
    //   description:
    //     "Le droit est une discipline scientifique qui étudie les règles et les principes régissant les relations entre les individus et les institutions. Elle regroupe un ensemble de connaissances et de techniques permettant de comprendre et d'appliquer les normes juridiques. Le droit est présent dans de nombreux domaines tels que la justice, les affaires, les droits de l'homme, et bien d'autres.",
    // },
  ],
};

const higherAuthorities = {
  "Département Informatique": "IUT Robert Schuman",
  "Département Mathématiques":
    "UFR Mathématiques et Informatique de Paris Cité",
  "IUT Robert Schuman": "Université de Strasbourg",
  "UFR Mathématiques et Informatique de Paris Cité": "Université de Paris Cité",
  "Université de Strasbourg": "Académie de Strasbourg",
  "Université de Paris Cité": "Académie de Paris",
  "Académie de Strasbourg": "HCERES",
  "Académie de Paris": "HCERES",
  HCERES: "DGESIP",
};

const responsibleAuthorities = {
  "BUT Informatique": "Département Informatique",
  "Licence Mathématiques": "Département Mathématiques",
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
