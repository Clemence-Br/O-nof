import React from "react";
import {
  getBorderColorType,
  getTextColorType,
  getCardType,
} from "../../utils/utils.js";

/**
 * Card component that displays information about a card and handles click events.
 *
 * @param {Object} props - The properties object.
 * @param {string} props.id - The unique identifier of the card.
 * @param {string} props.name - The name of the card.
 * @param {number} props.damage - The damage value of the card.
 * @param {number} props.cost - The cost value of the card.
 * @param {number} props.cooldown - The cooldown value of the card.
 * @param {string} props.description - The description of the card.
 * @param {string} props.type - The type of the card.
 * @param {boolean} props.visible - The visibility status of the card.
 * @param {Function} props.onCardClick - The function to call when the card is clicked.
 * @param {Function} props.onActionTextChange - The function to call to change the action text.
 * @returns {JSX.Element} The rendered Card component.
 */
export default function Card({
  id,
  name,
  damage,
  cost,
  cooldown,
  description,
  type,
  visible,
  onCardClick,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center ${
        visible ? "bg-purple-500" : "bg-red-500 opacity-50"
      } border-2 ${getBorderColorType(type)} p-4 rounded-lg cursor-pointer`}
      onClick={
        () => {
          if (visible) {
            onCardClick({
              id,
              type,
              damage,
              cost,
              cooldown,
              description,
              visible,
            });
          }
        } // This is the function that will be called when the card is clicked (only if the card is visible)
      }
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
