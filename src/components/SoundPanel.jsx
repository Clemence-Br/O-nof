import React, { useState } from "react";
import Checkbox from "./Checkbox.jsx";

export default function SoundPanel() {
  const playSound = () => {
    console.log("Jouer un son");
  };

  // Gérer le coupage du son
  const [isOn, setIsOn] = useState(false);

  // Jauge
  const [currentPercentage, setCurrentPercentage] = useState(100);

  const handleJaugeChange = (newPercentage) => {
    setCurrentPercentage(newPercentage);
  };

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
      <button className="mt-4 mb-2 text-white" onClick={playSound}>
        Jouer son
      </button>
    </div>
  );
}
