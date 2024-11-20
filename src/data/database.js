const database = {
  cards: [
    // Card with specific value for testing only | Will be removed in the final version
    {
      id: 1,
      name: "ONE",
      damage: 10,
      cost: 10,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 2,
      name: "TWO",
      damage: 10,
      cost: 15,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 3,
      name: "THREE",
      damage: 40,
      cost: 15,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 4,
      name: "FOUR",
      damage: 20,
      cost: 60,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 5,
      name: "FIVE",
      damage: 25,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 6,
      name: "SIX",
      damage: 25,
      cost: 0,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 7,
      name: "SEVEN",
      damage: 25,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 8,
      name: "EIGHT",
      damage: 25,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 9,
      name: "NINE",
      damage: 25,
      cost: 30,
      cooldown: 4,
      description: "I am a card",
    },

    // Card for the game

    // Easy cards (for the first fight)
    {
      id: 10,
      name: "Coup de pouce",
      damage: 50,
      cost: 50,
      cooldown: 3,
      description: "Un petit coup de pouce pour vous remonter le moral.",
    },
    {
      id: 11,
      name: "Soutien moral",
      damage: 25,
      cost: 25,
      cooldown: 1,
      description: "Un peu de soutien moral pour vous encourager.",
    },
    {
      id: 12,
      name: "Conseil avisé",
      damage: 50,
      cost: 25,
      cooldown: 2,
      description: "Un conseil avisé pour vous aider à avancer.",
    },

    // Easy cards (for the second fight)
    {
      id: 13,
      name: "Coup de pouce",
      damage: 25,
      cost: 25,
      cooldown: 3,
      description: "Un petit coup de pouce pour vous remonter le moral.",
    },
    {
      id: 14,
      name: "Soutien moral",
      damage: 25,
      cost: 20,
      cooldown: 2,
      description: "Un peu de soutien moral pour vous encourager.",
    },
    {
      id: 15,
      name: "Conseil avisé",
      damage: 25,
      cost: 30,
      cooldown: 2,
      description: "Un conseil avisé pour vous aider à avancer.",
    },

    // Easy cards (for the third fight)
    {
      id: 16,
      name: "Coup de pouce",
      damage: 15,
      cost: 15,
      cooldown: 2,
      description: "Un petit coup de pouce pour vous remonter le moral.",
    },
    {
      id: 17,
      name: "Soutien moral",
      damage: 10,
      cost: 10,
      cooldown: 2,
      description: "Un peu de soutien moral pour vous encourager.",
    },
    {
      id: 18,
      name: "Conseil avisé",
      damage: 5,
      cost: 5,
      cooldown: 2,
      description: "Un conseil avisé pour vous aider à avancer.",
    },

    // Easy cards (for the fourth fight)
    {
      id: 19,
      name: "Coup de pouce",
      damage: 12,
      cost: 14,
      cooldown: 3,
      description: "Un petit coup de pouce pour vous remonter le moral.",
    },
    {
      id: 20,
      name: "Soutien moral",
      damage: 12,
      cost: 21,
      cooldown: 1,
      description: "Un peu de soutien moral pour vous encourager.",
    },
    {
      id: 21,
      name: "Conseil avisé",
      damage: 12,
      cost: 7,
      cooldown: 2,
      description: "Un conseil avisé pour vous aider à avancer.",
    },

    // Easy cards (for the fifth fight)
    {
      id: 22,
      name: "Coup de pouce",
      damage: 10,
      cost: 15,
      cooldown: 3,
      description: "Un petit coup de pouce pour vous remonter le moral.",
    },
    {
      id: 23,
      name: "Soutien moral",
      damage: 10,
      cost: 15,
      cooldown: 3,
      description: "Un peu de soutien moral pour vous encourager.",
    },
    {
      id: 24,
      name: "Conseil avisé",
      damage: 10,
      cost: 5,
      cooldown: 3,
      description: "Un conseil avisé pour vous aider à avancer.",
    },
  ],
  university_authorities: [
    {
      id: crypto.randomUUID(),
      name: "Université de Strasbourg",
      type: "university", // type of university (establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_unistra.jpg", // link to image
      description:
        "L'Université de Strasbourg est un établissement d'enseignement supérieur situé à Strasbourg, en Alsace. Elle propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
    },
    {
      id: crypto.randomUUID(),
      name: "Université de Paris Cité",
      type: "university", // type of university (establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description:
        "L'Université de Paris Cité est un regroupement d'établissements d'enseignement supérieur situés à Paris et en Île-de-France. Il propose une variété de formations dans des domaines tels que les sciences, la médecine, les sciences humaines et sociales, le droit, l'économie, et bien d'autres. L'université est reconnue pour la qualité de son enseignement et sa recherche de pointe, offrant ainsi à ses étudiants de nombreuses opportunités de formation et de carrière.",
    },
    {
      id: crypto.randomUUID(),
      name: "IUT Robert Schuman",
      type: "establishment", // type of university (establishment, university, rectorate, HCERES, DGESIP)
      // link to image
      description:
        "L'IUT Robert Schuman est un établissement d'enseignement supérieur situé à Illkirch-Graffenstaden, près de Strasbourg. Il propose une variété de formations techniques et professionnelles dans des domaines tels que l'informatique, les réseaux et télécommunications, la gestion des entreprises et des administrations, et bien d'autres. L'établissement est reconnu pour la qualité de son enseignement et ses liens étroits avec le monde professionnel, offrant ainsi à ses étudiants de nombreuses opportunités de stages et d'emplois.",
    },
  ],
};

export default database;
