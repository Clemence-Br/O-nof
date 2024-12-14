import React, { useEffect, useState } from "react";
import Checkbox from "./Checkbox.jsx";
import SaveButton from "./SaveButton.jsx";

/**
 * ScreenPanel component allows users to toggle fullscreen mode and select a screen resolution.
 *
 * @param {Object} props - The component props.
 * @param {Object} props.settings - The current settings.
 * @param {boolean} props.settings.fullscreen - The current fullscreen setting.
 * @param {string} props.settings.resolution - The current screen resolution setting.
 * @param {Function} props.saveSettings - Function to save the updated settings.
 *
 * @returns {JSX.Element} The ScreenPanel component.
 */
export default function ScreenPanel({ settings, saveSettings }) {
  const [isFullScreen, setIsFullScreen] = useState(settings.fullscreen);
  const [selectedResolution, setSelectedResolution] = useState(
    settings.resolution
  );

  const handleValidate = () => {
    // Save the fullscreen value and the resolution value
    saveSettings({
      ...settings,
      fullscreen: isFullScreen,
      resolution: selectedResolution,
    });
    // Toggle fullscreen
    window.api.toggleFullScreen({ isFullScreen });
    window.api.setResolution(selectedResolution);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen w-full">
      {/* Checkbox to toogle fullScreen */}
      <Checkbox
        label="Mode plein écran"
        value={isFullScreen}
        onChange={() => setIsFullScreen(!isFullScreen)}
      />
      {/* Select element to choose the resolution */}
      <label htmlFor="resolution" className="mr-2 text-white">
        Résolution :
        <select
          className="text-black m-1"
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
  );
}
