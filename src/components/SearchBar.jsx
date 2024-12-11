import React, { useState, useEffect } from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex w-2/3 items-center">
      <input
        className="w-full p-2 rounded-lg border-2 border-gray-300"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Chercher une instance..."
      />
    </div>
  );
}
