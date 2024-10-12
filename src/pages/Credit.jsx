import React from "react";
import BackButton from "../components/BackButton.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Credit() {
  // Only if we do not put a custom bar
  useDocumentTitle("Crédit");

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950">
      <BackButton destination="/main_window" />
      <div className="font-bold text-white">Clément CHRETIEN</div>
      <div className="font-bold text-white">Clémence BOUCHER</div>
      <div className="font-bold text-white">Arno PAUMIER</div>
      <div className="font-bold text-white">Justine FRIEDRICH</div>
    </div>
  );
}
