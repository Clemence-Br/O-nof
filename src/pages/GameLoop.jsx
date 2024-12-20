import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getAuthoritieLabel, getEventFunction } from "../utils/utils.js";
import Modal from "../components/modals/Modal.jsx";
import ExitGameLoopModal from "../components/modals/ExitGameLoopModal.jsx";
import ProgressBar from "../components/others/ProgressBar.jsx";
import CardPanel from "../components/cards/CardPanel.jsx";
import { faUserTie } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ActionConsole from "../components/others/ActionConsole.jsx";
import VictoryModal from "../components/modals/VictoryModal.jsx";
import DefeatModal from "../components/modals/DefeatModal.jsx";
import TypeTableAndButton from "../components/others/TypeTableAndButton.jsx";

/**
 * GameLoop component handles the main game logic and UI rendering.
 * It manages the game state, including persuasion, motivation, cards, and cooldowns.
 * It also handles the game over conditions and card distribution based on game mode.
 *
 * @function GameLoop
 * @returns {JSX.Element} The rendered component.
 */
export default function GameLoop() {
  useDocumentTitle("GameLoop");

  const { fightId } = useParams();

  // The action text displayed in the action console
  const [actionText, setActionText] = useState(
    "Bonjour Monsieur le professeur, que puis-je faire pour vous ?"
  );

  // Modal states
  const [modalExitOpen, setModalExitOpen] = useState(false);
  const [modalEndFightOpen, setmodalEndFightOpen] = useState(false);

  // Persuasion and motivation states
  const [persuasion, setPersuasion] = useState(0);
  const [motivation, setMotivation] = useState(100);

  // Card given id state
  const [cardGivenId, setCardGivenId] = useState(undefined);

  const [alreadyEvent, setAlreadyEvent] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(false);

  const gameModeData = JSON.parse(sessionStorage.getItem("gameModeData"));
  const gameModeDeckStock = JSON.parse(
    sessionStorage.getItem("gameModeDeckStock")
  );

  const [authority, setAuthority] = useState(
    window.api.selectFromDatabase({
      table: "university_authorities",
      selectedColumns: null,
      condition: [
        {
          column: "id",
          value: gameModeData[fightId].authorityId,
          comparisonFunction: "equalTest",
        },
      ],
    })[0]
  );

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

  /**
   * Distributes a card based on the game mode (victory or defeat).
   * Updates the game mode data and the deck or stock accordingly.
   *
   * @function giveGard
   * @param {string} mode - The mode of the game, either "victory" or "defeat".
   * @returns {number} The ID of the card given.
   */
  const giveGard = (mode) => {
    // Determine witch table to use
    const cardsToGive =
      mode === "victory"
        ? gameModeData[fightId].cardsToGiveVictory
        : gameModeData[fightId].cardsToGiveDefeat;

    // Determine the card to give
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

    // Update the number of cards given
    gameModeData[fightId].nbCardsGiven += 1;
    sessionStorage.setItem("gameModeData", JSON.stringify(gameModeData));

    // Update the deck or the stock accordingly to the number of cards in the deck
    gameModeDeckStock.deck.length < 9
      ? gameModeDeckStock.deck.push(indexCardToGive)
      : gameModeDeckStock.stock.push(indexCardToGive);
    sessionStorage.setItem(
      "gameModeDeckStock",
      JSON.stringify(gameModeDeckStock)
    );

    return indexCardToGive;
  };

  // Check if the game is over (victory or defeat)
  useEffect(() => {
    console.log("PersuasionNeeded: ", authority.persuasionNeeded);
    if (persuasion >= authority.persuasionNeeded && motivation > 0) {
      // Check if the previous fight was a defeat or not to determine the current fight status
      const previousDefeat =
        fightId > 0 ? gameModeData[fightId - 1].defeaded : "defeaded";

      // Update the defeaded status of the current fight
      gameModeData[fightId].defeaded =
        previousDefeat === "defeaded" ? "defeaded" : "waiting_previous";

      // Give a card if three cards have not been given yet
      gameModeData[fightId].nbCardsGiven != 3 &&
        setCardGivenId(giveGard("victory")); // Give a card only if the authority did not give these 3 cards
      sessionStorage.setItem("gameModeData", JSON.stringify(gameModeData));
      const currentDefeats =
        parseInt(sessionStorage.getItem("exchangeNumber")) || 0;
      sessionStorage.setItem("exchangeNumber", currentDefeats + 1);

      endTimer();
    } else if (motivation <= 0) {
      // Give a card if three cards have not been given yet
      gameModeData[fightId].nbCardsGiven != 3 &&
        setCardGivenId(giveGard("defeat")); // Give a card only if the authority did not give these 3 cards

      // Update the defeaded status of the current fight
      gameModeData[fightId].defeaded = "failed";
      sessionStorage.setItem("gameModeData", JSON.stringify(gameModeData));
      const currentDefeats =
        parseInt(sessionStorage.getItem("exchangeNumber")) || 0;
      sessionStorage.setItem("exchangeNumber", currentDefeats + 1);
      endTimer();
    }
  }, [persuasion, motivation]);

  const endTimer = () => {
    const timer = setTimeout(() => {
      setmodalEndFightOpen(true);
    }, 1000);
    return () => clearTimeout(timer);
  };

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

  /**
   * Handles the click event on a card.
   * This function updates the cooldown table, persuasion, and motivation based on the selected card.
   *
   * @function handleCardClick
   * @param {Object} card - The card object that was clicked.
   * @param {number} card.id - The unique identifier of the card.
   * @param {string} card.type - The type of the card (e.g., "money", "student", "teacher", "structure", "employment_pool").
   * @param {number} card.cooldown - The cooldown value of the card.
   * @param {number} card.damage - The damage value of the card.
   * @param {number} card.cost - The cost value of the card.
   * @returns {void}
   */
  const handleCardClick = (card) => {
    if (persuasion === authority.persuasionNeeded || motivation === 0) return;
    setCurrentEvent(false);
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

    // Calculate the damage coefficient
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

    const newPersuasion = persuasion + card.damage * damage_coefficient;
    console.log(newPersuasion);
    setPersuasion(
      newPersuasion > authority.persuasionNeeded
        ? authority.persuasionNeeded
        : newPersuasion < 0
        ? 0
        : newPersuasion
    );

    // Update the motivation
    const newMotivation = motivation - card.cost;
    setMotivation(
      newMotivation < 0 ? 0 : newMotivation > 110 ? 110 : newMotivation
    );

    //Event if not already happened with a 1 in 10 chance
    if (!alreadyEvent && Math.random() < 0.1) {
      // Get the list of all events id
      const idList = window.api
        .selectFromDatabase({
          table: "events",
          selectedColumns: ["id"],
          condition: null,
        })
        .map((event) => event.id);

      // Get a random event id
      const randomEventId = idList[Math.floor(Math.random() * idList.length)];

      //Get the event
      const randomEvent = window.api.selectFromDatabase({
        table: "events",
        selectedColumns: null,
        condition: [
          {
            column: "id",
            value: randomEventId,
            comparisonFunction: "equalTest",
          },
        ],
      })[0];
      console.log(randomEvent);
      console.log(randomEvent.effect);
      setActionText(randomEvent.description);
      setCurrentEvent(true);

      //Apply the effect of the event
      getEventFunction(randomEvent.effect)({
        setPersuasion,
        setMotivation,
        authority,
        setAuthority,
      });

      // Set the event as already happened
      setAlreadyEvent(true);
    } else setActionText(card.description);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <div className="flex flex-col justify-center items-center w-1/2 relative">
        <div className="flex items-center justify-center w-full">
          <TypeTableAndButton
            damageCoefficientTable={authority.damage_coefficient_table}
          />
          <h2 className="text-white font-semibold text-center">
            {getAuthoritieLabel(authority.type)}
          </h2>
        </div>
        <h2 className="text-white font-semibold text-center">
          Barre de satisfaction - {authority.name}
        </h2>
      </div>

      <ProgressBar
        progress={(persuasion * 100) / authority.persuasionNeeded}
        color="bg-pink-500"
      />

      <div className="flex justify-center items-center w-3/4 mb-44">
        <FontAwesomeIcon
          icon={faUserTie}
          className={`text-8xl m-3 ${
            currentEvent ? "text-red-500" : "text-white"
          }`}
        />
        <ActionConsole
          width={"w-3/4"}
          height={"h-24"}
          color={currentEvent ? "border-red-500" : "border-purple-500"}
        >
          {actionText}
        </ActionConsole>
      </div>
      <CardPanel cards={cards} onCardClick={handleCardClick} />
      <ProgressBar progress={motivation} color="bg-amber-500" />
      <h2 className="text-white font-semibold">Votre motivation</h2>
      <button
        className="absolute bottom-0 left-0 text-white bg-red-500 py-1 px-2 rounded m-4"
        onClick={() => setModalExitOpen(true)}
      >
        Abandonner l'échange
      </button>

      {modalExitOpen && (
        <Modal>
          <ExitGameLoopModal setModalExitOpen={setModalExitOpen} />
        </Modal>
      )}

      {modalEndFightOpen && (
        <Modal>
          {gameModeData[fightId].defeaded === "defeaded" ||
          gameModeData[fightId].defeaded === "waiting_previous" ? (
            <VictoryModal cardGivenId={cardGivenId} fightId={fightId} />
          ) : (
            <DefeatModal cardGivenId={cardGivenId} />
          )}
        </Modal>
      )}
    </div>
  );
}
