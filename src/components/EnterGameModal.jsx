import React from "react";
import ActionConsole from "./ActionConsole.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserSecret } from "@fortawesome/free-solid-svg-icons";

export default function EnterGameModal({ setModalEnterGame }) {
  return (
    <div className="flex flex-col items-center justify-center w-3/5 h-1/3 bg-gradient-to-br from-zinc-900 to-purple-900 border-2 border-green-500 rounded-lg p-4">
      <div className="flex justify-center items-center w-full text-justify  text-xl">
        <FontAwesomeIcon
          icon={faUserSecret}
          className="text-white text-8xl m-3"
        />
        <ActionConsole
          width={"w-4/5"}
          height={"h-40"}
          color={"border-purple-500"}
        >
          Bonjour Monsieur le professeur j'ai entendu dire que vous vouliez
          créer une nouvelle offre de formation pour vos étudiants, je serai là
          pour vous guider durant tout votre parcours. Cependant j'ai oublié de
          quel spécialité vous venez, veuillez ma la rappeller s'il vous plaît.
          Pour vous entrainer vous pouvez créer une formation imaginaire
        </ActionConsole>
      </div>

      <button
        className="text-white bg-blue-500 font-bold py-2 px-4 rounded m-4 mb-10"
        onClick={() => setModalEnterGame(false)}
      >
        Continuer
      </button>
    </div>
  );
}
