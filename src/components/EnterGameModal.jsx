import React from "react";
import ActionConsole from "./ActionConsole.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserTie } from "@fortawesome/free-solid-svg-icons";

export default function EnterGameModal({ setModalEnterGame }) {
  return (
    <div className="flex flex-col items-center justify-center w-3/4 h-3/5 bg-gradient-to-br from-zinc-900 to-purple-900 border-2 border-green-500 rounded-lg p-4">
      <div className="flex justify-center items-center w-full mb-14">
        <FontAwesomeIcon icon={faUserTie} className="text-white text-8xl m-3" />
        <ActionConsole
          width={"w-3/5"}
          height={"h-36"}
          color={"border-purple-500"}
        >
          {"Mettre ici le texte d'entrée de jeu..."}
        </ActionConsole>
      </div>

      <button
        className="text-white bg-blue-500 font-bold py-2 px-4 rounded m-4"
        onClick={() => setModalEnterGame(false)}
      >
        Commencer
      </button>
    </div>
  );
}
