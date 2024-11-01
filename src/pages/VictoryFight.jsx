import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Modal from "../components/Modal.jsx";

export default function VictoryFight() {
  const { fightId } = useParams();
  const navigate = useNavigate();
  const lastFight =
    JSON.parse(sessionStorage.getItem("gameModeData")).length - 1 ===
    parseInt(fightId);
  return (
    <Modal>
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-white text-4xl">
          {lastFight
            ? "Victoire, vous avez réussi à créer votre formation"
            : "Bravo, vous avez convaincu cette autorité"}
        </h1>
        <button
          className={`text-white ${
            lastFight ? "bg-red-500" : "bg-green-500"
          } py-1 px-2 rounded m-4`}
          onClick={() => {
            if (lastFight) {
              sessionStorage.removeItem("gameModeData");
              navigate(`/main_window`);
            } else {
              navigate(`/game_loop/${parseInt(fightId) + 1}`);
            }
          }}
        >
          {lastFight ? "Quitter" : "Aller à la prochaine autorité"}
        </button>
      </div>
    </Modal>
  );
}
