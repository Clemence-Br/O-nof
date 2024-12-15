import {
  faWandSparkles,
  faHatWizard,
  faMobile,
  faMapLocationDot,
  faCode,
  faFlaskVial,
  faCalculator,
  faSkullCrossbones,
  faWineGlass,
  faLeaf,
  faDumbbell,
  faAtom,
  faCross,
  faSeedling,
  faCommentDots,
  faMagnifyingGlass,
  faWater,
  faStaffSnake,
  faBaby,
  faBuildingColumns,
  faMasksTheater,
  faCity,
  faFilm,
  faScaleBalanced,
} from "@fortawesome/free-solid-svg-icons";

const database = {
  cards: [
    {
      id: 0,
      name: "ONE",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 15,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 1,
      name: "TWO",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 15,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 2,
      name: "THREE",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 40,
      cost: 15,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 3,
      name: "FOUR",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 60,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 4,
      name: "FIVE",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 5,
      name: "SIX",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 0,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 6,
      name: "SEVEN",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 7,
      name: "EIGHT",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 8,
      name: "NINE",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 30,
      cooldown: 4,
      description: "I am a card",
    },
    {
      id: 9,
      name: "TEN",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 10,
      name: "ELEVEN",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 30,
      cost: 20,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 11,
      name: "TWELVE",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 35,
      cost: 25,
      cooldown: 3,
      description: "I am a card",
    },
    {
      id: 12,
      name: "THIRTEEN",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 40,
      cost: 30,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 13,
      name: "FOURTEEN",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 45,
      cost: 35,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 14,
      name: "FIFTEEN",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 15,
      name: "SIXTEEN",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 55,
      cost: 45,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 16,
      name: "SEVENTEEN",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 60,
      cost: 70,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 17,
      name: "EIGHTEEN",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 65,
      cost: 55,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 18,
      name: "NINETEEN",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 70,
      cost: 60,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 19,
      name: "TWENTY",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 25,
      cost: 0,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 20,
      name: "TWENTY-ONE",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 30,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 21,
      name: "TWENTY-TWO",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 40,
      cost: 40,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 22,
      name: "TWENTY-THREE",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 50,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 23,
      name: "TWENTY-FOUR",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 15,
      cost: 20,
      cooldown: 1,
      description: "I am a card",
    },
    {
      id: 24,
      name: "TWENTY-FIVE",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 100,
      cost: 100,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 25,
      name: "TWENTY-SIX",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 35,
      cost: 25,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 26,
      name: "TWENTY-SEVEN",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 80,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 27,
      name: "TWENTY-EIGHT",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 0,
      cost: 5,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 28,
      name: "TWENTY-NINE",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 100,
      cost: 0,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 29,
      name: "THIRTY",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 60,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 30,
      name: "THIRTY-ONE",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 10,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 31,
      name: "THIRTY-TWO",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 70,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 32,
      name: "THIRTY-THREE",
      type: "teacher", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 50,
      cost: 50,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 33,
      name: "THIRTY-FOUR",
      type: "structure", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 20,
      cost: 0,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 34,
      name: "THIRTY-FIVE",
      type: "employment_pool", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 30,
      cost: 30,
      cooldown: 2,
      description: "I am a card",
    },
    {
      id: 35,
      name: "THIRTY-SIX",
      type: "money", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 10,
      cost: 0,
      cooldown: 0,
      description: "I am a card",
    },
    {
      id: 36,
      name: "THIRTY-SEVEN",
      type: "student", // type of argument (money, student, teacher, structure, employment_pool)
      damage: 15,
      cost: 5,
      cooldown: 1,
      description: "I am a card",
    },
  ],
  university_authorities: [
    // Teaching staff authorities
    {
      id: crypto.randomUUID(),
      name: "Alastor Maugrey",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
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
      description:
        "Ce professeur saura vous guider à travers le bon chemin pour devenir un dresseur respectueux de l'environnemnt",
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
      name: "Raak",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Vous connaissez d'hors et déjà cet incroyable professeur qui brille autant par ces connaissances que par sa barbe",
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
      name: "Frederic Trautmann",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Carlo Gasbarri",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Z",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Amandine MERCIER",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Delphine Hanquiez",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Serge Chaumier",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Véronique Vandenberghe",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Ludovic Chaveriat",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Isabelle Labrouillère",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Christophe SERRA-MALLOL",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Odile SERGENT",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Xavier VOLMERANGE",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Luca Paltrinieri",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Stéphanie MARCHAND-MARION",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Severine Barandon",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "David Cochard",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Pierre-Louis Teissedre",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Agnès Feurtet-Mazel",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Frédéric BAUDUER",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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
      name: "Yves LE DREAN",
      type: "teaching_staff", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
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

    // Establishment authorities
    {
      id: crypto.randomUUID(),
      name: "Poudlard",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      name: "Institut Supérieur du Tourisme de l'hôtellerie et de l'Alimentation",
      type: "establishment", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 100,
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
      description: "",
      persuasionNeeded: 150,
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
      description: "",
      persuasionNeeded: 150,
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
      description: "",
      persuasionNeeded: 150,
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
      description: "",
      persuasionNeeded: 150,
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
      description: "",
      persuasionNeeded: 150,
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
      description: "",
      persuasionNeeded: 150,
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
      description: "",
      persuasionNeeded: 200,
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
      description: "",
      persuasionNeeded: 200,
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
      description: "",
      persuasionNeeded: 200,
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
      description: "",
      persuasionNeeded: 200,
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
      description: "",
      persuasionNeeded: 200,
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
      description: "",
      persuasionNeeded: 200,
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

    // HCERES authority | Only one because its a national entity
    {
      id: crypto.randomUUID(),
      name: "HCERES",
      type: "HCERES", // type of university (teaching_staff, establishment, university, rectorate, HCERES, DGESIP)
      description:
        "Haut Conseil de l'évaluation de la recherche et de l'enseignement supérieur",
      persuasionNeeded: 250,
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
      description:
        "Direction générale de l'enseignement supérieur et de l'insertion professionnelle",
      persuasionNeeded: 300,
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

  // University specialities
  university_diplomas: [
    {
      id: crypto.randomUUID(),
      name: "BUT pour devenir Aurore",
      description:
        "Si vous voulez devenir chasseur de mages noirs il vous faut au préalable être en possession de la mention excellente à l'ASPIC et posséder un casier judiciaire vierge.",
      color: "bg-amber-500",
      responsible_authority: null,
      logo: faWandSparkles,
    },
    {
      id: crypto.randomUUID(),
      name: "Master d'astrologie",
      description:
        "Vous avez une licence en divination et vous voulez approfondir vos connaissances ? alors, venez rejoindre le Master d'Astrologie et apprenez comment prévoir l'avenir grâce aux astres.",
      color: "bg-amber-500",
      responsible_authority: null,
      logo: faHatWizard,
    },
    {
      id: crypto.randomUUID(),
      name: "BTS Dresseur Pokemon",
      description:
        "Vous rêvez d'aventure et d'exploration ? Le BTS Dresseur Pokemon est fait pour vous. Venez aider la communauté scientifique à ramasser des données sur les Pokémon",
      color: "bg-amber-500",
      responsible_authority: null,
      logo: faMobile,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence étude des micros nations",
      description:
        "Vous êtes passionnées de géopolitique mais vous en avez marre de l'actualité ? Le monde des micros nations est fait pour vous, partez à la découverte des ces Etats reconnus par personnesVous êtes passionnées de géopolitique mais vous en avez marre de l'actualité ? Le monde des micro-nations est fait pour vous, partez à la découverte de ces États reconnus par personne",
      color: "bg-amber-500",
      responsible_authority: null,
      logo: faMapLocationDot,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT informatique",
      description:
        "Des enseignants qui font de la pédagogie un art et une discipline recherchée, venez tenter l'aventure du cyber",
      color: "bg-pink-300",
      responsible_authority: null,
      logo: faCode,
    },
    {
      id: crypto.randomUUID(),
      name: "BUT Chimie",
      description:
        "Bienvenue aux nouveaux ! Ici vous serez initiés à la chimie fine, aux méthodes physiques et électrochimiques d'analyses grâce au hall de génie chimique.",
      color: "bg-pink-300",
      responsible_authority: null,
      logo: faFlaskVial,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Mathématiques",
      description:
        "Acueqérez des bases solides en mathématiques pour faire valoir vos connaissances dans la suite de vos études",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faCalculator,
    },
    {
      id: crypto.randomUUID(),
      name: "Master : Toxicologie et éco-toxicologie",
      description:
        "La formation fournit à l'étudiant un socle de compétences qui lui permet d'aborder les problématiques environnementales actuelles telles que les impacts des activités humaines sur le fonctionnement des systèmes naturels, la compréhension du vivant et de son fonctionnement en relation avec des contraintes environnementales, la gestion des ressources naturelles, l'analyse et la prévention des risques environnementaux tels que la pollution de l'air et des écosystèmes terrestres et aquatiques, la gestion des sites et sols pollués dans une perspective de changement global. ",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faSkullCrossbones,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme national d'oenologuee",
      description:
        "Il vous faut 180 crédits européens en sciences biologiques, chimiques, biochimiques, agronomiques ou équivalents.",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faWineGlass,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence : Sciences de la vigne et du vin",
      description:
        "La licence a pour objectif principal d'accompagner l'orientation des étudiants de niveau Bac vers la filière vitivinicole en développant les compétences nécessaires soit à la poursuite d'étude dans le même secteur soit à l'insertion professionnelle au sein de la filière vigne-vin dans les domaines de l'analyse, le contrôle qualité et l'environnement viti-vinicole.",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faLeaf,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence STAPS - Education et Motricité",
      description:
        "Cette formation permet l'acquisition de connaissances et compétences permettant d'exercer des fonctions d'encadrement des Activités Physiques et Sportives dans le secteur de l'enseignement et des milieux éducatifs",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faDumbbell,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence mention Sciences de la vie, parcours Biologie moléculaire, cellulaire et physiologiet",
      description:
        " Le parcours Biologie moléculaire, cellulaire et physiologie a pour objectif d'apporter aux étudiants des connaissances solides et des compétences pratiques et analytiques, permettant une compréhension du vivant sous différents aspects",
      color: "bg-cyan-400",
      responsible_authority: null,
      logo: faAtom,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Théologie catholique",
      description:
        "Scientifique et universitaire, humaine et professionnalisante, alliant tradition et innovation. Notre formation a pour objectif une connaissance panoramique et méthodique de la Tradition chrétienne, de sa genèse et de sa formation dans l'histoire. Elle étudie à cet effet les textes fondateurs et doctrinaux  d'une part et leur réception dans le temps et dans l'espace  d'autre part.",
      color: "bg-teal-400",
      responsible_authority: null,
      logo: faCross,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence 3 Sociologie et Anthropologie de l'Alimentation",
      description:
        "Cette licence apporte un approfondissement disciplinaire, et la découverte d'un secteur économique et d'une activité humaine – l'alimentation- faisant intervenir des dimensions sociales.",
      color: "bg-teal-400",
      responsible_authority: null,
      logo: faSeedling,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Philosophie, parcours Généraliste",
      description:
        "Analyser son rapport à son milieu physique, culturel et social et être capable de poser des problèmes, de façon personnelle et argumentée sont les bases de la licence de philosophie. En parcours généraliste, vous explorez tous les domaines d'applications de la philosophie en choisissant deux enseignements complémentaires différents par semestre notamment en Sociologie, Lettres ou Sciences politiques.",
      color: "bg-teal-400",
      responsible_authority: null,
      logo: faCommentDots,
    },
    {
      id: crypto.randomUUID(),
      name: "Master : Archéologie, sciences pour l'archéologie",
      description:
        "L'objectif général de la mention est former de futurs experts dans le domaine de l'anthropologie biologique et de la Préhistoire.",
      color: "bg-teal-400",
      responsible_authority: null,
      logo: faMagnifyingGlass,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme d'Université Pratique des Soins en Hydrothérapie",
      description:
        "Le Diplôme d'Université Pratique des soins en hydrothérapie vise à former des agents capables d'assurer en autonomie des prestations d'hydrothérapie et de massages bien-être. Cette formation permet l'acquisition d'un socle de connaissances solides en anatomie, physiologie,pathologies, techniques d'hydrothérapie, indications et contre-indications, autres soins, hygiène, prise en charge du client et gestion des conflits, relations interpersonnelles",
      color: "bg-green-500",
      responsible_authority: null,
      logo: faWater,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme de formation générale en sciences pharmaceutiques",
      description:
        "Le DFGSP permet aux étudiants d'acquérir progressivement un socle commun de connaissances indispensables quelle que soit l'orientation ultérieure. Il conduit les étudiants vers la première année du Diplôme de Formation Approfondie en Science Pharmaceutiques afin de poursuivre des études conduisant au diplôme de Docteur d'État en Pharmacie.",
      color: "bg-green-500",
      responsible_authority: null,
      logo: faStaffSnake,
    },
    {
      id: crypto.randomUUID(),
      name: "Diplôme d'Etat : de sage-femme",
      description:
        "Praticien(ne) de la physiologie, elle a un rôle essentiel et privilégié auprès des femmes, des parents et de leur enfant, avant, pendant ou après la grossesse et l'accouchement.",
      color: "bg-green-500",
      responsible_authority: null,
      logo: faBaby,
    },
    {
      id: crypto.randomUUID(),
      name: "Master Expographie - Muséographie Ecoresponsable",
      description:
        "Il s'agit de savoir concevoir et administrer un projet d'exposition, d'écrire un programme muséographique en connaissant les impératifs de la conservation et les attendus des publics pour favoriser les médiations culturelles opérantes.",
      color: "bg-rose-600",
      responsible_authority: null,
      logo: faBuildingColumns,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence Arts du spectacle",
      description:
        "Les enseignements comprennent des cours théoriques portant sur l'esthétique et l'histoire des arts du spectacle, l'analyse des œuvres dramatiques, les politiques culturelles, ainsi que des ateliers d'écriture dramatique et de pratiques scéniques.",
      color: "bg-rose-600",
      responsible_authority: null,
      logo: faMasksTheater,
    },
    {
      id: crypto.randomUUID(),
      name: "LP Guide-conférencier : Monuments, musées et sites",
      description:
        "Cette formation vise à apporter les compétences nécessaires afin que les futurs guides bilingues puissent promouvoir le patrimoine auprès de touristes français et étrangers en assurant un discours interprétatif de qualité et travailler dans les milieux de la culture  mais aussi du tourisme et sur des territoires très diversifiés.",
      color: "bg-rose-600",
      responsible_authority: null,
      logo: faCity,
    },
    {
      id: crypto.randomUUID(),
      name: "Master 1 REX",
      description:
        " Ce parcours de recherche se propose ainsi d'envisager la recherche théorique en audiovisuel en articulant pensée verbale et pensée manuelle, articulation qui privilégie une démarche où l'analyse et l'étude esthétique, anthropologique, sociologique, philosophique, historique etc. n'est plus séparée de la fabrique et de la pensée du faire.",
      color: "bg-rose-600",
      responsible_authority: null,
      logo: faFilm,
    },
    {
      id: crypto.randomUUID(),
      name: "Licence mention Droit, parcours Juriste Franco-Allemand",
      description:
        "Sélectif dès la première année, le parcours juriste franco-allemand offre à ses étudiants la possibilité de poursuivre leurs études jusqu'au master. L'objectif de cette formation est de permettre aux étudiants de maîtriser deux systèmes juridiques et d'avoir ainsi une double approche dans les fonctions qu'ils occuperont.",
      color: "bg-rose-600",
      responsible_authority: null,
      logo: faScaleBalanced,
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
    "Institut Supérieur du Tourisme de l'hôtellerie et de l'Alimentation",
  "Institut Supérieur du Tourisme de l'hôtellerie et de l'Alimentation":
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
  "BTS Dresseur Pokemon": "Samuel Chen",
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
  "Licence 3 Sociologie et Anthropologie de l'Alimentation":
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
