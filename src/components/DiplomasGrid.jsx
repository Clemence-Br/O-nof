import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

/**
 * DiplomasGrid component renders a grid of diploma items.
 *
 * @param {Object} props - The component properties object.
 * @param {Object[]} props.diplomas - Array of diploma objects to be displayed.
 * @param {string} props.diplomas.id - Unique identifier for each diploma.
 * @param {string} props.diplomas.name - Name of the diploma.
 * @param {import('@fortawesome/fontawesome-svg-core').IconProp} props.diplomas.logo - Icon representing the diploma.
 * @param {string} props.selectedDiplomaId - ID of the currently selected diploma.
 * @param {Function} props.setSelected - Function to set the selected diploma ID.
 * @returns {JSX.Element} The rendered grid of diplomas.
 */
export default function DiplomasGrid({
  diplomas,
  selectedDiplomaId,
  setSelected,
}) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-4">
      {diplomas.map((diploma) => (
        <div
          key={diploma.id}
          className={`flex justify-center items-center text-white font-bold text-center ${
            diploma.id === selectedDiplomaId
              ? "bg-green-600"
              : "bg-amber-500 hover:bg-amber-600"
          } rounded-lg p-2 hover:-translate-y-1 transform transition duration-300`}
          onClick={() => setSelected(diploma.id)}
        >
          <FontAwesomeIcon
            icon={diploma.logo}
            className="text-white text-2xl m-3"
          />
          <p>{diploma.name}</p>
        </div>
      ))}
    </div>
  );
}
