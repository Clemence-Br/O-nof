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
  const tabDropDownList = [
    { value: "Option 1", label: "Option 1" },
    { value: "Option 2", label: "Option 2" },
    { value: "Option 3", label: "Option 3" },
  ];

  // The value represents the currently radio button checked
  const [selectedDifficulty, setSelectedDifficulty] = useState("Facile");

  const [selectedDegree, setSelectedDegree] = useState(
    tabDropDownList[0].value
  );

  const [selectedSpecialty, setSelectedSpecialty] = useState(
    tabDropDownList[0].value
  );

  const handleDifficultyChange = (event) => {
    setSelectedDifficulty(event.target.value);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950">
      <BackButton destination="/main_window" />

      <div className="font-bold text-white mb-1">Diplôme</div>
      <DropDownList
        list={tabDropDownList}
        value={selectedDegree}
        onChange={setSelectedDegree}
      />
      <div className="font-bold text-white mb-1 mt-6">Spécialité</div>
      <DropDownList
        list={tabDropDownList}
        value={selectedSpecialty}
        onChange={setSelectedSpecialty}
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
          label="Impossible"
          checked={selectedDifficulty === "Impossible"}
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

      <Link
        to="/game_loop/0"
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-8"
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

          // console.log(JSON.parse(sessionStorage.getItem("gameModeData")));
        }}
      >
        Jouer
      </Link>
    </div>
  );
}
