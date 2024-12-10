import {
  faScaleBalanced,
  faCode,
  faCalculator,
  faComment,
  faHelmetSafety,
  faAtom,
  faEarthAmerica,
  faCartShopping,
} from "@fortawesome/free-solid-svg-icons";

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
      name: "Département Informatique de l'IUT Robert Schuman",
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
      name: "Département Techniques de Commercialisation de l'IUT Robert Schuman",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Techniques de Commercialisation de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de la gestion des entreprises et des administrations. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 2,
        teacher: 1,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Département Information et Communication de l'IUT Robert Schuman",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Information et Communication de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de la communication. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Département Génie Civil de l'IUT Robert Schuman",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Génie Civil de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines du génie civil. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Département Chimie de l'IUT Robert Schuman",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Chimie de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de la chimie. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Département Informatique",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_ufr_math_info_paris_cite.jpg", // link to image
      description:
        "Le département Informatique de l'UFR Mathématiques et Informatique de Paris Cité est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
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
    {
      id: crypto.randomUUID(),
      name: "Département Langues",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_ufr_eila_paris_cite.jpg", // link to image
      description:
        "Le département Langues de l'UFR Études interculturelles de langues appliquées de Paris Cité est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines des langues. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 1,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Département Information et Communication",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_ufr_sciences_sociales_strasbourg.jpg", // link to image
      description:
        "Le département Information et Communication de l'UFR Sciences sociales de Strasbourg est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de la communication. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Département Droit",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_ufr_droit_economie_gestion_paris_cite.jpg", // link to image
      description:
        "Le département Droit de l'UFR Droit Économie Gestion de Paris Cité est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines du droit. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Département Commerce International",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_em_strasbourg.jpg", // link to image
      description:
        "Le département Commerce International de l'EM Strasbourg est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines du commerce international. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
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
    {
      id: crypto.randomUUID(),
      name: "UFR Études interculturelles de langues appliquées de Paris Cité",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_ufr_eila_paris_cite.jpg", // link to image
      description:
        "L'UFR Études interculturelles de langues appliquées de Paris Cité est une composante de l'Université de Paris Cité, située à Paris et en Île-de-France. Elle propose une variété de formations dans les domaines des langues et des cultures, offrant ainsi aux étudiants une formation de qualité et des perspectives de carrière variées. L'UFR est reconnue pour son excellence académique et sa recherche de pointe, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [7, 8, 9],
      cardsToGiveDefeat: [10, 11, 12],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR Sciences sociales de Strasbourg",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_ufr_sciences_sociales_paris_cite.jpg", // link to image
      description:
        "L'UFR Sciences sociales de Strasbourg est une composante de l'Université de Strasbourg, située à Strasbourg, en Alsace. Elle propose une variété de formations dans les domaines des sciences sociales, de la communication, et de la gestion, offrant ainsi aux étudiants une formation de qualité et des perspectives de carrière variées. L'UFR est reconnue pour son excellence académique et sa recherche de pointe, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [7, 8, 9],
      cardsToGiveDefeat: [10, 11, 12],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR Droit Économie Gestion de Paris Cité",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_ufr_droit_economie_gestion_paris_cite.jpg", // link to image
      description:
        "L'UFR Droit Économie Gestion de Paris Cité est une composante de l'Université de Paris Cité, située à Paris et en Île-de-France. Elle propose une variété de formations dans les domaines du droit, de l'économie et de la gestion, offrant ainsi aux étudiants une formation de qualité et des perspectives de carrière variées. L'UFR est reconnue pour son excellence académique et sa recherche de pointe, garantissant ainsi une formation en phase avec les besoins du marché.",
      persuasionNeeded: 100,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 1,
        student: 1,
        teacher: 2,
        structure: 1,
        employment_pool: 0.5,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [7, 8, 9],
      cardsToGiveDefeat: [10, 11, 12],
    },
    {
      id: crypto.randomUUID(),
      name: "EM Strasbourg",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_em_strasbourg.jpg", // link to image
      description:
        "EM Strasbourg est une école de management située à Strasbourg, en Alsace. Elle propose une variété de formations en commerce, management, et gestion, offrant ainsi aux étudiants une formation de qualité et des perspectives de carrière variées. L'école est reconnue pour son excellence académique et ses liens étroits avec le monde professionnel, garantissant ainsi une formation en phase avec les besoins du marché.",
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
      logo: faCode,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Mathématiques",
      description:
        "La Licence Mathématiques est un diplôme universitaire qui forme des mathématiciens capables de modéliser et de résoudre des problèmes mathématiques. Il permet d'acquérir des compétences théoriques et pratiques dans les domaines de l'algèbre, de l'analyse, de la géométrie, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faCalculator,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Langues Étrangères Appliquées",
      description:
        "La Licence Langues Étrangères Appliquées est un diplôme universitaire qui forme des spécialistes des langues étrangères et de leur application dans le monde professionnel. Il permet d'acquérir des compétences linguistiques, culturelles, et professionnelles dans les domaines de la traduction, de l'interprétariat, du commerce international, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faEarthAmerica,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Droit",
      description:
        "La Licence Droit est un diplôme universitaire qui forme des juristes capables d'analyser et de résoudre des problèmes juridiques. Il permet d'acquérir des compétences théoriques et pratiques dans les domaines du droit civil, du droit pénal, du droit des affaires, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faScaleBalanced,
    },
    {
      id: crypto.randomUUID(),
      name: "Master Informatique",
      description:
        "Le Master Informatique est un diplôme universitaire qui forme des informaticiens capables de concevoir et de développer des systèmes informatiques complexes. Il permet d'acquérir des compétences avancées dans les domaines de l'intelligence artificielle, du big data, de la cybersécurité, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faCode,
    },
    {
      id: crypto.randomUUID(),
      name: "Master Mathématiques",
      description:
        "Le Master Mathématiques est un diplôme universitaire qui forme des mathématiciens capables de mener des recherches avancées en mathématiques. Il permet d'acquérir des compétences théoriques et pratiques dans les domaines de l'analyse, de la géométrie, de la théorie des nombres, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faCalculator,
    },
    {
      id: crypto.randomUUID(),
      name: "Master Langues Étrangères Appliquées",
      description:
        "Le Master Langues Étrangères Appliquées est un diplôme universitaire qui forme des spécialistes des langues étrangères et de leur application dans le monde professionnel. Il permet d'acquérir des compétences avancées dans les domaines de la traduction, de l'interprétariat, du commerce international, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faEarthAmerica,
    },
    {
      id: crypto.randomUUID(),
      name: "Master Droit",
      description:
        "Le Master Droit est un diplôme universitaire qui forme des juristes capables d'analyser et de résoudre des problèmes juridiques complexes. Il permet d'acquérir des compétences avancées dans les domaines du droit international, du droit des affaires, du droit public, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faScaleBalanced,
    },
    {
      id: crypto.randomUUID(),
      name: "Doctorat Informatique",
      description:
        "Le Doctorat Informatique est un diplôme universitaire de troisième cycle qui forme des chercheurs en informatique. Il permet d'acquérir des compétences avancées dans les domaines de la recherche, de l'innovation, de la publication, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faCode,
    },
    {
      id: crypto.randomUUID(),
      name: "Doctorat Mathématiques",
      description:
        "Le Doctorat Mathématiques est un diplôme universitaire de troisième cycle qui forme des chercheurs en mathématiques. Il permet d'acquérir des compétences avancées dans les domaines de la recherche, de l'innovation, de la publication, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faCalculator,
    },
    {
      id: crypto.randomUUID(),
      name: "Doctorat Langues Étrangères Appliquées",
      description:
        "Le Doctorat Langues Étrangères Appliquées est un diplôme universitaire de troisième cycle qui forme des chercheurs en langues étrangères. Il permet d'acquérir des compétences avancées dans les domaines de la recherche, de l'innovation, de la publication, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faEarthAmerica,
    },
    {
      id: crypto.randomUUID(),
      name: "Doctorat Droit",
      description:
        "Le Doctorat Droit est un diplôme universitaire de troisième cycle qui forme des chercheurs en droit. Il permet d'acquérir des compétences avancées dans les domaines de la recherche, de l'innovation, de la publication, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faScaleBalanced,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT Techniques de Commercialisation",
      description:
        "Le BUT Techniques de Commercialisation est un diplôme universitaire de technologie qui forme des techniciens supérieurs en commerce et marketing. Il permet d'acquérir des compétences techniques et professionnelles dans les domaines de la vente, de la négociation, de la communication, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faCartShopping,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT Information et Communication",
      description:
        "Le BUT Information et Communication est un diplôme universitaire de technologie qui forme des techniciens supérieurs en communication. Il permet d'acquérir des compétences techniques et professionnelles dans les domaines de la communication, de la publicité, du journalisme, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faComment,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT Génie Civil",
      description:
        "Le BUT Génie Civil est un diplôme universitaire de technologie qui forme des techniciens supérieurs en génie civil. Il permet d'acquérir des compétences techniques et professionnelles dans les domaines de la construction, de l'urbanisme, de l'environnement, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faHelmetSafety,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT Chimie",
      description:
        "Le BUT Chimie est un diplôme universitaire de technologie qui forme des techniciens supérieurs en chimie. Il permet d'acquérir des compétences techniques et professionnelles dans les domaines de la chimie organique, de la chimie inorganique, de la chimie analytique, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faAtom,
    },
    {
      id: crypto.randomUUID(),
      name: "Master Communication",
      description:
        "Le Master Communication est un diplôme universitaire qui forme des spécialistes de la communication. Il permet d'acquérir des compétences avancées dans les domaines de la communication d'entreprise, de la communication politique, de la communication digitale, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faComment,
    },
    {
      id: crypto.randomUUID(),
      name: "Master Commerce International",
      description:
        "Le Master Commerce International est un diplôme universitaire qui forme des spécialistes du commerce international. Il permet d'acquérir des compétences avancées dans les domaines du marketing international, de la logistique, du commerce électronique, et bien d'autres.",
      responsible_authority: null, // link to the responsible authorities (null for avoid circular reference, set to the real value in after the declaration of the university_specialities)
      logo: faCartShopping,
    },
  ],
};

const higherAuthorities = {
  // teaching staff authorities
  "Département Informatique de l'IUT Robert Schuman": "IUT Robert Schuman",
  "Département Techniques de Commercialisation de l'IUT Robert Schuman":
    "IUT Robert Schuman",
  "Département Information et Communication de l'IUT Robert Schuman":
    "IUT Robert Schuman",
  "Département Génie Civil de l'IUT Robert Schuman": "IUT Robert Schuman",
  "Département Chimie de l'IUT Robert Schuman": "IUT Robert Schuman",
  "Département Informatique": "UFR Mathématiques et Informatique de Paris Cité",
  "Département Mathématiques":
    "UFR Mathématiques et Informatique de Paris Cité",
  "Département Langues":
    "UFR Études interculturelles de langues appliquées de Paris Cité",
  "Département Information et Communication":
    "UFR Sciences sociales de Strasbourg",
  "Département Droit": "UFR Droit Économie Gestion de Paris Cité",
  "Département Commerce International": "EM Strasbourg",

  // establishment authorities
  "IUT Robert Schuman": "Université de Strasbourg",
  "UFR Mathématiques et Informatique de Paris Cité": "Université de Paris Cité",
  "UFR Études interculturelles de langues appliquées de Paris Cité":
    "Université de Paris Cité",
  "UFR Sciences sociales de Strasbourg": "Université de Strasbourg",
  "UFR Droit Économie Gestion de Paris Cité": "Université de Paris Cité",
  "EM Strasbourg": "Université de Strasbourg",

  // university authorities
  "Université de Strasbourg": "Académie de Strasbourg",
  "Université de Paris Cité": "Académie de Paris",

  // rectorate authorities
  "Académie de Strasbourg": "HCERES",
  "Académie de Paris": "HCERES",

  // HCERES authority
  HCERES: "DGESIP",
};

const responsibleAuthorities = {
  "BUT Informatique": "Département Informatique de l'IUT Robert Schuman",
  "Licence Mathématiques": "Département Mathématiques",
  "Licence Langues Étrangères Appliquées": "Département Langues",
  "Licence Droit": "Département Droit",
  "Master Informatique": "Département Informatique",
  "Master Mathématiques": "Département Mathématiques",
  "Master Langues Étrangères Appliquées": "Département Langues",
  "Master Droit": "Département Droit",
  "Doctorat Informatique": "Département Informatique",
  "Doctorat Mathématiques": "Département Mathématiques",
  "Doctorat Langues Étrangères Appliquées": "Département Langues",
  "Doctorat Droit": "Département Droit",
  "BUT Techniques de Commercialisation":
    "Département Techniques de Commercialisation de l'IUT Robert Schuman",
  "BUT Information et Communication":
    "Département Information et Communication de l'IUT Robert Schuman",
  "BUT Génie Civil": "Département Génie Civil de l'IUT Robert Schuman",
  "BUT Chimie": "Département Chimie de l'IUT Robert Schuman",
  "Master Communication": "Département Information et Communication",
  "Master Commerce International": "Département Commerce International",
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
