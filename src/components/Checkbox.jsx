import React from "react";

/**
 * Checkbox component renders a labeled checkbox input.
 *
 * @param {Object} props - The component props.
 * @param {string} props.label - The label for the checkbox.
 * @param {boolean} props.value - The checked state of the checkbox.
 * @param {function} props.onChange - The function to call when the checkbox state changes.
 * @returns {JSX.Element} The rendered checkbox component.
 */
export default function Checkbox({ label, value, onChange }) {
  return (
    <div className="flex justify-center items-center">
      <label form="toogle" className="mr-2 text-white">
        {label}
      </label>
      <input
        type="checkbox"
        id="toggle"
        className="h-5 w-5 rounded-sm border-2 focus:ring-2 focus:ring-opacity-50"
        checked={value}
        onChange={onChange}
      />
    </div>
  );
}
