const database = {
  cards: [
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
      cooldown: 3,
      description: "I am a card",
    },
    {
      id: 3,
      name: "THREE",
      damage: 10,
      cost: 15,
      cooldown: 3,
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
      damage: 0,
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
      cooldown: 3,
      description: "I am a card",
    },
    {
      id: 8,
      name: "EIGHT",
      damage: 25,
      cost: 1,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 9,
      name: "NINE",
      damage: 25,
      cost: 0,
      cooldown: 4,
      description: "I am a card",
    },
  ],
  university_authorities: [
    {
      id: 1,
      name: "Université de Strasbourg",
      type: "university", // type of university (establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_unistra.jpg", // link to image
      description: "C'est l'Université de Strasbourg",
    },
    {
      id: 2,
      name: "Université de Paris Cité",
      type: "university", // type of university (establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "C'est l'Université de Paris Cité",
    },
    {
      id: 3,
      name: "IUT Robert Schuman",
      type: "establishment", // type of university (establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_rs.jpg", // link to image
      description: "C'est l'IUT Robert Schuman",
    },
  ],
};

export default database;
