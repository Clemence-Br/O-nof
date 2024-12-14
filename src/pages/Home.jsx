import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";

/**
 * Home component renders the main page with navigation links and a quit option.
 *
 * @returns {JSX.Element} The Home component.
 */
export default function Home() {
  // Only if we do not put a custom bar
  useDocumentTitle("Accueil");

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <div className="font-bold text-white text-6xl mb-36 drop-shadow-[-5px_8px_2px_blue]">
        Bienvenue sur O'nof
      </div>
      <Link to="/game_mode" className="font-bold text-white text-2xl m-3">
        Nouvelle partie
      </Link>
      <Link to="/bestiary" className="font-bold text-white text-2xl m-3">
        Les institutions
      </Link>
      <Link to="/settings" className="font-bold text-white text-2xl m-3">
        Paramètres
      </Link>
      <Link to="/credit" className="font-bold text-white text-2xl m-3">
        Crédit
      </Link>
      <div
        className="font-bold text-white cursor-pointer text-2xl m-3"
        onClick={() => window.api.closeApp()}
      >
        Quitter
      </div>
    </div>
  );
}
