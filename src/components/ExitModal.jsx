import React from "react";
import { useNavigate } from "react-router-dom";

export default function ExitModal({ setModalExitOpen }) {
  const navigate = useNavigate();
  return (
    <div className="bg-white p-4 rounded-lg">
      <p className="text-gray-900 text-lg font-bold">
        Voulez-vous vraiment quitter ?
      </p>
      <div className="flex justify-center mt-4">
        <button
          className="mr-2 bg-red-500 text-white px-4 py-2 rounded-lg"
          onClick={() => {
            localStorage.setItem("currentInstance", 0);
            navigate("/game_loop");
          }}
        >
          Recommencer
        </button>
        <button
          className="bg-green-500 text-white px-4 py-2 rounded-lg"
          onClick={() => navigate("/main_window")}
        >
          Quitter
        </button>
      </div>
    </div>
  );
}
