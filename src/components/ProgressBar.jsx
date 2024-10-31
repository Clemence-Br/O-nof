import React from "react";

export default function ProgressBar({ progress, color }) {
  return (
    <div className="w-1/2 h-4 bg-gray-800 rounded">
      <div
        className={`h-full bg-${color} transition-all duration-500 rounded`}
        style={{ width: `${progress}%` }}
      >
        {progress}
      </div>
    </div>
  );
}
