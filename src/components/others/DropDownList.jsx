import React from "react";

/**
 * DropdownList component renders a dropdown list with given options.
 *
 * @function DropdownList
 * @param {Object} props - The component props.
 * @param {Object[]} props.list - The list of options to display in the dropdown.
 * @param {string} props.list.value - The value of the option.
 * @param {string} props.list.label - The label of the option.
 * @param {string} props.value - The currently selected value.
 * @param {function} props.onChange - The callback function to handle value change.
 * @returns {JSX.Element} The rendered dropdown list component.
 */
export default function DropdownList({ list, value, onChange }) {
  return (
    <div className="flex flex-col justify-center items-center mt-4 mb-4">
      <select
        className="flex w-full px-4 py-2 text-gray-700 bg-white border hover:bg-gray-100 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {list.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
