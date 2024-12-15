import React from "react";

/**
 * SaveButton component renders a button with validation functionality.
 *
 * @param {Object} props - The component props.
 * @param {Function} props.handleValidate - The function to call when the button is clicked.
 * @returns {JSX.Element} The rendered button component.
 */
export default function SaveButton({ handleValidate }) {
  return (
    <button
      className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
      onClick={handleValidate}
    >
      Valider
    </button>
  );
}
