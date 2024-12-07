import React, { useState } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import AuthorityBattlePanel from "../components/AuthorityBattlePanel.jsx";
import Modal from "../components/Modal.jsx";
import ExitBattleChoiceModal from "../components/ExitBattleChoiceModal.jsx";
import { useNavigate } from "react-router-dom";

export default function BattleChoice() {
  // Only if we do not put a custom bar
  useDocumentTitle("BattleChoice");

  const navigate = useNavigate();

  const [modalExitOpen, setModalExitOpen] = useState(false);
  const gameModeData = JSON.parse(sessionStorage.getItem("gameModeData"));
  const authoritiesId = gameModeData.map((fight) => fight.authoritiesId);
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

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <h1 className="text-white">
        Choisisez l'instance que vous voulez affronter
      </h1>
      <AuthorityBattlePanel authorities={authorities} />
      <button
        className={`absolute bottom-0 text-white py-1 px-2 rounded m-4 ${
          stock.length === 0 ? "bg-gray-500 cursor-default" : "bg-blue-500"
        }`}
        onClick={() => {
          if (stock.length !== 0) {
            navigate("/library");
          }
        }}
      >
        Gérer ma séléction
      </button>
      <button
        className="absolute bottom-0 left-0 text-white bg-red-500 py-1 px-2 rounded m-4"
        onClick={() => setModalExitOpen(true)}
      >
        Abandonner la partie
      </button>

      {modalExitOpen && (
        <Modal>
          <ExitBattleChoiceModal setModalExitOpen={setModalExitOpen} />
        </Modal>
      )}
    </div>
  );
}
