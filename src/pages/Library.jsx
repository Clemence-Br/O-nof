import React, { useState, useEffect } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import BackButton from "../components/BackButton.jsx";
import CardLibraryPanel from "../components/CardLibraryPanel.jsx";
import { useNavigate } from "react-router-dom";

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
