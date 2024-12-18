import React, { useState } from "react";
import ActionConsole from "./ActionConsole.jsx";
import { getCardType } from "../utils/utils.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";

export default function TypeTableAndButton({ damageCoefficientTable }) {
  const [questionMarkHovered, setQuestionMarkHovered] = useState(false);

  const weaknesses = (() => {
    return Object.entries(damageCoefficientTable)
      .filter(([key, value]) => value > 1)
      .map(([key, value]) => key);
  })();

  const strengths = (() => {
    return Object.entries(damageCoefficientTable)
      .filter(([key, value]) => value < 1)
      .map(([key, value]) => key);
  })();

  return (
    <>
      <div
        className={`absolute left-0 transition-opacity duration-300 ${
          questionMarkHovered ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <ActionConsole
          width={"w-46"}
          height={"h-44"}
          color={"border-purple-500"}
        >
          <>
            <h3 className="font-semibold">Résistances :</h3>
            <ul className="ml-6 mb-4 italic">
              {strengths.length > 0 ? (
                strengths.map((strength, index) => (
                  <li key={index}>{getCardType(strength)}</li>
                ))
              ) : (
                <li>Aucune</li>
              )}
            </ul>
            <h3 className="font-semibold">Faiblesses :</h3>
            <ul className="ml-6 italic">
              {weaknesses.length > 0 ? (
                weaknesses.map((weakness, index) => (
                  <li key={index}>{getCardType(weakness)}</li>
                ))
              ) : (
                <li>Aucune</li>
              )}
            </ul>
          </>
        </ActionConsole>
      </div>
      <FontAwesomeIcon
        icon={faQuestionCircle}
        className="text-purple-500 text-3xl m-3 rounded-full cursor-pointer animate-pulse"
        onMouseEnter={() => setQuestionMarkHovered(true)}
        onMouseLeave={() => setQuestionMarkHovered(false)}
      />
    </>
  );
}
