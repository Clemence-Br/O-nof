import React from "react";
import BackButton from "../components/others/BackButton.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle";

/**
 * Credit page displays the credits for the application.
 * Shows the developers and technologies used.
 *
 * @function Credit
 *
 * @returns {JSX.Element} The rendered component.
 */
export default function Credit() {
  // Only if we do not put a custom bar
  useDocumentTitle("Crédit");

  return (
    <div className="text-white flex flex-col justify-center items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <BackButton destination="/" />
      <div className="flex flex-col justify-center items-center text-lg italic m-8">
        <p className="text-2xl not-italic font-bold m-2">Développé par</p>
        <p>Clémence BOUCHER</p>
        <p>Clément CHRETIEN</p>
        <p>Arno PAUMIER</p>
      </div>

      <div className="flex flex-col justify-center items-center text-lg italic m-8">
        <p className="text-2xl not-italic font-bold m-2">Technologies</p>
        <p>Electron</p>
        <p>React</p>
        <p>Node</p>
        <p>Tailwind CSS</p>
      </div>
    </div>
  );
}
