import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Modal from "../components/Modal.jsx";

/**
 * DefeatFight component renders a modal that displays a defeat message
 * and provides options to either restart the fight or quit.
 *
 * @returns {JSX.Element} The rendered component.
 */
export default function DefeatFight() {
  const { fightId } = useParams();
  const navigate = useNavigate();
  return (
    <Modal>
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-white text-4xl">
          Défaite, vous avez échoué à convaincre cette autorité
        </h1>
        <div className="flex justify-center mt-4">
          <button
            className="text-white bg-green-500 py-1 px-2 rounded m-4"
            onClick={() => navigate(`/game_loop/${fightId}`)}
          >
            Recommencer
          </button>
          <button
            className="text-white bg-red-500 py-1 px-2 rounded m-4"
            onClick={() => {
              navigate(`/battle_choice`);
            }}
          >
            Quitter
          </button>
        </div>
      </div>
    </Modal>
  );
}
