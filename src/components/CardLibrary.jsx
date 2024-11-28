import React from "react";

export default function CardLibrary({
  id,
  name,
  damage,
  cost,
  cooldown,
  onCardClick,
}) {
  return (
    <div
      className={
        "flex flex-col items-center justify-center bg-purple-500 p-4 rounded cursor-pointer"
      }
      onClick={() => onCardClick(id)}
    >
      <h2 className="text-white">{name}</h2>
      <p className="text-white">Dégâts: {damage}</p>
      <p className="text-white">PA: {cost}</p>
      <p className="text-white">Cooldown: {cooldown}</p>
    </div>
  );
}
