import React, { useState } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Checkbox from "../components/Checkbox.jsx";
import SaveButton from "../components/SaveButton.jsx";
import BackButton from "../components/BackButton.jsx";

/**
 * Settings component that allows users to configure application settings such as fullscreen mode and resolution.
 *
 * @returns {JSX.Element} The rendered Settings component.
 */
export default function Settings() {
  // Only if we do not put a custom bar
  useDocumentTitle("Paramètres");

  const settings = window.api.getSettings();

  const [isFullScreen, setIsFullScreen] = useState(settings.fullscreen);
  const [selectedResolution, setSelectedResolution] = useState(
    settings.resolution
  );

  const handleValidate = () => {
    // Save the fullscreen value and the resolution value
    window.api.saveSettings({
      ...settings,
      fullscreen: isFullScreen,
      resolution: selectedResolution,
    });
    // Toggle fullscreen
    window.api.toggleFullScreen({ isFullScreen });
    window.api.setResolution(selectedResolution);
  };

  return (
    <div className="flex flex-row bg-gradient-to-br from-zinc-900 to-purple-900 min-h-screen max-h-screen">
      <BackButton destination="/" />
      <div className="flex flex-col justify-center items-center min-h-screen max-h-screen w-full font-bold text-lg">
        {/* Checkbox to toogle fullScreen */}
        <Checkbox
          label="Mode plein écran"
          value={isFullScreen}
          onChange={() => setIsFullScreen(!isFullScreen)}
        />
        {/* Select element to choose the resolution */}
        <label htmlFor="resolution" className="mr-2 text-white p-4">
          Résolution :
          <select
            className="text-black m-1 font-normal"
            value={selectedResolution}
            onChange={(e) => setSelectedResolution(e.target.value)}
            id="resolution"
          >
            <option value="1920x1080">1920x1080</option>
            <option value="1280x720">1280x720</option>
            <option value="800x600">800x600</option>
          </select>
        </label>
        {/* Button to validate changes */}
        <SaveButton handleValidate={handleValidate} />
      </div>
    </div>
  );
}
