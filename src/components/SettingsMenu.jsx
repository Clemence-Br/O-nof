import React from "react";

/**
 * SettingsMenu component renders a vertical menu with options to select different settings panels.
 *
 * @param {Object} props - The component props.
 * @param {string} props.panelOpen - The currently open panel.
 * @param {Function} props.setPanelOpen - Function to set the currently open panel.
 * @returns {JSX.Element} The rendered SettingsMenu component.
 */
export default function SettingsMenu({ panelOpen, setPanelOpen }) {
  return (
    <div className="flex flex-col justify-center min-h-screen max-h-screen border-r border-white">
      <p
        className={`cursor-pointer text-center font-bold px-2 py-1 mr-[120px] ml-[120px] my-3 text-blue-500 hover:text-blue-400 ${
          panelOpen === "screen" ? "bg-blue-100 rounded" : null
        }`}
        onClick={() => setPanelOpen("screen")}
      >
        Ecran
      </p>
      <p
        className={`cursor-pointer text-center font-bold px-2 py-1 mr-[120px] ml-[120px] my-3 text-blue-500 hover:text-blue-400 ${
          panelOpen === "sound" ? "bg-blue-100 rounded" : null
        }`}
        onClick={() => setPanelOpen("sound")}
      >
        Son
      </p>
      <p
        className={`cursor-pointer text-center font-bold px-2 py-1 mr-[120px] ml-[120px] my-3 text-blue-500 hover:text-blue-400 ${
          panelOpen === "keyboard_controls" ? "bg-blue-100 rounded" : null
        }`}
        onClick={() => setPanelOpen("keyboard_controls")}
      >
        Contrôles clavier
      </p>
    </div>
  );
}
