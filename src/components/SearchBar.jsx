import React, { useState } from "react";

export default function SearchBar({ searchFunction }) {
  const [searchText, setSearchText] = useState("");
  return (
    <div className="flex items-center">
      <input
        className="w-3/4 p-2 rounded-lg border-2 border-gray-300"
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Search..."
      />
      <button
        className="p-2 bg-gray-300 rounded-lg"
        onClick={() => searchFunction(searchText)}
      >
        Search
      </button>
    </div>
  );
}
