import React from "react";

export default function SoundPanel() {
  const playSound = () => {
    console.log("Jouer un son");
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen w-full">
      <p className="text-pink-600">SoundPanel</p>
      <button onClick={playSound}>Jouer son</button>
    </div>
  );
}
