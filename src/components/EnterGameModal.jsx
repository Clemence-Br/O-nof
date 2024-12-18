import React from "react";

export default function EnterGameModal({ setModalEnterGame }) {
  return (
    <div className="flex flex-col items-center justify-center w-3/4 h-3/5 bg-gradient-to-br from-zinc-900 to-purple-900 border-2 border-green-500 rounded-lg p-4">
      <h1 className="text-white font-bold text-4xl">Tessttttttttttttttttttt</h1>

      <button
        className="text-white bg-blue-500 font-bold py-2 px-4 rounded m-4"
        onClick={() => setModalEnterGame(false)}
      >
        Commencer
      </button>
    </div>
  );
}
