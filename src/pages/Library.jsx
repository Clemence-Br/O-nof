import React, { useState, useEffect } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import BackButton from "../components/BackButton.jsx";
import CardLibraryPanel from "../components/CardLibraryPanel.jsx";
import { useNavigate } from "react-router-dom";

/**
 * Library component for managing and displaying the user's card deck and stock.
 *
 * This component allows users to view their current deck and stock of cards,
 * move cards between the deck and stock, and validate their selection.
 *
 * @returns {JSX.Element} The rendered Library component.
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
   * @param {number} idDel - The ID of the card to be removed from the deck.
   * @returns {void}
   *
   * This function performs the following actions:
   * 1. Checks if the deck length is less than or equal to 1 and returns if true.
   * 2. Filters out the card with the given ID from the deck.
   * 3. Adds the card with the given ID to the stock.
   * 4. Updates the deck state by selecting cards from the database based on the updated deck IDs.
   * 5. Updates the stock state by selecting cards from the database based on the updated stock IDs.
   * 6. Updates the temporary game mode deck and stock state.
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
   * @param {number} idAdd - The ID of the card to be added to the deck.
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
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <BackButton destination="/battle_choice" />
      <div className="flex justify-between items-center space-x-4">
        <div className="border-2 rounded-lg border-sky-500 p-4 m-10 overflow-auto h-[32rem]">
          <h2 className="text-xl font-bold mb-4 text-center text-white">
            Ma sélection actuelle
          </h2>
          <CardLibraryPanel cards={deck} onCardClick={handleDeckCardClick} />
        </div>

        <div className="border-2 rounded-lg border-sky-500 p-4 m-10 overflow-auto h-[32rem]">
          <h2 className="text-xl font-bold mb-4 text-center text-white">
            Cartes en réserve
          </h2>
          <CardLibraryPanel cards={stock} onCardClick={handleStockCardClick} />
        </div>
      </div>
      <button
        className="absolute bottom-0 text-white bg-green-500 py-1 px-2 rounded m-4"
        onClick={handleValidation}
      >
        Valider mes cartes
      </button>
    </div>
  );
}
