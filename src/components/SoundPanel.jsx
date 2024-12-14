import React, { useState } from "react";
import Checkbox from "./Checkbox.jsx";

/**
 * SoundPanel component renders a UI for controlling sound settings.
 * @returns {JSX.Element} The SoundPanel component.
 */
export default function SoundPanel() {
  const playSound = () => {
    console.log("Jouer un son");
  };

  const [isOn, setIsOn] = useState(false);

  const [currentPercentage, setCurrentPercentage] = useState(100);

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen w-full">
      <Checkbox
        label="Couper le son"
        value={isOn}
        onChange={() => setIsOn(!isOn)}
      />
      <div className="flex flex-col items-center mt-4 mb-2">
        <p className="text-white">Réglage du son</p>
        <input
          id="audioRange"
          type="range"
          value={currentPercentage}
          onChange={(e) => setCurrentPercentage(e.target.value)}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600"
        />
      </div>
      <button
        className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 my-4 rounded"
        onClick={playSound}
      >
        Jouer son
      </button>
    </div>
  );
}
