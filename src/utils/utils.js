export const getAuthoritieLabel = (value) => {
  switch (value) {
    case "establishment":
      return "Établissement";
    case "university":
      return "Université";
    case "rectorate":
      return "Réctorat";
    case "HCERES":
      return "HCERES";
    case "DGESIP":
      return "DGESIP";
    default:
      return "Label incorect";
  }
};

/* Return format
  [
    {
      instancesId: number
      cards: [idCard] (array of card ids -> determines which cards are usable against this instance)
    }
  ]
*/
export const getInstancesAndCards = (gameModeData) => {
  // Develop the algorithm to determine which instances to face and with which cards | For now, just return with example values

  // Get authorities id from the database
  const authorities = window.api.selectFromDatabase({
    table: "university_authorities",
    selectedColumns: ["id"],
    condition: null,
  });

  return [
    {
      authoritiesId: authorities[0].id,
      cards: [1, 2, 3],
    },
    {
      authoritiesId: authorities[1].id,
      cards: [4, 5, 6],
    },
    {
      authoritiesId: authorities[2].id,
      cards: [7, 8, 9],
    },
  ];
};
