import React from "react";
import { useState } from "react";

export default function DropdownList({ list }) {
  const [selectedValue, setSelectedValue] = useState("");

  return (
    <div className="flex flex-col justify-center items-center mb-4">
      <select
        className="flex w-full px-4 py-2 text-gray-700 bg-white border hover:bg-gray-100 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        value={selectedValue}
        onChange={(e) => setSelectedValue(e.target.value)}
      >
        {list.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
