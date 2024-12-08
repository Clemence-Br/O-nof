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

export const getAuthorities = (gameModeData) => {
  const authorities = [];

  // Get the responsible authority id of the diploma
  const responsible_authorityId = window.api.selectFromDatabase({
    table: "university_diplomas",
    selectedColumns: ["responsible_authority"],
    condition: [{ column: "id", value: gameModeData.diploma }],
  })[0].responsible_authority;

  // Get the responsible authority and the 5 higher authorities
  let authority = window.api.selectFromDatabase({
    table: "university_authorities",
    selectedColumns: [
      "id",
      "higher_authority",
      "cardsToGiveVictory",
      "cardsToGiveDefeat",
    ],
    condition: [{ column: "id", value: responsible_authorityId }],
  })[0];

  authority.nbCardsGiven = 0;
  authority.defeaded = "notDefeaded";
  authority.authorityId = authority.id;
  delete authority.id;

  authorities.push(authority);

  for (let i = 0; i < 5; i++) {
    authority = window.api.selectFromDatabase({
      table: "university_authorities",
      selectedColumns: [
        "id",
        "higher_authority",
        "cardsToGiveVictory",
        "cardsToGiveDefeat",
      ],
      condition: [{ column: "id", value: authority.higher_authority }],
    })[0];
    authority.nbCardsGiven = 0;
    authority.defeaded = "notDefeaded";
    authority.authorityId = authority.id;
    delete authority.id;
    authorities.push(authority);
  }

  // Remove the higher_authority key from all the authorities
  authorities.forEach((authority) => {
    delete authority.higher_authority;
  });

  //console.log(authorities);

  return authorities;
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
