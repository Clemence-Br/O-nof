import database from "./database";

/**
 * Selects data from a specified table in the store based on selected columns and conditions.
 *
 * @param {Store} store - The store object containing the database.
 * @param {string} table - The name of the table to query.
 * @param {string[]} selectedColumns - The columns to select from the table.
 * @param {{column: string, value: string, comparaisonFunction: string}[]} condition - The conditions to apply to the query. Each condition should be an object with the following properties:
 * @param {string} condition.column - The column to apply the condition to.
 * @param {string} condition.comparisonFunction - The comparison function to use (e.g., 'equals', 'greaterThan').
 * @param {*} condition.value - The value to compare the column's value against.
 * @returns {Array<Object>} The selected data from the table.
 */
export const selectQuery = (store, table, selectedColumns, condition) => {
  // Get the data from the store
  let data = store.get("database", database)[table];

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

/**
 * Returns a comparison function based on the provided name.
 *
 * @param {string} name - The name of the comparison function to retrieve.
 * @returns {Function} The comparison function corresponding to the provided name.
 *
 * @example
 * const compare = getComparisonFunction('greaterThanTest');
 * const result = compare(5, 3); // true
 */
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
/**
 * Compares two values for strict equality.
 *
 * @param {*} rowValue - The first value to compare.
 * @param {*} conditionValue - The second value to compare.
 * @returns {boolean} - Returns true if the values are strictly equal, otherwise false.
 */
const equalTest = (rowValue, conditionValue) => {
  return rowValue === conditionValue;
};

/**
 * Checks if two values are not equal.
 *
 * @param {*} rowValue - The value from the row to be tested.
 * @param {*} conditionValue - The value to compare against.
 * @returns {boolean} - Returns true if the values are not equal, otherwise false.
 */
const notEqualTest = (rowValue, conditionValue) => {
  return rowValue !== conditionValue;
};

/**
 * Compares two values and returns true if the first value is greater than the second value.
 *
 * @param {number} rowValue - The value to be compared.
 * @param {number} conditionValue - The value to compare against.
 * @returns {boolean} - Returns true if rowValue is greater than conditionValue, otherwise false.
 */
const greaterThanTest = (rowValue, conditionValue) => {
  return rowValue > conditionValue;
};

/**
 * Compares two values to determine if the first is greater than or equal to the second.
 *
 * @param {number} rowValue - The value to be compared.
 * @param {number} conditionValue - The value to compare against.
 * @returns {boolean} - Returns true if rowValue is greater than or equal to conditionValue, otherwise false.
 */
const greaterThanOrEqualTest = (rowValue, conditionValue) => {
  return rowValue >= conditionValue;
};

/**
 * Compares two values and returns true if the first value is less than the second value.
 *
 * @param {number} rowValue - The value to be compared.
 * @param {number} conditionValue - The value to compare against.
 * @returns {boolean} - Returns true if rowValue is less than conditionValue, otherwise false.
 */
const lessThanTest = (rowValue, conditionValue) => {
  return rowValue < conditionValue;
};

/**
 * Compares two values to determine if the first is less than or equal to the second.
 *
 * @param {number} rowValue - The value to be compared.
 * @param {number} conditionValue - The value to compare against.
 * @returns {boolean} - Returns true if rowValue is less than or equal to conditionValue, otherwise false.
 */
const lessThanOrEqualTest = (rowValue, conditionValue) => {
  return rowValue <= conditionValue;
};

/**
 * Checks if the rowValue includes the conditionValue.
 *
 * @param {string} rowValue - The string to be searched.
 * @param {string} conditionValue - The substring to search for within rowValue.
 * @returns {boolean} - Returns true if rowValue includes conditionValue, otherwise false.
 */
const likeTest = (rowValue, conditionValue) => {
  return rowValue.includes(conditionValue);
};

/**
 * Checks if the rowValue does not include the conditionValue.
 *
 * @param {string} rowValue - The string to be checked.
 * @param {string} conditionValue - The string to be searched for within rowValue.
 * @returns {boolean} - Returns true if rowValue does not include conditionValue, otherwise false.
 */
const notLikeTest = (rowValue, conditionValue) => {
  return !rowValue.includes(conditionValue);
};

/**
 * Checks if a given row value is included in the condition value array.
 *
 * @param {any} rowValue - The value to be checked.
 * @param {any[]} conditionValue - The array of values to check against.
 * @returns {boolean} - Returns true if the row value is included in the condition value array, otherwise false.
 */
const inTest = (rowValue, conditionValue) => {
  return conditionValue.includes(rowValue);
};

/**
 * Checks if a given row value is not included in a condition value array.
 *
 * @param {string} rowValue - The value to check.
 * @param {string[]} conditionValue - The array of values to check against.
 * @returns {boolean} - Returns true if the row value is not included in the condition value array, otherwise false.
 */
const notInTest = (rowValue, conditionValue) => {
  return !conditionValue.includes(rowValue);
};

// Specific comparison function

/**
 * Normalizes and compares two strings to check if they match a certain condition.
 *
 * This function removes diacritical marks (accents) from the input strings and converts them to lowercase
 * before performing a comparison using the `likeTest` function.
 *
 * @param {string} rowValue - The string value from the row to be normalized and compared.
 * @param {string} conditionValue - The string value of the condition to be normalized and compared.
 * @returns {boolean} - Returns `true` if the normalized `rowValue` matches the normalized `conditionValue` based on the `likeTest` function, otherwise `false`.
 */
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
