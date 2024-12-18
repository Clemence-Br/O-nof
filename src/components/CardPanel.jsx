import React from "react";
import Card from "./Card.jsx";

/**
 * CardPanel component renders a list of Card components.
 *
 * @param {Object} props - The properties object.
 * @param {Object[]} props.cards - Array of card objects to be displayed.
 * @param {string} props.cards.id - Unique identifier of the card.
 * @param {string} props.cards.name - Name of the card.
 * @param {number} props.cards.damage - Damage value of the card.
 * @param {number} props.cards.cost - Cost value of the card.
 * @param {number} props.cards.cooldown - Cooldown value of the card.
 * @param {string} props.cards.description - Description of the card.
 * @param {string} props.cards.type - Type of the card.
 * @param {boolean} props.cards.visible - Visibility status of the card.
 * @param {Function} props.onCardClick - Callback function to handle card click events.
 * @param {Function} props.onActionTextChange - Callback function to handle action text changes.
 * @returns {JSX.Element} The rendered CardPanel component.
 */
export default function CardPanel({ cards, onCardClick, onActionTextChange }) {
  return (
    <div className="flex flex-wrap justify-center items-center space-between gap-4">
      {cards.map((card) => (
        <Card
          key={card.id}
          {...card}
          onCardClick={onCardClick}
          onActionTextChange={onActionTextChange}
        />
      ))}
    </div>
  );
}
