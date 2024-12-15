import React from "react";
import ActionConsole from "./ActionConsole.jsx";
import { getCardType } from "../utils/utils.js";

export default function TypeTable({ authority }) {
  const weaknesses = (() => {
    return Object.entries(authority.damage_coefficient_table)
      .filter(([key, value]) => value > 1)
      .map(([key, value]) => key);
  })();

  const strengths = (() => {
    return Object.entries(authority.damage_coefficient_table)
      .filter(([key, value]) => value < 1)
      .map(([key, value]) => key);
  })();

  return (
    <ActionConsole
      actionText={
        <>
          <h3 className="font-semibold">Résistances :</h3>
          <ul className="ml-6 mb-4 italic">
            {strengths.map((strength, index) => (
              <li key={index}>{getCardType(strength)}</li>
            ))}
          </ul>
          <h3 className="font-semibold">Faiblesses :</h3>
          <ul className="ml-6 italic">
            {weaknesses.map((weakness, index) => (
              <li key={index}>{getCardType(weakness)}</li>
            ))}
          </ul>
        </>
      }
      width={"w-46"}
      height={"h-44"}
    />
  );
}
