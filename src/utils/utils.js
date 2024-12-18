/**
 * Returns the label corresponding to the given authority value.
 *
 * @param {"teaching_staff" | "establishment" | "university" | "rectorate" | "HCERES" | "DGESIP"} value - The value representing the authority.
 * @returns {"Equipe pédagogique" | "Établissement" | "Université" | "Réctorat" | "HCERES" | "DGESIP" | "Label incorect"} The label corresponding to the given authority value.
 */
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

/**
 * Returns the ordinal text corresponding to the given number.
 *
 * @param {number} number - The number to convert to ordinal text.
 * @returns {"premier" | "deuxième" | "troisième" | "quatrième" | "cinquième" | "nombre inconnu"} The ordinal text corresponding to the given number.
 */
export const getOrdinalText = (number) => {
  switch (number) {
    case 1:
      return "premier";
    case 2:
      return "deuxième";
    case 3:
      return "troisième";
    case 4:
      return "quatrième";
    case 5:
      return "cinquième";
    case 6:
      return "sixième";
    default:
      return "nombre inconnu";
  }
};

/**
 * Returns the label corresponding to the given authority value.
 *
 * @param {"money" | "student" | "teacher" | "structure" | "employment_pool"} type - The type of the card.
 * @returns {"Argent" | "Attractivité" | "Effectif" | "Infrastructure" | "Bassin d'emploi" | "Type inconnu"} The label corresponding to the given card type.
 */
export const getCardType = (type) => {
  switch (type) {
    case "money":
      return "Argent";
    case "student":
      return "Attractivité";
    case "teacher":
      return "Effectif";
    case "structure":
      return "Infrastructure";
    case "employment_pool":
      return "Bassin d'emploi";
    default:
      return "Type inconnu";
  }
};

/**
 * Returns the corresponding border color class based on the provided type.
 *
 * @param {"money" | "student" | "teacher" | "structure" | "employment_pool"} type - The type of the card.
 * @returns {"border-yellow-400" | "border-red-600" | "border-cyan-400" | "border-amber-500" | "border-green-400" | "border-grey-500"} The border color class corresponding to the provided type.
 */
export const getBorderColorType = (type) => {
  switch (type) {
    case "money":
      return "border-yellow-400";
    case "student":
      return "border-red-600";
    case "teacher":
      return "border-cyan-400";
    case "structure":
      return "border-amber-500";
    case "employment_pool":
      return "border-green-400";
    default:
      return "border-grey-500";
  }
};

/**
 * Returns the corresponding text color class based on the provided type.
 *
 * @param {"money" | "student" | "teacher" | "structure" | "employment_pool"} type - The type of the card.
 * @returns {"text-yellow-400" | "text-red-600" | "text-cyan-400" | "text-amber-500" | "text-green-400" | "text-grey-500"} The text color class corresponding to the provided type.
 */
export const getTextColorType = (type) => {
  switch (type) {
    case "money":
      return "text-yellow-400";
    case "student":
      return "text-red-600";
    case "teacher":
      return "text-cyan-400";
    case "structure":
      return "text-amber-500";
    case "employment_pool":
      return "text-green-500";
    default:
      return "text-grey-500";
  }
};

/**
 * Retrieves the responsible authority and the five higher authorities for a given diploma.
 *
 * @param {Object} gameModeData - The data related to the game mode.
 * @param {number} gameModeData.diploma - The ID of the diploma.
 * @returns {{authorityId: number, nbCardsGiven: number, defeaded: string, cardsToGiveVictory: number[], cardsToGiveDefeat: number[]}[]} An array of uiversity authorities to fight against.
 */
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
