import React from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal.jsx";

export default function DefeatFight() {
  const navigate = useNavigate();
  return (
    <Modal>
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-white text-4xl">Défaite</h1>
        <button
          className="text-white bg-red-500 py-1 px-2 rounded m-4"
          onClick={() => {
            sessionStorage.removeItem("gameModeData");
            navigate(`/main_window`);
          }}
        >
          Quitter
        </button>
      </div>
    </Modal>
  );
}
