import React, { useEffect, useState } from "react";
import Checkbox from "./Checkbox.jsx";

export default function ScreenPanel({ settings, saveSettings }) {
  const [isFullScreen, setIsFullScreen] = useState(settings.fullscreen);

  useEffect(() => {
    saveSettings({ ...settings, fullscreen: isFullScreen });
    window.api.toggleFullScreen({ isFullScreen });
  }, [isFullScreen]);

  const handleToggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen">
      <Checkbox
        label="Mode plein écran"
        value={isFullScreen}
        onChange={handleToggleFullScreen}
      />
    </div>
  );
}
