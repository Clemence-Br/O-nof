import React from "react";
import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Home() {
  // Only if we do not put a custom bar
  useDocumentTitle("Home");

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950">
      <Link to="/otherpage" className="font-bold text-blue-600">
        Nouvelle partie
      </Link>
      <Link to="/otherpage" className="font-bold text-blue-600">
        Bestiaires
      </Link>
      <Link to="/settings" className="font-bold text-blue-600">
        Paramètres
      </Link>
      <Link to="/otherpage" className="font-bold text-blue-600">
        Crédit
      </Link>
      <div
        className="font-bold text-blue-600 cursor-pointer"
        onClick={() => window.api.closeApp()}
      >
        Quitter
      </div>
    </div>
  );
}
