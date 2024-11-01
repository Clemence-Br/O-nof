import React, { useState } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { Link } from "react-router-dom";

export default function CustomPage() {
  useDocumentTitle("CustomPage");

  let valCriteria = [80, 90, 90, 90, 90];
  // Implémenter la possibilité de choisir la valeur des différents critères entre 0 et 100

  return (
    <div>
      <Link
        to="/game_loop"
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-8"
        onClick={() => {
          let isImpossible = 0;
          let isSur = 0;
          for (let i = 0; i < 5; i++) {
            if (valCriteria[i] === 10) isImpossible = 1;
          }
          for (let i = 0; i < 5; i++) {
            if (valCriteria[i] === 100 && isImpossible == 0) isSur = 1;
          }

          valCriteria = valCriteria.reduce((a, b) => a + b, 0);
          valCriteria += 50;
          valCriteria = valCriteria / 100;
          valCriteria = parseInt(valCriteria);
          if (valCriteria === 0 || isImpossible === 1)
            valCriteria = "Impossible";
          if (valCriteria === 1) valCriteria = "ExtremeAuto";
          if (valCriteria === 2) valCriteria = "DifficileAuto";
          if (valCriteria === 3) valCriteria = "MoyenAuto";
          if (valCriteria === 4) valCriteria = "FacileAuto";
          if (valCriteria === 5 || isSur === 1) valCriteria = "Sur";
          console.log("Difficulté : " + valCriteria);
          localStorage.setItem(
            "dif",
            JSON.stringify({ selectedDifficulty: valCriteria })
          );
        }}
      >
        Jouer
      </Link>
    </div>
  );
}
