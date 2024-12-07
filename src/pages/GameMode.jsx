import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { getInstancesAndCards } from "../utils/utils.js";
import BackButton from "../components/BackButton.jsx";
import DropDownList from "../components/DropDownList.jsx";
import RadioButton from "../components/RadioButton.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function ModeSelection() {
  useDocumentTitle("GameMode");

  // Eléments provisoires pour les DropDownList
  const degreeDropDownList = [
    { value: "licence", label: "Licence" },
    { value: "master", label: "Master" },
    { value: "doctorat", label: "Doctorat" },
  ];

  // The value represents the currently radio button checked
  const [selectedDifficulty, setSelectedDifficulty] = useState(
    JSON.parse(sessionStorage.getItem("gameModeCriteria"))?.difficulty ||
      "Facile"
  );

  const [selectedDegree, setSelectedDegree] = useState(
    JSON.parse(sessionStorage.getItem("gameModeCriteria"))?.degree ||
      degreeDropDownList[0].value
  );

  const [selectedSpecialty, setSelectedSpecialty] = useState(
    JSON.parse(sessionStorage.getItem("gameModeCriteria"))?.specialty || ""
  );

  const handleDifficultyChange = (event) => {
    setSelectedDifficulty(event.target.value);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <BackButton destination="/main_window" />
      <div className="font-bold text-white mb-1">Diplôme</div>
      <DropDownList
        list={degreeDropDownList}
        value={selectedDegree}
        onChange={setSelectedDegree}
      />
      <div className="font-bold text-white mb-1 mt-6">Spécialité</div>
      {/* <DropDownList
        list={degreeDropDownList}
        value={selectedSpecialty}
        onChange={setSelectedSpecialty}
      /> */}
      <input
        type="text"
        placeholder="Saissisez votre spécialité..."
        value={selectedSpecialty}
        onChange={(e) => setSelectedSpecialty(e.target.value)}
        className="bg-gray-700 text-white p-2 rounded"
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
            sessionStorage.setItem(
              "gameModeData",
              JSON.stringify(
                getInstancesAndCards({
                  degree: selectedDegree,
                  specialty: selectedSpecialty,
                  difficulty: selectedDifficulty,
                })
              )
            );
            sessionStorage.setItem(
              "gameModeDeckStock",
              JSON.stringify({
                deck: [0],
                stock: [],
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
