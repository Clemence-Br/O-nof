import React from "react";
import CardLibrary from "./CardLibrary.jsx";

/**
 * CardLibraryPanel component renders a grid of CardLibrary components.
 *
 * @function CardLibraryPanel
 * @param {Object} props - The properties object.
 * @param {Object[]} props.cards - The array of cards to display.
 * @param {string} props.cards[].id - The unique identifier for the card.
 * @param {string} props.cards[].name - The name of the card.
 * @param {number} props.cards[].damage - The damage value of the card.
 * @param {number} props.cards[].cost - The cost value of the card.
 * @param {number} props.cards[].cooldown - The cooldown value of the card.
 * @param {string} props.cards[].type - The type of the card.
 * @param {function} props.onCardClick - The function to call when a card is clicked.
 * @param {number} props.maxWidth - The maximum width of the card.
 * @returns {JSX.Element} A grid of CardLibrary components.
 */
export default function CardLibraryPanel({ cards, onCardClick, maxWidth }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {cards.map((card) => (
        <CardLibrary
          key={card.id}
          {...card}
          onCardClick={onCardClick}
          maxWidth={maxWidth}
        />
      ))}
    </div>
  );
}
