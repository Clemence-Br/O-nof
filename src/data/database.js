const database = {
  easy1: [
    {
      id: 0,
      damage: 10,
      cost: 10,
      cooldown: 3,
    },
    {
      id: 1,
      damage: 5,
      cost: 5,
      cooldown: 1,
    },
    {
      id: 2,
      damage: 10,
      cost: 5,
      cooldown: 2,
    },
  ],
  easy1P: [20, 20],
  easy2: [
    {
      id: 0,
      damage: 25,
      cost: 25,
      cooldown: 3,
    },
    {
      id: 1,
      damage: 25,
      cost: 20,
      cooldown: 2,
    },
    {
      id: 2,
      damage: 25,
      cost: 30,
      cooldown: 2,
    },
  ],
  easy2P: [100, 100],
  easy3: [
    {
      id: 0,
      damage: 15,
      cost: 15,
      cooldown: 2,
    },
    {
      id: 1,
      damage: 10,
      cost: 10,
      cooldown: 2,
    },
    {
      id: 2,
      damage: 5,
      cost: 5,
      cooldown: 2,
    },
  ],
  easy3P: [101, 100],
  easy4: [
    {
      id: 0,
      damage: 10,
      cost: 10,
      cooldown: 3,
    },
    {
      id: 1,
      damage: 10,
      cost: 15,
      cooldown: 1,
    },
    {
      id: 2,
      damage: 10,
      cost: 5,
      cooldown: 2,
    },
  ],
  easy4P: [80, 70],
  easy5: [
    {
      id: 0,
      damage: 10,
      cost: 15,
      cooldown: 3,
    },
    {
      id: 1,
      damage: 10,
      cost: 15,
      cooldown: 3,
    },
    {
      id: 2,
      damage: 10,
      cost: 5,
      cooldown: 3,
    },
    {
      id: 3,
      damage: 10,
      cost: 5,
      cooldown: 3,
    },
  ],
  easy5P: [100, 100],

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
