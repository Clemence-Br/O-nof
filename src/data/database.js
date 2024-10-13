const database = {
  cards: [
    {
      id: 1,
      name: "Card 1",
      image: "",
      cost: 10,
      damage: 25,
      cooldown: 2,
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
