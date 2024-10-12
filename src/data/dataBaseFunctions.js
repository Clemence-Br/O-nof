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

  //Apply the condition
  if (condition) {
    data = data.filter((row) => {
      return condition.every((cond) => {
        return row[cond.column] === cond.value;
      });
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
