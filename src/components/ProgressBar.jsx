import React from "react";

/**
 * ProgressBar component displays a progress bar with a specified progress percentage and color.
 *
 * @param {Object} props - The properties object.
 * @param {number} props.progress - The progress percentage to display (0-100).
 * @param {string} props.color - The color of the progress bar.
 * @returns {JSX.Element} The rendered ProgressBar component.
 */
export default function ProgressBar({ progress, color }) {
  return (
    <div className="flex w-full mt-2 mb-2 justify-center items-center">
      <div className="w-1/2 h-4 bg-gray-800 rounded">
        <div
          className={`h-full bg-${color} transition-all duration-500 rounded`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-white ml-1 font-bold">{progress}%</p>
    </div>
  );
}
