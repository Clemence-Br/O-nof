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
      damage: 75,
      cost: 65,
      cooldown: 1,
      description: "I am a card",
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
