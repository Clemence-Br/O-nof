import React from "react";

export default function ActionConsole({ actionText, width, height }) {
  return (
    <div
      className={`${width} ${height} h-28 m-4 flex flex-col items-center justify-center bg-gray-600 p-4 rounded border border-purple-500`}
    >
      <div className="text-white">{actionText}</div>
    </div>
  );
}
