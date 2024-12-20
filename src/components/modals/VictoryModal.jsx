import React from "react";
import { useNavigate } from "react-router-dom";
import CardLibrary from "../cards/CardLibrary.jsx";

/**
 * VictoryModal component displays the result of a fight and provides navigation options.
 *
 * @function VictoryModal
 * @param {Object} props - The component props.
 * @param {string} props.cardGivenId - The ID of the card given as a reward.
 * @param {string} props.fightId - The ID of the current fight.
 *
 * @returns {JSX.Element} The VictoryModal component.
 */
export default function VictoryModal({ cardGivenId, fightId }) {
  const navigate = useNavigate();
  const gameModeData = JSON.parse(sessionStorage.getItem("gameModeData"));
  const lastFight = gameModeData.length - 1 === parseInt(fightId);
  const defeaded = gameModeData[fightId].defeaded;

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
    <div
      className={`flex flex-col items-center justify-center w-3/4 h-3/5 bg-gradient-to-br from-zinc-900 to-purple-900 border-2 ${
        defeaded === "defeaded" ? "border-green-500" : "border-orange-500"
      } rounded-lg p-4`}
    >
      <h1 className="text-white text-center font-bold text-4xl">
        {defeaded === "defeaded"
          ? lastFight
            ? "Félicitation, vous avez réussi à créer votre nouvelle offre de formation"
            : "Bravo, vous avez convaincu cette autorité"
          : "Bravo, vous avez convaincu cette autorité mais l'instance précedente n'a pas encore été convaincue"}
      </h1>
      {!(lastFight && defeaded === "defeaded") && (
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
      )}
      <div className="flex justify-center mt-16">
        <button
          className={`text-white font-bold ${
            lastFight && defeaded === "defeaded"
              ? "bg-green-500"
              : "bg-blue-500"
          } py-2 px-4 rounded m-4`}
          onClick={() => {
            navigate("/battle_choice");
          }}
        >
          {lastFight && defeaded === "defeaded"
            ? "Continuer"
            : "Revenir au choix d'instances"}
        </button>
      </div>
    </div>
  );
}
