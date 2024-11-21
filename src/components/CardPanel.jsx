import React from "react";
import Card from "./Card.jsx";

export default function CardPanel({ cards, onCardClick, onActionTextChange }) {
  return (
    <div className="flex flex-wrap gap-4">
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
