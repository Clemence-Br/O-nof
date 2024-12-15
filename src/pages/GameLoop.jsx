import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getAuthoritieLabel } from "../utils/utils.js";
import Modal from "../components/Modal.jsx";
import ExitGameLoopModal from "../components/ExitGameLoopModal.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import CardPanel from "../components/CardPanel.jsx";
import ActionConsole from "../components/ActionConsole.jsx";
import { faUserTie, faQuestionCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import TypeTable from "../components/TypeTable.jsx";

export default function GameLoop() {
  useDocumentTitle("GameLoop");
  const navigate = useNavigate();

  const { fightId } = useParams();
  // console.log(fightId);

  const [actionText, setActionText] = useState("");
  const [modalExitOpen, setModalExitOpen] = useState(false);
  const [persuasion, setPersuasion] = useState(0);
  const [motivation, setMotivation] = useState(100);
  const [questionMarkHovered, setQuestionMarkHovered] = useState(false);
  const gameModeData = JSON.parse(sessionStorage.getItem("gameModeData"));
  const gameModeDeckStock = JSON.parse(
    sessionStorage.getItem("gameModeDeckStock")
  );

  //console.log(fightId);
  //console.log(gameModeData);

  const authority = window.api.selectFromDatabase({
    table: "university_authorities",
    selectedColumns: null,
    condition: [
      {
        column: "id",
        value: gameModeData[fightId].authorityId,
        comparisonFunction: "equalTest",
      },
    ],
  })[0];

  const [cards, setCards] = useState(
    window.api
      .selectFromDatabase({
        table: "cards",
        selectedColumns: null,
        condition: [
          {
            column: "id",
            value: gameModeDeckStock.deck,
            comparisonFunction: "inTest",
          },
        ],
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

  const giveGard = (mode) => {
    const cardsToGive =
      mode === "victory"
        ? gameModeData[fightId].cardsToGiveVictory
        : gameModeData[fightId].cardsToGiveDefeat;
    const indexCardToGive =
      cardsToGive[Math.floor(Math.random() * cardsToGive.length)];
    if (mode === "victory") {
      gameModeData[fightId].cardsToGiveVictory = cardsToGive.filter(
        (card) => card !== indexCardToGive
      );
    } else {
      gameModeData[fightId].cardsToGiveDefeat = cardsToGive.filter(
        (card) => card !== indexCardToGive
      );
    }
    //console.log(gameModeData[fightId].cardsToGiveVictory);
    //console.log(gameModeData[fightId].cardsToGiveDefeat);
    gameModeData[fightId].nbCardsGiven += 1;
    sessionStorage.setItem("gameModeData", JSON.stringify(gameModeData));

    gameModeDeckStock.deck.length < 9
      ? gameModeDeckStock.deck.push(indexCardToGive)
      : gameModeDeckStock.stock.push(indexCardToGive);
    sessionStorage.setItem(
      "gameModeDeckStock",
      JSON.stringify(gameModeDeckStock)
    );
  };

  // Cath the victory or defeat
  useEffect(() => {
    if (persuasion >= 100 && motivation > 0) {
      const previousDefeat =
        fightId > 0 ? gameModeData[fightId - 1].defeaded : "defeaded";
      gameModeData[fightId].defeaded =
        previousDefeat === "defeaded" ? "defeaded" : "waiting_previous";
      gameModeData[fightId].nbCardsGiven != 3 && giveGard("victory"); // Give a card only if the authority did not give these 3 cards
      sessionStorage.setItem("gameModeData", JSON.stringify(gameModeData));

      navigate(`/game_loop/${parseInt(fightId)}/victory`);
    } else if (motivation <= 0) {
      gameModeData[fightId].nbCardsGiven != 3 && giveGard("defeat"); // Give a card only if the authority did not give these 3 cards
      navigate(`/game_loop/${parseInt(fightId)}/defeat`);
    }
  }, [persuasion, motivation]);

  useEffect(() => {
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

    //console.log(card);

    // Decrease the persuasion and motivation
    const damage_coefficient = (() => {
      switch (card.type) {
        case "money":
          return authority.damage_coefficient_table.money;
        case "student":
          return authority.damage_coefficient_table.student;
        case "teacher":
          return authority.damage_coefficient_table.teacher;
        case "structure":
          return authority.damage_coefficient_table.structure;
        case "employment_pool":
          return authority.damage_coefficient_table.employment_pool;
        default:
          return 1;
      }
    })();

    console.log(damage_coefficient);
    setPersuasion(
      persuasion +
        Math.round(
          (card.damage * damage_coefficient * 100) / authority.persuasionNeeded
        )
    );
    setMotivation(motivation - card.cost);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <div className="flex justify-center items-end w-1/2 relative">
        <div
          className={`flex items-end absolute left-0 bottom-0 transition-opacity duration-300 ${
            questionMarkHovered ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <TypeTable authority={authority} />
        </div>

        <div className="flex items-center justify-center w-full">
          <FontAwesomeIcon
            icon={faQuestionCircle}
            className="text-purple-500 text-3xl m-3 bg-white rounded-full cursor-pointer animate-pulse"
            onPointerOver={() => setQuestionMarkHovered(true)}
            onPointerOut={() => setQuestionMarkHovered(false)}
          />
          <h2 className="text-white font-semibold">
            {authority.name} - {getAuthoritieLabel(authority.type)}
          </h2>
        </div>
      </div>

      <ProgressBar progress={persuasion} color="bg-pink-500" />

      <div className="flex justify-center items-center w-3/4 mb-44">
        <FontAwesomeIcon icon={faUserTie} className="text-white text-8xl m-3" />
        <ActionConsole
          actionText={actionText}
          width={"w-3/4"}
          height={"h-24"}
        />
      </div>
      <CardPanel
        cards={cards}
        onCardClick={handleCardClick}
        onActionTextChange={setActionText}
      />
      <ProgressBar progress={motivation} color="bg-amber-500" />
      <h2 className="text-white font-semibold">Votre motivation</h2>
      <button
        className="absolute bottom-0 left-0 text-white bg-red-500 py-1 px-2 rounded m-4"
        onClick={() => setModalExitOpen(true)}
      >
        Abandonner
      </button>

      {modalExitOpen && (
        <Modal>
          <ExitGameLoopModal setModalExitOpen={setModalExitOpen} />
        </Modal>
      )}
    </div>
  );
}
