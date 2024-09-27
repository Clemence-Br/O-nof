import React, { useState } from "react";
import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Settings() {
  // Only if we do not put a custom bar
  useDocumentTitle("Paramètres");
  const [isFullScreen, setIsFullScreen] = useState(false);

  const handleToggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
    window.api.toggleFullScreen({ isFullScreen });
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950">
      <div className="font-bold text-white">Paramètres</div>
      <p
        className="font-bold text-purple-600 cursor-pointer"
        onClick={handleToggleFullScreen}
      >
        Mode pleine écran
      </p>
      <Link to="/main_window" className="font-bold text-blue-600">
        Retour au menu principal
      </Link>
    </div>
  );
}
