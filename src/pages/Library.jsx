import React, { useState } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import CardLibraryPanel from "../components/cards/CardLibraryPanel.jsx";
import { useNavigate } from "react-router-dom";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Modal from "../components/modals/Modal.jsx";

/**
 * The Library page represents a page where users can manage their deck and stock of cards.
 * It allows users to move cards between the deck and stock, and validate their selection.
 *
 * @function Library
 * @returns {JSX.Element} The rendered Library component.
 *
 * This component fetches initial data from the session storage and database,
 * and provides functions to handle card movements and validation.
 */
export default function Library() {
  // Only if we do not put a custom bar
  useDocumentTitle("Bibliothèque");

  const navigate = useNavigate();

  const gameModeDeckStock = JSON.parse(
    sessionStorage.getItem("gameModeDeckStock")
  );

  const [tempGameModeDeckStock, setTempGameModeDeckStock] =
    useState(gameModeDeckStock);
  const [modalExitOpen, setModalExitOpen] = useState(false);

  const [deck, setDeck] = useState(
    window.api.selectFromDatabase({
      table: "cards",
      selectedColumns: null,
      condition: [
        {
          column: "id",
          value: tempGameModeDeckStock.deck,
          comparisonFunction: "inTest",
        },
      ],
    })
  );
  const [stock, setStock] = useState(
    window.api.selectFromDatabase({
      table: "cards",
      selectedColumns: null,
      condition: [
        {
          column: "id",
          value: tempGameModeDeckStock.stock,
          comparisonFunction: "inTest",
        },
      ],
    })
  );

  /**
   * Handles the click event on a deck card.
   *
   * This function updates the deck and stock based on the selected card ID.
   * It ensures that the deck does not fall below 1 card. The updated deck and stock
   * are fetched from the database and set in the state.
   *
   * @function handleDeckCardClick
   * @param {number} idAdd - The ID of the card to be added to the deck.
   * @returns {void}
   */
  const handleDeckCardClick = (idDel) => {
    if (deck.length <= 1) return;
    const updatedDeck = tempGameModeDeckStock.deck.filter((id) => id !== idDel);
    const updatedStock = [...tempGameModeDeckStock.stock, idDel];
    setDeck(
      window.api.selectFromDatabase({
        table: "cards",
        selectedColumns: null,
        condition: [
          {
            column: "id",
            value: updatedDeck,
            comparisonFunction: "inTest",
          },
        ],
      })
    );
    setStock(
      window.api.selectFromDatabase({
        table: "cards",
        selectedColumns: null,
        condition: [
          {
            column: "id",
            value: updatedStock,
            comparisonFunction: "inTest",
          },
        ],
      })
    );
    setTempGameModeDeckStock({
      deck: updatedDeck,
      stock: updatedStock,
    });
  };

  /**
   * Handles the click event on a stock card.
   *
   * This function updates the deck and stock based on the selected card ID.
   * It ensures that the deck does not exceed 9 cards. The updated deck and stock
   * are fetched from the database and set in the state.
   *
   * @function handleStockCardClick
   * @param {number} idAdd - The ID of the card to be added to the deck.
   * @returns {void}
   */
  const handleStockCardClick = (idAdd) => {
    if (deck.length >= 9) return;
    const updatedStock = tempGameModeDeckStock.stock.filter(
      (id) => id !== idAdd
    );
    const updatedDeck = [...tempGameModeDeckStock.deck, idAdd];
    setDeck(
      window.api.selectFromDatabase({
        table: "cards",
        selectedColumns: null,
        condition: [
          {
            column: "id",
            value: updatedDeck,
            comparisonFunction: "inTest",
          },
        ],
      })
    );
    setStock(
      window.api.selectFromDatabase({
        table: "cards",
        selectedColumns: null,
        condition: [
          {
            column: "id",
            value: updatedStock,
            comparisonFunction: "inTest",
          },
        ],
      })
    );
    setTempGameModeDeckStock({
      deck: updatedDeck,
      stock: updatedStock,
    });
  };

  /**
   * Handles the validation process by storing the temporary game mode deck stock
   * in the session storage and navigating to the battle choice page.
   *
   * @function handleValidation
   * @returns {void}
   */
  const handleValidation = () => {
    sessionStorage.setItem(
      "gameModeDeckStock",
      JSON.stringify(tempGameModeDeckStock)
    );
    navigate("/battle_choice");
  };

  return (
    <div className="flex flex-raw justify-center items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <div
        onClick={() => setModalExitOpen(true)}
        className="absolute top-0 left-0 p-8 cursor-pointer"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="text-white text-4xl" />
      </div>
      <div className="flex flex-col justify-between items-center space-x-4">
        <h2 className="text-2xl font-bold mb-4 text-center text-white">
          Ma sélection actuelle d'arguments
        </h2>
        <div className="border-2 rounded-lg border-sky-500 p-4 m-10 overflow-auto h-[40rem]">
          <CardLibraryPanel
            cards={deck}
            onCardClick={handleDeckCardClick}
            maxWidth={"min-w-48 max-w-60"}
          />
        </div>
      </div>
      <div className="flex flex-col justify-between items-center space-x-4">
        <h2 className="text-2xl font-bold mb-4 text-center text-white">
          Mes arguments en réserve
        </h2>
        <div className="border-2 rounded-lg border-sky-500 p-4 m-10 overflow-auto h-[40rem]">
          <CardLibraryPanel
            cards={stock}
            onCardClick={handleStockCardClick}
            maxWidth={"max-w-60"}
          />
        </div>
      </div>
      <button
        className="absolute bottom-0 text-white bg-green-500 py-2 px-4 rounded m-4 mb-20 text-xl"
        onClick={handleValidation}
      >
        Valider mes arguments
      </button>
      {modalExitOpen && (
        <Modal>
          <div className="bg-white p-4 rounded-lg">
            <p className="text-gray-900 text-lg font-bold text-center">
              Êtes-vous sûr de vouloir quitter ? <br /> Aucune modification ne
              sera sauvegardée
            </p>
            <div className="flex justify-center mt-4">
              <button
                className="mr-2 bg-red-500 text-white px-4 py-2 rounded-lg"
                onClick={() => setModalExitOpen(false)}
              >
                Annuler
              </button>
              <button
                className="bg-green-500 text-white px-4 py-2 rounded-lg"
                onClick={() => navigate("/battle_choice")}
              >
                Valider
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
