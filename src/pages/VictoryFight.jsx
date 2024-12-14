import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Modal from "../components/Modal.jsx";

/**
 * VictoryFight component displays the victory message and a button to navigate
 * based on the game state.
 *
 * @returns {JSX.Element} The rendered component.
 */
export default function VictoryFight() {
  const { fightId } = useParams();
  const navigate = useNavigate();
  const gameModeData = JSON.parse(sessionStorage.getItem("gameModeData"));
  const lastFight = gameModeData.length - 1 === parseInt(fightId);
  const defeaded = gameModeData[fightId].defeaded;

  //console.log(lastFight, defeaded);

  return (
    <Modal>
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-white text-4xl">
          {lastFight && defeaded === "defeaded"
            ? "Victoire, vous avez réussi à créer votre formation"
            : "Bravo, vous avez convaincu cette autorité"}
        </h1>
        <button
          className={`text-white ${
            lastFight && defeaded === "defeaded" ? "bg-red-500" : "bg-green-500"
          } py-1 px-2 rounded m-4`}
          onClick={() => {
            if (lastFight && defeaded === "defeaded") {
              sessionStorage.removeItem("gameModeData");
              sessionStorage.removeItem("shuffledAuthoritiesId");
              sessionStorage.removeItem("gameModeDeckStock");
              navigate(`/`);
            } else {
              navigate(`/battle_choice`);
            }
          }}
        >
          {lastFight && defeaded === "defeaded"
            ? "Quitter"
            : "Revenir au menu de choix d'instances"}
        </button>
      </div>
    </Modal>
  );
}
