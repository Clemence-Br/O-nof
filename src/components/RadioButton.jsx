import React from "react";
import { useState } from "react";

export default function RadioButton({ style, name, label, checked, onChange }) {
  const [isHovered, setIsHovered] = useState(false);

  const changeStyle = (style) => {
    if (style.includes("text-green-500"))
      return style.replace("text-green-500", "text-green-400");
    if (style.includes("text-orange-500"))
      return style.replace("text-orange-500", "text-orange-400");
    if (style.includes("text-red-500"))
      return style.replace("text-red-500", "text-red-400");
    if (style.includes("text-purple-500"))
      return style.replace("text-purple-500", "text-purple-400");
    if (style.includes("text-pink-500"))
      return style.replace("text-pink-500", "text-pink-400");
    return style;
  };

  const backStyle = (label) => {
    if (label.includes("Facile")) return "bg-green-100";
    if (label.includes("Moyen")) return "bg-orange-100";
    if (label.includes("Difficile")) return "bg-red-100";
    if (label.includes("Impossible")) return "bg-purple-100";
    if (label.includes("Custom")) return "bg-pink-100";
    return "bg-transparent"; // Couleur par défaut
  };

  // Couleur plus claire pour un bouton survolé
  const appliedStyle = isHovered ? changeStyle(style) : style;

  // Fond pour un bouton checké
  const appliedBackStyle = checked ? backStyle(label) : "bg-transparent";

  return (
    <div
      className={`${appliedStyle} ${appliedBackStyle} hover:font-extrabold py-1 px-2 rounded cursor-pointer`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onChange({ target: { value: label } })}
    >
      {label}
    </div>
  );
}
