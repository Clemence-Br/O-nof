import React from "react";

/**
 * ProgressBar component displays a progress bar with a specified progress percentage and color.
 *
 * @function ProgressBar
 * @param {Object} props - The properties object.
 * @param {number} props.progress - The progress percentage to display (0-100).
 * @param {string} props.color - The color of the progress bar.
 * @returns {JSX.Element} The rendered ProgressBar component.
 */
export default function ProgressBar({ progress, color }) {
  return (
    <div className="flex w-full mt-2 mb-2 justify-center items-center">
      <div className="w-3/5 h-7 bg-gray-800 rounded">
        <div
          className={`h-full ${color} transition-all duration-500 rounded`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-white ml-3 font-bold">{progress.toFixed(2)}%</p>
    </div>
  );
}
