import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { getAuthorities } from "../utils/utils.js";
import BackButton from "../components/BackButton.jsx";
import DropDownList from "../components/DropDownList.jsx";
import RadioButton from "../components/RadioButton.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function ModeSelection() {
  useDocumentTitle("GameMode");

  const diplomas = window.api.selectFromDatabase({
    table: "university_diplomas",
    selectedColumns: ["id", "name"],
    condition: null,
  });

  const diplomasDropDownList = diplomas.map((diploma) => ({
    value: diploma.id,
    label: diploma.name,
  }));

  // The value represents the currently radio button checked
  const [selectedDifficulty, setSelectedDifficulty] = useState(
    JSON.parse(sessionStorage.getItem("gameModeCriteria"))?.difficulty ||
      "Facile"
  );

  const [selectedDiploma, setSelectedDiploma] = useState(
    JSON.parse(sessionStorage.getItem("gameModeCriteria"))?.diploma ||
      diplomasDropDownList[0].value
  );

  const handleDifficultyChange = (event) => {
    setSelectedDifficulty(event.target.value);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <BackButton destination="/main_window" />
      <div className="font-bold text-white mb-1">Diplôme</div>
      <DropDownList
        list={diplomasDropDownList}
        value={selectedDiploma}
        onChange={setSelectedDiploma}
      />
      <div className="flex flex-col justify-center items-center font-bold text-white mt-6">
        Difficultés
        <RadioButton
          style="font-bold text-green-500 mb-1"
          name="difficulty"
          label="Facile"
          checked={selectedDifficulty === "Facile"}
          onChange={handleDifficultyChange}
        />
        <RadioButton
          style="font-bold text-orange-500 mb-1"
          name="difficulty"
          label="Moyen"
          checked={selectedDifficulty === "Moyen"}
          onChange={handleDifficultyChange}
        />
        <RadioButton
          style="font-bold text-red-500 mb-1"
          name="difficulty"
          label="Difficile"
          checked={selectedDifficulty === "Difficile"}
          onChange={handleDifficultyChange}
        />
        <RadioButton
          style="font-bold text-purple-500 mb-1"
          name="difficulty"
          label="Extreme"
          checked={selectedDifficulty === "Extreme"}
          onChange={handleDifficultyChange}
        />
        <RadioButton
          style="font-bold text-pink-500 mb-1"
          name="difficulty"
          label="Custom"
          checked={selectedDifficulty === "Custom"}
          onChange={handleDifficultyChange}
        />
      </div>
      {selectedDifficulty === "Custom" ? (
        <Link
          to="/custom_mode"
          onClick={() => {
            sessionStorage.setItem(
              "gameModeCriteria",
              JSON.stringify({
                degree: selectedDegree,
                specialty: selectedSpecialty,
                difficulty: selectedDifficulty,
              })
            );
          }}
          className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-8"
        >
          Continuer vers les critères personnalisés
        </Link>
      ) : (
        <Link
          to="/battle_choice"
          className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-8"
          onClick={() => {
            const authorities = getAuthorities({
              diploma: selectedDiploma,
            });

            const shuffledAuthoritiesId = authorities
              .map((authority) => authority.authorityId)
              .sort(() => Math.random() - 0.5);

            console.log(authorities);
            console.log(shuffledAuthoritiesId);

            sessionStorage.setItem("gameModeData", JSON.stringify(authorities));
            sessionStorage.setItem(
              "shuffledAuthoritiesId",
              JSON.stringify(shuffledAuthoritiesId)
            );
            sessionStorage.setItem(
              "gameModeDeckStock",
              JSON.stringify({
                deck: [0, 1, 2, 3, 4, 5, 6, 7, 8],
                stock: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
              })
            );
            sessionStorage.removeItem("gameModeCriteria");
          }}
        >
          Jouer
        </Link>
      )}
    </div>
  );
}
