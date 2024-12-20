import React, { useState } from "react";
import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Modal from "../components/modals/Modal.jsx";

/**
 * Home page renders the main page with navigation links and a quit option.
 *
 * @function Home
 * @returns {JSX.Element} The Home component.
 */
export default function Home() {
  // Only if we do not put a custom bar
  useDocumentTitle("Accueil");
  const [modalExitOpen, setModalExitOpen] = useState(false);

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <div className="font-bold text-white text-6xl mb-36 drop-shadow-[-5px_8px_2px_blue]">
        Bienvenue sur O'nof
      </div>
      <Link to="/game_mode" className="font-bold text-white text-2xl p-3">
        Nouvelle partie
      </Link>
      <Link to="/bestiary" className="font-bold text-white text-2xl p-3">
        Les institutions
      </Link>
      <Link to="/settings" className="font-bold text-white text-2xl p-3">
        Paramètres
      </Link>
      <Link to="/credit" className="font-bold text-white text-2xl p-3">
        Crédit
      </Link>
      <Link
        className="font-bold text-white cursor-pointer text-2xl p-3"
        onClick={() => setModalExitOpen(true)}
      >
        Quitter
      </Link>
      {modalExitOpen && (
        <Modal>
          <div className="bg-white p-4 rounded-lg">
            <p className="text-gray-900 text-lg font-bold">
              Voulez-vous vraiment quitter l'application ?
            </p>
            <div className="flex justify-center mt-4">
              <button
                className="mr-2 bg-red-500 text-white px-4 py-2 rounded-lg"
                onClick={() => setModalExitOpen(false)}
              >
                Annuler
              </button>
              <button
                className="bg-green-500 text-white px-4 py-2 rounded-lg"
                onClick={() => window.api.closeApp()}
              >
                Valider
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
