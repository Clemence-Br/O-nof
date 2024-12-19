import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getAuthorities } from "../utils/utils.js";
import BackButton from "../components/BackButton.jsx";
import DiplomasGrid from "../components/DiplomasGrid.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle";
import ActionConsole from "../components/ActionConsole.jsx";
import EnterGameModal from "../components/EnterGameModal.jsx";
import Modal from "../components/Modal.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserSecret } from "@fortawesome/free-solid-svg-icons";

/**
 * GameMode component that allows users to select a university diploma and start creating a formation.
 *
 * @returns {JSX.Element} The rendered component.
 *
 * @description
 * This component fetches the list of university diplomas from the database and allows the user to select one.
 * It displays the diplomas in a grid and shows the description of the selected diploma.
 * When the user clicks the link to start creating the formation, it shuffles the authorities and stores the necessary data in sessionStorage.
 *
 * @returns {JSX.Element} The rendered component.
 */
export default function GameMode() {
  useDocumentTitle("GameMode");
  const [modalEnterGame, setModalEnterGame] = useState(true);

  const diplomas = window.api.selectFromDatabase({
    table: "university_diplomas",
    selectedColumns: ["id", "name", "description", "color", "logo"],
    condition: null,
  });

  const [selectedDiploma, setSelectedDiploma] = useState(
    JSON.parse(sessionStorage.getItem("gameModeCriteria"))?.diploma ||
      diplomas[0].id
  );

  console.log(diplomas);

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-zinc-900 to-purple-900">
      <BackButton destination="/" />
      <div className="font-bold text-2xl text-white mb-6">
        Dans quelle spécialité voulez-vous créer votre nouvelle offre de
        formation ?
      </div>
      <br />
      <DiplomasGrid
        diplomas={diplomas}
        selectedDiplomaId={selectedDiploma}
        setSelected={setSelectedDiploma}
      />{" "}
      {!modalEnterGame && (
        <>
          <div className="flex flex-raw justify-center items-center">
            <FontAwesomeIcon
              icon={faUserSecret}
              className="text-white text-8xl m-3"
            />
            <ActionConsole
              width={"w-1/2"}
              height={"h-32"}
              color={"border-purple-500"}
            >
              {
                diplomas.filter((diploma) => diploma.id === selectedDiploma)[0]
                  .description
              }
            </ActionConsole>
          </div>
          <Link
            to="/battle_choice"
            className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold py-2 px-4 rounded mt-4"
            onClick={() => {
              const authorities = getAuthorities({
                diploma: selectedDiploma,
              });

              // Shuffle the authorities id to randomize their order
              const shuffledAuthoritiesId = authorities
                .map((authority) => authority.authorityId)
                .sort(() => Math.random() - 0.5);

              console.log(authorities);
              console.log(shuffledAuthoritiesId);

              sessionStorage.setItem(
                "gameModeData",
                JSON.stringify(authorities)
              );
              sessionStorage.setItem(
                "shuffledAuthoritiesId",
                JSON.stringify(shuffledAuthoritiesId)
              );
              sessionStorage.setItem(
                "gameModeDeckStock",
                JSON.stringify({
                  deck: [0, 1, 2, 3, 4, 5, 6, 7, 8],
                  stock: [9, 10, 11, 12],
                })
              );
            }}
          >
            Commencez la création de votre formation !
          </Link>
        </>
      )}
      {modalEnterGame && (
        <Modal>
          <EnterGameModal setModalEnterGame={setModalEnterGame} />
        </Modal>
      )}
    </div>
  );
}
