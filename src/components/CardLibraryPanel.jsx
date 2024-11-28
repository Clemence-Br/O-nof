import React from "react";
import CardLibrary from "./CardLibrary.jsx";

export default function CardLibraryPanel({ cards, onCardClick }) {
  return (
    <div className="flex flex-wrap gap-4">
      {cards.map((card) => (
        <CardLibrary key={card.id} {...card} onCardClick={onCardClick} />
      ))}
    </div>
  );
}
