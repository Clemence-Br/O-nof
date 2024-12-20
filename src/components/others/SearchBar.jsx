import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

/**
 * SearchBar component renders a search input field.
 *
 * @function SearchBar
 * @param {Object} props - The component props.
 * @param {string} props.value - The current value of the search input.
 * @param {function} props.onChange - The function to call when the input value changes.
 * @returns {JSX.Element} The rendered search bar component.
 */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex w-2/3 items-center mt-4">
      <FontAwesomeIcon
        icon={faSearch}
        className="relative left-8 text-gray-400 text-xl"
      />
      <input
        className="w-full p-2 pl-10 rounded-full border-2 border-gray-300"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Chercher une instance..."
      />
    </div>
  );
}
