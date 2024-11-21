import React from "react";

export default function ActionConsole({ actionText }) {
  console.log(actionText);
  return (
    <div className="w-1/2 h-4 m-4 flex flex-col items-center justify-center bg-gray-600 p-4 rounded border border-purple-500">
      <h2 className="text-white">{actionText}</h2>
    </div>
  );
}
