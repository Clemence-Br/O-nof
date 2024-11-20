import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { equalTest } from "../data/dataBaseFunctions";

export default function Home() {
  // Only if we do not put a custom bar
  useDocumentTitle("Home");

  const handleSelect = () => {
    const data = window.api.selectFromDatabase({
      table: "university_authorities",
      selectedColumns: ["name", "id"],
      condition: [
        {
          column: "name",
          value: "Université",
          comparisonFunction: "likeTest",
        },
      ],
    });
    console.log(data);
  };

  useEffect(() => {
    sessionStorage.removeItem("gameModeCriteria");
  }, []);

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950">
      <Link to="/game_mode" className="font-bold text-blue-600">
        Nouvelle partie
      </Link>
      <Link to="/bestiary" className="font-bold text-blue-600">
        Bestiaires
      </Link>
      <Link to="/settings" className="font-bold text-blue-600">
        Paramètres
      </Link>
      <Link to="/credit" className="font-bold text-blue-600">
        Crédit
      </Link>
      <div
        className="font-bold text-blue-600 cursor-pointer"
        onClick={handleSelect}
      >
        Test du select
      </div>
      <div
        className="font-bold text-blue-600 cursor-pointer"
        onClick={() => window.api.closeApp()}
      >
        Quitter
      </div>
    </div>
  );
}
