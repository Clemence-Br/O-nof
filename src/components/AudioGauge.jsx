import React, { useState } from "react";

export default function AudioGauge({ onChange }) {
  const [percentage, setPercentage] = useState(50);

  const handleClick = (e) => {
    const rect = e.target.getBoundingClientRect();
    const newPercentage = Math.min(
      Math.max(((e.clientX - rect.left) / rect.width) * 100, 0),
      100
    );
    setPercentage(newPercentage);
    if (onChange) onChange(newPercentage);
  };

  return (
    <div className="flex flex-col justify-center items-center max-w-56 mx-auto w-full">
      <div
        className="w-full max-w-lg h-3 bg-gray-200 rounded-full relative cursor-pointer"
        onClick={handleClick}
      >
        <div
          className="absolute top-0 left-0 h-full bg-blue-500 rounded-full"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <div className="text-white text-center text-lg">
        {Math.round(percentage)}%
      </div>
    </div>
  );
}
