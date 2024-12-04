export const getAuthoritieLabel = (value) => {
  switch (value) {
    case "teaching_staff":
      return "Equipe pédagogique";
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
export const getAuthorities = (gameModeData) => {
  // Collect the different instances to face (base on the diplomas | the first instance is the responsible_autoritity of the diploma, after follow the higher instances in the hierarchy)
  const authorities = [];
  let currentAuthority = window.api.selectFromDatabase({
    table: "university_diplomas",
    selectedColumns: ["responsible_authority"],
    condition: [{ column: "id", value: gameModeData.diploma }],
  })[0].responsible_authority;

  authorities.push(currentAuthority);

  for (let i = 0; i < 5; i++) {
    currentAuthority = window.api.selectFromDatabase({
      table: "university_authorities",
      selectedColumns: ["higher_authority"],
      condition: [{ column: "id", value: currentAuthority }],
    })[0].higher_authority;
    authorities.push(currentAuthority);
  }

  console.log(authorities);

  // For now, only the easy mode is implemented | The other modes will maybe cause the game crash (need to be implemented)
  return [
    {
      authoritiesId: authorities[0],
      cardsToGive: [1, 2, 3, 4, 5, 6],
      nbCardsGiven: 0,
      defeaded: false,
    },
    {
      authoritiesId: authorities[1],
      cardsToGive: [7, 8, 9, 10, 11, 12],
      nbCardsGiven: 0,
      defeaded: false,
    },
    {
      authoritiesId: authorities[2],
      cardsToGive: [13, 14, 15, 16, 17, 18],
      nbCardsGiven: 0,
      defeaded: false,
    },
  ];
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
