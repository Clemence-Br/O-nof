/**
 * Returns the label corresponding to the given authority value.
 *
 * @param {"teaching_staff" | "establishment" | "university" | "rectorate" | "HCERES" | "DGESIP"} value - The value representing the authority.
 * @returns {"Equipe pédagogique" | "Établissement" | "Université" | "Réctorat" | "Institution nationale 1" | "Institution nationale 2" | "Label incorrect"} The label corresponding to the given authority value.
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
      return "Institution nationale 1";
    case "DGESIP":
      return "Institution nationale 2";
    default:
      return "Label incorrect";
  }
};

/**
 * Returns a function that performs an action based on the given event title.
 *
 * @param {string} eventTitle - The title of the event.
 * @returns {Function|null} A function that takes an object with parameters and performs an action, or null if the event title is not recognized.
 *
 */
export const getEventFunction = (eventTitle) => {
  switch (eventTitle) {
    case "student_lobbying": // OK
      return (params) => {
        console.log("Lobbying étudiant (Augmente la persuasion)");
        const { authority, setPersuasion } = params;
        setPersuasion((prevPersuasion) =>
          prevPersuasion + 20 > authority.persuasionNeeded
            ? authority.persuasionNeeded
            : prevPersuasion + 20
        );
      };
    case "student_protest": // OK
      return (params) => {
        console.log("Manifestation étudiante (Diminue la persuasion)");
        const { setPersuasion } = params;
        setPersuasion((prevPersuasion) =>
          prevPersuasion - 20 < 0 ? 0 : prevPersuasion - 20
        );
      };
    case "colleagues_encouragement": // OK
      return (params) => {
        console.log("Encouragement de vos collègues (Augmente la motivation)");
        const { setMotivation } = params;
        setMotivation((prevMotivation) =>
          prevMotivation + 20 > 110 ? 110 : prevMotivation + 20
        );
      };
    case "administrative_error": //OK
      return (params) => {
        console.log("Erreur administrative (Diminue la motivation)");
        const { setMotivation } = params;
        setMotivation((prevMotivation) =>
          prevMotivation - 20 < 0 ? 0 : prevMotivation - 20
        );
      };
    case "increase_operating_costs": // OK
      return (params) => {
        console.log(
          "Hausse des coûts de fonctionnement (Double la puissance des arguments portant sur l'argent)"
        );
        const { setAuthority } = params;
        setAuthority((prevAuthority) => ({
          ...prevAuthority,
          damage_coefficient_table: {
            ...prevAuthority.damage_coefficient_table,
            money: prevAuthority.damage_coefficient_table.money * 2,
          },
        }));
      };
    case "increase_state_grants": // OK
      return (params) => {
        console.log(
          "Hausse des subventions de l'Etat (Divise par deux les arguments portant sur l'argent)"
        );
        const { setAuthority } = params;
        setAuthority((prevAuthority) => ({
          ...prevAuthority,
          damage_coefficient_table: {
            ...prevAuthority.damage_coefficient_table,
            money: prevAuthority.damage_coefficient_table.money / 2,
          },
        }));
      };
    case "intensive_training": // OK
      return (params) => {
        console.log(
          "Formation intensive des enseignants (Double la puissance des arguments portant sur les effectifs)"
        );
        const { setAuthority } = params;
        setAuthority((prevAuthority) => ({
          ...prevAuthority,
          damage_coefficient_table: {
            ...prevAuthority.damage_coefficient_table,
            teacher: prevAuthority.damage_coefficient_table.teacher * 2,
          },
        }));
      };
    case "teaching_staff_strike": // OK
      return (params) => {
        console.log(
          "Grève des équipes pédagogique (Neutralise les arguments portant sur les effectifs)"
        );
        const { setAuthority } = params;
        setAuthority((prevAuthority) => ({
          ...prevAuthority,
          damage_coefficient_table: {
            ...prevAuthority.damage_coefficient_table,
            teacher: prevAuthority.damage_coefficient_table.teacher / 2,
          },
        }));
      };
    case "destruction_premises": // OK
      return (params) => {
        console.log(
          "Destruction d'une partie des locaux (Multiplie par deux la puissance des arguments portant sur les infrastructures)"
        );
        const { setAuthority } = params;
        setAuthority((prevAuthority) => ({
          ...prevAuthority,
          damage_coefficient_table: {
            ...prevAuthority.damage_coefficient_table,
            structure: prevAuthority.damage_coefficient_table.structure * 2,
          },
        }));
      };
    case "premises_refurbishment": // OK
      return (params) => {
        console.log(
          "Réfection des locaux (Divise par deux la puissance des arguments portant sur les infrastructures)"
        );
        const { setAuthority } = params;
        setAuthority((prevAuthority) => ({
          ...prevAuthority,
          damage_coefficient_table: {
            ...prevAuthority.damage_coefficient_table,
            structure: prevAuthority.damage_coefficient_table.structure / 2,
          },
        }));
      };
    case "opening_companies": // OK
      return (params) => {
        console.log(
          "Ouverture d'entreprises dans la région (Divise par deux la puissance des arguments portant sur le bassin d'emploie)"
        );
        const { setAuthority } = params;
        setAuthority((prevAuthority) => ({
          ...prevAuthority,
          damage_coefficient_table: {
            ...prevAuthority.damage_coefficient_table,
            employment_pool:
              prevAuthority.damage_coefficient_table.employment_pool * 2,
          },
        }));
      };
    case "closing_companies": // OK
      return (params) => {
        console.log(
          "Fermeture d'entreprises dans la région (Double la puissance des arguments portant sur le bassin d'emploie)"
        );
        const { setAuthority } = params;
        setAuthority((prevAuthority) => ({
          ...prevAuthority,
          damage_coefficient_table: {
            ...prevAuthority.damage_coefficient_table,
            employment_pool:
              prevAuthority.damage_coefficient_table.employment_pool / 2,
          },
        }));
      };
    default:
      return null;
  }
};

/**
 * Returns the ordinal text corresponding to the given number.
 *
 * @param {number} number - The number to convert to ordinal text.
 * @returns {"premier" | "deuxième" | "troisième" | "quatrième" | "cinquième" | "sixième" | "nombre inconnu"} The ordinal text corresponding to the given number.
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
 * @param {"money" | "student" | "teacher" | "structure" | "employment_pool" | "talk"} type - The type of the card.
 * @returns {"Argent" | "Attractivité" | "Effectif" | "Infrastructure" | "Bassin d'emploi" | "Discussion" | "Type inconnu"} The label corresponding to the given card type.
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
    case "talk":
      return "Discussion";
    default:
      return "Type inconnu";
  }
};

/**
 * Returns the corresponding border color class based on the provided type.
 *
 * @param {"money" | "student" | "teacher" | "structure" | "employment_pool" | "talk"} type - The type of the card.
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
 * @param {"money" | "student" | "teacher" | "structure" | "employment_pool" | "talk"} type - The type of the card.
 * @returns {"text-yellow-400" | "text-red-600" | "text-cyan-400" | "text-amber-500" | "text-green-400" | "text-grey-900"} The text color class corresponding to the provided type.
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
      return "text-gray-900";
  }
};

/**
 * Retrieves the responsible authority and the five higher authorities for a given diploma.
 *
 * @param {Object} gameModeData - The data related to the game mode.
 * @param {number} gameModeData.diploma - The ID of the diploma.
 * @returns {Array<{authorityId: number, nbCardsGiven: number, defeaded: string, cardsToGiveVictory: number[], cardsToGiveDefeat: number[]}>} An array of university authorities to fight against.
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

  return authorities;
};
