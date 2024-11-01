import database from "./database";
// Utilisation: import { selectQuery } from "./data/dataBaseFunctions";
// selectQuery(store, "university_authorities", ["name", "description"], [{ column: "id", value: 1 }]);
// This call is similar to a SQL query : SELECT name, description FROM university_authorities WHERE id = 1;

/*
  store: the store object
  table: the table name
  selectedColumns: an array of columns to select (if null, all columns are selected)
  condition: an array of conditions (if null, no condition is applied)
  Each condition is an object with two properties: column and value
*/

export const selectQuery = (store, table, selectedColumns, condition) => {
  // Get the data from the store
  let data = store.get("database", database)[table];

  //console.log(condition);

  //Apply the condition
  if (condition) {
    data = data.filter((row) => {
      return condition.every((cond) =>
        getComparisonFunction(cond.comparisonFunction)(
          row[cond.column],
          cond.value
        )
      );
    });
  }

  // Select the columns
  if (selectedColumns) {
    data = data.map((row) => {
      const newRow = {};
      selectedColumns.forEach((column) => {
        newRow[column] = row[column];
      });
      return newRow;
    });
  }

  return data;
};

const getComparisonFunction = (name) => {
  switch (name) {
    default:
    case "equalTest":
      return equalTest;
    case "notEqualTest":
      return notEqualTest;
    case "greaterThanTest":
      return greaterThanTest;
    case "greaterThanOrEqualTest":
      return greaterThanOrEqualTest;
    case "lessThanTest":
      return lessThanTest;
    case "lessThanOrEqualTest":
      return lessThanOrEqualTest;
    case "likeTest":
      return likeTest;
    case "notLikeTest":
      return notLikeTest;
    case "inTest":
      return inTest;
    case "notInTest":
      return notInTest;
    case "searchName":
      return searchName;
  }
};

// Genric comparison function
const equalTest = (rowValue, conditionValue) => {
  return rowValue === conditionValue;
};

const notEqualTest = (rowValue, conditionValue) => {
  return rowValue !== conditionValue;
};

const greaterThanTest = (rowValue, conditionValue) => {
  return rowValue > conditionValue;
};

const greaterThanOrEqualTest = (rowValue, conditionValue) => {
  return rowValue >= conditionValue;
};

const lessThanTest = (rowValue, conditionValue) => {
  return rowValue < conditionValue;
};

const lessThanOrEqualTest = (rowValue, conditionValue) => {
  return rowValue <= conditionValue;
};

const likeTest = (rowValue, conditionValue) => {
  return rowValue.includes(conditionValue);
};

const notLikeTest = (rowValue, conditionValue) => {
  return !rowValue.includes(conditionValue);
};

const inTest = (rowValue, conditionValue) => {
  return conditionValue.includes(rowValue);
};

const notInTest = (rowValue, conditionValue) => {
  return !conditionValue.includes(rowValue);
};

// Specific comparison function

// Same as likeTest but without accents and case insensitive
const searchName = (rowValue, conditionValue) => {
  const rowValueNormalized = rowValue
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const conditionValueNormalized = conditionValue
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return likeTest(rowValueNormalized, conditionValueNormalized);
};
