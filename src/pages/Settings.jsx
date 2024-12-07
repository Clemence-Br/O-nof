import React, { useState } from "react";
import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import SettingsMenu from "../components/SettingsMenu.jsx";
import ScreenPanel from "../components/ScreenPanel.jsx";
import SoundPanel from "../components/SoundPanel.jsx";
import KeyboardControlsPanel from "../components/KeyboardControlsPanel.jsx";
import BackButton from "../components/BackButton.jsx";

export default function Settings() {
  // Only if we do not put a custom bar
  useDocumentTitle("Paramètres");

  // The value represents the currently open menu
  const [panelOpen, setPanelOpen] = useState("screen");

  const settings = window.api.getSettings();

  const getPanelScreen = (panelOpen) => {
    switch (panelOpen) {
      case "screen":
        return (
          <ScreenPanel
            settings={settings}
            saveSettings={window.api.saveSettings}
          />
        );
      case "sound":
        return <SoundPanel />;
      case "keyboard_controls":
        return <KeyboardControlsPanel />;
      default:
        return <p>Panel inconnu</p>;
    }
  };

  return (
    <div className="flex flex-row bg-gradient-to-br from-zinc-900 to-purple-900 min-h-screen max-h-screen">
      <BackButton destination="/main_window" />
      <SettingsMenu panelOpen={panelOpen} setPanelOpen={setPanelOpen} />
      {getPanelScreen(panelOpen)}
    </div>
  );
}
