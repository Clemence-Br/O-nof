import React from "react";
import { useNavigate } from "react-router-dom";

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
            navigate("/main_window");
          }}
        >
          Quitter
        </button>
      </div>
    </div>
  );
}
