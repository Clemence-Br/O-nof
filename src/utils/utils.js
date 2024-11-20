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

  switch (gameModeData.difficulty) {
    case "Facile":
      return [
        {
          authoritiesId: authorities[0].id,
          cards: [10, 11, 12],
        },
        {
          authoritiesId: authorities[1].id,
          cards: [13, 14, 15],
        },
        {
          authoritiesId: authorities[2].id,
          cards: [16, 17, 18],
        },
        {
          authoritiesId: authorities[0].id,
          cards: [19, 20, 21],
        },
        {
          authoritiesId: authorities[1].id,
          cards: [22, 23, 24],
        },
      ];
    case "Moyen":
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
        {
          authoritiesId: authorities[0].id,
          cards: [7, 8, 9],
        },
        {
          authoritiesId: authorities[1].id,
          cards: [7, 8, 9],
        },
      ];
    case "Difficile":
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
        {
          authoritiesId: authorities[0].id,
          cards: [7, 8, 9],
        },
        {
          authoritiesId: authorities[1].id,
          cards: [7, 8, 9],
        },
      ];
    case "Extreme":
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
        {
          authoritiesId: authorities[0].id,
          cards: [7, 8, 9],
        },
        {
          authoritiesId: authorities[1].id,
          cards: [7, 8, 9],
        },
      ];
    case "Impossible":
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
        {
          authoritiesId: authorities[0].id,
          cards: [7, 8, 9],
        },
        {
          authoritiesId: authorities[1].id,
          cards: [7, 8, 9],
        },
      ];
    default:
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
        {
          authoritiesId: authorities[0].id,
          cards: [7, 8, 9],
        },
        {
          authoritiesId: authorities[1].id,
          cards: [7, 8, 9],
        },
      ];
  }
};

export const getDifficultyFromCustomCriteria = (criteria) => {
  const isImpossible =
    criteria.moneyCriteria === 0 ||
    criteria.studentCriteria === 0 ||
    criteria.employmentAreaCriteria === 0 ||
    criteria.infrastructureCriteria === 0 ||
    criteria.teacherCriteria === 0;
  const isSur =
    (criteria.moneyCriteria === 100 ||
      criteria.studentCriteria === 100 ||
      criteria.employmentAreaCriteria === 100 ||
      criteria.infrastructureCriteria === 100 ||
      criteria.teacherCriteria === 100) &&
    !isImpossible;
  let valCriteria =
    criteria.moneyCriteria +
    criteria.studentCriteria +
    criteria.employmentAreaCriteria +
    criteria.infrastructureCriteria +
    criteria.teacherCriteria;
  valCriteria += 50;
  valCriteria = Math.floor(valCriteria / 100); // 0 to 5
  if (valCriteria === 0 || isImpossible) {
    return "Impossible";
  } else if (valCriteria === 1) {
    return "Extreme";
  } else if (valCriteria === 2) {
    return "Difficile";
  } else if (valCriteria === 3) {
    return "Moyen";
  } else if (valCriteria === 4) {
    return "Facile";
  } else if (valCriteria === 5 || isSur) {
    return "Sur";
  }
};
