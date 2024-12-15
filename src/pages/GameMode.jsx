import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getAuthorities } from "../utils/utils.js";
import BackButton from "../components/BackButton.jsx";
import DiplomasGrid from "../components/DiplomasGrid.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle";
import ActionConsole from "../components/ActionConsole.jsx";

export default function ModeSelection() {
  useDocumentTitle("GameMode");

  const diplomas = window.api.selectFromDatabase({
    table: "university_diplomas",
    selectedColumns: ["id", "name", "description", "logo"],
    condition: null,
  });

  const [selectedDiploma, setSelectedDiploma] = useState(
    JSON.parse(sessionStorage.getItem("gameModeCriteria"))?.diploma ||
      diplomas[0].id
  );

  console.log(diplomas);

  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <BackButton destination="/" />
      <div className="font-bold text-xl text-white mb-4">
        Quel diplôme souhaitez-vous créer ?
      </div>
      <DiplomasGrid
        diplomas={diplomas}
        selectedDiplomaId={selectedDiploma}
        setSelected={setSelectedDiploma}
      />
      <ActionConsole
        actionText={
          diplomas.filter((diploma) => diploma.id === selectedDiploma)[0]
            .description
        }
        width={"w-1/2"}
        height={"h-32"}
      />
      {/* <div className="font-bold text-lg text-white mt-4 mb-1">
        {
          diplomas.filter((diploma) => diploma.id === selectedDiploma)[0]
            .description
        }
      </div> */}
      <Link
        to="/battle_choice"
        className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold py-2 px-4 rounded mt-4"
        onClick={() => {
          const authorities = getAuthorities({
            diploma: selectedDiploma,
          });

          const shuffledAuthoritiesId = authorities
            .map((authority) => authority.authorityId)
            .sort(() => Math.random() - 0.5);

          console.log(authorities);
          console.log(shuffledAuthoritiesId);

          sessionStorage.setItem("gameModeData", JSON.stringify(authorities));
          sessionStorage.setItem(
            "shuffledAuthoritiesId",
            JSON.stringify(shuffledAuthoritiesId)
          );
          sessionStorage.setItem(
            "gameModeDeckStock",
            JSON.stringify({
              deck: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              stock: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
            })
          );
        }}
      >
        Commencez la création de votre formation !
      </Link>
    </div>
  );
}
