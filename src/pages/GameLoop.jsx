import React, { useState, useEffect } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Modal from "../components/Modal.jsx";
import ExitModal from "../components/ExitModal.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import CardPanel from "../components/CardPanel.jsx";

export default function GameLoop() {
  useDocumentTitle("GameLoop");
  const [modalExitOpen, setModalExitOpen] = useState(false);
  const [modalVictoryOpen, setModalVictoryOpen] = useState(false);
  const [modalDefeatOpen, setModalDefeatOpen] = useState(false);
  const [cards, setCards] = useState(
    window.api
      .selectFromDatabase({
        table: "cards",
        selectedColumns: null,
        condition: null,
      })
      .map((card) => ({ ...card, visible: true }))
  );

  // Table in the form {id: cooldown} with id being the card's id and cooldown being the remaining time before it can be reused
  const [cooldownTable, setCooldownTable] = useState(
    cards.reduce((acc, card) => {
      acc[card.id] = 0;
      return acc;
    }, {})
  );
  const [hp, setHp] = useState(100);
  const [motivation, setMotivation] = useState(100);

  // Cath the victory or defeat
  useEffect(() => {
    if (hp <= 0 && motivation > 0) {
      setModalVictoryOpen(true);
    } else if (motivation <= 0) {
      setModalDefeatOpen(true);
    }
  }, [hp, motivation]);

  useEffect(() => {
    console.log("CooldownTable changed");
    console.log(cooldownTable);

    setCards(
      cards.map((c) => {
        if (cooldownTable[c.id] === 0) {
          return { ...c, visible: true };
        } else {
          return { ...c, visible: false };
        }
      })
    );
  }, [cooldownTable]);

  const handleCardClick = (card) => {
    //console.log(card);
    // If the card is not visible, do nothing
    // if (!card.visible) {
    //   return;
    // }

    // Update the cooldown table
    setCooldownTable((prevCooldownTable) =>
      Object.keys(prevCooldownTable).reduce((acc, key) => {
        if (Number(key) === card.id) {
          acc[key] = card.cooldown;
        } else {
          acc[key] =
            prevCooldownTable[key] > 0 ? prevCooldownTable[key] - 1 : 0;
        }
        return acc;
      }, {})
    );

    // Decrease the hp and motivation
    setHp(hp - card.damage);
    setMotivation(motivation - card.cost);
  };

  console.log(cards);
  console.log(cooldownTable);

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950">
      <ProgressBar progress={hp} color="red-500" />
      {/* <button
        className="text-white bg-purple-500"
        onClick={() => setHp(hp - 10)}
      >
        Test enlever point de vie
      </button> */}
      <CardPanel cards={cards} onCardClick={handleCardClick} />
      <ProgressBar progress={motivation} color="green-500" />
      {/* <button
        className="text-white bg-purple-500"
        onClick={() => setMotivation(motivation - 10)}
      >
        Test enlever motivation
      </button> */}

      <button
        className="absolute bottom-0 left-0 text-white bg-red-500 py-1 px-2 rounded m-4"
        onClick={() => setModalExitOpen(true)}
      >
        Abandonner
      </button>

      {modalVictoryOpen && (
        <Modal>
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-white text-4xl">Victoire</h1>
            <button
              className="text-white bg-green-500 py-1 px-2 rounded m-4"
              onClick={() => setModalExitOpen(true)}
            >
              Quitter
            </button>
          </div>
        </Modal>
      )}

      {modalDefeatOpen && (
        <Modal>
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-white text-4xl">Défaite</h1>
            <button
              className="text-white bg-red-500 py-1 px-2 rounded m-4"
              onClick={() => setModalExitOpen(true)}
            >
              Quitter
            </button>
          </div>
        </Modal>
      )}

      {modalExitOpen && (
        <Modal>
          <ExitModal setModalExitOpen={setModalExitOpen} />
        </Modal>
      )}
    </div>
  );
}
