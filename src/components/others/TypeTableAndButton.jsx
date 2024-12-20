import React, { useState } from "react";
import ActionConsole from "./ActionConsole.jsx";
import { getCardType } from "../../utils/utils.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";

/**
 * Component that displays a table of type strengths and weaknesses along with a button.
 *
 * @function TypeTableAndButton
 * @param {Object} props - The component props.
 * @param {Object} props.damageCoefficientTable - An object representing the damage coefficients for different types.
 * @param {number} props.damageCoefficientTable.money - The damage coefficient for money type.
 * @param {number} props.damageCoefficientTable.student - The damage coefficient for student type.
 * @param {number} props.damageCoefficientTable.teacher - The damage coefficient for teacher type.
 * @param {number} props.damageCoefficientTable.structure - The damage coefficient for structure type.
 * @param {number} props.damageCoefficientTable.employement_pool - The damage coefficient for employement_pool type.
 * @returns {JSX.Element} The rendered component.
 */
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
        <ActionConsole width={""} height={""} color={"border-purple-500"}>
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
