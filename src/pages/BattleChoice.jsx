import React, { useState } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import AuthorityBattlePanel from "../components/AuthorityBattlePanel.jsx";
import Modal from "../components/Modal.jsx";
import ExitBattleChoiceModal from "../components/ExitBattleChoiceModal.jsx";
import { useNavigate } from "react-router-dom";
import { getOrdinalText } from "../utils/utils";
import CardLibrary from "../components/CardLibrary.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserSecret } from "@fortawesome/free-solid-svg-icons";

/**
 * BattleChoice component renders the battle choice screen where users can select an institution to present their project.
 * It fetches game mode data and authorities from session storage and database respectively.
 * It also displays the user's selected deck and provides options to abandon the game.
 *
 * @returns {JSX.Element} The BattleChoice component.
 */
export default function BattleChoice() {
  useDocumentTitle("BattleChoice");

  const navigate = useNavigate();

  const [modalExitOpen, setModalExitOpen] = useState(false);
  const gameModeData = JSON.parse(sessionStorage.getItem("gameModeData"));
  const authoritiesId = gameModeData.map((fight) => fight.authorityId);
  const authoritiesAlreadyDefeat = gameModeData.map((fight) => fight.defeaded);
  const stock = JSON.parse(sessionStorage.getItem("gameModeDeckStock")).stock;

  const authorities = window.api
    .selectFromDatabase({
      table: "university_authorities",
      selectedColumns: null,
      condition: [
        {
          column: "id",
          value: authoritiesId,
          comparisonFunction: "inTest",
        },
      ],
    })
    .map((authority) => ({
      ...authority,
      defeat: authoritiesAlreadyDefeat[authoritiesId.indexOf(authority.id)],
    }));

  const gameModeDeckStock = JSON.parse(
    sessionStorage.getItem("gameModeDeckStock")
  );

  const deck = window.api.selectFromDatabase({
    table: "cards",
    selectedColumns: null,
    condition: [
      {
        column: "id",
        value: gameModeDeckStock.deck,
        comparisonFunction: "inTest",
      },
    ],
  });

  const defeaded = authorities.map((authority) => authority.defeat);
  console.log(defeaded);

  const firstDefeated = defeaded.lastIndexOf("defeaded");
  console.log(firstDefeated);

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <h1 className="flex items-center text-white font-bold text-2xl mb-8">
        <FontAwesomeIcon
          icon={faUserSecret}
          className="text-white text-8xl m-3 pr-8"
        />
        {`A quelle institution voulez-vous présenter votre projet en ${getOrdinalText(
          firstDefeated + 2
        )} ?`}
      </h1>
      <br />
      <AuthorityBattlePanel authorities={authorities} />
      <div className="flex flex-col items-start justify-center">
        <h3 className="text-white font-bold text-xl mt-4 ml-4">
          Mes arguments :
        </h3>
        <div className="flex justify-center items-center flex-wrap gap-3 border-2  border-sky-500 rounded-lg p-4 m-4 ">
          {deck.map((card) => (
            <CardLibrary key={card.id} {...card} />
          ))}
        </div>
      </div>

      <div className="flex justify-center w-full">
        <button
          className={`relative text-white font-medium text-lg py-2 px-4 rounded m-4 mt-0 ${
            stock.length === 0
              ? "bg-gray-500 cursor-default"
              : "bg-amber-600 animate-pulse"
          }`}
          onClick={() => {
            if (stock.length !== 0) {
              navigate("/library");
            }
          }}
        >
          Gérer mes arguments
        </button>
      </div>
      <button
        className="absolute bottom-0 left-0 text-white bg-red-500 py-1 px-2 rounded m-4"
        onClick={() => setModalExitOpen(true)}
      >
        Abandonner le projet
      </button>

      {modalExitOpen && (
        <Modal>
          <ExitBattleChoiceModal setModalExitOpen={setModalExitOpen} />
        </Modal>
      )}
    </div>
  );
}
