import React, { useState } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Modal from "../components/Modal.jsx";
import ExitModal from "../components/ExitModal.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

export default function GameLoop() {
  useDocumentTitle("GameLoop");
  const [modalExitOpen, setModalExitOpen] = useState(false);

  const [hp, setHp] = useState(100);
  const [motivation, setMotivation] = useState(100);
  return (
    <div className="flex flex-col justify-center items-center min-h-screen max-h-screen bg-zinc-950">
      <ProgressBar progress={hp} color="red-500" />
      <button
        className="text-white bg-purple-500"
        onClick={() => setHp(hp - 10)}
      >
        Test enlever point de vie
      </button>
      <ProgressBar progress={motivation} color="green-500" />
      <button
        className="text-white bg-purple-500"
        onClick={() => setMotivation(motivation - 10)}
      >
        Test enlever motivation
      </button>

      <button
        className="absolute bottom-0 left-0 text-white bg-red-500 py-1 px-2 rounded m-4"
        onClick={() => setModalExitOpen(true)}
      >
        Abandonner
      </button>

      {modalExitOpen && (
        <Modal>
          <ExitModal setModalExitOpen={setModalExitOpen} />
        </Modal>
      )}
    </div>
  );
}
