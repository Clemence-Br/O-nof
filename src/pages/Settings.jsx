import React from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import BackButton from "../components/others/BackButton.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGhost } from "@fortawesome/free-solid-svg-icons";

/**
 * Settings component that allows users to configure application settings such as fullscreen mode and resolution.
 *
 * @returns {JSX.Element} The rendered Settings component.
 */
export default function Settings() {
  // Only if we do not put a custom bar
  useDocumentTitle("Paramètres");

  return (
    <div className="flex flex-col justify-center items-center bg-gradient-to-br from-zinc-900 to-purple-900 min-h-screen max-h-screen">
      <BackButton destination="/" />
      <FontAwesomeIcon
        icon={faGhost}
        className="text-blue-500 m-4 text-9xl animate-bounce"
      />
      <p className="text-white text-3xl">Il n'y a rien ici</p>
    </div>
  );
}
