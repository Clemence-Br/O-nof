const database = {
  cards: [
    // Card with specific value for testing only | Will be removed in the final version
    {
      id: 0,
      name: "ONE",
      damage: 10,
      cost: 15,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 1,
      name: "TWO",
      damage: 10,
      cost: 15,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 2,
      name: "THREE",
      damage: 40,
      cost: 15,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 3,
      name: "FOUR",
      damage: 20,
      cost: 60,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 4,
      name: "FIVE",
      damage: 25,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 5,
      name: "SIX",
      damage: 25,
      cost: 0,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 6,
      name: "SEVEN",
      damage: 25,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 7,
      name: "EIGHT",
      damage: 25,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 8,
      name: "NINE",
      damage: 25,
      cost: 30,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 9,
      name: "TEN",
      damage: 25,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 10,
      name: "ELEVEN",
      damage: 30,
      cost: 20,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 11,
      name: "TWELVE",
      damage: 35,
      cost: 25,
      cooldown: 3,
      description: "I am a card",
    },
    {
      id: 12,
      name: "THIRTEEN",
      damage: 40,
      cost: 30,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 13,
      name: "FOURTEEN",
      damage: 45,
      cost: 35,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 14,
      name: "FIFTEEN",
      damage: 50,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 15,
      name: "SIXTEEN",
      damage: 55,
      cost: 45,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 16,
      name: "SEVENTEEN",
      damage: 60,
      cost: 70,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 17,
      name: "EIGHTEEN",
      damage: 65,
      cost: 55,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 18,
      name: "NINETEEN",
      damage: 70,
      cost: 60,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 19,
      name: "TWENTY",
      damage: 25,
      cost: 0,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 20,
      name: "TWENTY-ONE",
      damage: 50,
      cost: 30,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 21,
      name: "TWENTY-TWO",
      damage: 40,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 22,
      name: "TWENTY-THREE",
      damage: 10,
      cost: 50,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 23,
      name: "TWENTY-FOUR",
      damage: 15,
      cost: 20,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 24,
      name: "TWENTY-FIVE",
      damage: 100,
      cost: 100,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 25,
      name: "TWENTY-SIX",
      damage: 35,
      cost: 25,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 26,
      name: "TWENTY-SEVEN",
      damage: 50,
      cost: 80,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 27,
      name: "TWENTY-EIGHT",
      damage: 0,
      cost: 5,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 28,
      name: "TWENTY-NINE",
      damage: 100,
      cost: 0,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 29,
      name: "THIRTY",
      damage: 50,
      cost: 60,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 30,
      name: "THIRTY-ONE",
      damage: 50,
      cost: 10,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 31,
      name: "THIRTY-TWO",
      damage: 50,
      cost: 70,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 32,
      name: "THIRTY-THREE",
      damage: 50,
      cost: 50,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 33,
      name: "THIRTY-FOUR",
      damage: 20,
      cost: 0,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 34,
      name: "THIRTY-FIVE",
      damage: 30,
      cost: 30,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 35,
      name: "THIRTY-SIX",
      damage: 10,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
  ],
  university_authorities: [
    // Teaching staff authorities
    {
      id: crypto.randomUUID(),
      name: "maugrey fol oeil",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Sibylle Trelawney",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Samuel Chen",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Z",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Z",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Olivier Guichard",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Dumas Bertrand",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "ZJean-Marc MANGIANTE",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Martine LAVAUD",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Jean-Marc Mangiante ",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Anne Lejot",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Delphine Hanquiez",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Jérôme LAGEISTE ",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Amanda Robles",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Christophe SERRA-MALLOL",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "MOISDON-CHATAIGNER Sylvie",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Luca Paltrinieri",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Eric Bellissant",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Stéphanie MARCHAND-MARION ",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "Severine Barandon",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },
    {
      id: crypto.randomUUID(),
      name: "David Cochard",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Le département Informatique de l'IUT Robert Schuman est un des départements phares de l'établissement. Il est composé d'une équipe pédagogique dynamique et expérimentée, offrant aux étudiants une formation de qualité dans le domaines de l'informatique. Les enseignants du département sont également impliqués dans la recherche et l'innovation, garantissant ainsi une formation en phase avec les besoins du marché.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [0, 1, 2, 3, 4, 5],
    },

    // Establishment authorities
    {
      id: crypto.randomUUID(),
      name: "poudlard",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "celadopole",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "iutrs",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "ufr de mathinfo",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "Faculté de théologie catholique",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "ufr de lettres et arts",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "ufr staps",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "ufr histoire",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "ensav",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "Institut Supérieur du Tourisme de l’hôtellerie et de l’Alimentation",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "ufr de philosophie",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: " Faculté de droit et de science politique",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "Faculté de pharmacie",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "Institut des Sciences de la Vigne et du Vin",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR des Sciences médicales Collège Sciences de la santé",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    {
      id: crypto.randomUUID(),
      name: "Collège Sciences et technologies",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [6, 7, 8, 9, 10, 11],
    },
    // University authorities
    {
      id: crypto.randomUUID(),
      name: "Université de Strasbourg",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_unistra.jpg", // link to image
      description:
        "L'Université de Strasbourg est un établissement d'enseignement supérieur situé à Strasbourg, en Alsace. Elle propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },
    {
      id: crypto.randomUUID(),
      name: "Université d'Artois",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },
    {
      id: crypto.randomUUID(),
      name: "Université des moldus",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },
    {
      id: crypto.randomUUID(),
      name: "Université de Toulouse Jean Jaurès",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },
    {
      id: crypto.randomUUID(),
      name: "Université de Rennes",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },
    {
      id: crypto.randomUUID(),
      name: "Université de Bordeaux",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },

    // Rectorate authorities
    {
      id: crypto.randomUUID(),
      name: "Académie du Grand Est",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_unistra.jpg", // link to image
      description:
        "L'Université de Strasbourg est un établissement d'enseignement supérieur situé à Strasbourg, en Alsace. Elle propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie des Hauts-de-France",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie du monde magique",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie de Occitanie",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie de Bretagne",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie de Nouvelle-Aquitaine",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [12, 13, 14, 15, 16, 17],
    },

    // HCERES authority | Only one because its a notional entity
    {
      id: crypto.randomUUID(),
      name: "HCERES",
      type: "HCERES", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_hceres.jpg", // link to image
      description:
        "Le Haut Conseil de l'évaluation de la recherche et de l'enseignement supérieur (HCERES) est un organisme indépendant chargé d'évaluer la qualité de la recherche et de l'enseignement supérieur en France. Il évalue les établissements d'enseignement supérieur, les laboratoires de recherche, les écoles doctorales, les formations, et bien d'autres. L'HCERES est reconnu pour son expertise et sa rigueur, garantissant ainsi la qualité de l'enseignement et de la recherche en France.",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      cardsToGive: [24, 25, 26, 27, 28, 29],
    },

    // DGESIP authority | Only one because its a notional entity
    {
      id: crypto.randomUUID(),
      name: "DGESIP",
      type: "DGESIP", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_dgesip.jpg", // link to image
      description:
        "La Direction générale de l'enseignement supérieur et de l'insertion professionnelle (DGESIP) est un service du ministère de l'Éducation nationale, de l'Enseignement supérieur et de la Recherche en France. Elle est chargée de mettre en œuvre la politique de l'enseignement supérieur et de la recherche, de coordonner les actions des établissements d'enseignement supérieur, et d'assurer le suivi des étudiants et des diplômés. La DGESIP est reconnue pour son expertise et son engagement en faveur de la réussite des étudiants et de l'insertion professionnelle.",
      cardsToGive: [30, 31, 32, 33, 34, 35],
    },
  ],
  university_diplomas: [
    {
      id: crypto.randomUUID(),
      name: "BUT pour devenir Aurore",
      description:
        "Il faut d'abord avoir validé la BUSE et avoir reçu la mention excellente à l'ASPIC et un casier judiciaire vierge      ",
      color: "orange",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Master d'astrologie",
      description: "Dis moi quand tu es né je te dirai qui tu es",
      color: "orange",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "BTS dresseur Pokemon",
      description:
        "Aidez la communauté scientifique à ramasser des données sur les Pokemon",
      color: "orange",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT informatique parcours developpement dark web",
      description:
        "apprenez à developper des sites qui seront uitlisé sur le dark web",
      color: "pink",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence math quotidienne",
      description: "application des maths dans la vie quotidienne",
      color: "purple",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence de théologie Shintoïste",
      description:
        " partez à la découverte d'une nouvelle religion au fil de son histoire",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence de langues régionales",
      description: "les dérives didactiques des langues regionales",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence Monsieur Loyal",
      description: "devenir monsieur loyal",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence création de langues",
      description: "etudes approndie des langues créées",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence avoir une vie sédentaire et en bonne santé",
      description: "mettre en place des entrainements pour être sédentaire",
      color: "purple",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence guide touristique viédoludique",
      description: "guide dans les mondes videoludiques",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence étude des micros nations",
      description: "comment les micros nations font-elles pour naître",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence mise en oeuvre d'une scène vidéoludique",
      description:
        "mettre en oeuvre des scènes de jeux-vidéos pour offrir la meilleur immersion",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence alimentation des humanoïdes",
      description: " étudier comment des êtres humanoïdes pourraient se nourir",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence sur le nihilisme",
      description: "etudier les causes de la perte de motivation des individus",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence de critiques européennes",
      description: "découvrez comment les directives européennes nous ... ",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence pour lutter contre les lobbies",
      description: "apprennez à tenir une pharmacie loin de big pharma",
      color: "yellow",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence sciences du cidre",
      description: "le cidre c'est sous côté en vrai",
      color: "purple",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "licence techniques ancestrales",
      description: " venir découvrir les techniques utilisés il y a longtemps",
      color: "purple",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "master spécialisé théorie des grands astronautes",
      description:
        "etudiez la théorie que la Terre a deja connu une civilisation aussi avancé que la notre",
      color: "purple",
      responsible_authority: null,
    },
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

const responsibleAuthorities = {};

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
