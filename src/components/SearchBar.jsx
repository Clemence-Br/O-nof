import React from "react";

/**
 * SearchBar component renders a search input field.
 *
 * @param {Object} props - The component props.
 * @param {string} props.value - The current value of the search input.
 * @param {function} props.onChange - The function to call when the input value changes.
 * @returns {JSX.Element} The rendered search bar component.
 */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex w-2/3 items-center">
      <input
        className="w-full p-2 rounded-lg border-2 border-gray-300"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Chercher une instance..."
      />
    </div>
  );
}
