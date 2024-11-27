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
  hceres: [
    {
      name: "HCERES",
      image: "",
      description: "",
    },
  ],
  /**
   * Just one entry because it is a national entity
   */
  dgesip: [
    {
      name: "DGESIP",
      image: "",
      description: "",
    },
  ],
};

const keyWord = {
  a: {},
  b: {},
  c: {},
  d: {},
  e: {},
  f: {},
  g: {},
  h: {},
  i: {
    informatique: "informatique",
  },
  j: {},
  k: {},
  l: {},
  m: {},
  n: { numerique: "informatique" },
  o: {},
  p: {},
  q: {},
  r: {},
  s: {},
  t: {},
  u: {},
  v: {},
  w: {},
  x: {},
  y: {},
  z: {},
};
const otherKeyWord = {
  a: {},
  b: {},
  c: {},
  d: {},
  e: {},
  f: {},
  g: {},
  h: {},
  i: {},
  j: {},
  k: {},
  l: {},
  m: {},
  n: {},
  o: {},
  p: {},
  q: {},
  r: {},
  s: {},
  t: {},
  u: {},
  v: {},
  w: {},
  x: {},
  y: {},
  z: {},
};

const blackList = ["le", "la", "de", "un", "une"];

const test = "informatique";

if (blackList.includes(test)) {
  console.log("blacklist");
} else {
  let data = database.teaching_staff[keyWord[test.charAt(0)][test]];
  if (data === undefined) console.log("Inexistant");
  else console.log(data);
}
// export default database;
