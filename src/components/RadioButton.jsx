import React from "react";
import { useState } from "react";

export default function RadioButton({ style, name, label, checked, onChange }) {
  const [isHovered, setIsHovered] = useState(false);

  const changeStyle = (style) => {
    if (style.includes("text-green-500"))
      return style.replace("text-green-500", "text-green-300 font-extrabold");
    if (style.includes("text-orange-500"))
      return style.replace("text-orange-500", "text-orange-300 font-extrabold");
    if (style.includes("text-red-500"))
      return style.replace("text-red-500", "text-red-300 font-extrabold");
    if (style.includes("text-purple-500"))
      return style.replace("text-purple-500", "text-purple-300 font-extrabold");
    if (style.includes("text-pink-500"))
      return style.replace("text-pink-500", "text-pink-300 font-extrabold");
    return `${style} font-extrabold`;
  };

  const backStyle = (baseStyle) => {
    if (baseStyle.includes("text-green-500")) return "bg-green-100";
    if (baseStyle.includes("text-orange-500")) return "bg-orange-100";
    if (baseStyle.includes("text-red-500")) return "bg-red-100";
    if (baseStyle.includes("text-purple-500")) return "bg-purple-100";
    if (baseStyle.includes("text-pink-500")) return "bg-pink-100";
    return "bg-gray-200"; // Couleur par défaut
  };

  // Couleur plus claire pour un bouton survolé
  const appliedStyle = isHovered ? changeStyle(style) : style;

  // Fond pour un bouton checké
  const appliedBackStyle = checked ? backStyle(style) : "bg-transparent";

  return (
    <div className="flex flex-col justify-center items-center">
      <label
        className={`radio-label ${appliedStyle} ${appliedBackStyle} py-1 px-2 rounded`}
        onClick={() => onChange({ target: { value: label } })}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <input
          type="radio"
          className="appearance-none mr-1"
          name={name}
          value={label}
          checked={checked}
          onChange={onChange}
        />
        {label}
      </label>
    </div>
  );
}
