import React from "react";
import {
  getBorderColorType,
  getTextColorType,
  getCardType,
} from "../../utils/utils.js";

/**
 * CardLibrary component renders a card with various properties and handles click events.
 *
 * @function CardLibrary
 * @param {Object} props - The properties object.
 * @param {string} props.id - The unique identifier for the card.
 * @param {string} props.name - The name of the card.
 * @param {number} props.damage - The damage value of the card.
 * @param {number} props.cost - The cost value of the card.
 * @param {number} props.cooldown - The cooldown value of the card.
 * @param {string} props.type - The type of the card.
 * @param {function} [props.onCardClick] - Optional click handler for the card.
 * @param {string} [props.maxWidth] - Optional maximum width for the card.
 *
 * @returns {JSX.Element} The rendered card component.
 */
export default function CardLibrary({
  id,
  name,
  damage,
  cost,
  cooldown,
  type,
  onCardClick,
  maxWidth,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center ${
        maxWidth ? maxWidth : ""
      } bg-purple-500 border-2 ${getBorderColorType(type)} p-4 rounded-lg ${
        onCardClick ? "cursor-pointer" : "cursor-default"
      }`}
      onClick={() => onCardClick && onCardClick(id)}
    >
      <h2 className="text-white text-center font-bold">{name}</h2>
      <p className="text-white">
        Satisfaction: {damage >= 0 ? `+${damage}` : damage}
      </p>
      <p className="text-white">
        Motivation: {cost >= 0 ? `-${cost}` : `+${Math.abs(cost)}`}
      </p>
      <p className="text-white">Récupération: {cooldown}</p>
      <p className={`${getTextColorType(type)} font-semibold`}>
        {getCardType(type)}
      </p>
    </div>
  );
}
