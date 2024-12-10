import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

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
