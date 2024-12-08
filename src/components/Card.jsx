import React from "react";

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
  onActionTextChange,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center ${
        visible ? "bg-purple-500" : "bg-red-500 opacity-50"
      } p-4 rounded cursor-pointer`}
      onClick={
        () => {
          if (visible) {
            onCardClick({ id, type, damage, cost, cooldown, visible });
            onActionTextChange(description);
          }
        } // This is the function that will be called when the card is clicked (only if the card is visible)
      }
    >
      <h2 className="text-white">{name}</h2>
      <p className="text-white">Dégâts: {damage}</p>
      <p className="text-white">PA: {cost}</p>
      <p className="text-white">Cooldown: {cooldown}</p>
      <p className="text-green-400">{type}</p>
    </div>
  );
}
