import React from "react";

export default function SettingsMenu({ panelOpen, setPanelOpen }) {
  return (
    <div className="flex flex-col justify-center min-h-screen max-h-screen border-r border-white">
      <p
        className={`cursor-pointer font-bold px-10 pb-4 ${
          panelOpen === "screen" ? "text-blue-500" : "text-white"
        }`}
        onClick={() => setPanelOpen("screen")}
      >
        Ecran
      </p>
      <p
        className={`cursor-pointer font-bold px-10 pb-4 ${
          panelOpen === "sound" ? "text-blue-500" : "text-white"
        }`}
        onClick={() => setPanelOpen("sound")}
      >
        Son
      </p>
      <p
        className={`cursor-pointer font-bold px-10 ${
          panelOpen === "keyboard_controls" ? "text-blue-500" : "text-white"
        }`}
        onClick={() => setPanelOpen("keyboard_controls")}
      >
        Contrôles clavier
      </p>
    </div>
  );
}
