import React from "react";
import ActionConsole from "../others/ActionConsole.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserSecret } from "@fortawesome/free-solid-svg-icons";

/**
 * EnterGameModal component renders a modal with a welcome message and a button to continue.
 *
 * @function EnterGameModal
 * @param {Object} props - The component props.
 * @param {Function} props.setModalEnterGame - Function to set the state of the modal visibility.
 * @returns {JSX.Element} The EnterGameModal component.
 */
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
          Bonjour Monsieur le Professeur, j'ai entendu dire que vous souhaitiez
          créer une nouvelle offre de formation pour vos étudiants. Je serai là
          pour vous guider tout au long de votre parcours. Cependant, j'ai
          oublié de quelle spécialité vous venez. Pouvez-vous me la rappeler,
          s'il vous plaît ?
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
