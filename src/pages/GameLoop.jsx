import React, { useState, useEffect } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal.jsx";
import ExitModal from "../components/ExitModal.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import CardPanel from "../components/CardPanel.jsx";

export default function GameLoop() {
  const navigate = useNavigate();
  const end = 4;
  let instanceCount = parseInt(localStorage.getItem("currentInstance"));
  let setsCards;
  let setsCardsP;
  if (
    JSON.parse(localStorage.getItem("dif")).selectedDifficulty === "Extreme"
  ) {
    setsCards = ["extreme1", "extreme2", "extreme3", "extreme4", "extreme5"];
    setsCardsP = [
      "extreme1P",
      "extreme2P",
      "extreme3P",
      "extreme4P",
      "extreme5P",
    ];
    console.log("Jeu en mode extrême : " + instanceCount + "\n\n");
  } else if (
    JSON.parse(localStorage.getItem("dif")).selectedDifficulty === "Difficile"
  ) {
    setsCards = ["hard1", "hard2", "hard3", "hard4", "hard5"];
    setsCardsP = ["hard1P", "hard2P", "hard3P", "hard4P", "hard5P"];
    console.log("Jeu en mode difficile : " + instanceCount + "\n\n");
  } else if (
    JSON.parse(localStorage.getItem("dif")).selectedDifficulty === "Moyen"
  ) {
    setsCards = ["medium1", "medium2", "medium3", "medium4", "medium5"];
    setsCardsP = ["medium1P", "medium2P", "medium3P", "medium4P", "medium5P"];
    console.log("Jeu en mode moyen : " + instanceCount + "\n\n");
  } else if (
    JSON.parse(localStorage.getItem("dif")).selectedDifficulty === "Facile"
  ) {
    setsCards = ["easy1", "easy2", "easy3", "easy4", "easy5"];
    setsCardsP = ["easy1P", "easy2P", "easy3P", "easy4P", "easy5P"];
    console.log("Jeu en mode facile : " + instanceCount + "\n\n");
  } else {
    return (
      <Link
        to="/game_loop_random"
        className="text-white bg-green-500 py-1 px-2 rounded m-4"
        onClick={() => {}}
      >
        Continuer
      </Link>
    );
  }

  // pour les configs auto rediriger vers une autre page pour que chaque run soit différente
  useDocumentTitle("GameLoop");
  const [modalExitOpen, setModalExitOpen] = useState(false);
  const [modalVictoryOpen, setModalVictoryOpen] = useState(false);
  const [modalDefeatOpen, setModalDefeatOpen] = useState(false);
  const [cards, setCards] = useState(
    window.api
      .selectFromDatabase({
        table: setsCards[instanceCount],
        selectedColumns: null,
        condition: null,
      })
      .map((card) => ({ ...card, visible: true }))
  );
  const p = window.api.selectFromDatabase({
    table: setsCardsP[instanceCount],
    selectedColumns: null,
    condition: null,
  });

  const [motivation, setMotivation] = useState(p[0]);
  const [hp, setHp] = useState(p[1]);

  useEffect(() => {
    setCards(
      window.api
        .selectFromDatabase({
          table: setsCards[instanceCount],
          selectedColumns: null,
          condition: null,
        })
        .map((card) => ({ ...card, visible: true }))
    );
    setCooldownTable(
      cards.reduce((acc, card) => {
        acc[card.id] = 0;
        return acc;
      }, {})
    );

    setMotivation(p[0]);
    setHp(p[1]);
  }, [modalVictoryOpen]);

  // Table in the form {id: cooldown} with id being the card's id and cooldown being the remaining time before it can be reused
  const [cooldownTable, setCooldownTable] = useState(
    cards.reduce((acc, card) => {
      acc[card.id] = 0;
      return acc;
    }, {})
  );

  // Cath the victory or defeat
  useEffect(() => {
    if (hp <= 0 && motivation > 0) {
      setModalVictoryOpen(true);
    } else if (motivation <= 0) {
      setModalDefeatOpen(true);
    }
    let a = 1;
    cards.map((c) => {
      if (cooldownTable[c.id] === 0) {
        a = 0;
      }
    });
    if (a == 1) setModalDefeatOpen(true);
  }, [hp, motivation, cooldownTable]);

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

      {modalVictoryOpen && instanceCount < end && (
        <Modal>
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-white text-4xl">Victoire</h1>
            <Link
              to="/game_loop"
              className="text-white bg-green-500 py-1 px-2 rounded m-4"
              onClick={() => {
                localStorage.setItem(
                  "currentInstance",
                  parseInt(localStorage.getItem("currentInstance")) + 1
                );
                setModalVictoryOpen(false);
              }}
            >
              Continuer
            </Link>
          </div>
        </Modal>
      )}

      {modalDefeatOpen && instanceCount == end && (
        <Modal>
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-white text-4xl">Victoire</h1>
            <button
              className="text-white bg-red-500 py-1 px-2 rounded m-4"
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
              onClick={() => {
                setModalDefeatOpen(false);
                setModalExitOpen(true);
              }}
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
// recommencer ne fonctionne pas
// et problème quand le nombre de cartes change durant la run
