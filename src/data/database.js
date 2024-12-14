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
      damage: 25,
      cost: 0,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 20,
      name: "TWENTY-ONE",
      damage: 50,
      cost: 30,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 21,
      name: "TWENTY-TWO",
      damage: 40,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 22,
      name: "TWENTY-THREE",
      damage: 10,
      cost: 50,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 23,
      name: "TWENTY-FOUR",
      damage: 15,
      cost: 20,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 24,
      name: "TWENTY-FIVE",
      damage: 100,
      cost: 100,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 25,
      name: "TWENTY-SIX",
      damage: 35,
      cost: 25,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 26,
      name: "TWENTY-SEVEN",
      damage: 50,
      cost: 80,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 27,
      name: "TWENTY-EIGHT",
      damage: 0,
      cost: 5,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 28,
      name: "TWENTY-NINE",
      damage: 100,
      cost: 0,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 29,
      name: "THIRTY",
      damage: 50,
      cost: 60,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 30,
      name: "THIRTY-ONE",
      damage: 50,
      cost: 10,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 31,
      name: "THIRTY-TWO",
      damage: 50,
      cost: 70,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 32,
      name: "THIRTY-THREE",
      damage: 50,
      cost: 50,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 33,
      name: "THIRTY-FOUR",
      damage: 20,
      cost: 0,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 34,
      name: "THIRTY-FIVE",
      damage: 30,
      cost: 30,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 35,
      name: "THIRTY-SIX",
      damage: 10,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
  ],
  university_authorities: [
    // Teaching staff authorities
    {
      id: crypto.randomUUID(),
      name: "Alastor Maugrey",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "M. Maugrey est connu à travers le monde pour son excentricité, il tire de cette dernière la meilleure partie afin de vous fournir le meilleur enseignement possible",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Sibylle Trelawney",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "La divination est une discipline trop méconnu vous découvrirez avec elle comment lire l'avenir à travers les astres",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      persuasionNeeded: 50,
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Samuel Chen",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Ce professeur saura vous guider à travers le bon chemin pour devenir un dresseur respectueux de l'environnemnt",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Raak",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description:
        "Vous connaissez d'hors et déjà cet incroyable professeur qui brille autant par ces connaissances que par sa barbe",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Frederic Trautmann",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Carlo Gasbarri",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Z",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Amandine MERCIER",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Delphine Hanquiez",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Serge Chaumier",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Véronique Vandenberghe",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Ludovic Chaveriat",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Isabelle Labrouillère",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Christophe SERRA-MALLOL",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Odile SERGENT",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Xavier VOLMERANGE",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Luca Paltrinieri",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Stéphanie MARCHAND-MARION",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Severine Barandon",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "David Cochard",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Pierre-Louis Teissedre",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Agnès Feurtet-Mazel",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Frédéric BAUDUER",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Yves LE DREAN",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    // Establishment authorities
    {
      id: crypto.randomUUID(),
      name: "Poudlard",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Céladopole",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Université de la microfrancophonie",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "IUT Robert Schuman",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Faculté de théologie catholique",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR de mathématique et d'informatique",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR de Lettres et Arts",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR d'Histoire Géographie Patrimoines",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR staps",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "IUT de Béthune",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Ecole Nationale Supérieure d'Audiovisuel",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Institut Supérieur du Tourisme de l’hôtellerie et de l’Alimentation",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Faculté des Sciences pharmaceutiques et biologiques",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Faculté de droit et de science politique",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR de Philosophie",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Département des Sciences Archéologiques",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR des Sciences médicales",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Institut des Sciences de la Vigne et du Vin",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "UFR Sciences de la vie & de l'environnement",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Unité de formation de sciences chimiques",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Institut du Thermalisme Campus Santé Dax",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_iut_robert_schuman.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    // University authorities
    {
      id: crypto.randomUUID(),
      name: "Unistra",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_unistra.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Université d'Artois",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Université du Listenbourg",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Université Toulouse Jean Jaurès",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Université de Rennes",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Université de Bordeaux",
      type: "university", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    // Rectorate authorities
    {
      id: crypto.randomUUID(),
      name: "Académie du monde magique",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_unistra.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie de Strasbourg",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie des Hauts-de-France",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie d'Occitanie",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie de Bretagne",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    {
      id: crypto.randomUUID(),
      name: "Académie de Nouvelle Aquitaine",
      type: "rectorate", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_paris_cite.jpg", // link to image
      description: "",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
    // HCERES authority | Only one because its a notional entity
    {
      id: crypto.randomUUID(),
      name: "HCERES",
      type: "HCERES", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_hceres.jpg", // link to image
      description:
        "Haut Conseil de l'évaluation de la recherche et de l'enseignement supérieur",
      higher_authority: null, // link to the higher authority (null for avoid circular reference, set to the real value in after the declaration of the university_authorities)
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },

    // DGESIP authority | Only one because its a notional entity
    {
      id: crypto.randomUUID(),
      name: "DGESIP",
      type: "DGESIP", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      image: "logo_dgesip.jpg", // link to image
      description:
        "Direction générale de l'enseignement supérieur et de l'insertion professionnelle",
      damage_coefficient_table: {
        money: 2,
        student: 1,
        teacher: 0.5,
        structure: 1,
        employment_pool: 1,
      }, // damage coefficient for each type of argument (money, student, teacher, structure, employment_pool)
      cardsToGiveVictory: [1, 2, 3],
      cardsToGiveDefeat: [4, 5, 6],
    },
  ],
  // Speciality
  university_diplomas: [
    {
      id: crypto.randomUUID(),
      name: "BUT pour devenir Aurore",
      description:
        "Il faut d'abord avoir validé la BUSE et avoir reçu la mention excellente à l'ASPIC et un casier judiciaire vierge      ",
      color: "orange",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Master d'astrologie",
      description: "Dis moi quand tu es né je te dirai qui tu es",
      color: "orange",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "BTS dresseur Pokemon",
      description:
        "Aidez la communauté scientifique à ramasser des données sur les Pokemon",
      color: "orange",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence étude des micros nations",
      description: "comment les micros nations font-elles pour naître",
      color: "orange",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT informatique",
      description:
        "apprenez à developper des sites qui seront uitlisé sur le dark web",
      color: "pink",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Mathématiques",
      description: "application des maths dans la vie quotidienne",
      color: "purple",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Théologie catholique",
      description:
        " partez à la découverte d'une nouvelle religion au fil de son histoire",
      color: "red",
      responsible_authority: null,
    },

    {
      id: crypto.randomUUID(),
      name: "Master Expographie - Muséographie Ecoresponsable",
      description: "les dérives didactiques des langues regionales",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Arts du spectacle",
      description: "devenir monsieur loyal",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "LP Guide-conférencier : Monuments, musées et sites",
      description: "etudes approndie des langues créées",
      color: "blue",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence STAPS - Education et Motricité",
      description: "mettre en place des entrainements pour être sédentaire",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT Chimie",
      description: "guide dans les mondes videoludiques",
      color: "purple",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Master 1 REX",
      description:
        "mettre en oeuvre des scènes de jeux-vidéos pour offrir la meilleur immersion",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence 3 Sociologie et Anthropologie de l’Alimentation",
      description: " étudier comment des êtres humanoïdes pourraient se nourir",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Philosophie, parcours Généraliste",
      description: "guide dans les mondes videoludiques",
      color: "purple",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence mention Droit, parcours Juriste Franco-Allemand",
      description:
        "mettre en oeuvre des scènes de jeux-vidéos pour offrir la meilleur immersion",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme de formation générale en sciences pharmaceutiques",
      description: " étudier comment des êtres humanoïdes pourraient se nourir",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence : Sciences de la vigne et du vin",
      description: "guide dans les mondes videoludiques",
      color: "purple",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme d'Etat : de sage-femme",
      description:
        "mettre en oeuvre des scènes de jeux-vidéos pour offrir la meilleur immersion",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Master : Archéologie, sciences pour l'archéologie",
      description: " étudier comment des êtres humanoïdes pourraient se nourir",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme national d'oenologuee",
      description: " étudier comment des êtres humanoïdes pourraient se nourir",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Master : Toxicologie et éco-toxicologie",
      description: " étudier comment des êtres humanoïdes pourraient se nourir",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme d'Université Pratique des Soins en Hydrothérapie",
      description: " étudier comment des êtres humanoïdes pourraient se nourir",
      color: "green",
      responsible_authority: null,
    },
    {
      id: crypto.randomUUID(),
      name: "DoctoraLicence mention Sciences de la vie, parcours Biologie moléculaire, cellulaire et physiologiet",
      description: " étudier comment des êtres humanoïdes pourraient se nourir",
      color: "green",
      responsible_authority: null,
    },
  ],
};
const higherAuthorities = {
  // Fun
  "Alastor Maugrey": "Poudlard",
  "Sibylle Trelawney": "Poudlard",
  "Samuel Chen": "Céladopole",
  Raak: "Université de la microfrancophonie",
  "Université de la microfrancophonie": "Université du Listenbourg",
  Poudlard: "Université du Listenbourg",
  Céladopole: "Université du Listenbourg",
  "Université du Listenbourg": "Académie du monde magique",
  "Académie du monde magique": "HCERES",
  // Strasbourg
  "Frederic Trautmann": "Faculté de théologie catholique",
  "Carlo Gasbarri": "UFR de mathématique et d'informatique",
  Z: "IUT Robert Schuman",
  "IUT Robert Schuman": "Unistra",
  "UFR de mathématique et d'informatique": "Unistra",
  "Faculté de théologie catholique": "Unistra",
  Unistra: "Académie du Grand Est",
  "Académie de Strasbourg": "HCERES",
  // Artois
  "Serge Chaumier": "UFR de Lettres et Arts",
  "Amandine MERCIER": "UFR de Lettres et Arts",
  "Delphine Hanquiez": "UFR d'Histoire Géographie Patrimoines",
  "Véronique Vandenberghe": "UFR staps",
  "Ludovic Chaveriat": "IUT de Béthune",
  "UFR de Lettres et Arts": "Université d'Artois",
  "UFR d'Histoire Géographie Patrimoines": "Université d'Artois",
  "UFR staps": "Université d'Artois",
  "IUT de Béthune": "Université d'Artois",
  "Université d'Artois": "Académie des Hauts-de-France",
  "Académie des Hauts-de-France": "HCERES",
  // Toulouse
  "Isabelle Labrouillère": "Ecole Nationale Supérieure d'Audiovisuel",
  "Christophe SERRA-MALLOL":
    "Institut Supérieur du Tourisme de l’hôtellerie et de l’Alimentation",
  "Institut Supérieur du Tourisme de l’hôtellerie et de l’Alimentation":
    "Université Toulouse Jean Jaurès",
  "Ecole Nationale Supérieure d'Audiovisuel": "Université Toulouse Jean Jaurès",
  "Université Toulouse Jean Jaurès": "Académie d'Occitanie",
  "Académie d'Occitanie": "HCERES",
  // Rennes
  "Luca Paltrinieri": "UFR de Philosophie",
  "Yves LE DREAN": "UFR Sciences de la vie & de l'environnement",
  "Xavier VOLMERANGE": "Faculté de droit et de science politique",
  "Odile SERGENT": "Faculté des Sciences pharmaceutiques et biologiques",
  "UFR de Philosophie": "Université de Rennes",
  "UFR Sciences de la vie & de l'environnement": "Université de Rennes",
  "Faculté de droit et de science politique": "Université de Rennes",
  "Faculté des Sciences pharmaceutiques et biologiques": "Université de Rennes",
  "Université de Rennes": "Académie de Bretagne",
  "Académie de Bretagne": "HCERES",
  // Bordeaux
  "Stéphanie MARCHAND-MARION": "Institut des Sciences de la Vigne et du Vin",
  "Pierre-Louis Teissedre": "Institut des Sciences de la Vigne et du Vin",
  "Severine Barandon": "UFR des Sciences médicales",
  "Frédéric BAUDUER": "Institut du Thermalisme Campus Santé Dax",
  "David Cochard": "Département des Sciences Archéologiques",
  "Agnès Feurtet-Mazel": "Unité de formation de sciences chimiques",
  "Institut du Thermalisme Campus Santé Dax": "Université de Bordeaux",
  "Unité de formation de sciences chimiques": "Université de Bordeaux",
  "Institut des Sciences de la Vigne et du Vin": "Université de Bordeaux",
  "UFR des Sciences médicales": "Université de Bordeaux",
  "Département des Sciences Archéologiques": "Université de Bordeaux",
  "Université de Bordeaux": "Académie de Nouvelle Aquitaine",
  "Académie de Nouvelle Aquitaine": "HCERES",
  // Nationnal
  HCERES: "DGESIP",
};

const responsibleAuthorities = {
  "BUT pour devenir Aurore": "Alastor Maugrey",
  "Master d'astrologie": "Sibylle Trelawney",
  "BTS dresseur Pokemon": "Samuel Chen",
  "Licence étude des micros nations": "Raak",
  "BUT informatique": "Z",

  "Licence Mathématiques": "Carlo Gasbarri",
  "Licence Théologie catholique": "Frederic Trautmann",
  "Master Expographie - Muséographie Ecoresponsable": "Serge Chaumier",
  "Licence Arts du spectacle": "Amandine MERCIER",
  "LP Guide-conférencier : Monuments, musées et sites": "Delphine Hanquiez",

  "Licence STAPS - Education et Motricité": "Véronique Vandenberghe",
  "BUT Chimie": "Ludovic Chaveriat",
  "Master 1 REX": "Isabelle Labrouillère",
  "Licence 3 Sociologie et Anthropologie de l’Alimentation":
    "Christophe SERRA-MALLOL",
  "Licence Philosophie, parcours Généraliste": "Luca Paltrinieri",

  "Licence mention Droit, parcours Juriste Franco-Allemand":
    "Xavier VOLMERANGE",
  "Diplôme de formation générale en sciences pharmaceutiques": "Odile SERGENT",
  "Licence : Sciences de la vigne et du vin": "Stéphanie MARCHAND-MARION",
  "Diplôme d'Etat : de sage-femme": "Severine Barandon",
  "Master : Archéologie, sciences pour l'archéologie": "David Cochard",

  "Diplôme national d'oenologue": "Pierre-Louis Teissedre",
  "Master : Toxicologie et éco-toxicologie": "Agnès Feurtet-Mazel",
  "Diplôme d'Université Pratique des Soins en Hydrothérapie":
    "Frédéric BAUDUER",
  "DoctoraLicence mention Sciences de la vie, parcours Biologie moléculaire, cellulaire et physiologiet":
    "Yves LE DREAN",
};

// Set the higher_instance property of each authority
database.university_authorities.forEach((authority) => {
  const higherAuthoriryName = higherAuthorities[authority.name];
  if (higherAuthoriryName) {
    authority.higher_authority = database.university_authorities.find(
      (a) => a.name === higherAuthoriryName
    )?.id;
  }
});

// Set the responsible_authoritie property of each speciality
database.university_diplomas.forEach((diploma) => {
  const responsibleAuthorityName = responsibleAuthorities[diploma.name];
  if (responsibleAuthorityName) {
    diploma.responsible_authority = database.university_authorities.find(
      (a) => a.name === responsibleAuthorityName
    )?.id;
  }
});

export default database;
