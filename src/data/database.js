const database = {
  /**
   * name:
   * university_component:
   * image: juste the name of the file
   * description :
   */
  teaching_staff: {
    informatique: {
      name: "Département informatique",
      university_component: "iutrs",
      image: "",
      description: "",
    },
    quantique: {},
  },
  /**
   * name:
   * university:
   * image: juste the name of the file
   * description:
   */
  university_component: {
    iutrs: {
      name: "IUT Robert Schuman",
      university: "unistra",
      image: "",
      description: "C'est l'IUT Robert Schuman",
    },
  },
  /**
   * name:
   * education_authority:
   * image: juste the name of the file
   * description:
   */
  university: {
    unistra: {
      name: "Université de Strasbourg",
      education_authority: "strasbourg",
      image: "",
      description: "C'est l'Université de Strasbourg",
    },
  },
  /**
   * name:
   * image: juste the name of the file
   * description:
   */
  education_authority: {
    strasbourg: {
      name: "Académie de Strasbourg",
      image: "",
      description: "Académie de la meilleure région de France",
    },
  },
  /**
   * Just one entry because it is a national entity
   */
  hceres: {
    name: "HCERES",
    image: "",
    description: "",
  },
  /**
   * Just one entry because it is a national entity
   */
  dgesip: {
    name: "DGESIP",
    image: "",
    description: "",
  },
};

const test = "informatique";

let data = database.teaching_staff.informatique;
let data2 = database.university_component[data.university_component];
let data3 = database.university[data2.university];
let data4 = database.education_authority[data3.education_authority];
let tab = [data, data2, data3, data4, database.hceres, database.dgesip];
console.log(tab);
// export default database;
