import React from "react";
import { useNavigate } from "react-router-dom";

/**
 * ExitBattleChoiceModal component renders a modal with options to either cancel or confirm exiting the battle creation.
 *
 * @function ExitBattleChoiceModal
 * @param {Object} props - The component props.
 * @param {Function} props.setModalExitOpen - Function to set the state of the modal visibility.
 *
 * @returns {JSX.Element} The rendered component.
 */
export default function ExitBattleChoiceModal({ setModalExitOpen }) {
  const navigate = useNavigate();
  return (
    <div className="bg-white p-4 rounded-lg">
      <p className="text-gray-900 text-lg font-bold">
        Voulez-vous vraiment abandonner la création de la formation ?
      </p>
      <div className="flex justify-center mt-4">
        <button
          className="mr-2 bg-red-500 text-white px-4 py-2 rounded-lg"
          onClick={() => setModalExitOpen(false)}
        >
          Annuler
        </button>
        <button
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
          onClick={() => {
            sessionStorage.removeItem("gameModeData");
            sessionStorage.removeItem("shuffledAuthoritiesId");
            sessionStorage.removeItem("gameModeDeckStock");
            sessionStorage.removeItem("isFirstChoice");
            sessionStorage.removeItem("exchangeNumber");
            navigate("/");
          }}
        >
          Valider
        </button>
      </div>
    </div>
  );
}
