import React from "react";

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
