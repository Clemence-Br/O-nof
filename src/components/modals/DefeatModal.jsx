import React from "react";
import { useNavigate } from "react-router-dom";
import CardLibrary from "../cards/CardLibrary.jsx";

/**
 * DefeatModal component displays a modal when the user fails to convince an authority.
 * It shows a message and optionally a card that the user has won.
 *
 * @function DefeatModal
 * @param {Object} props - The component props.
 * @param {number} props.cardGivenId - The ID of the card given to the user.
 *
 * @returns {JSX.Element} The rendered DefeatModal component.
 */
export default function DefeatModal({ cardGivenId }) {
  const navigate = useNavigate();

  const cardGiven = cardGivenId
    ? window.api.selectFromDatabase({
        table: "cards",
        selectedColumns: null,
        condition: [
          {
            column: "id",
            value: cardGivenId,
            comparisonFunction: "equalTest",
          },
        ],
      })[0]
    : null;
  return (
    <div className="flex flex-col items-center justify-center w-3/4 h-3/5 bg-gradient-to-br from-zinc-900 to-purple-900 border-2 border-red-500 rounded-lg p-4">
      <h1 className="text-white font-bold text-4xl">
        Dommage, vous avez échoué à convaincre cette autorité
      </h1>
      <div className="flex justify-center items-center mt-16">
        {cardGiven ? (
          <>
            <p className="text-white font-semibold text-lg mr-8">
              Vous avez gagné la carte suivante :
            </p>
            <CardLibrary {...cardGiven} />
          </>
        ) : (
          <p className="text-white font-semibold text-lg">
            L'instance vous a deja donné toutes ses cartes
          </p>
        )}
      </div>
      <div className="flex justify-center mt-16">
        <button
          className="text-white bg-blue-500 font-bold py-2 px-4 rounded m-4"
          onClick={() => {
            navigate(`/battle_choice`);
          }}
        >
          Revenir au choix d'instances
        </button>
      </div>
    </div>
  );
}
